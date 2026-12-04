import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CertificatesService {
  constructor(private readonly prisma: PrismaService) {}

  async verify(code: string) {
    const certificate = await this.prisma.certificate.findUnique({
      where: { code: code.toUpperCase() },
      select: {
        code: true,
        score: true,
        level: true,
        revokedAt: true,
        issuedAt: true,
        course: { select: { title: true } },
        user: {
          select: { username: true, profile: { select: { fullName: true } } },
        },
      },
    });
    if (!certificate) throw new NotFoundException('Sertifikat topilmadi');
    return {
      code: certificate.code,
      fullName: certificate.user.profile?.fullName ?? certificate.user.username,
      courseTitle: certificate.course.title,
      score: certificate.score,
      level: certificate.level,
      issuedAt: certificate.issuedAt,
      status: certificate.revokedAt ? 'REVOKED' : 'ACTIVE',
    };
  }
}
