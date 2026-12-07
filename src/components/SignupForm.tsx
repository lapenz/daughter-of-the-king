"use client";

import { useState, type FormEvent } from "react";
import { WEB3FORMS_KEY, type Content } from "@/content";

type Field = "name" | "email" | "phone" | "consent";
const FIELDS: Field[] = ["name", "email", "phone", "consent"];

const inputClass =
  "w-full rounded-sm border bg-cream px-4 py-3 text-base text-ink placeholder:text-ink-soft/50 focus:outline-2 focus:outline-offset-2 focus:outline-gold-light";

// Collects name, email and phone, and sends them by email through Web3Forms.
export function SignupForm({
  text,
  submitLabel,
}: {
  text: Content["signup"];
  submitLabel: string;
}) {
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const bad: Partial<Record<Field, boolean>> = {};
    for (const f of FIELDS) {
      const input = form.elements.namedItem(f) as HTMLInputElement;
      if (!input.checkValidity()) bad[f] = true;
    }
    setErrors(bad);
    const firstBad = FIELDS.find((f) => bad[f]);
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLInputElement).focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json();
      setStatus(data.success ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p
        role="status"
        className="mx-auto mt-12 max-w-md font-serif text-2xl italic leading-snug text-gold-light"
      >
        {text.success}
      </p>
    );
  }

  const border = (f: Field) => (errors[f] ? "border-red-400" : "border-gold/40");
  const errorText = (f: Field) =>
    errors[f] && <p className="mt-1.5 text-sm text-red-300">{text.errors[f]}</p>;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto mt-12 max-w-md space-y-5 text-left"
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input type="hidden" name="subject" value="Nova inscrição · Filha do Rei" />
      <input type="hidden" name="from_name" value="Filha do Rei" />
      {/* Spam trap: people never tick this hidden box */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="signup-name" className="mb-1.5 block text-sm text-gold-light">
          {text.name}
        </label>
        <input id="signup-name" name="name" type="text" autoComplete="name" required className={`${inputClass} ${border("name")}`} />
        {errorText("name")}
      </div>

      <div>
        <label htmlFor="signup-email" className="mb-1.5 block text-sm text-gold-light">
          {text.email}
        </label>
        <input id="signup-email" name="email" type="email" autoComplete="email" required className={`${inputClass} ${border("email")}`} />
        {errorText("email")}
      </div>

      <div>
        <label htmlFor="signup-phone" className="mb-1.5 block text-sm text-gold-light">
          {text.phone}
        </label>
        <input
          id="signup-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          pattern="^\+?[0-9\s\-\(\)]{7,20}$"
          placeholder={text.phonePlaceholder}
          className={`${inputClass} ${border("phone")}`}
        />
        {errorText("phone") || (
          <p className="mt-1.5 text-xs text-cream/55">{text.phoneHint}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-cream/75">
          <input name="consent" type="checkbox" value="Sim" required className="mt-1 size-4 shrink-0 accent-gold" />
          <span>{text.consent}</span>
        </label>
        {errorText("consent")}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="block w-full rounded-sm bg-gold px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.18em] text-plum-950 shadow-lg shadow-black/20 transition hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light disabled:cursor-wait disabled:opacity-60 sm:text-base"
      >
        {status === "sending" ? text.sending : submitLabel}
      </button>

      <p role="status" className="min-h-5 text-center text-sm text-red-300">
        {status === "error"
          ? text.error
          : Object.keys(errors).length > 0
            ? text.fixFields
            : ""}
      </p>
    </form>
  );
}
