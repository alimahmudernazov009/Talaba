import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { NewsStatus, Prisma } from '@prisma/client';
import sanitizeHtml from 'sanitize-html';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  async listPublished() {
    const records = await this.prisma.news.findMany({
      where: { status: NewsStatus.PUBLISHED },
      select: { title: true, slug: true, excerpt: true, publishAt: true, createdAt: true },
      orderBy: [{ publishAt: 'desc' }, { createdAt: 'desc' }],
    });
    return records.map(({ createdAt, ...news }) => ({
      ...news,
      publishAt: news.publishAt ?? createdAt,
    }));
  }

  async getPublished(slug: string) {
    const news = await this.prisma.news.findFirst({
      where: { slug, status: NewsStatus.PUBLISHED },
      select: { title: true, slug: true, excerpt: true, content: true, coverUrl: true, publishAt: true, createdAt: true },
    });
    if (!news) throw new NotFoundException('Yangilik topilmadi');
    return { ...news, publishAt: news.publishAt ?? news.createdAt };
  }

  listAdmin() {
    return this.prisma.news.findMany({
      select: { id: true, title: true, slug: true, excerpt: true, status: true, publishAt: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async create(dto: CreateNewsDto, actorId: string, ip?: string) {
    const status = dto.status ?? NewsStatus.DRAFT;
    const publishAt = this.resolvePublishAt(status, dto.publishAt);
    const slug = this.uniqueSlug(dto.slug ?? dto.title);
    return this.prisma.$transaction(async (transaction) => {
      const news = await transaction.news.create({
        data: {
          title: dto.title.trim(),
          slug,
          excerpt: dto.excerpt.trim(),
          content: this.sanitizeContent(dto.content),
          coverUrl: dto.coverUrl?.trim() || null,
          status,
          publishAt,
          authorId: actorId,
        },
      });
      await transaction.auditLog.create({
        data: {
          actorId,
          action: 'NEWS_CREATED',
          entity: 'News',
          entityId: news.id,
          ip,
          metadata: { status: news.status, slug: news.slug },
        },
      });
      return news;
    });
  }

  async update(id: string, dto: UpdateNewsDto, actorId: string, ip?: string) {
    const current = await this.prisma.news.findUnique({ where: { id } });
    if (!current) throw new NotFoundException('Yangilik topilmadi');
    const status = dto.status ?? current.status;
    const data: Prisma.NewsUpdateInput = {
      ...(dto.title !== undefined ? { title: dto.title.trim() } : {}),
      ...(dto.slug !== undefined ? { slug: this.uniqueSlug(dto.slug) } : {}),
      ...(dto.excerpt !== undefined ? { excerpt: dto.excerpt.trim() } : {}),
      ...(dto.content !== undefined ? { content: this.sanitizeContent(dto.content) } : {}),
      ...(dto.coverUrl !== undefined ? { coverUrl: dto.coverUrl.trim() || null } : {}),
      ...(dto.status !== undefined ? { status } : {}),
      ...(dto.publishAt !== undefined || dto.status !== undefined
        ? { publishAt: this.resolvePublishAt(status, dto.publishAt ?? current.publishAt?.toISOString()) }
        : {}),
    };
    return this.prisma.$transaction(async (transaction) => {
      const news = await transaction.news.update({ where: { id }, data });
      await transaction.auditLog.create({
        data: {
          actorId,
          action: 'NEWS_UPDATED',
          entity: 'News',
          entityId: id,
          ip,
          metadata: { status: news.status, slug: news.slug },
        },
      });
      return news;
    });
  }

  async remove(id: string, actorId: string, ip?: string) {
    return this.prisma.$transaction(async (transaction) => {
      const news = await transaction.news.findUnique({ where: { id }, select: { id: true, title: true } });
      if (!news) throw new NotFoundException('Yangilik topilmadi');
      await transaction.news.delete({ where: { id } });
      await transaction.auditLog.create({
        data: {
          actorId,
          action: 'NEWS_DELETED',
          entity: 'News',
          entityId: id,
          ip,
          metadata: { title: news.title },
        },
      });
      return { id, deleted: true };
    });
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async publishScheduled(): Promise<void> {
    const now = new Date();
    const due = await this.prisma.news.findMany({
      where: { status: NewsStatus.SCHEDULED, publishAt: { lte: now } },
      select: { id: true },
    });
    if (due.length === 0) return;
    await this.prisma.$transaction(async (transaction) => {
      const updated = await transaction.news.updateMany({
        where: { id: { in: due.map((news) => news.id) }, status: NewsStatus.SCHEDULED, publishAt: { lte: now } },
        data: { status: NewsStatus.PUBLISHED },
      });
      if (updated.count === 0) return;
      await transaction.auditLog.createMany({
        data: due.map(({ id }) => ({
          action: 'NEWS_PUBLISHED_SCHEDULED',
          entity: 'News',
          entityId: id,
          metadata: { publishedAt: now.toISOString() },
        })),
      });
    });
  }

  private resolvePublishAt(status: NewsStatus, value?: string | null): Date | null {
    if (status === NewsStatus.SCHEDULED && !value) {
      throw new BadRequestException('Rejalashtirilgan yangilik uchun nashr vaqtini kiriting');
    }
    if (status === NewsStatus.PUBLISHED) return value ? new Date(value) : new Date();
    return value ? new Date(value) : null;
  }

  private sanitizeContent(content: string): string {
    return sanitizeHtml(content, { allowedTags: [], allowedAttributes: {} }).trim();
  }

  private uniqueSlug(value: string): string {
    const base = value
      .trim()
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 180) || 'yangilik';
    return `${base}-${randomUUID().slice(0, 8)}`;
  }
}
