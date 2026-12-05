"use client";

import { useCallback, useState } from "react";
import type { RegisteredGuest } from "@/lib/api";
import { site } from "@/lib/site";
import BackgroundTrailer from "@/components/trailer/BackgroundTrailer";
// import TrailerToggle from "@/components/trailer/TrailerToggle";
import SiteHeader from "@/components/hero/SiteHeader";
import ScreeningBadge from "@/components/hero/ScreeningBadge";
import MovieLogo from "@/components/hero/MovieLogo";
import Countdown from "@/components/hero/Countdown";
import EventDetails from "@/components/hero/EventDetails";
import WaitlistForm from "@/components/waitlist/WaitlistForm";
import SuccessModal from "@/components/waitlist/SuccessModal";

export default function Home() {
  const [paused, setPaused] = useState(false);
  const [trailerAvailable, setTrailerAvailable] = useState(false);
  const [guest, setGuest] = useState<RegisteredGuest | null>(null);
  const closeModal = useCallback(() => setGuest(null), []);

  return (
    <div className="relative isolate flex min-h-svh flex-col">
      <BackgroundTrailer paused={paused} onAvailable={setTrailerAvailable} />
      <SiteHeader />

      <main className="flex flex-1 flex-col items-center justify-center gap-7 px-5 pb-24 pt-10 text-center sm:gap-8">
        <ScreeningBadge />
        <MovieLogo />
        <p className="animate-fade-up max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg [animation-delay:400ms]">
          {site.tagline}
        </p>
        <Countdown />
        <div className="flex w-full flex-col items-center gap-3">
          <WaitlistForm onRegistered={setGuest} />
          <EventDetails />
        </div>
      </main>

      {/* Trailer pause control, disabled while the video is off */}
      {/* {trailerAvailable && <TrailerToggle paused={paused} onToggle={() => setPaused((p) => !p)} />} */}
      {guest && <SuccessModal guest={guest} onClose={closeModal} />}
    </div>
  );
}
