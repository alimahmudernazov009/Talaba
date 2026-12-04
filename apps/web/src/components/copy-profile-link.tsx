"use client";

import { useState } from "react";

export function CopyProfileLink() {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Havola nusxalandi.");
    } catch {
      setMessage("Havolani nusxalab bo‘lmadi. Brauzer ruxsatini tekshiring.");
    }
  }

  return <span className="copy-control"><button className="button button-secondary" onClick={copy} type="button">Havolani nusxalash</button>{message && <span aria-live="polite" className="copy-message">{message}</span>}</span>;
}
