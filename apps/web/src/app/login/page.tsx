import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Kirish" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="narrow-page">
        <p className="eyebrow">Talaba+ hisobiga kirish</p>
        <h1 className="page-title">Xush kelibsiz</h1>
        <p className="page-intro">O‘qishni davom ettirish uchun hisobingizga kiring.</p>
        <AuthForm mode="login" />
        <Link className="back-link" href="/">← Bosh sahifaga qaytish</Link>
      </main>
    </>
  );
}
