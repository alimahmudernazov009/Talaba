import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const scopes: Record<string, { title: string; apiScope: string; description: string }> = {
  dtm: { title: "DTM savollari", apiScope: "DTM", description: "Fan va yil bo‘yicha mashq savollari." },
  driving: { title: "Avtomobil imtihoni", apiScope: "DRIVING", description: "Bilet bo‘yicha mashq va imtihon savollari." },
  iq: { title: "IQ mantiqiy mashqlar", apiScope: "IQ", description: "Ko‘ngilochar mantiqiy mashqlar, ilmiy test emas." },
};

export async function generateMetadata({ params }: { params: Promise<{ scope: string }> }): Promise<Metadata> {
  const { scope } = await params;
  return { title: scopes[scope]?.title ?? "Tayyorgarlik" };
}

export default async function PracticePage({ params }: { params: Promise<{ scope: string }> }) {
  const { scope } = await params;
  const section = scopes[scope];
  if (!section) return <><SiteHeader /><main className="narrow-page"><p className="error-state">Tayyorgarlik bo‘limi topilmadi.</p><Link className="back-link" href="/">← Bosh sahifaga qaytish</Link></main></>;
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let state = "";
  let questions = 0;
  try {
    const response = await fetch(`${base}/practice/questions?scope=${section.apiScope}`, { cache: "no-store" });
    if (!response.ok) throw new Error();
    const data = await response.json() as { items?: unknown[] } | unknown[];
    questions = Array.isArray(data) ? data.length : data.items?.length ?? 0;
    state = questions ? `${questions} ta savol mavjud. Test sessiyasini boshlash uchun hisobingizga kiring.` : "Bu bo‘limda hozircha savollar yo‘q.";
  } catch {
    state = "Savollar bazasini yuklab bo‘lmadi. API xizmati ishga tushganini tekshiring.";
  }
  return (
    <>
      <SiteHeader />
      <main className="narrow-page">
        <p className="eyebrow">Tayyorgarlik</p>
        <h1 className="page-title">{section.title}</h1>
        <p className="page-intro">{section.description}</p>
        {scope === "iq" && <p className="notice-box">IQ mashqlari faqat ko‘ngilochar mashqdir va ilmiy tasdiqlangan test hisoblanmaydi.</p>}
        <p className={questions ? "empty-state" : "error-state"} role="status">{state}</p>
        <Link className="button button-secondary" href="/login">Kirish</Link>
        <p><Link className="back-link" href="/">← Bosh sahifaga qaytish</Link></p>
      </main>
    </>
  );
}
