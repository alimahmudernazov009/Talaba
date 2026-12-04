"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="narrow-page"><p className="eyebrow">Xizmatda xatolik</p><h1 className="page-title">Sahifani yuklab bo‘lmadi</h1><p className="page-intro">Xatolik qayd etildi. Birozdan so‘ng qayta urinib ko‘ring.</p><button className="button button-primary" onClick={reset} type="button">Qayta urinish</button></main>;
}
