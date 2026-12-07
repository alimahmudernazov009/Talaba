import Link from "next/link";
import { SearchSection } from "@/components/search-section";
import { SiteHeader } from "@/components/site-header";

const sections = [
  ["01", "DTM savollari", "O‘tgan yillar savollari fan va yil bo‘yicha, xatolar tahlili bilan.", "Tayyorgarlik", "/practice/dtm"],
  ["02", "Avtomobil imtihoni", "Biletlar bo‘yicha mashq va imtihon rejimi, xato savollarni takrorlash.", "Tayyorgarlik", "/practice/driving"],
  ["03", "IQ test", "Mantiqiy mashqlar. Ko‘ngilochar mashq, ilmiy test emas.", "Tayyorgarlik", "/practice/iq"],
  ["04", "Mustaqil ish yordamchisi", "Reja, tuzilma, manbalar va iqtibos formati. Tayyor ish berilmaydi.", "Akademik", "/study-helper"],
  ["05", "Frontend", "Veb-interfeys asoslari, amaliy topshiriqlar va yakuniy test.", "Kurs", "/courses/frontend"],
  ["06", "Backend", "Server, ma’lumotlar bazasi va API yaratish asoslari.", "Kurs", "/courses/backend"],
  ["07", "Sun’iy intellekt", "Asosiy tushunchalar va amaliy qo‘llanilishi.", "Kurs", "/courses/artificial-intelligence"],
  ["08", "Kiber xavfsizlik", "Foydalanuvchi va boshlovchi mutaxassis uchun xavfsizlik asoslari.", "Kurs", "/courses/cyber-security"],
  ["09", "Moliyaviy savodxonlik", "Byudjet, jamg‘arma, kredit va soliq asoslari.", "Kurs", "/courses/financial-literacy"],
] as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow">Talabalar uchun o‘quv va portfolio platformasi</p>
            <h1>O‘qing. Imtihon topshiring. Tekshiriladigan sertifikat oling.</h1>
            <p className="hero-description">
              Yo‘nalishni tanlang, darslarni o‘qing va yakuniy testni topshiring.
              Yuqori ball olsangiz, sertifikatingiz profilingizda ko‘rinadi va ish
              beruvchi uni havola orqali tekshira oladi.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/register">Boshlash <span aria-hidden="true">→</span></Link>
              <Link className="button button-secondary" href="#sections">Bo‘limlarni ko‘rish</Link>
            </div>
            <p className="form-note">Har bir kurs yakunida test. O‘tish bali: 70%.</p>
          </div>
          <div aria-label="Sertifikat namunasi" className="certificate-preview">
            <div className="certificate-inner">
              <div className="certificate-top"><span className="wordmark-mark">T</span><span>TALABA+</span></div>
              <p className="eyebrow">NAMUNA · TEKSHIRILADIGAN SERTIFIKAT</p>
              <h2>Yakuniy baholash</h2>
              <p className="certificate-caption">Quyidagi shaxs yo‘nalishni muvaffaqiyatli tamomladi</p>
              <p className="certificate-name">Talaba ismi</p>
              <div className="certificate-rule" />
              <div className="certificate-details">
                <span>Daraja<strong>A’lo</strong></span>
                <span>O‘tish bali<strong>90% va yuqori</strong></span>
              </div>
              <div className="certificate-footer"><span>TP — tekshirish mumkin</span><span className="certificate-code">TP-2026-••••••</span></div>
            </div>
          </div>
        </section>

        <section className="metrics-strip" aria-label="Platforma mezonlari">
          <div className="page-width metrics-grid">
            <div><strong>5</strong><span>kasbiy yo‘nalish</span></div>
            <div><strong>70%</strong><span>yakuniy testdan o‘tish bali</span></div>
            <div><strong>3</strong><span>sertifikat darajasi</span></div>
            <div><strong>24 soat</strong><span>qayta urinish oralig‘i</span></div>
          </div>
        </section>

        <SearchSection />

        <section className="section page-width" id="sections">
          <div className="section-heading">
            <div><p className="eyebrow">Ta’lim va tayyorgarlik</p><h2>Bo‘limlar</h2></div>
            <p>Imtihonga tayyorgarlik, akademik yordam va kasbiy ko‘nikmalar bitta hisob ostida.</p>
          </div>
          <div className="section-table" role="table" aria-label="Ta’lim bo‘limlari">
            <div className="section-row section-row-head" role="row">
              <span role="columnheader">№</span><span role="columnheader">Bo‘lim</span><span role="columnheader">Tavsif</span><span role="columnheader">Turi</span><span aria-hidden="true" />
            </div>
            {sections.map(([number, title, description, type, href]) => (
              <Link className="section-row" href={href} key={number} role="row">
                <span className="row-number" role="cell">{number}</span>
                <strong role="cell">{title}</strong>
                <span className="row-description" role="cell">{description}</span>
                <span role="cell"><span className="tag">{type}</span></span>
                <span aria-hidden="true" className="row-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="how-section">
          <div className="page-width section">
            <div className="section-heading">
              <div><p className="eyebrow">Oddiy va tekshiriladigan</p><h2>Qanday ishlaydi</h2></div>
              <p>Bilimni o‘rganishdan uni tasdiqlashgacha bo‘lgan yo‘l.</p>
            </div>
            <div className="steps-grid">
              {[
                ["01", "Yo‘nalishni tanlang", "Ro‘yxatdan o‘ting va o‘zingizga kerakli kursni oching."],
                ["02", "Darslarni o‘qing", "Qisqa darslar va topshiriqlar. O‘qish faolligi profilingizda qayd etiladi."],
                ["03", "Yakuniy test", "Savollar aralashtiriladi. Qayta urinish 24 soatdan keyin."],
                ["04", "Sertifikat va profil", "Sertifikatingiz ochiq profilda ko‘rinadi va noyob raqam bilan tekshiriladi."],
              ].map(([n, title, copy]) => <article className="step-card" key={n}><span className="step-number">{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
            <div className="levels-row">
              <span className="eyebrow">Sertifikat darajalari</span>
              <div><strong>O‘tdi</strong><span>70–79%</span></div>
              <div><strong>Yaxshi</strong><span>80–89%</span></div>
              <div><strong>A’lo</strong><span>90–100%</span></div>
            </div>
          </div>
        </section>

        <section className="section page-width" id="news">
          <div className="section-heading">
            <div><p className="eyebrow">Platformadan</p><h2>Yangiliklar</h2></div>
            <p>Yangiliklar API orqali yuklanadi; xizmat ulanmaganda namunaviy xabar ko‘rsatilmaydi.</p>
          </div>
          <NewsList />
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <Link className="wordmark" href="/"><span className="wordmark-mark">T</span><span>Talaba<span className="wordmark-plus">+</span></span></Link>
          <p>IQ testi — ko‘ngilochar mashq, ilmiy tasdiqlangan test emas.</p>
          <span>© {new Date().getFullYear()} Talaba+</span>
        </div>
      </footer>
    </>
  );
}

async function NewsList() {
  const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let items: Array<{ title: string; slug: string; excerpt: string; publishAt: string }>;
  try {
    const response = await fetch(`${api}/news`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Yangiliklar so‘rovi bajarilmadi (${response.status})`);
    const result = await response.json() as { items?: Array<{ title: string; slug: string; excerpt: string; publishAt: string }> } | Array<{ title: string; slug: string; excerpt: string; publishAt: string }>;
    items = Array.isArray(result) ? result : result.items ?? [];
  } catch {
    return <p className="error-state" role="status">Yangiliklarni yuklab bo‘lmadi. API xizmati ishga tushganini tekshiring.</p>;
  }
  if (!items.length) return <p className="empty-state">Hozircha nashr etilgan yangiliklar yo‘q.</p>;
  return <div className="news-grid">{items.slice(0, 3).map((item) => <article className="news-card" key={item.slug}><p className="eyebrow">{new Date(item.publishAt).toLocaleDateString("uz-UZ")}</p><h3>{item.title}</h3><p>{item.excerpt}</p></article>)}</div>;
}
