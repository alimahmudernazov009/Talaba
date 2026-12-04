import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return <><SiteHeader /><main className="narrow-page"><p className="eyebrow">404 · Sahifa topilmadi</p><h1 className="page-title">Bu manzil mavjud emas</h1><p className="page-intro">Havola noto‘g‘ri bo‘lishi yoki sahifa ko‘chirilgan bo‘lishi mumkin.</p><Link className="button button-primary" href="/">Bosh sahifaga qaytish</Link></main></>;
}
