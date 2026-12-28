"use client";

import { useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  alt: string;
  seconds: number;
  width: number;
  height: number;
};

function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function BlogVideo({ src, poster, alt, seconds, width, height }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const handlePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    void el.play().catch(() => {
      setStarted(false);
    });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-black">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        width={width}
        height={height}
        aria-label={alt}
        onPlay={() => setStarted(true)}
        onEnded={() => setStarted(false)}
        className="block h-auto w-full"
      >
        <source src={src} type="video/mp4" />
      </video>

      {!started ? (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play video ${formatDuration(seconds)}: ${alt}`}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/35 transition hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/80 px-5 py-3 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-black/90">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 fill-amber"
            >
              <polygon points="6,4 20,12 6,20" />
            </svg>
            <span>Play video</span>
            <span className="font-mono text-xs text-white/75">{formatDuration(seconds)}</span>
          </span>
        </button>
      ) : null}
    </div>
  );
}
