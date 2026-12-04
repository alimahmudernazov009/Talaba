import type { Metadata } from "next";
import Link from "next/link";
import { CopyProfileLink } from "@/components/copy-profile-link";
import { SiteHeader } from "@/components/site-header";

type Activity = { date: string; count?: number; points?: number };
type Certificate = { code: string; courseTitle?: string; course?: { title: string }; level: string; score?: number; issuedAt: string };
type Badge = { id: string; name: string; description?: string };
type ProfileData = {
  username: string;
  fullName?: string;
  bio?: string;
  university?: string;
  faculty?: string;
  city?: string;
  githubUrl?: string;
  telegramUrl?: string;
  followerCount?: number;
  followingCount?: number;
  profile?: ProfileData;
  activity?: Activity[];
  certificates?: Certificate[];
  badges?: Badge[];
};

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const { username } = await params;
  return { title: `@${username} profili` };
}

export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
  let profile: ProfileData | null = null;
  let error = "";
  let activity: Activity[] = [];
  let certificates: Certificate[] = [];
  let badges: Badge[] = [];
  try {
    const response = await fetch(`${base}/users/${encodeURIComponent(username)}`, { cache: "no-store" });
    if (response.status === 404) error = "Ommaviy profil topilmadi yoki yopiq.";
    else if (!response.ok) error = "Profil ma’lumotlarini yuklab bo‘lmadi.";
    else {
      const data = await response.json() as ProfileData;
      profile = data.profile ?? data;
      const [activityResult, certificateResult, badgeResult] = await Promise.allSettled([
        fetch(`${base}/users/${encodeURIComponent(username)}/activity`, { cache: "no-store" }).then((res) => res.ok ? res.json() as Promise<Activity[]> : []),
        fetch(`${base}/users/${encodeURIComponent(username)}/certificates`, { cache: "no-store" }).then((res) => res.ok ? res.json() as Promise<Certificate[]> : []),
        fetch(`${base}/users/${encodeURIComponent(username)}/badges`, { cache: "no-store" }).then((res) => res.ok ? res.json() as Promise<Badge[]> : []),
      ]);
      if (activityResult.status === "fulfilled") activity = activityResult.value;
      if (certificateResult.status === "fulfilled") certificates = certificateResult.value;
      if (badgeResult.status === "fulfilled") badges = badgeResult.value;
    }
  } catch {
    error = "Profil xizmati hozir ishlamayapti. Keyinroq urinib ko‘ring.";
  }

  return (
    <>
      <SiteHeader />
      <main className="page-width profile-page">
        <p className="eyebrow">Talaba+ / u / {username}</p>
        {error ? <p className="error-state" role="status">{error}</p> : profile ? <>
          <div className="profile-layout">
            <aside className="profile-sidebar">
              <div aria-hidden="true" className="avatar-square">{(profile.fullName ?? username).slice(0, 1).toLocaleUpperCase()}</div>
              <h1>{profile.fullName ?? profile.username}</h1>
              <p className="profile-handle">@{profile.username}</p>
              {profile.bio && <p className="profile-bio">{profile.bio}</p>}
              <div className="profile-actions"><button className="button button-primary" type="button" disabled title="Kuzatish API endpointi ulanmagan">Kuzatish</button><CopyProfileLink /></div>
              <p className="follow-count"><strong>{profile.followerCount ?? 0}</strong> kuzatuvchi <span>·</span> <strong>{profile.followingCount ?? 0}</strong> kuzatilmoqda</p>
              <dl className="profile-facts">
                {profile.university && <><dt>Universitet</dt><dd>{profile.university}</dd></>}
                {profile.faculty && <><dt>Fakultet</dt><dd>{profile.faculty}</dd></>}
                {profile.city && <><dt>Shahar</dt><dd>{profile.city}</dd></>}
                {profile.githubUrl && <><dt>GitHub</dt><dd><a href={profile.githubUrl} rel="noreferrer" target="_blank">{profile.githubUrl}</a></dd></>}
                {profile.telegramUrl && <><dt>Telegram</dt><dd><a href={profile.telegramUrl} rel="noreferrer" target="_blank">{profile.telegramUrl}</a></dd></>}
              </dl>
            </aside>
            <div className="profile-content">
              <nav aria-label="Profil bo‘limlari" className="profile-tabs">
                <a href="#overview">Umumiy ko‘rinish</a><a href="#certificates">Sertifikatlar</a><a href="#projects">Loyihalar</a><a href="#activity">Faollik</a>
              </nav>
              <section className="profile-stats" id="overview">
                <Stat label="Sertifikatlar" value={String(certificates.length)} />
                <Stat label="Faol kunlar" value={String(activity.filter((day) => (day.count ?? day.points ?? 0) > 0).length)} />
                <Stat label="Nishonlar" value={String(badges.length)} />
                <Stat label="Faollik" value={String(activity.reduce((sum, day) => sum + (day.count ?? day.points ?? 0), 0))} />
              </section>
              <section className="profile-section" id="certificates">
                <div className="subsection-title"><h2>Sertifikatlar</h2><span>{certificates.length}</span></div>
                {certificates.length ? <div className="certificate-list">{certificates.map((certificate) => <Link className="certificate-row" href={`/verify/${certificate.code}`} key={certificate.code}>
                  <span><strong>{certificate.courseTitle ?? certificate.course?.title ?? "Kurs sertifikati"}</strong><small>{certificate.code}</small></span>
                  <span className="certificate-grade">{certificate.level}{certificate.score != null ? ` · ${certificate.score}%` : ""}</span>
                  <span>{new Date(certificate.issuedAt).toLocaleDateString("uz-UZ")}</span>
                </Link>)}</div> : <p className="empty-state">Hozircha ochiq sertifikat yo‘q.</p>}
              </section>
              <section className="profile-section" id="projects">
                <div className="subsection-title"><h2>Loyihalar</h2></div>
                <p className="empty-state">Ommaviy loyihalar hali qo‘shilmagan.</p>
              </section>
              <section className="profile-section" id="badges">
                <div className="subsection-title"><h2>Nishonlar</h2><span>{badges.length}</span></div>
                {badges.length ? <div className="badge-grid">{badges.map((badge) => <article className="badge-card" key={badge.id}><strong>{badge.name}</strong>{badge.description && <span>{badge.description}</span>}</article>)}</div> : <p className="empty-state">Nishonlar hali berilmagan.</p>}
              </section>
              <section className="profile-section" id="activity">
                <div className="subsection-title"><h2>Faollik xaritasi</h2><span>Oxirgi 365 kun</span></div>
                <ActivityGrid activity={activity} />
                <p className="heatmap-caption"><span>Kam</span>{[0, 1, 2, 3, 4].map((level) => <i aria-hidden="true" className={`heat-${level}`} key={level} />)}<span>Ko‘p</span></p>
              </section>
            </div>
          </div>
        </> : null}
      </main>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div><strong>{value}</strong><span>{label}</span></div>;
}

function ActivityGrid({ activity }: { activity: Activity[] }) {
  const values = new Map(activity.map((item) => [item.date.slice(0, 10), item.count ?? item.points ?? 0]));
  const days = Array.from({ length: 365 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (364 - index));
    const key = date.toISOString().slice(0, 10);
    const count = values.get(key) ?? 0;
    const level = count === 0 ? 0 : count < 2 ? 1 : count < 4 ? 2 : count < 7 ? 3 : 4;
    return { date: key, count, level };
  });
  return <div aria-label="Oxirgi 365 kundagi faollik" className="heatmap-grid">{days.map((day) => <span className={`heat-${day.level}`} key={day.date} title={`${day.date}: ${day.count} faollik`} />)}</div>;
}

