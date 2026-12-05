import Image from "next/image";
import { site } from "@/lib/site";

export default function MovieLogo() {
  return (
    <h1 className="animate-logo-reveal w-full max-w-[820px] [animation-delay:300ms]">
      <Image
        src="/logo.png"
        alt={`${site.title}: ${site.subtitle}`}
        width={1080}
        height={364}
        priority
        className="h-auto w-full drop-shadow-[0_10px_40px_rgba(179,18,27,0.45)]"
      />
    </h1>
  );
}
