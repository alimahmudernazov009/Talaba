import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Talaba+ — O‘qing. Imtihon topshiring. Sertifikat oling.",
    template: "%s | Talaba+",
  },
  description:
    "Talabalar uchun o‘quv, imtihonga tayyorgarlik va portfolio platformasi.",
  openGraph: {
    title: "Talaba+",
    description: "O‘qing. Imtihon topshiring. Tekshiriladigan sertifikat oling.",
    type: "website",
    locale: "uz_UZ",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="uz-Latn">
      <body>{children}</body>
    </html>
  );
}
