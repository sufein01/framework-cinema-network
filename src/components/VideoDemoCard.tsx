"use client";

import { Bookmark, Check, Clock, MapPin, Play, X } from "lucide-react";
import React, { useState } from "react";
import { getCreator } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import type { VideoDemo } from "@/types";
import { DemoPlayer } from "./DemoPlayer";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Modal } from "./ui/Modal";

export function VideoDemoCard({ demo }: { demo: VideoDemo }) {
  const creator = getCreator(demo.creatorId);
  const { shortlistedDemoIds, toggleShortlistDemo, passDemo } = useApp();
  const [watchOpen, setWatchOpen] = useState(false);
  const shortlisted = shortlistedDemoIds.includes(demo.id);

  return (
    <>
      <article className="flex flex-col border border-line bg-card transition-colors duration-300 hover:border-[#454545]">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-line bg-surface">
            <ImageWithFallback
              src={creator.image}
              alt={`Portrait of ${creator.name}`}
              sizes="40px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-ivory">
              {creator.name}
            </h3>
            <p className="truncate text-[11px] text-muted">
              {creator.role} · <span className="inline-flex items-center gap-1"><MapPin size={10} className="text-amber" />{creator.location}</span>
            </p>
          </div>
          <span className="shrink-0 border border-line px-2 py-1 font-mono text-[10px] text-amber">
            {demo.category}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setWatchOpen(true)}
          aria-label={`Watch demo: ${demo.title}`}
          className="group relative aspect-[16/9] w-full overflow-hidden bg-[#0c0c0c] cursor-pointer"
        >
          <ImageWithFallback
            src={demo.thumbnail}
            alt={`Thumbnail for ${demo.title}`}
            sizes="(max-width: 768px) 100vw, 460px"
            className="transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/20" />
          <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/90">
            {demo.title}
          </span>
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 border border-ivory/25 bg-ink/75 px-2 py-1 font-mono text-[10px] text-ivory backdrop-blur-sm">
            <Clock size={11} className="text-amber" /> {demo.duration}
          </span>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-ivory/40 bg-ink/55 text-ivory transition-all group-hover:border-amber group-hover:bg-amber group-hover:text-ink">
            <Play size={18} className="ml-0.5" />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs leading-relaxed text-ivory/90">{demo.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {creator.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="border border-line bg-[#191919] px-2 py-1 font-mono text-[10px] text-muted"
              >
                {skill}
              </span>
            ))}
          </div>

          <dl className="mt-5 space-y-3 border-t border-line pt-4 text-xs">
            <div className="grid gap-1 sm:grid-cols-[92px_1fr]">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                Tools
              </dt>
              <dd className="text-muted">{demo.tools.join(" · ")}</dd>
            </div>
            <div className="grid gap-1 sm:grid-cols-[92px_1fr]">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                Constraint
              </dt>
              <dd className="leading-relaxed text-muted">{demo.constraint}</dd>
            </div>
            <div className="grid gap-1 sm:grid-cols-[92px_1fr]">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                Solved
              </dt>
              <dd className="leading-relaxed text-ivory/85">{demo.problemSolved}</dd>
            </div>
          </dl>

          <div className="mt-auto grid grid-cols-3 gap-2 pt-6">
            <Button
              size="sm"
              onClick={() => setWatchOpen(true)}
              className="px-2"
            >
              <Play size={12} /> Watch
            </Button>
            <Button
              size="sm"
              variant={shortlisted ? "primary" : "outline"}
              onClick={() => toggleShortlistDemo(demo.id, creator.name)}
              className="px-2"
              aria-pressed={shortlisted}
            >
              {shortlisted ? <Check size={12} /> : <Bookmark size={12} />}
              {shortlisted ? "Shortlisted" : "Shortlist"}
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => passDemo(demo.id)}
              className="px-2"
            >
              <X size={12} /> Pass
            </Button>
          </div>
        </div>
      </article>

      <Modal
        open={watchOpen}
        onClose={() => setWatchOpen(false)}
        eyebrow={`${creator.name} · ${creator.location} · ${demo.duration}`}
        title={demo.title}
        size="lg"
      >
        <DemoPlayer demo={demo} />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">The brief</p>
            <p className="text-xs leading-relaxed text-muted">{demo.description}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
              Frame notes
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {demo.frameNotes}
            </p>
          </div>
          <div className="space-y-3 border-l border-line pl-0 md:pl-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Tools used</p>
              <p className="mt-1 text-xs text-ivory/90">{demo.tools.join(" · ")}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Constraint faced</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/90">{demo.constraint}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Problem solved</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/90">{demo.problemSolved}</p>
            </div>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <p className="text-xs text-muted">
            {creator.name} · {creator.role} · {creator.location}
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={shortlisted ? "primary" : "outline"}
              onClick={() => toggleShortlistDemo(demo.id, creator.name)}
            >
              {shortlisted ? <Check size={13} /> : <Bookmark size={13} />}
              {shortlisted ? "Shortlisted" : "Shortlist talent"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setWatchOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
