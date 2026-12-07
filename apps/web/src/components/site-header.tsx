import Link from "next/link";

const navigation = [
  ["Bo‘limlar", "/#sections"],
  ["Kurslar", "/courses"],
  ["Yangiliklar", "/#news"],
  ["Profil", "/profile"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="Talaba+ bosh sahifa" className="wordmark" href="/">
          <span className="wordmark-mark">T</span>
          <span>Talaba<span className="wordmark-plus">+</span></span>
        </Link>
        <nav aria-label="Asosiy navigatsiya" className="desktop-nav">
          {navigation.map(([label, href]) => (
            <Link href={href} key={label}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="text-link" href="/login">Kirish</Link>
          <Link className="button button-primary button-small" href="/register">Ro‘yxatdan o‘tish</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Navigatsiyani ochish">Menyu</summary>
          <nav aria-label="Mobil navigatsiya">
            {navigation.map(([label, href]) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
            <Link href="/login">Kirish</Link>
            <Link href="/register">Ro‘yxatdan o‘tish</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
