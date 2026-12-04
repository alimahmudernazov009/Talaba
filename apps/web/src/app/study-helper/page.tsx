import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { StudyHelper } from "@/components/study-helper";

export const metadata: Metadata = { title: "Mustaqil ish yordamchisi" };

export default function StudyHelperPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-width section">
        <p className="eyebrow">Akademik yordam</p>
        <h1 className="page-title">Mustaqil ish rejalashtirgichi</h1>
        <p className="page-intro">Mavzu bo‘yicha ishchi reja va iqtibos andozasini tuzing. Tayyor ish yoki uydirma manbalar berilmaydi.</p>
        <StudyHelper />
      </main>
    </>
  );
}
