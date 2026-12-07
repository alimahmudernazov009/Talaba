"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { apiBase } from "@/lib/api";

type Profile = {
  email: string;
  username: string;
  fullName: string;
  bio: string | null;
  university: string | null;
  faculty: string | null;
  city: string | null;
  githubUrl: string | null;
  telegramUrl: string | null;
  isPublic: boolean;
};

type ProfileForm = Omit<Profile, "email" | "username">;

const emptyForm: ProfileForm = {
  fullName: "",
  bio: "",
  university: "",
  faculty: "",
  city: "",
  githubUrl: "",
  telegramUrl: "",
  isPublic: true,
};

async function readResponse<T>(
  response: Response,
): Promise<(T & { message?: string | string[] }) | null> {
  return response.json().catch(() => null) as Promise<
    (T & { message?: string | string[] }) | null
  >;
}

function getErrorMessage(message?: string | string[]): string | null {
  if (Array.isArray(message)) return message.join(", ");
  return message ?? null;
}

export default function MyProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [form, setForm] = useState<ProfileForm>(emptyForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${apiBase}/me/profile`, {
      credentials: "include",
      cache: "no-store",
    })
      .then(async (response) => {
        if (response.status === 401) {
          if (active) setNeedsLogin(true);
          throw new Error("Profilni ko‘rish uchun tizimga kiring.");
        }
        const data = await readResponse<Profile>(response);
        if (!response.ok) {
          throw new Error(
            getErrorMessage(data?.message) ??
              `Profil serverida xatolik yuz berdi (${response.status}).`,
          );
        }
        if (!data) throw new Error("Profil serveri noto‘g‘ri javob qaytardi.");
        if (active) {
          setProfile(data);
          setForm({
            fullName: data.fullName ?? "",
            bio: data.bio ?? "",
            university: data.university ?? "",
            faculty: data.faculty ?? "",
            city: data.city ?? "",
            githubUrl: data.githubUrl ?? "",
            telegramUrl: data.telegramUrl ?? "",
            isPublic: data.isPublic,
          });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setMessage(
            error instanceof TypeError
              ? "Profil serveriga ulanib bo‘lmadi."
              : error instanceof Error
                ? error.message
                : "Profilni yuklab bo‘lmadi.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch(`${apiBase}/me/profile`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          bio: form.bio || null,
          university: form.university || null,
          faculty: form.faculty || null,
          city: form.city || null,
          githubUrl: form.githubUrl || null,
          telegramUrl: form.telegramUrl || null,
        }),
      });
      const data = await readResponse<Profile>(response);
      if (response.status === 401) {
        setNeedsLogin(true);
        setProfile(null);
        throw new Error("Sessiya tugagan. Profilni tahrirlash uchun qayta kiring.");
      }
      if (!response.ok) {
        throw new Error(
          getErrorMessage(data?.message) ??
            `Profilni saqlab bo‘lmadi (${response.status}).`,
        );
      }
      if (!data) throw new Error("Profil serveri noto‘g‘ri javob qaytardi.");
      setProfile(data);
      setMessage("Profil ma’lumotlari saqlandi.");
    } catch (error) {
      setMessage(
        error instanceof TypeError
          ? "Profil serveriga ulanib bo‘lmadi."
          : error instanceof Error
            ? error.message
            : "Profilni saqlab bo‘lmadi.",
      );
    } finally {
      setSaving(false);
    }
  }

  function updateField<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <SiteHeader />
      <main className="page-width profile-page">
        <p className="eyebrow">Talaba+ / profilim</p>
        <h1 className="page-title">Profilim</h1>
        <p className="page-intro">
          Shaxsiy ma’lumotlaringizni boshqaring va ommaviy profilingizni sozlang.
        </p>
        {loading && <p className="empty-state" role="status">Profil yuklanmoqda…</p>}
        {!loading && needsLogin && (
          <section className="empty-state">
            <p>{message}</p>
            <Link className="button button-primary" href="/login">Kirish</Link>
          </section>
        )}
        {!loading && !needsLogin && !profile && message && (
          <p className="error-state" role="alert">{message}</p>
        )}
        {!loading && profile && (
          <div className="profile-layout profile-editor-layout">
            <aside className="profile-sidebar">
              <div aria-hidden="true" className="avatar-square">
                {profile.fullName.slice(0, 1).toLocaleUpperCase() || profile.username.slice(0, 1).toLocaleUpperCase()}
              </div>
              <h2>{profile.fullName || profile.username}</h2>
              <p className="profile-handle">@{profile.username}</p>
              <p className="profile-bio">{profile.email}</p>
              <Link className="button button-secondary profile-public-link" href={`/u/${encodeURIComponent(profile.username)}`}>
                Ommaviy profilni ko‘rish
              </Link>
            </aside>
            <section className="profile-content">
              <h2 className="profile-editor-title">Ma’lumotlarni tahrirlash</h2>
              <form className="form-stack profile-edit-form" onSubmit={save}>
                <label className="field">
                  <span>To‘liq ism</span>
                  <input
                    autoComplete="name"
                    maxLength={120}
                    onChange={(event) => updateField("fullName", event.target.value)}
                    required
                    value={form.fullName}
                  />
                </label>
                <label className="field">
                  <span>O‘zingiz haqingizda</span>
                  <textarea
                    maxLength={1000}
                    onChange={(event) => updateField("bio", event.target.value)}
                    rows={4}
                    value={form.bio ?? ""}
                  />
                </label>
                <div className="profile-edit-grid">
                  <label className="field">
                    <span>Universitet</span>
                    <input
                      maxLength={200}
                      onChange={(event) => updateField("university", event.target.value)}
                      value={form.university ?? ""}
                    />
                  </label>
                  <label className="field">
                    <span>Fakultet</span>
                    <input
                      maxLength={200}
                      onChange={(event) => updateField("faculty", event.target.value)}
                      value={form.faculty ?? ""}
                    />
                  </label>
                  <label className="field">
                    <span>Shahar</span>
                    <input
                      maxLength={120}
                      onChange={(event) => updateField("city", event.target.value)}
                      value={form.city ?? ""}
                    />
                  </label>
                  <label className="field">
                    <span>GitHub havolasi</span>
                    <input
                      autoComplete="url"
                      onChange={(event) => updateField("githubUrl", event.target.value)}
                      placeholder="https://github.com/username"
                      type="url"
                      value={form.githubUrl ?? ""}
                    />
                  </label>
                  <label className="field">
                    <span>Telegram havolasi</span>
                    <input
                      onChange={(event) => updateField("telegramUrl", event.target.value)}
                      placeholder="https://t.me/username"
                      type="url"
                      value={form.telegramUrl ?? ""}
                    />
                  </label>
                </div>
                <label className="checkbox-field profile-visibility">
                  <input
                    checked={form.isPublic}
                    onChange={(event) => updateField("isPublic", event.target.checked)}
                    type="checkbox"
                  />
                  <span>Profilimni ommaviy ko‘rsatish</span>
                </label>
                {message && (
                  <p
                    className={message === "Profil ma’lumotlari saqlandi." ? "form-message" : "error-state"}
                    role="status"
                  >
                    {message}
                  </p>
                )}
                <div className="profile-editor-actions">
                  <button className="button button-primary" disabled={saving} type="submit">
                    {saving ? "Saqlanmoqda…" : "O‘zgarishlarni saqlash"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}
      </main>
    </>
  );
}
