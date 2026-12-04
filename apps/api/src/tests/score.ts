export function calculateScore(correctAnswers: number, totalQuestions: number): number {
  if (!Number.isInteger(correctAnswers) || !Number.isInteger(totalQuestions)) {
    throw new RangeError('Javoblar soni butun son bo‘lishi kerak');
  }
  if (totalQuestions <= 0 || correctAnswers < 0 || correctAnswers > totalQuestions) {
    throw new RangeError('Javoblar soni ruxsat etilgan chegaradan tashqarida');
  }
  return Math.floor((correctAnswers * 100) / totalQuestions);
}

export function certificateTierForScore(score: number): 'PASSED' | 'GOOD' | 'EXCELLENT' | null {
  if (!Number.isInteger(score) || score < 0 || score > 100) {
    throw new RangeError('Natija 0 dan 100 gacha bo‘lishi kerak');
  }
  if (score >= 90) return 'EXCELLENT';
  if (score >= 80) return 'GOOD';
  if (score >= 70) return 'PASSED';
  return null;
}
