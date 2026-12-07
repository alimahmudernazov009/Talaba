import { ApiProperty } from '@nestjs/swagger';
import { QuestionScope } from '@prisma/client';
import { IsIn, IsObject } from 'class-validator';

const practiceScopes = [QuestionScope.DTM, QuestionScope.DRIVING, QuestionScope.IQ];

export class SubmitPracticeDto {
  @ApiProperty({ enum: practiceScopes })
  @IsIn(practiceScopes)
  scope!: QuestionScope;

  @ApiProperty({ example: { 'question-uuid': 'option-uuid' } })
  @IsObject()
  answers!: Record<string, string>;
}
