import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Ro‘yxatdan o‘tish" };

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main className="narrow-page">
        <p className="eyebrow">Talaba+ hamjamiyati</p>
        <h1 className="page-title">Hisob yarating</h1>
        <p className="page-intro">Profilingiz orqali o‘qish jarayoni va sertifikatlaringizni ko‘rsating.</p>
        <AuthForm mode="register" />
        <Link className="back-link" href="/">← Bosh sahifaga qaytish</Link>
      </main>
    </>
  );
}
