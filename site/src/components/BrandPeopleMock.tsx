"use client";

import { useEffect, useRef, useState } from "react";

export function BrandPeopleMock() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <div className="relative w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-player shadow-[0_40px_90px_-36px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 bg-[#15171c] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <p className="brand-mark ml-3 text-sm text-white/85">
            kt<span className="brand-dot">.</span>
          </p>
        </div>
      </div>

      <div className="relative aspect-[16/10] bg-grafite">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/video/kt-people.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label="Time KT em uma conversa de trabalho"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,20,0.15)_0%,transparent_28%,transparent_62%,rgba(17,18,20,0.55)_100%)]"
        />

        <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/10 bg-grafite/55 px-3 py-1.5 backdrop-blur-md">
          <p className="brand-mark text-sm text-papel">
            kt<span className="brand-dot">.</span>
          </p>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-lg font-semibold text-white sm:text-xl">
              Confiança de banco, ritmo de startup.
            </p>
            <p className="mt-1 text-sm text-white/65">
              A gente cuida da parte difícil da tecnologia.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-deep"
            aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
          >
            {playing ? (
              <span className="flex gap-0.5">
                <span className="h-3 w-[3px] rounded-sm bg-white" />
                <span className="h-3 w-[3px] rounded-sm bg-white" />
              </span>
            ) : (
              <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
