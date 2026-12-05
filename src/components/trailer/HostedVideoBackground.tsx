"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  paused: boolean;
  onAvailable: (available: boolean) => void;
};

export default function HostedVideoBackground({ src, paused, onAvailable }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  // Autoplay can start before React hydrates and misses the first "playing"
  // event, so also check the element's state directly on mount.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const markPlaying = () => {
      setVisible(true);
      onAvailable(true);
    };
    if (!video.paused && video.readyState >= 3) markPlaying();
    video.addEventListener("playing", markPlaying);
    video.addEventListener("timeupdate", markPlaying, { once: true });
    return () => {
      video.removeEventListener("playing", markPlaying);
      video.removeEventListener("timeupdate", markPlaying);
    };
  }, [onAvailable]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) video.pause();
    else video.play().catch(() => {});
  }, [paused]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className={`absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-[1500ms] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
