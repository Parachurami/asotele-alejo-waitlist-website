"use client";

import { useState } from "react";

type Props = {
  src: string;
  name: string;
};

export default function QrPass({ src, name }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="mx-auto mt-6 w-fit border border-gold/25 bg-black/40 p-3">
      {failed ? (
        <div className="flex h-48 w-48 items-center justify-center p-4 text-sm text-bone/70">
          Your QR code couldn&apos;t load here, but it&apos;s in your confirmation email.
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- remote, per-user image
        <img
          src={src}
          alt={`Entry QR code for ${name}`}
          width={192}
          height={192}
          onError={() => setFailed(true)}
          className="h-48 w-48 bg-white p-2"
        />
      )}
      <figcaption className="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-gold-light/80">
        Admit one · {name}
      </figcaption>
    </figure>
  );
}
