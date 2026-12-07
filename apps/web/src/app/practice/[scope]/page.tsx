import type { Metadata } from "next";
import Link from "next/link";
import { PracticeQuiz } from "@/components/practice-quiz";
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
  return (
    <>
      <SiteHeader />
      <main className="narrow-page">
        <p className="eyebrow">Tayyorgarlik</p>
        <h1 className="page-title">{section.title}</h1>
        <p className="page-intro">{section.description}</p>
        {scope === "iq" && <p className="notice-box">IQ mashqlari faqat ko‘ngilochar mashqdir va ilmiy tasdiqlangan test hisoblanmaydi.</p>}
        <PracticeQuiz key={section.apiScope} scope={section.apiScope} />
        <p><Link className="back-link" href="/">← Bosh sahifaga qaytish</Link></p>
      </main>
    </>
  );
}
