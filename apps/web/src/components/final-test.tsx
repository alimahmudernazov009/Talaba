"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { apiBase } from "@/lib/api";

type TestQuestion = { id: string; text: string; options: Array<{ id: string; text: string }> };
type StartedAttempt = { id?: string; attemptId?: string; durationMin?: number; endsAt?: string; questions: TestQuestion[] };
type Result = { score: number; passed: boolean; certificate?: { code: string } };

export function FinalTest({ testId, durationMin = 30 }: { testId: string; durationMin?: number }) {
  const [attemptId, setAttemptId] = useState("");
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remaining, setRemaining] = useState(durationMin * 60);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);
  const autoSubmitAttempted = useRef(false);

  const submit = useCallback(async (confirm = true) => {
    if (!attemptId || busy) return;
    if (confirm && !window.confirm("Testni yakunlashni tasdiqlaysizmi? Javoblarni keyin o‘zgartirib bo‘lmaydi.")) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`${apiBase}/attempts/${encodeURIComponent(attemptId)}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ answers, tabSwitchCount }),
      });
      const data = await response.json() as Result & { message?: string };
      if (!response.ok) throw new Error(data.message ?? "Javoblarni yuborib bo‘lmadi.");
      setResult(data);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Server bilan bog‘lanib bo‘lmadi.");
    } finally {
      setBusy(false);
    }
  }, [answers, attemptId, busy, tabSwitchCount]);

  useEffect(() => {
    if (!attemptId || result) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    const watchTab = () => { if (document.visibilityState === "hidden") setTabSwitchCount((count) => count + 1); };
    document.addEventListener("visibilitychange", watchTab);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", watchTab); };
  }, [attemptId, result]);

  useEffect(() => {
    if (attemptId && remaining === 0 && !result && !busy && !autoSubmitAttempted.current) {
      autoSubmitAttempted.current = true;
      void submit(false);
    }
  }, [attemptId, remaining, result, busy, submit]);

  const formattedTime = useMemo(() => `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`, [remaining]);

  async function start() {
    setBusy(true);
    setMessage("");
    setNeedsLogin(false);
    try {
      const response = await fetch(`${apiBase}/tests/${encodeURIComponent(testId)}/start`, { method: "POST", credentials: "include" });
      const data = await response.json() as StartedAttempt & { message?: string };
      if (response.status === 401) {
        setNeedsLogin(true);
        throw new Error("Testni boshlash uchun tizimga kiring.");
      }
      if (!response.ok) throw new Error(data.message ?? "Testni boshlash imkoni bo‘lmadi.");
      const id = data.attemptId ?? data.id;
      if (!id || !Array.isArray(data.questions)) throw new Error("Server noto‘g‘ri test ma’lumotini qaytardi.");
      setAttemptId(id);
      setQuestions(data.questions);
      setRemaining((data.durationMin ?? durationMin) * 60);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Server bilan bog‘lanib bo‘lmadi.");
    } finally {
      setBusy(false);
    }
  }

  if (result) return <section aria-live="polite" className="test-result">
    <p className="eyebrow">TEST NATIJASI</p><h2>{result.score}%</h2>
    <p>{result.passed ? "Tabriklaymiz, testdan o‘tdingiz." : "O‘tish uchun kamida 70% natija kerak."}</p>
    {result.certificate?.code && <a className="button button-secondary" href={`/verify/${result.certificate.code}`}>Sertifikatni tekshirish</a>}
  </section>;

  if (!attemptId) return <section className="final-test-start">
    <div><h2>Yakuniy test</h2><p>O‘tish bali: 70% · Vaqt: {durationMin} daqiqa</p></div>
    <button className="button button-primary" disabled={busy} onClick={start} type="button">{busy ? "Yuklanmoqda…" : "Testni boshlash"}</button>
    {message && <p className="error-state" role="status">{message} {needsLogin && <Link href="/login">Kirish →</Link>}</p>}
  </section>;

  return <section className="test-session">
    <div className="test-toolbar"><h2>Yakuniy test</h2><strong aria-live="off">{formattedTime}</strong></div>
    {questions.map((question, index) => <fieldset className="test-question" key={question.id}>
      <legend>{index + 1}. {question.text}</legend>
      {question.options.map((option) => <label className="test-option" key={option.id}>
        <input checked={answers[question.id] === option.id} name={question.id} onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))} type="radio" value={option.id} />
        <span>{option.text}</span>
      </label>)}
    </fieldset>)}
    {message && <p className="error-state" role="status">{message}</p>}
    <button className="button button-primary" disabled={busy} onClick={() => void submit()} type="button">{busy ? "Yuborilmoqda…" : "Testni yakunlash"}</button>
  </section>;
}
