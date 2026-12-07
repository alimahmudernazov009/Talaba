import { ApiProperty } from '@nestjs/swagger';
import { QuestionScope } from '@prisma/client';
import { IsIn } from 'class-validator';

const practiceScopes = [QuestionScope.DTM, QuestionScope.DRIVING, QuestionScope.IQ];

export class PracticeQuestionsDto {
  @ApiProperty({ enum: practiceScopes })
  @IsIn(practiceScopes)
  scope!: QuestionScope;
}
