import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Kurslar" };

type Course = { id: string; slug: string; title: string; description: string; category?: string; status?: string; _count?: { modules: number; tests: number } };

export default async function CoursesPage() {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let courses: Course[] = [];
  let error = "";
  try {
    const response = await fetch(`${base}/courses`, { cache: "no-store" });
    if (!response.ok) throw new Error("Kurslarni yuklab bo‘lmadi.");
    const data = await response.json() as Course[] | { items?: Course[] };
    courses = Array.isArray(data) ? data : data.items ?? [];
  } catch {
    error = "Kurslar hozir yuklanmadi. API xizmati ishga tushganini tekshiring.";
  }

  return (
    <>
      <SiteHeader />
      <main className="page-width section">
        <p className="eyebrow">Kasbiy ko‘nikmalar</p>
        <h1 className="page-title">Kurslar</h1>
        <p className="page-intro">Har bir yo‘nalish darslar, amaliy topshiriqlar va yakuniy testdan iborat.</p>
        {error ? <p className="error-state" role="status">{error}</p> : courses.length ? (
          <div className="course-grid">
            {courses.map((course) => <Link className="course-card" href={`/courses/${course.slug}`} key={course.id}>
              <span className="eyebrow">{course.category ?? "KASBIY TA’LIM"}</span>
              <h2>{course.title}</h2><p>{course.description}</p>
              <span className="course-meta">{course._count?.modules ?? 0} modul · {course._count?.tests ?? 0} yakuniy test</span>
              <span className="card-link">Kursni ko‘rish →</span>
            </Link>)}
          </div>
        ) : <p className="empty-state">Hozircha nashr etilgan kurslar yo‘q.</p>}
      </main>
    </>
  );
}
