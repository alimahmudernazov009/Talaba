import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CONTENT_ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Boshqaruv paneli statistikasi' })
  async dashboard() {
    const since = new Date();
    since.setDate(since.getDate() - 30);
    const [activeUsers, certificates, publishedNews, registrations] = await Promise.all([
      this.prisma.activityLog.findMany({
        where: { createdAt: { gte: since } },
        distinct: ['userId'],
        select: { userId: true },
      }),
      this.prisma.certificate.count({ where: { revokedAt: null } }),
      this.prisma.news.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.user.count({ where: { createdAt: { gte: since } } }),
    ]);
    return {
      activeUsers: activeUsers.length,
      certificates,
      publishedNews,
      registrations,
      periodDays: 30,
    };
  }
}
