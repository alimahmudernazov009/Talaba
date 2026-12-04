"use client";

import { FormEvent, useState } from "react";

type Outline = { title: string; sections: string[]; citation: string };

export function StudyHelper() {
  const [outline, setOutline] = useState<Outline | null>(null);

  function createOutline(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const topic = String(form.get("topic") ?? "").trim();
    const discipline = String(form.get("discipline") ?? "").trim();
    const citationStyle = String(form.get("citationStyle") ?? "GOST");
    const title = `${topic} mavzusini ${discipline} doirasida o‘rganish`;
    const sections = [
      `Kirish: mavzuning dolzarbligi, maqsad va vazifalar — ${topic} bo‘yicha muammo va tadqiqot chegarasini o‘zingiz belgilang.`,
      "1-bob. Nazariy asoslar: asosiy atamalar, ilmiy qarashlar va mavjud manbalar tahlili.",
      "2-bob. Tahlil va metodika: tanlangan usul, ma’lumot manbasi va kuzatuv natijalari.",
      "3-bob. Muhokama va takliflar: dalillarga asoslangan xulosalar va amaliy tavsiyalar.",
      "Xulosa: maqsad va vazifalar bo‘yicha qisqa natijalar.",
      "Foydalanilgan manbalar: faqat o‘qib tekshirgan manbalaringizni kiriting.",
    ];
    const citation = citationStyle === "APA"
      ? "APA 7: Muallif, A. A. (Yil). Asar nomi. Nashriyot yoki jurnal nomi, jild(son), sahifalar. DOI/URL"
      : "GOST: Muallif familiyasi, ismi-sharifi. Asar nomi. — Nashr joyi: Nashriyot, yil. — sahifalar.";
    setOutline({ title, sections, citation });
  }

  return (
    <div className="helper-layout">
      <form className="form-stack helper-form" onSubmit={createOutline}>
        <label className="field"><span>Mavzu</span><input maxLength={160} minLength={5} name="topic" placeholder="Masalan: Talabalar orasida raqamli savodxonlik" required /></label>
        <label className="field"><span>Fan yoki yo‘nalish</span><input maxLength={100} name="discipline" placeholder="Masalan: Ta’lim texnologiyalari" required /></label>
        <label className="field"><span>Iqtibos formati</span><select defaultValue="GOST" name="citationStyle"><option>GOST</option><option>APA</option></select></label>
        <button className="button button-primary" type="submit">Reja tuzish</button>
        <p className="form-note">Vosita reja va tuzilma beradi, tayyor ish yozmaydi va manbalarni o‘zi o‘ylab topmaydi.</p>
      </form>
      {outline && <section aria-live="polite" className="outline-result">
        <p className="eyebrow">ISHCHI REJA · O‘ZINGIZ TO‘LDIRING</p>
        <h2>{outline.title}</h2>
        <ol>{outline.sections.map((section) => <li key={section}>{section}</li>)}</ol>
        <div className="citation-example"><h3>Iqtibos uchun namuna</h3><p>{outline.citation}</p></div>
        <p className="form-note">Har bir fikr va manbani mustaqil tekshiring. Ushbu reja topshirishga tayyor akademik ish emas.</p>
      </section>}
    </div>
  );
}
