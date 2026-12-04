import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

type Certificate = { code: string; fullName: string; courseTitle: string; level: string; score: number; issuedAt: string; status: "ACTIVE" | "REVOKED" };

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  return { title: `Sertifikat tekshiruvi ${code}` };
}

export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let result: Certificate | null = null;
  let error = "";
  try {
    const response = await fetch(`${base}/certificates/verify/${encodeURIComponent(code)}`, { cache: "no-store" });
    if (response.status === 404) error = "Bunday sertifikat topilmadi.";
    else if (!response.ok) error = "Sertifikat holatini tekshirib bo‘lmadi.";
    else result = await response.json() as Certificate;
  } catch {
    error = "Tekshiruv xizmati hozir ishlamayapti. Keyinroq urinib ko‘ring.";
  }
  return (
    <>
      <SiteHeader />
      <main className="narrow-page">
        <p className="eyebrow">Ochiq tekshiruv</p>
        <h1 className="page-title">Sertifikat</h1>
        {error ? <p className="error-state" role="status">{error}</p> : result ? <section className={`verify-card ${result.status === "REVOKED" ? "verify-revoked" : ""}`}>
          <p className="eyebrow">{result.status === "REVOKED" ? "BEKOR QILINGAN" : "AMALDAGI SERTIFIKAT"}</p>
          <h2>{result.fullName}</h2>
          <p>{result.courseTitle} kursini muvaffaqiyatli tamomladi.</p>
          <dl><dt>Daraja</dt><dd>{result.level}</dd><dt>Natija</dt><dd>{result.score}%</dd><dt>Berilgan sana</dt><dd>{new Date(result.issuedAt).toLocaleDateString("uz-UZ")}</dd><dt>Raqam</dt><dd>{result.code}</dd></dl>
        </section> : null}
        <Link className="back-link" href="/">← Bosh sahifaga qaytish</Link>
      </main>
    </>
  );
}
