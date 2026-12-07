"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { apiBase } from "@/lib/api";

type SearchResult = {
  type: "course";
  title: string;
  description: string;
  category: string | null;
  href: string;
};

export function SearchSection() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (value.length < 2) {
      setMessage("Qidiruv uchun kamida 2 ta harf kiriting.");
      setResults([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setMessage("");
    setSearched(false);
    try {
      const response = await fetch(
        `${apiBase}/search?q=${encodeURIComponent(value)}`,
        { cache: "no-store" },
      );
      const data = (await response.json().catch(() => null)) as
        | { results?: SearchResult[]; message?: string | string[] }
        | null;
      if (!response.ok) {
        const errorMessage = Array.isArray(data?.message)
          ? data.message.join(", ")
          : data?.message;
        throw new Error(errorMessage ?? `Qidiruv xatosi (${response.status}).`);
      }
      if (!data || !Array.isArray(data.results)) {
        throw new Error("Qidiruv serveri noto‘g‘ri javob qaytardi.");
      }
      setResults(data.results);
      setSearched(true);
    } catch (error) {
      setResults([]);
      setMessage(
        error instanceof TypeError
          ? "Qidiruv xizmatiga ulanib bo‘lmadi."
          : error instanceof Error
            ? error.message
            : "Qidiruv bajarilmadi.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="search-title" className="search-section page-width">
      <div className="search-panel">
        <p className="eyebrow">Bazadan izlash</p>
        <h2 id="search-title">Kerakli kursni toping</h2>
        <p className="search-description">
          Kurs nomi, yo‘nalish yoki dars mavzusi bo‘yicha qidiring.
        </p>
        <form className="search-form" onSubmit={search} role="search">
          <label className="visually-hidden" htmlFor="course-search">
            Kurs yoki darsni qidiring
          </label>
          <input
            autoComplete="off"
            id="course-search"
            maxLength={100}
            minLength={2}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Masalan: JavaScript, API, moliya…"
            value={query}
          />
          <button className="button button-primary" disabled={loading} type="submit">
            {loading ? "Qidirilmoqda…" : "Qidirish"}
          </button>
        </form>
        {message && <p className="error-state search-message" role="status">{message}</p>}
        {searched && results.length === 0 && (
          <p className="empty-state search-message" role="status">
            “{query.trim()}” bo‘yicha kurs yoki dars topilmadi.
          </p>
        )}
        {results.length > 0 && (
          <div aria-live="polite" className="search-results">
            {results.map((result) => (
              <Link className="search-result" href={result.href} key={result.href}>
                <span>
                  <strong>{result.title}</strong>
                  <small>{result.description}</small>
                </span>
                <span className="search-result-meta">
                  {result.category ?? "Kurs"}
                  <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
