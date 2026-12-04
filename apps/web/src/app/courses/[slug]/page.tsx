import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalTest } from "@/components/final-test";
import { SiteHeader } from "@/components/site-header";

type Lesson = { id: string; title: string; content?: string; durationMin?: number; order?: number };
type Course = { id: string; slug: string; title: string; description: string; test?: { id: string; durationMin?: number }; finalTest?: { id: string; durationMin?: number }; modules?: Array<{ title: string; lessons: Lesson[] }> };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replaceAll("-", " ") };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let response: Response;
  try {
    response = await fetch(`${base}/courses/${encodeURIComponent(slug)}`, { cache: "no-store" });
  } catch {
    return <><SiteHeader /><main className="narrow-page"><p className="error-state" role="status">Kurs ma’lumotini yuklab bo‘lmadi. API xizmati ishga tushganini tekshiring.</p><Link className="back-link" href="/courses">← Kurslarga qaytish</Link></main></>;
  }
  if (response.status === 404) notFound();
  if (!response.ok) return <><SiteHeader /><main className="narrow-page"><p className="error-state" role="status">Kurs ma’lumotini olib bo‘lmadi (HTTP {response.status}).</p><Link className="back-link" href="/courses">← Kurslarga qaytish</Link></main></>;
  const course = await response.json() as Course;

  return (
    <>
      <SiteHeader />
      <main className="page-width section">
        <Link className="back-link" href="/courses">← Barcha kurslar</Link>
        <p className="eyebrow">KURS DASTURI</p>
        <h1 className="page-title">{course.title}</h1>
        <p className="page-intro">{course.description}</p>
        <div className="lesson-list">
          {(course.modules ?? []).map((module) => <section key={module.title}>
            <h2>{module.title}</h2>
            {module.lessons.map((lesson, index) => <details className="lesson-card" key={lesson.id} open={index === 0}>
              <summary className="lesson-row"><span>{lesson.title}</span><span>{lesson.durationMin ?? "—"} daqiqa</span></summary>
              {lesson.content && <p className="lesson-content">{lesson.content.replace(/^# .+\r?\n\r?\n/, "").replace(/`([^`]+)`/g, "$1")}</p>}
            </details>)}
          </section>)}
        </div>
        <div className="course-actions"><p>Yakuniy testdan o‘tish bali: <strong>70%</strong>. Qayta urinish 24 soatdan keyin.</p></div>
        {(course.finalTest ?? course.test) ? <FinalTest durationMin={(course.finalTest ?? course.test)?.durationMin} testId={(course.finalTest ?? course.test)!.id} /> : <p className="empty-state">Bu kurs uchun yakuniy test hozircha mavjud emas.</p>}
      </main>
    </>
  );
}
