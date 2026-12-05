export default function SuccessIcon() {
  return (
    <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
      <span className="animate-ring-pulse absolute inset-0 rounded-full border border-gold/60" />
      <span className="absolute inset-0 rounded-full bg-gold/10" />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold-dark shadow-[0_0_25px_rgba(233,180,76,0.5)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ink stroke-[3]" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}
