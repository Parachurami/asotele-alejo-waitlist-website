"use client";

import { useState } from "react";
import { registerGuest, ApiError, type RegisteredGuest } from "@/lib/api";
import FormField from "./FormField";

type Props = {
  onRegistered: (guest: RegisteredGuest) => void;
};

export default function WaitlistForm({ onRegistered }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const guest = await registerGuest({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
      });
      setFirstName("");
      setLastName("");
      setEmail("");
      onRegistered(guest);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="animate-fade-up w-full max-w-xl [animation-delay:600ms]"
      noValidate={false}
    >
      <div className="grid grid-cols-2 gap-2">
        <FormField
          id="firstName"
          label="First name"
          autoComplete="given-name"
          value={firstName}
          onChange={setFirstName}
          disabled={submitting}
        />
        <FormField
          id="lastName"
          label="Last name"
          autoComplete="family-name"
          value={lastName}
          onChange={setLastName}
          disabled={submitting}
        />
      </div>

      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-0">
        <FormField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          disabled={submitting}
          className="flex-1"
        />
        <button
          type="submit"
          disabled={submitting}
          className="h-12 shrink-0 bg-gradient-to-b from-gold-light via-gold to-gold-dark px-7 font-display text-sm font-bold uppercase tracking-[0.15em] text-ink shadow-[0_0_30px_rgba(233,180,76,0.25)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:brightness-75"
        >
          {submitting ? "Reserving…" : "Reserve my seat"}
        </button>
      </div>

      <p
        role="alert"
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${error ? "text-red-300" : "text-transparent"}`}
      >
        {error ?? "."}
      </p>
    </form>
  );
}
