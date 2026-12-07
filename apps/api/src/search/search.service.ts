import { Injectable } from '@nestjs/common';
import { CourseStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async searchCourses(query: string) {
    const contains = { contains: query, mode: Prisma.QueryMode.insensitive };
    const matchingLessons = {
      OR: [{ title: contains }, { content: contains }],
    } satisfies Prisma.LessonWhereInput;
    const courses = await this.prisma.course.findMany({
      where: {
        status: CourseStatus.PUBLISHED,
        OR: [
          { title: contains },
          { description: contains },
          { category: contains },
          { modules: { some: { lessons: { some: matchingLessons } } } },
        ],
      },
      select: {
        slug: true,
        title: true,
        description: true,
        category: true,
        modules: {
          select: {
            lessons: {
              where: matchingLessons,
              select: { title: true },
              take: 3,
            },
          },
        },
      },
      orderBy: { title: 'asc' },
      take: 10,
    });

    return {
      query,
      results: courses.map((course) => {
        const lessonTitles = course.modules.flatMap((module) =>
          module.lessons.map((lesson) => lesson.title),
        );
        return {
          type: 'course' as const,
          title: course.title,
          description: lessonTitles.length
            ? `Mos darslar: ${lessonTitles.join(', ')}`
            : course.description,
          category: course.category,
          href: `/courses/${course.slug}`,
        };
      }),
    };
  }
}
