import { z } from "zod";

export const UserRoleSchema = z.enum([
  "STUDENT",
  "CONTENT_ADMIN",
  "MODERATOR",
  "SUPER_ADMIN",
]);

export const UserStatusSchema = z.enum(["ACTIVE", "BLOCKED"]);
export const CertificateLevelSchema = z.enum(["PASSED", "GOOD", "EXCELLENT"]);

export const RegistrationSchema = z.object({
  email: z.string().email().max(320),
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9._-]+$/),
  fullName: z.string().trim().min(1).max(120),
  password: z.string().min(8).max(128),
});

export const TestSubmissionSchema = z.object({
  answers: z.record(z.string().uuid(), z.string().uuid()),
  tabSwitchCount: z.number().int().min(0).max(1000).default(0),
});

export type UserRole = z.infer<typeof UserRoleSchema>;
export type UserStatus = z.infer<typeof UserStatusSchema>;
export type CertificateLevel = z.infer<typeof CertificateLevelSchema>;
export type RegistrationInput = z.infer<typeof RegistrationSchema>;
export type TestSubmission = z.infer<typeof TestSubmissionSchema>;

export function calculateScore(correctAnswers: number, totalQuestions: number): number {
  if (!Number.isInteger(correctAnswers) || !Number.isInteger(totalQuestions)) {
    throw new RangeError("Savollar soni butun son bo‘lishi kerak");
  }
  if (totalQuestions <= 0 || correctAnswers < 0 || correctAnswers > totalQuestions) {
    throw new RangeError("To‘g‘ri javoblar soni test hajmiga mos emas");
  }
  return Math.floor((correctAnswers * 100) / totalQuestions);
}

export function certificateLevelForScore(score: number): CertificateLevel | null {
  if (!Number.isInteger(score) || score < 0 || score > 100) {
    throw new RangeError("Natija 0 dan 100 gacha bo‘lishi kerak");
  }
  if (score < 70) return null;
  if (score < 80) return "PASSED";
  if (score < 90) return "GOOD";
  return "EXCELLENT";
}
