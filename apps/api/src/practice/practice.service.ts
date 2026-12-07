import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { QuestionScope } from '@prisma/client';
import { isUUID } from 'class-validator';
import { calculateScore } from '../tests/score';
import { PrismaService } from '../prisma/prisma.service';

const allowedScopes = new Set<QuestionScope>([
  QuestionScope.DTM,
  QuestionScope.DRIVING,
  QuestionScope.IQ,
]);

@Injectable()
export class PracticeService {
  constructor(private readonly prisma: PrismaService) {}

  async questions(scope: QuestionScope) {
    this.assertScope(scope);
    const items = await this.prisma.question.findMany({
      where: { scope, testId: null },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        prompt: true,
        options: {
          select: { id: true, text: true },
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    return {
      scope,
      items: items.map(({ id, prompt, options }) => ({
        id,
        text: prompt,
        options: shuffle(options),
      })),
    };
  }

  async check(scope: QuestionScope, answers: Record<string, string>) {
    this.assertScope(scope);
    const entries = Object.entries(answers ?? {});
    if (
      entries.length === 0 ||
      entries.length > 50 ||
      entries.some(
        ([questionId, optionId]) => !isUUID(questionId) || typeof optionId !== 'string' || !isUUID(optionId),
      )
    ) {
      throw new BadRequestException('Javoblar formati noto‘g‘ri');
    }

    const questions = await this.prisma.question.findMany({
      where: { scope, testId: null },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        prompt: true,
        explanation: true,
        options: {
          select: { id: true, text: true, isCorrect: true },
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    if (questions.length === 0) throw new NotFoundException('Bu bo‘limda savollar mavjud emas');

    const suppliedIds = new Set(entries.map(([questionId]) => questionId));
    const knownIds = new Set(questions.map(({ id }) => id));
    if ([...suppliedIds].some((questionId) => !knownIds.has(questionId))) {
      throw new BadRequestException('Bo‘limga tegishli bo‘lmagan savol yuborildi');
    }

    const graded = questions.map((question) => {
      const selectedOptionId = answers[question.id] ?? null;
      const selectedOption = selectedOptionId
        ? question.options.find(({ id }) => id === selectedOptionId)
        : undefined;
      if (selectedOptionId && !selectedOption) {
        throw new BadRequestException('Savol uchun javob varianti yaroqsiz');
      }
      const correctOption = question.options.find(({ isCorrect }) => isCorrect);
      if (!correctOption) throw new BadRequestException('Savolning to‘g‘ri javobi sozlanmagan');
      return {
        questionId: question.id,
        prompt: question.prompt,
        selectedOptionId,
        isCorrect: selectedOption?.isCorrect ?? false,
        correctOption: { id: correctOption.id, text: correctOption.text },
        explanation: question.explanation,
      };
    });
    const correctAnswers = graded.filter(({ isCorrect }) => isCorrect).length;
    return {
      scope,
      score: calculateScore(correctAnswers, graded.length),
      correctAnswers,
      totalQuestions: graded.length,
      items: graded,
    };
  }

  private assertScope(scope: QuestionScope): void {
    if (!allowedScopes.has(scope)) {
      throw new BadRequestException('Mashq bo‘limi noto‘g‘ri');
    }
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
