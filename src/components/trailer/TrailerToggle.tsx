type Props = {
  paused: boolean;
  onToggle: () => void;
};

export default function TrailerToggle({ paused, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play trailer" : "Pause trailer"}
      className="group fixed bottom-6 right-6 z-20 flex items-center gap-3 rounded-full border border-white/25 bg-black/40 py-2 pl-2 pr-4 text-xs font-medium uppercase tracking-[0.2em] text-bone/90 backdrop-blur-md transition hover:border-gold/70 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:bottom-8 sm:right-8"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition group-hover:border-gold/70">
        {paused ? (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        )}
      </span>
      {paused ? "Play trailer" : "Pause trailer"}
    </button>
  );
}
