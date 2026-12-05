"use client";

// Trailer video is disabled for now. To bring it back, uncomment these imports
// and the trailer block below, and the <TrailerToggle> in app/page.tsx.
// import { site } from "@/lib/site";
// import YouTubeBackground from "./YouTubeBackground";
// import HostedVideoBackground from "./HostedVideoBackground";
import AmbientBackground from "./AmbientBackground";

type Props = {
  paused: boolean;
  onAvailable: (available: boolean) => void;
};

// Picks the trailer source from config: YouTube, a self-hosted file,
// or an animated poster backdrop when no trailer has been set yet.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function BackgroundTrailer({ paused, onAvailable }: Props) {
  // const { youtubeId, src } = site.trailer;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden="true">
      {/* {youtubeId ? (
        <YouTubeBackground videoId={youtubeId} paused={paused} onAvailable={onAvailable} />
      ) : src ? (
        <HostedVideoBackground src={src} paused={paused} onAvailable={onAvailable} />
      ) : (
        <AmbientBackground />
      )} */}
      <AmbientBackground />

      {/* Netflix-style vignettes so text stays readable over any frame */}
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/30" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/80 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,5,10,0.7)_100%)]" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
