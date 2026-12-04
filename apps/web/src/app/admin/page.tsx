"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { apiBase } from "@/lib/api";

type Dashboard = { activeUsers?: number; certificates?: number; publishedNews?: number; registrations?: number };
const sections = ["Boshqaruv paneli", "Yangiliklar", "Foydalanuvchilar", "Kurslar", "Savollar bazasi", "Testlar", "Sertifikatlar", "DTM / Avtomobil / IQ", "Audit jurnali", "Sozlamalar"];

export default function AdminPage() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [message, setMessage] = useState("Boshqaruv ma’lumotlari yuklanmoqda…");
  useEffect(() => {
    let active = true;
    fetch(`${apiBase}/admin/dashboard`, { credentials: "include", cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401 || response.status === 403) throw new Error("Admin ruxsati talab qilinadi. Tegishli hisob bilan kiring.");
        if (!response.ok) throw new Error("Boshqaruv ma’lumotlarini yuklab bo‘lmadi.");
        return response.json() as Promise<Dashboard>;
      })
      .then((data) => { if (active) { setDashboard(data); setMessage(""); } })
      .catch((error: unknown) => { if (active) setMessage(error instanceof Error ? error.message : "Server bilan bog‘lanib bo‘lmadi."); });
    return () => { active = false; };
  }, []);

  return (
    <>
      <SiteHeader />
      <main className="page-width admin-layout">
        <aside className="admin-sidebar">
          <p className="eyebrow">Talaba+ boshqaruvi</p>
          <p className="admin-role">Admin ruxsati tekshiriladi serverda</p>
          <nav aria-label="Admin menyu">{sections.map((section) => <a href={`#${section.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} key={section}>{section}</a>)}</nav>
          <Link className="back-link" href="/">← Saytga qaytish</Link>
        </aside>
        <section className="admin-main">
          <p className="eyebrow" id="boshqaruv-paneli">BOSHQARUV PANELI</p>
          <h1 className="page-title">Platforma ko‘rsatkichlari</h1>
          {message && <p className="error-state" role="status">{message}</p>}
          {dashboard && <div className="admin-metrics">
            <AdminMetric label="Faol foydalanuvchilar" value={dashboard.activeUsers} />
            <AdminMetric label="Berilgan sertifikatlar" value={dashboard.certificates} />
            <AdminMetric label="Nashr etilgan yangiliklar" value={dashboard.publishedNews} />
            <AdminMetric label="Ro‘yxatdan o‘tishlar" value={dashboard.registrations} />
          </div>}
          {dashboard && <>
          <section className="admin-section" id="yangiliklar"><div className="subsection-title"><h2>Yangiliklar</h2><button className="button button-secondary" disabled type="button">Yangi yangilik</button></div><p className="empty-state">Yangiliklarni boshqarish API moduliga ulanishi kerak.</p></section>
          <section className="admin-section" id="foydalanuvchilar"><div className="subsection-title"><h2>Foydalanuvchilar</h2></div><p className="empty-state">Foydalanuvchi qidiruvi va holat boshqaruvi faqat vakolatli API endpointlari bilan ishlaydi.</p></section>
          <section className="admin-section" id="savollar-bazasi"><div className="subsection-title"><h2>Savollar bazasi</h2></div><p className="empty-state">Savollarni CSV orqali yuklash server validatsiyasi bilan ulanadi.</p></section>
          <section className="admin-section" id="kurslar"><div className="subsection-title"><h2>Kurslar</h2></div><p className="empty-state">Kurs boshqaruvi API moduli tayyor bo‘lgach ochiladi.</p></section>
          <section className="admin-section" id="testlar"><div className="subsection-title"><h2>Testlar</h2></div><p className="empty-state">Test sozlamalari serverdagi ruxsatli amallar bilan boshqariladi.</p></section>
          <section className="admin-section" id="sertifikatlar"><div className="subsection-title"><h2>Sertifikatlar</h2></div><p className="empty-state">Sertifikatlarni bekor qilish va qo‘lda berish API orqali amalga oshiriladi.</p></section>
          <section className="admin-section" id="dtm-avtomobil-iq"><div className="subsection-title"><h2>DTM / Avtomobil / IQ</h2></div><p className="empty-state">Savollarni boshqarish bo‘limi hali ulanmagan.</p></section>
          <section className="admin-section" id="audit-jurnali"><div className="subsection-title"><h2>Audit jurnali</h2></div><p className="empty-state">Audit yozuvlari serverdan olinadi; mijoz tomondan audit yozuvi yaratilmaydi.</p></section>
          <section className="admin-section" id="sozlamalar"><div className="subsection-title"><h2>Sozlamalar</h2></div><p className="empty-state">Tizim sozlamalari API orqali boshqariladi.</p></section>
          </>}
        </section>
      </main>
    </>
  );
}

function AdminMetric({ label, value }: { label: string; value?: number }) {
  return <div className="admin-metric"><strong>{value ?? "—"}</strong><span>{label}</span></div>;
}
