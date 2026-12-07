"use client";

import { useEffect, useState, type FormEvent } from "react";
import { apiRequest } from "@/lib/api";

type PracticeQuestion = {
  id: string;
  text: string;
  options: Array<{ id: string; text: string }>;
};

type PracticeResult = {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  items: Array<{
    questionId: string;
    selectedOptionId: string | null;
    isCorrect: boolean;
    correctOption: { id: string; text: string };
    explanation: string | null;
  }>;
};

export function PracticeQuiz({ scope }: { scope: string }) {
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PracticeResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<{ items: PracticeQuestion[] }>(`/practice/questions?scope=${encodeURIComponent(scope)}`)
      .then((data) => {
        if (active) setQuestions(data.items);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Savollarni yuklab bo‘lmadi.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [scope]);

  async function submitAnswers(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!Object.keys(answers).length) {
      setError("Tekshirishdan oldin kamida bitta javobni belgilang.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const data = await apiRequest<PracticeResult>("/practice/check", {
        method: "POST",
        body: JSON.stringify({ scope, answers }),
      });
      setResult(data);
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : "Javoblarni tekshirib bo‘lmadi.");
    } finally {
      setSubmitting(false);
    }
  }

  function restart() {
    setAnswers({});
    setResult(null);
    setError("");
  }

  if (loading) {
    return (
      <div className="practice-loading" role="status" aria-label="Savollar yuklanmoqda">
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (error && questions.length === 0) {
    return <p className="error-state" role="alert">{error}</p>;
  }

  if (!questions.length) {
    return <p className="empty-state" role="status">Bu bo‘limda hozircha savollar yo‘q. Yangi original savollar keyinroq qo‘shiladi.</p>;
  }

  return (
    <form className="practice-quiz" onSubmit={submitAnswers}>
      <div className="practice-summary" aria-live="polite">
        <span>{questions.length} ta savol</span>
        <span>Javob berilmagan savollar noto‘g‘ri hisoblanadi.</span>
      </div>
      {questions.map((question, index) => {
        const checked = result?.items.find((item) => item.questionId === question.id);
        return (
          <section className="practice-question" key={question.id}>
            <p className="eyebrow">Savol {index + 1} / {questions.length}</p>
            <h2>{question.text}</h2>
            <fieldset className="practice-options" disabled={Boolean(result)}>
              <legend className="visually-hidden">Javob variantlari</legend>
              {question.options.map((option) => (
                <label className="practice-option" key={option.id}>
                  <input
                    type="radio"
                    name={question.id}
                    value={option.id}
                    checked={answers[question.id] === option.id}
                    onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </fieldset>
            {checked && (
              <div className={checked.isCorrect ? "practice-feedback is-correct" : "practice-feedback is-incorrect"}>
                <strong>{checked.isCorrect ? "To‘g‘ri javob" : `To‘g‘ri javob: ${checked.correctOption.text}`}</strong>
                {checked.explanation && <p>{checked.explanation}</p>}
              </div>
            )}
          </section>
        );
      })}
      {error && <p className="form-message error-state" role="alert">{error}</p>}
      {result ? (
        <div className="practice-result" role="status">
          <div>
            <p className="eyebrow">Natija</p>
            <strong>{result.score}%</strong>
            <span>{result.correctAnswers} / {result.totalQuestions} ta to‘g‘ri</span>
          </div>
          <button className="button button-secondary" type="button" onClick={restart}>Qayta ishlash</button>
        </div>
      ) : (
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? "Tekshirilmoqda…" : "Javoblarni tekshirish"}
        </button>
      )}
    </form>
  );
}
