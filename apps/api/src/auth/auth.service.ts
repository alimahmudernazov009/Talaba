import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { UserRole } from '@prisma/client';
import * as argon2 from 'argon2';
import { createHash, randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

export interface PublicUser {
  id: string;
  email: string;
  role: UserRole;
  username: string;
  fullName: string;
}

interface TokenBundle {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim().toLowerCase();
    if (await this.prisma.user.findUnique({ where: { email }, select: { id: true } })) {
      throw new ConflictException('Bu elektron pochta allaqachon ro‘yxatdan o‘tgan');
    }
    if (await this.prisma.user.findUnique({ where: { username }, select: { id: true } })) {
      throw new ConflictException('Bu foydalanuvchi nomi band');
    }
    const user = await this.prisma.user.create({
      data: {
        email,
        username,
        passwordHash: await argon2.hash(dto.password),
        role: UserRole.STUDENT,
        profile: {
          create: {
            fullName: dto.fullName.trim(),
          },
        },
      },
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        profile: { select: { fullName: true } },
      },
    });
    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        username: user.username,
        fullName: user.profile!.fullName,
      },
    };
  }

  async login(dto: LoginDto): Promise<TokenBundle> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.trim().toLowerCase() },
      include: { profile: true },
    });
    if (
      !user ||
      user.status !== 'ACTIVE' ||
      !user.profile ||
      !(await argon2.verify(user.passwordHash, dto.password))
    ) {
      throw new UnauthorizedException('Elektron pochta yoki parol noto‘g‘ri');
    }
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
      select: { id: true },
    });
    return this.issueTokens({
      id: user.id,
      email: user.email,
      role: user.role,
      username: user.username,
      fullName: user.profile.fullName,
    });
  }

  async refresh(rawToken: string): Promise<TokenBundle> {
    if (!rawToken) throw new UnauthorizedException('Yangilash tokeni topilmadi');
    const tokenHash = this.hashToken(rawToken);
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: { include: { profile: true } } },
    });
    const now = new Date();
    if (
      !stored ||
      stored.revokedAt ||
      stored.expiresAt <= now ||
      stored.user.status !== 'ACTIVE' ||
      !stored.user.profile
    ) {
      throw new UnauthorizedException('Yangilash tokeni yaroqsiz yoki muddati tugagan');
    }
    return this.rotateTokens({
      id: stored.user.id,
      email: stored.user.email,
      role: stored.user.role,
      username: stored.user.username,
      fullName: stored.user.profile.fullName,
    }, stored.id, tokenHash);
  }

  async logout(rawToken?: string): Promise<void> {
    if (!rawToken) return;
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash: this.hashToken(rawToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  private async issueTokens(user: PublicUser): Promise<TokenBundle> {
    const refreshToken = randomBytes(48).toString('base64url');
    const refreshExpiresIn =
      this.config.get<string>('REFRESH_TOKEN_TTL') ??
      this.config.get<string>('JWT_REFRESH_TTL') ??
      '30d';
    const expiresAt = new Date(Date.now() + this.parseTtlMilliseconds(refreshExpiresIn));
    const accessToken = await this.createAccessToken(user);
    await this.prisma.refreshToken.create({
      data: { userId: user.id, tokenHash: this.hashToken(refreshToken), expiresAt },
    });
    return { accessToken, refreshToken, user };
  }

  private async rotateTokens(
    user: PublicUser,
    oldTokenId: string,
    oldTokenHash: string,
  ): Promise<TokenBundle> {
    const refreshToken = randomBytes(48).toString('base64url');
    const refreshExpiresIn =
      this.config.get<string>('REFRESH_TOKEN_TTL') ??
      this.config.get<string>('JWT_REFRESH_TTL') ??
      '30d';
    const expiresAt = new Date(Date.now() + this.parseTtlMilliseconds(refreshExpiresIn));
    const now = new Date();
    const accessToken = await this.createAccessToken(user);
    await this.prisma.$transaction(async (transaction) => {
      const revoked = await transaction.refreshToken.updateMany({
        where: {
          id: oldTokenId,
          tokenHash: oldTokenHash,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { revokedAt: now },
      });
      if (revoked.count !== 1) {
        throw new UnauthorizedException('Yangilash tokeni allaqachon ishlatilgan');
      }
      await transaction.refreshToken.create({
        data: { userId: user.id, tokenHash: this.hashToken(refreshToken), expiresAt },
      });
    });
    return { accessToken, refreshToken, user };
  }

  private async createAccessToken(user: PublicUser): Promise<string> {
    const configuredTtl =
      this.config.get<string>('ACCESS_TOKEN_TTL') ??
      this.config.get<string>('JWT_ACCESS_TTL') ??
      '15m';
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, email: user.email, role: user.role },
      {
        secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'),
        expiresIn: configuredTtl as JwtSignOptions['expiresIn'],
      },
    );
    return accessToken;
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private parseTtlMilliseconds(ttl: string): number {
    const match = /^(\d+)([smhd])$/.exec(ttl);
    if (!match) throw new Error('REFRESH_TOKEN_TTL formati noto‘g‘ri');
    const value = Number(match[1]);
    const unitMs = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[
      match[2] as 's' | 'm' | 'h' | 'd'
    ];
    return value * unitMs;
  }
}
