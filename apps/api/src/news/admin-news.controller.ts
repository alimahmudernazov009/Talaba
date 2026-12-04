import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { Request } from 'express';
import { AuthenticatedUser } from '../auth/jwt.strategy';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CurrentUser } from '../auth/user.decorator';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { NewsService } from './news.service';

@ApiTags('admin-news')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CONTENT_ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
@Controller('admin/news')
export class AdminNewsController {
  constructor(private readonly news: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'Barcha yangiliklar, shu jumladan qoralamalar' })
  list() {
    return this.news.listAdmin();
  }

  @Post()
  @ApiOperation({ summary: 'Yangilik yaratish yoki rejalashtirish' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Req() request: Request,
    @Body() dto: CreateNewsDto,
  ) {
    return this.news.create(dto, user.id, request.ip);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Yangilikni tahrirlash' })
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Req() request: Request,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateNewsDto,
  ) {
    return this.news.update(id, dto, user.id, request.ip);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Yangilikni o‘chirish' })
  remove(
    @CurrentUser() user: AuthenticatedUser,
    @Req() request: Request,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.news.remove(id, user.id, request.ip);
  }
}
