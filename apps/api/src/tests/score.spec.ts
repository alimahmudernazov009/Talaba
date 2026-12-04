import { calculateScore, certificateTierForScore } from './score';

describe('test scoring boundaries', () => {
  it.each([
    [0, 10, 0],
    [6, 10, 60],
    [7, 10, 70],
    [9, 10, 90],
    [1, 3, 33],
    [2, 3, 66],
  ])('calculates %i of %i as %i percent', (correct, total, expected) => {
    expect(calculateScore(correct, total)).toBe(expected);
  });

  it.each([
    [69, null],
    [70, 'PASSED'],
    [79, 'PASSED'],
    [80, 'GOOD'],
    [89, 'GOOD'],
    [90, 'EXCELLENT'],
    [100, 'EXCELLENT'],
  ] as const)('assigns the correct certificate tier at %i', (score, expected) => {
    expect(certificateTierForScore(score)).toBe(expected);
  });

  it('rejects invalid counts rather than fabricating a score', () => {
    expect(() => calculateScore(2, 0)).toThrow(RangeError);
    expect(() => calculateScore(4, 3)).toThrow(RangeError);
  });
});
