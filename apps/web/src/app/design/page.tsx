import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

export default function DesignPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <>
      <SiteHeader />
      <main className="page-width section">
        <p className="eyebrow">Faqat ishlab chiqish muhiti</p><h1 className="page-title">Dizayn tizimi</h1>
        <section className="design-samples"><h2>Tugmalar</h2><button className="button button-primary">Asosiy amal</button><button className="button button-secondary">Ikkinchi amal</button></section>
        <section className="design-samples"><h2>Formalar</h2><label className="field"><span>Matn maydoni</span><input placeholder="Qiymat kiriting" /></label><label className="field"><span>Tanlash</span><select defaultValue=""><option disabled value="">Variantni tanlang</option><option>Variant A</option></select></label><label className="checkbox-field"><input type="checkbox" /> Tasdiqlash</label></section>
        <section className="design-samples"><h2>Jadval va badge</h2><span className="tag">Namuna badge</span><div className="lesson-row"><span>Jadval qatori</span><span>Qiymat</span></div></section>
        <section className="design-samples"><h2>Karta va tablar</h2><article className="design-card"><p className="eyebrow">KARTA</p><strong>Komponent namunasi</strong><p>Oq fon va bir pikselli chegara.</p></article><div aria-label="Tab namunasi" role="tablist"><button aria-selected="true" className="tab-sample" role="tab" type="button">Umumiy</button><button aria-selected="false" className="tab-sample" role="tab" type="button">Tafsilotlar</button></div></section>
        <section className="design-samples"><h2>Jadval va modal</h2><table className="design-table"><thead><tr><th>Bo‘lim</th><th>Holat</th></tr></thead><tbody><tr><td>Kurslar</td><td>Ochiq</td></tr><tr><td>Sertifikatlar</td><td>Tekshiriladi</td></tr></tbody></table><div aria-label="Modal namunasi" className="modal-preview"><h3>Amalni tasdiqlash</h3><p>Modal oyna namunasi, fon va chegarasi bir pikselli.</p><div><button className="button button-secondary" type="button">Bekor qilish</button><button className="button button-primary" type="button">Tasdiqlash</button></div></div></section>
        <section className="design-samples"><h2>Holatlar</h2><p className="empty-state">Bo‘sh holat</p><p className="error-state">Xato haqida xabar</p></section>
      </main>
    </>
  );
}
