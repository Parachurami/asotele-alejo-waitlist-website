// Deterministic pseudo-random values so server and client render the same markup.
const EMBERS = Array.from({ length: 28 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    size: 2 + Math.round(r(2) * 3),
    duration: `${(9 + r(3) * 10).toFixed(1)}s`,
    delay: `${(-r(4) * 18).toFixed(1)}s`,
    drift: `${Math.round((r(5) - 0.5) * 120)}px`,
  };
});

export default function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember absolute -bottom-4 rounded-full bg-gold-light shadow-[0_0_10px_2px_rgba(233,180,76,0.7)]"
          style={
            {
              left: e.left,
              width: e.size,
              height: e.size,
              animation: `ember-rise ${e.duration} linear ${e.delay} infinite`,
              "--drift": e.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
