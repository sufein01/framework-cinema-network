"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { getCreator, videoDemos } from "@/data/mockData";
import type { Filmmaker } from "@/types";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Modal } from "./ui/Modal";

export function ProfileCard({ filmmaker }: { filmmaker: Filmmaker }) {
  const [open, setOpen] = useState(false);
  const demos = videoDemos.filter((d) => d.creatorId === filmmaker.id);
  const creator = getCreator(filmmaker.id);

  return (
    <>
      <article className="group flex flex-col border border-line bg-card transition-colors duration-300 hover:border-amber/50">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <ImageWithFallback
            src={filmmaker.image}
            alt={`Portrait of ${filmmaker.name}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="grayscale-[25%] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 border border-ivory/20 bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/90 backdrop-blur-sm">
            {filmmaker.discipline}
          </span>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="display-serif text-2xl text-ivory">{filmmaker.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-ivory/75">
              <MapPin size={12} className="text-amber" /> {filmmaker.location}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
            {filmmaker.role}
          </p>
          <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">
            {filmmaker.bio}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {filmmaker.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="border border-line px-2 py-1 font-mono text-[10px] text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="mt-5 w-full"
          >
            View Profile <ArrowUpRight size={13} />
          </Button>
        </div>
      </article>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        eyebrow={`${filmmaker.location} · ${filmmaker.discipline}`}
        title={filmmaker.name}
        size="lg"
      >
        <div className="grid gap-7 sm:grid-cols-[200px_1fr]">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-card">
            <ImageWithFallback
              src={filmmaker.image}
              alt={`Portrait of ${filmmaker.name}`}
              sizes="200px"
            />
          </div>
          <div>
            <p className="eyebrow">{filmmaker.role}</p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/90">
              {filmmaker.bio}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Available for: {filmmaker.availableFor}
            </p>
            <p className="eyebrow mt-6 mb-3">Practical skills</p>
            <div className="flex flex-wrap gap-2">
              {filmmaker.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-line bg-card px-2.5 py-1.5 font-mono text-[10px] text-ivory/80"
                >
                  {skill}
                </span>
              ))}
            </div>
            {demos.length > 0 && (
              <div className="mt-6 border border-line bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
                  Attached micro-demo
                </p>
                <p className="mt-1.5 text-sm text-ivory">{demos[0].title}</p>
                <p className="mt-1 text-xs text-muted">
                  {demos[0].duration} · {demos[0].problemSolved}
                </p>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/discover" size="sm">
                Watch Demos <ArrowUpRight size={13} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
            </div>
            <p className="mt-4 font-mono text-[10px] text-muted/70">
              Profile of {creator.name} · Fictional demo talent
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
