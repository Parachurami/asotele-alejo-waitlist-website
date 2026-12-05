"use client";

import { useEffect, useRef, useState } from "react";
import { loadYouTubeApi, type YTPlayer } from "@/lib/youtube";

type Props = {
  videoId: string;
  paused: boolean;
  onAvailable: (available: boolean) => void;
};

export default function YouTubeBackground({ videoId, paused, onAvailable }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !mountRef.current) return;
      const target = document.createElement("div");
      mountRef.current.appendChild(target);

      playerRef.current = new YT.Player(target, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1, // browsers only allow autoplay when muted
          controls: 0,
          loop: 1,
          playlist: videoId, // required for loop to work on a single video
          playsinline: 1,
          rel: 0,
          disablekb: 1,
          iv_load_policy: 3,
          modestbranding: 1,
          fs: 0,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
            onAvailable(true);
          },
          onStateChange: (e) => {
            // Fade in only once frames are playing, hiding YouTube's loading UI
            if (e.data === YT.PlayerState.PLAYING) setVisible(true);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId, onAvailable]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    if (paused) player.pauseVideo();
    else player.playVideo();
  }, [paused]);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 yt-cover transition-opacity duration-[1500ms] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
