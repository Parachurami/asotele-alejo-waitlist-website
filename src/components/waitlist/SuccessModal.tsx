"use client";

import { useEffect, useRef } from "react";
import type { RegisteredGuest } from "@/lib/api";
import { downloadFile } from "@/lib/download";
import { site } from "@/lib/site";
import SuccessIcon from "./SuccessIcon";
import QrPass from "./QrPass";

type Props = {
  guest: RegisteredGuest;
  onClose: () => void;
};

export default function SuccessModal({ guest, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  function handleDownload() {
    // Served by the Go API with Content-Disposition: attachment, so it saves instead of opening.
    downloadFile(`${site.apiBaseUrl}/api/v1/qr/${guest.ID}.png`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-md border border-gold/30 bg-gradient-to-b from-[#1a0f10] to-ink p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.7),0_0_60px_rgba(179,18,27,0.25)] sm:p-9"
      >
        <SuccessIcon />

        <h2 id="success-title" className="text-gold-foil mt-5 font-display text-2xl font-bold leading-tight sm:text-3xl">
          You&apos;re on the list, {guest.FirstName}!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-bone/75">
          We&apos;ve sent a confirmation to <span className="font-medium text-bone">{guest.Email}</span>.
          Show this QR code at the entrance on {site.screening.dateLabel}.
        </p>

        <QrPass src={guest.QrCode} name={`${guest.FirstName} ${guest.LastName}`} />

        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="flex h-12 items-center justify-center gap-2 bg-gradient-to-b from-gold-light via-gold to-gold-dark font-display text-sm font-bold uppercase tracking-[0.15em] text-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:brightness-75"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[2.5]" aria-hidden="true">
              <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download QR code
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="h-12 border border-white/15 text-sm font-medium uppercase tracking-[0.2em] text-bone/80 transition hover:border-white/40 hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}
