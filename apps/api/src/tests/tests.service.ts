import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitTestDto } from './dto/submit-test.dto';
import { calculateScore, certificateTierForScore } from './score';

@Injectable()
export class TestsService {
  constructor(private readonly prisma: PrismaService) {}

  async start(userId: string, testId: string) {
    const test = await this.prisma.test.findFirst({
      where: { id: testId, course: { status: 'PUBLISHED' } },
      select: {
        id: true,
        durationMin: true,
        questionCount: true,
        maxAttempts: true,
        cooldownHours: true,
        _count: { select: { questions: true } },
      },
    });
    if (!test) throw new NotFoundException('Test topilmadi');
    if (test._count.questions === 0) throw new BadRequestException('Testda savollar mavjud emas');

    const allQuestions = await this.prisma.question.findMany({
      where: { testId },
      select: {
        id: true,
        prompt: true,
        sortOrder: true,
        options: { select: { id: true, text: true } },
      },
    });
    const questions = shuffle(allQuestions);
    const questionLimit = Math.min(test.questionCount, questions.length);
    if (questionLimit <= 0) throw new BadRequestException('Testda savollar mavjud emas');
    const selectedQuestions = questions.slice(0, questionLimit);

    const now = new Date();
    const activeAttempt = await this.prisma.attempt.findFirst({
      where: { userId, testId, status: 'IN_PROGRESS' },
      orderBy: { startedAt: 'desc' },
      select: { id: true, startedAt: true },
    });
    if (activeAttempt) {
      const activeDeadline = activeAttempt.startedAt.getTime() + test.durationMin * 60_000;
      if (now.getTime() <= activeDeadline) {
        throw new ConflictException('Avval boshlangan test urinishini yakunlang');
      }
      await this.prisma.attempt.updateMany({
        where: { id: activeAttempt.id, status: 'IN_PROGRESS' },
        data: { status: 'EXPIRED' },
      });
    }

    if (test.maxAttempts !== null) {
      const attemptsCount = await this.prisma.attempt.count({ where: { userId, testId } });
      if (attemptsCount >= test.maxAttempts) {
        throw new ConflictException('Test urinishlari soni tugadi');
      }
    }

    const previous = await this.prisma.attempt.findFirst({
      where: { userId, testId, finishedAt: { not: null } },
      orderBy: { finishedAt: 'desc' },
      select: { finishedAt: true },
    });
    const cooldownSeconds = Math.max(24, test.cooldownHours) * 3600;
    if (
      previous?.finishedAt &&
      now.getTime() - previous.finishedAt.getTime() < cooldownSeconds * 1000
    ) {
      throw new ConflictException('Yangi urinishdan oldin 24 soat kuting');
    }

    const attempt = await this.prisma.attempt.create({
      data: {
        userId,
        testId,
        startedAt: now,
        questionIds: selectedQuestions.map((question) => question.id),
      },
      select: { id: true },
    });
    return {
      attemptId: attempt.id,
      serverTime: now,
      endsAt: new Date(now.getTime() + test.durationMin * 60_000),
      durationMin: test.durationMin,
      questions: selectedQuestions.map(({ id, prompt, options }) => ({
        id,
        text: prompt,
        options: shuffle(options),
      })),
    };
  }

  async submit(
    userId: string,
    attemptId: string,
    answers: SubmitTestDto['answers'],
    tabSwitchCount: number,
  ) {
    const attempt = await this.prisma.attempt.findFirst({
      where: { id: attemptId, userId },
      include: {
        test: {
          include: {
            course: { select: { passScore: true } },
            questions: { include: { options: true }, orderBy: { sortOrder: 'asc' } },
          },
        },
      },
    });
    if (!attempt) throw new NotFoundException('Test urinishi topilmadi');
    if (attempt.status !== 'IN_PROGRESS') {
      throw new ConflictException('Test urinishi allaqachon yakunlangan');
    }
    if (attempt.test.questions.length === 0) {
      throw new BadRequestException('Testda savollar mavjud emas');
    }
    const selectedIds = new Set(
      attempt.questionIds.length
        ? attempt.questionIds
        : attempt.test.questions.map((question) => question.id),
    );
    const selectedQuestions = attempt.test.questions.filter((question) => selectedIds.has(question.id));
    if (selectedQuestions.length === 0) {
      throw new BadRequestException('Testda savollar mavjud emas');
    }

    const now = new Date();
    const deadline = attempt.startedAt.getTime() + attempt.test.durationMin * 60_000;
    if (now.getTime() > deadline) {
      await this.prisma.attempt.updateMany({
        where: { id: attemptId, userId, status: 'IN_PROGRESS' },
        data: { status: 'EXPIRED' },
      });
      throw new BadRequestException('Test uchun ajratilgan vaqt tugadi');
    }

    if (Object.keys(answers).some((questionId) => !selectedIds.has(questionId))) {
      throw new BadRequestException('Testga tegishli bo‘lmagan savol yuborildi');
    }
    const graded = selectedQuestions.map((question) => {
      const optionId = answers[question.id] ?? null;
      const option = optionId
        ? question.options.find((candidate) => candidate.id === optionId)
        : undefined;
      if (optionId && !option) throw new BadRequestException('Savol uchun javob varianti yaroqsiz');
      return {
        questionId: question.id,
        optionId,
        isCorrect: option?.isCorrect ?? false,
      };
    });
    const correctCount = graded.filter((answer) => answer.isCorrect).length;
    const score = calculateScore(correctCount, graded.length);
    const passingScore = Math.max(
      70,
      attempt.test.passScore,
      attempt.test.course.passScore,
    );
    const tier = score >= passingScore ? certificateTierForScore(score) : null;

    return this.prisma.$transaction(async (transaction) => {
      const claimed = await transaction.attempt.updateMany({
        where: { id: attemptId, userId, status: 'IN_PROGRESS' },
        data: {
          status: 'SUBMITTED',
          finishedAt: now,
          score,
          passed: score >= passingScore,
          answers,
          tabSwitchCount,
        },
      });
      if (claimed.count !== 1) throw new ConflictException('Test urinishi allaqachon yakunlangan');
      await transaction.attemptAnswer.createMany({
        data: graded.map((answer) => ({ ...answer, attemptId })),
      });

      let certificate: { code: string } | null = null;
      if (tier) {
        const key = { userId_courseId: { userId, courseId: attempt.test.courseId } };
        const existing = await transaction.certificate.findUnique({
          where: key,
          select: { code: true, score: true, revokedAt: true },
        });
        if (existing && !existing.revokedAt && existing.score >= score) {
          certificate = { code: existing.code };
        } else {
          const createdOrUpdated = await transaction.certificate.upsert({
            where: key,
            create: {
              userId,
              courseId: attempt.test.courseId,
              attemptId,
              code: `TP-${now.getFullYear()}-${randomBytes(4).toString('hex').toUpperCase().slice(0, 6)}`,
              score,
              level: tier,
            },
            update: { attemptId, score, level: tier, revokedAt: null, revokeReason: null },
            select: { code: true },
          });
          certificate = createdOrUpdated;
        }

      }
      await transaction.activityLog.create({
        data: {
          userId,
          date: now,
          type: 'TEST_SUBMITTED',
          points: Math.max(1, score),
          action: 'TEST_SUBMITTED',
          metadata: { testId: attempt.testId, score },
        },
      });
      return {
        attemptId,
        score,
        correctAnswers: correctCount,
        totalQuestions: graded.length,
        passed: score >= passingScore,
        certificate,
      };
    });
  }
}

function shuffle<T>(values: T[]): T[] {
  const shuffled = [...values];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}
