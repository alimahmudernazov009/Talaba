import { BadRequestException } from '@nestjs/common';
import { QuestionScope } from '@prisma/client';
import { PracticeService } from './practice.service';

const questionId = 'c0a80101-0000-4000-8000-000000000001';
const correctOptionId = 'c0a80101-0000-4000-8000-000000000002';
const incorrectOptionId = 'c0a80101-0000-4000-8000-000000000003';

describe('PracticeService', () => {
  const question = {
    id: questionId,
    prompt: '2 + 2 = ?',
    explanation: 'Ikki va ikkining yig‘indisi to‘rt.',
    options: [
      { id: correctOptionId, text: '4', isCorrect: true },
      { id: incorrectOptionId, text: '5', isCorrect: false },
    ],
  };
  const prisma = {
    question: {
      findMany: jest.fn(),
    },
  };
  const service = new PracticeService(prisma as never);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not expose correctness before submission', async () => {
    prisma.question.findMany.mockResolvedValue([
      {
        id: question.id,
        prompt: question.prompt,
        options: question.options.map(({ id, text }) => ({ id, text })),
      },
    ]);

    const response = await service.questions(QuestionScope.IQ);

    expect(response.items[0]).toEqual(
      expect.objectContaining({
        id: questionId,
        text: '2 + 2 = ?',
        options: expect.arrayContaining([
          { id: correctOptionId, text: '4' },
          { id: incorrectOptionId, text: '5' },
        ]),
      }),
    );
    expect(JSON.stringify(response)).not.toContain('isCorrect');
  });

  it('grades submitted answers against the server-side answer key', async () => {
    prisma.question.findMany.mockResolvedValue([question]);

    const response = await service.check(QuestionScope.IQ, {
      [questionId]: correctOptionId,
    });

    expect(response).toMatchObject({
      score: 100,
      correctAnswers: 1,
      totalQuestions: 1,
      items: [{ isCorrect: true, correctOption: { text: '4' } }],
    });
  });

  it('rejects option IDs that do not belong to their question', async () => {
    prisma.question.findMany.mockResolvedValue([question]);

    await expect(
      service.check(QuestionScope.IQ, {
        [questionId]: 'c0a80101-0000-4000-8000-000000000004',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
