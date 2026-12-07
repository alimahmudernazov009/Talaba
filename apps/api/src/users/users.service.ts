import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async myProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        username: true,
        profile: {
          select: {
            fullName: true,
            bio: true,
            university: true,
            faculty: true,
            city: true,
            githubUrl: true,
            telegramUrl: true,
            isPublic: true,
          },
        },
      },
    });
    if (!user?.profile) throw new NotFoundException('Profil topilmadi');
    return { email: user.email, username: user.username, ...user.profile };
  }

  async updateMyProfile(userId: string, data: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, username: true, profile: { select: { userId: true } } },
    });
    if (!user?.profile) throw new NotFoundException('Profil topilmadi');

    const profile = await this.prisma.profile.update({
      where: { userId },
      data,
      select: {
        fullName: true,
        bio: true,
        university: true,
        faculty: true,
        city: true,
        githubUrl: true,
        telegramUrl: true,
        isPublic: true,
      },
    });
    return { email: user.email, username: user.username, ...profile };
  }

  async profile(username: string) {
    const user = await this.findPublicUser(username);
    return {
      profile: {
        ...user.profile,
        followerCount: user._count.followers,
        followingCount: user._count.following,
      },
    };
  }

  async activity(username: string) {
    const user = await this.findPublicUser(username);
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 364);
    const events = await this.prisma.activityLog.findMany({
      where: { userId: user.id, createdAt: { gte: since } },
      select: { createdAt: true },
      orderBy: { createdAt: 'asc' },
    });
    const counts = new Map<string, number>();
    for (const event of events) {
      const date = event.createdAt.toISOString().slice(0, 10);
      counts.set(date, (counts.get(date) ?? 0) + 1);
    }
    return [...counts].map(([date, count]) => ({ date, count }));
  }

  async certificates(username: string) {
    const user = await this.findPublicUser(username);
    const records = await this.prisma.certificate.findMany({
      where: { userId: user.id },
      select: {
        code: true,
        score: true,
        level: true,
        issuedAt: true,
        revokedAt: true,
        course: { select: { title: true } },
      },
      orderBy: { issuedAt: 'desc' },
    });
    return records.map((certificate) => ({
      code: certificate.code,
      courseTitle: certificate.course.title,
      level: certificate.level,
      score: certificate.score,
      issuedAt: certificate.issuedAt,
      status: certificate.revokedAt ? 'REVOKED' : 'ACTIVE',
    }));
  }

  async badges(username: string) {
    const user = await this.findPublicUser(username);
    const records = await this.prisma.userBadge.findMany({
      where: { userId: user.id },
      select: { badge: { select: { id: true, name: true, description: true } } },
      orderBy: { awardedAt: 'desc' },
    });
    return records.map(({ badge }) => badge);
  }

  private async findPublicUser(username: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        status: 'ACTIVE',
        username,
        profile: { is: { isPublic: true } },
      },
      select: {
        id: true,
        username: true,
        profile: {
          select: {
            fullName: true,
            bio: true,
            university: true,
            faculty: true,
            city: true,
            githubUrl: true,
            telegramUrl: true,
          },
        },
        _count: { select: { followers: true, following: true } },
      },
    });
    if (!user || !user.profile) throw new NotFoundException('Ommaviy profil topilmadi');
    return {
      ...user,
      profile: { ...user.profile!, username: user.username },
    };
  }
}
