import { site } from "@/lib/site";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.screening.venueName}, ${site.screening.venueAddress}`,
)}`;

export default function EventDetails() {
  const { dayLabel, timeLabel, venueName, venueAddress } = site.screening;

  return (
    <div className="flex max-w-2xl flex-col items-center gap-2 text-center">
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.2em] text-bone/70 sm:gap-x-4 sm:text-xs sm:tracking-[0.25em]">
        <span>{dayLabel}</span>
        <span className="h-1 w-1 rotate-45 bg-gold/70" aria-hidden="true" />
        <span>{timeLabel}</span>
      </p>
      <address className="not-italic">
        <span className="block font-display text-sm font-bold uppercase tracking-[0.15em] text-gold-light sm:text-base">
          {venueName}
        </span>
        <span className="mt-1 block text-balance text-xs leading-relaxed text-bone/55 sm:text-sm">
          {/* Non-breaking hyphens keep names like "Egbelu-Ogbogoro" on one line */}
          {venueAddress.replaceAll("-", "\u2011")}
        </span>
      </address>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-gold/50 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light/90 transition hover:border-gold hover:text-gold-light sm:text-[11px]"
      >
        Get directions &rarr;
      </a>
    </div>
  );
}
