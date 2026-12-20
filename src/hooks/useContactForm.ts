"use client";

import { useState } from "react";

export type FormStatus = "idle" | "loading" | "success" | "error";

/**
 * Envoi du formulaire de contact vers /contact.php, script hébergé sur OVH
 * (aucun service tiers ni clé d'API). Le script envoie le message à contact@njtech.fr.
 */
export function useContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/contact.php", { method: "POST", body: data });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (res.ok && json?.success) {
        setStatus("success");
        form.reset();
      } else {
        setError(json?.error ?? null);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const reset = () => {
    setStatus("idle");
    setError(null);
  };

  return { status, error, submit, reset };
}
