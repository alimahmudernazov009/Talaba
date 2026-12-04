import {
  Body,
  Controller,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthenticatedUser } from '../auth/jwt.strategy';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/user.decorator';
import { SubmitTestDto } from './dto/submit-test.dto';
import { TestsService } from './tests.service';

@ApiTags('tests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class TestsController {
  constructor(private readonly tests: TestsService) {}

  @Post('tests/:testId/start')
  @ApiOperation({ summary: 'Test urinishini boshlash' })
  start(@CurrentUser() user: AuthenticatedUser, @Param('testId', ParseUUIDPipe) testId: string) {
    return this.tests.start(user.id, testId);
  }

  @Post('attempts/:attemptId/submit')
  @ApiOperation({ summary: 'Test javoblarini yuborish' })
  submit(
    @CurrentUser() user: AuthenticatedUser,
    @Param('attemptId', ParseUUIDPipe) attemptId: string,
    @Body() dto: SubmitTestDto,
  ) {
    return this.tests.submit(user.id, attemptId, dto.answers, dto.tabSwitchCount ?? 0);
  }
}
