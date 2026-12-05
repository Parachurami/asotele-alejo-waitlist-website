import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="animate-fade-up flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
      <p className="whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-[0.25em] text-bone/80 sm:text-sm sm:tracking-[0.35em]">
        {site.presenter} <span className="text-gold">presents</span>
      </p>
      <p className="whitespace-nowrap rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-bone/80 backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.25em]">
        {site.screening.dateLabel}
      </p>
    </header>
  );
}
