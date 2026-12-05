export default function ScreeningBadge() {
  return (
    <div className="animate-fade-up flex items-center gap-3 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-xs sm:tracking-[0.3em] [animation-delay:150ms]">
      <span className="hidden h-3 w-px bg-gold/70 sm:block" />
      <span className="flex items-center gap-2 bg-gold/10 px-3 py-1">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-bright opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-bright" />
        </span>
        Premiere Screening<span className="hidden sm:inline"> · Limited Seats</span>
      </span>
      <span className="hidden h-3 w-px bg-gold/70 sm:block" />
    </div>
  );
}
