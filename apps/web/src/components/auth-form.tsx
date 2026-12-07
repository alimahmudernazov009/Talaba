"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { apiBase } from "@/lib/api";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch(`${apiBase}/auth/${mode === "login" ? "login" : "register"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(result?.message ?? "So‘rov bajarilmadi.");
      setMessage(mode === "register"
        ? "Hisob yaratildi. Kirish uchun elektron pochtangizdan foydalaning."
        : "Tizimga muvaffaqiyatli kirdingiz.");
      if (mode === "login") router.push("/courses");
    } catch (error) {
      if (error instanceof TypeError) {
        setMessage("API serveriga ulanib bo‘lmadi. Server ishlayotganini tekshiring.");
      } else {
        setMessage(error instanceof Error ? error.message : "Server bilan bog‘lanib bo‘lmadi.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      {mode === "register" && <Field label="Foydalanuvchi nomi" name="username" minLength={3} />}
      {mode === "register" && <Field label="To‘liq ism" name="fullName" />}
      <Field label="Elektron pochta" name="email" type="email" autoComplete="email" />
      <Field label="Parol" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} />
      {message && <p className="form-message" role="status">{message}</p>}
      <button className="button button-primary form-submit" disabled={busy} type="submit">
        {busy ? "Kutilmoqda…" : mode === "login" ? "Kirish" : "Hisob yaratish"}
      </button>
      <p className="form-note">
        {mode === "login" ? <>Hisobingiz yo‘qmi? <Link href="/register">Ro‘yxatdan o‘ting</Link></> : <>Hisobingiz bormi? <Link href="/login">Kirish</Link></>}
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  minLength,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  minLength?: number;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input autoComplete={autoComplete} minLength={minLength} name={name} required type={type} />
    </label>
  );
}
