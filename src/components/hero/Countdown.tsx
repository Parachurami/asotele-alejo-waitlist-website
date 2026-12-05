"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function getRemaining(target: number): Remaining | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const target = new Date(site.screening.startsAt).getTime();
  // Start empty so the static HTML and first client render match.
  const [remaining, setRemaining] = useState<Remaining | null | undefined>(undefined);

  useEffect(() => {
    setRemaining(getRemaining(target));
    const id = setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (remaining === null) {
    return (
      <p className="animate-fade-up font-display text-lg uppercase tracking-[0.3em] text-gold-light">
        The prophecy has begun
      </p>
    );
  }

  const units: [string, number | undefined][] = [
    ["Days", remaining?.days],
    ["Hours", remaining?.hours],
    ["Minutes", remaining?.minutes],
    ["Seconds", remaining?.seconds],
  ];

  return (
    <div
      className="animate-fade-up flex items-start gap-2 sm:gap-4 [animation-delay:450ms]"
      role="timer"
      aria-label="Time until the premiere"
    >
      {units.map(([label, value], i) => (
        <div key={label} className="flex items-start gap-2 sm:gap-4">
          <div className="flex w-16 flex-col items-center sm:w-20">
            <span className="text-gold-foil font-display text-4xl font-bold tabular-nums leading-none sm:text-5xl">
              {value === undefined ? "--" : String(value).padStart(2, "0")}
            </span>
            <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-bone/60">
              {label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-display text-3xl leading-none text-gold/40 sm:text-4xl">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
