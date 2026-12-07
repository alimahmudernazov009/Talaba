import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PracticeQuestionsDto } from './dto/practice-questions.dto';
import { SubmitPracticeDto } from './dto/submit-practice.dto';
import { PracticeService } from './practice.service';

@ApiTags('practice')
@Controller('practice')
export class PracticeController {
  constructor(private readonly practice: PracticeService) {}

  @Get('questions')
  @ApiOperation({ summary: 'Ochiq mashq savollarini olish' })
  questions(@Query() query: PracticeQuestionsDto) {
    return this.practice.questions(query.scope);
  }

  @Post('check')
  @ApiOperation({ summary: 'Mashq javoblarini tekshirish' })
  check(@Body() dto: SubmitPracticeDto) {
    return this.practice.check(dto.scope, dto.answers);
  }
}
