import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CourseStatus, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.course.findMany({
      where: { status: CourseStatus.PUBLISHED },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        category: true,
        status: true,
        createdAt: true,
        _count: { select: { modules: true, tests: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async get(slug: string) {
    const course = await this.prisma.course.findFirst({
      where: { slug, status: CourseStatus.PUBLISHED },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        tests: {
          orderBy: { title: 'asc' },
          select: { id: true, title: true, durationMin: true },
        },
        modules: {
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            title: true,
            lessons: {
              orderBy: { sortOrder: 'asc' },
              select: {
                id: true,
                title: true,
                content: true,
                sortOrder: true,
                durationMin: true,
              },
            },
          },
        },
      },
    });
    if (!course) throw new NotFoundException('Kurs topilmadi');
    const { tests, ...courseData } = course;
    const finalTest = tests[0];
    return {
      ...courseData,
      modules: course.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          content: lesson.content,
          durationMin: lesson.durationMin,
          order: lesson.sortOrder,
        })),
      })),
      ...(finalTest ? { finalTest } : {}),
    };
  }

  async updateProgress(userId: string, courseId: string, lessonId: string, completed: boolean) {
    const lesson = await this.prisma.lesson.findFirst({
      where: {
        id: lessonId,
        module: { courseId, course: { status: CourseStatus.PUBLISHED } },
      },
      select: { id: true },
    });
    if (!lesson) throw new NotFoundException('Kurs yoki dars topilmadi');

    return this.prisma.$transaction(async (transaction) => {
      const current = await transaction.userProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId } },
        select: { completedAt: true },
      });
      const completedAt = completed ? new Date() : null;
      const progress = await transaction.userProgress.upsert({
        where: { userId_lessonId: { userId, lessonId } },
        create: { userId, lessonId, courseId, completedAt },
        update: { completedAt },
        select: { lessonId: true, completedAt: true, updatedAt: true },
      });
      if (completed && !current?.completedAt) {
        await transaction.activityLog.create({
          data: {
            userId,
            date: completedAt!,
            type: 'LESSON_COMPLETED',
            points: 1,
            action: 'LESSON_COMPLETED',
            metadata: { courseId, lessonId },
          },
        });
      }
      return progress;
    });
  }

  create(title: string, description: string, creatorId: string, category?: string) {
    const slugBase = title
      .trim()
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'kurs';
    return this.prisma.course.create({
      data: {
        slug: `${slugBase}-${randomUUID().slice(0, 8)}`,
        title: title.trim(),
        description: description.trim(),
        creatorId,
        category,
      },
      select: { id: true, slug: true, title: true, description: true, status: true },
    });
  }

  async publish(courseId: string, userId: string, role: UserRole) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, creatorId: true },
    });
    if (!course) throw new NotFoundException('Kurs topilmadi');
    if (role !== UserRole.SUPER_ADMIN && course.creatorId !== userId) {
      throw new ForbiddenException('Faqat kurs muallifi yoki administrator nashr qilishi mumkin');
    }
    return this.prisma.course.update({
      where: { id: courseId },
      data: { status: CourseStatus.PUBLISHED },
      select: { id: true, slug: true, title: true, status: true },
    });
  }
}
