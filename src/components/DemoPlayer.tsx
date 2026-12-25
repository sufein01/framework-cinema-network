"use client";

import { Pause, Play, Volume2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import type { VideoDemo } from "@/types";
import { ImageWithFallback } from "./ui/ImageWithFallback";

function durationToSeconds(label: string): number {
  const parts = label.split(":").map(Number);
  return parts.length === 2 ? parts[0] * 60 + parts[1] : 30;
}

export function DemoPlayer({ demo, compact = false }: { demo: VideoDemo; compact?: boolean }) {
  const total = durationToSeconds(demo.duration);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= total) {
          setPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  const format = (seconds: number) =>
    `0:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="border border-line bg-[#0c0c0c]">
      <div
        className={`relative w-full overflow-hidden bg-black ${
          compact ? "aspect-[16/10]" : "aspect-video"
        }`}
      >
        <ImageWithFallback
          src={demo.thumbnail}
          alt={`Video demo still for ${demo.title}`}
          sizes="(max-width: 768px) 100vw, 900px"
          className={`transition-transform duration-700 ${
            playing ? "scale-[1.04]" : "scale-100"
          }`}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-black/80" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-black/80" />

        <div className="absolute left-4 top-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/80">
          <span className="h-1.5 w-1.5 bg-amber" />
          FRAMEWORK / MICRO-DEMO
        </div>
        <div className="absolute right-4 top-2.5 font-mono text-[10px] text-amber">
          {format(elapsed)} / {demo.duration}
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause simulated demo playback" : "Play simulated demo playback"}
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
        >
          <span className="flex h-14 w-14 items-center justify-center border border-ivory/40 bg-black/55 text-ivory backdrop-blur-sm transition-all hover:border-amber hover:text-amber">
            {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
          </span>
        </button>

        {!compact && (
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/70">
            <span>Visual placeholder · simulated playback</span>
            <span className="flex items-center gap-1.5">
              <Volume2 size={12} /> {demo.category}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 px-4 py-3">
        <span className="font-mono text-[10px] text-amber">{format(elapsed)}</span>
        <div className="h-[3px] flex-1 bg-line">
          <div
            className="h-full bg-amber transition-all duration-1000 ease-linear"
            style={{ width: `${(elapsed / total) * 100}%` }}
          />
        </div>
        <span className="font-mono text-[10px] text-muted">{demo.duration}</span>
      </div>
    </div>
  );
}
