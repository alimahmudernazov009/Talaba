import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthenticatedUser } from '../auth/jwt.strategy';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CurrentUser } from '../auth/user.decorator';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateProgressDto } from './dto/update-progress.dto';
import { CoursesService } from './courses.service';

@ApiTags('courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly courses: CoursesService) {}

  @Get()
  @ApiOperation({ summary: 'Ochiq kurslar ro‘yxati' })
  list() {
    return this.courses.list();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Kurs tafsilotlari va darslar' })
  get(@Param('slug') slug: string) {
    return this.courses.get(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_ADMIN, UserRole.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Kurs yaratish (kontent administratori yoki super administrator)' })
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateCourseDto) {
    return this.courses.create(dto.title, dto.description, user.id, dto.category);
  }

  @Patch(':courseId/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_ADMIN, UserRole.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Kursni nashr qilish (muallif yoki administrator)' })
  publish(
    @CurrentUser() user: AuthenticatedUser,
    @Param('courseId', ParseUUIDPipe) courseId: string,
  ) {
    return this.courses.publish(courseId, user.id, user.role);
  }

  @Patch(':courseId/lessons/:lessonId/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Dars bajarilishini belgilash' })
  updateProgress(
    @CurrentUser() user: AuthenticatedUser,
    @Param('courseId', ParseUUIDPipe) courseId: string,
    @Param('lessonId', ParseUUIDPipe) lessonId: string,
    @Body() dto: UpdateProgressDto,
  ) {
    return this.courses.updateProgress(user.id, courseId, lessonId, dto.completed);
  }
}
