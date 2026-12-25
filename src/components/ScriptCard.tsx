"use client";

import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Check,
  Clapperboard,
  MapPin,
  PhoneCall,
  Users,
} from "lucide-react";
import React, { useState } from "react";
import type { ScriptProject } from "@/types";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Modal } from "./ui/Modal";

interface ScriptCardProps {
  project: ScriptProject;
  saved: boolean;
  onToggleSave: (project: ScriptProject) => void;
  onRequestCall: (project: ScriptProject) => void;
}

export function ScriptCard({
  project,
  saved,
  onToggleSave,
  onRequestCall,
}: ScriptCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="flex flex-col border border-line bg-card transition-colors duration-300 hover:border-[#454545]">
        <div className="relative aspect-[16/9] overflow-hidden bg-surface">
          <ImageWithFallback
            src={project.visual}
            alt={`Visual reference for ${project.title}`}
            sizes="(max-width: 768px) 100vw, 420px"
            className="transition-transform duration-500 hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 border border-ivory/20 bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
            {project.genre}
          </span>
          <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
            {project.status}
          </span>
          {saved && (
            <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-amber bg-ink/75 text-amber">
              <Bookmark size={14} />
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="display-serif text-3xl leading-none text-ivory">
              {project.title}
            </h3>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Directed by <span className="text-amber">{project.director}</span>
          </p>
          <p className="mt-4 flex-1 text-xs leading-relaxed text-ivory/85">
            {project.logline}
          </p>

          <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-line py-3 text-center">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">Locations</dt>
              <dd className="mt-1 font-mono text-sm text-ivory">{project.locations}</dd>
            </div>
            <div className="border-x border-line">
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">Actors</dt>
              <dd className="mt-1 font-mono text-sm text-ivory">{project.actors}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">Shoot</dt>
              <dd className="mt-1 font-mono text-sm text-ivory">{project.shootingDuration}</dd>
            </div>
          </dl>

          <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
            <span>Budget</span>
            <span className="font-mono text-ivory/90">{project.budgetCategory}</span>
          </div>

          <div className="mt-5 grid gap-2">
            <Button size="sm" onClick={() => setOpen(true)} className="w-full">
              View Project <ArrowUpRight size={13} />
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant={saved ? "outline" : "ghost"}
                onClick={() => onToggleSave(project)}
                aria-pressed={saved}
                className="border border-line"
              >
                {saved ? <Check size={12} className="text-amber" /> : <Bookmark size={12} />}
                {saved ? "Saved" : "Save"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onRequestCall(project)}
              >
                <PhoneCall size={12} /> Request a Call
              </Button>
            </div>
          </div>
        </div>
      </article>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        eyebrow={`${project.genre} · One-page pitch`}
        title={project.title}
        size="xl"
      >
        <div className="relative aspect-[21/9] overflow-hidden border border-line bg-surface">
          <ImageWithFallback
            src={project.visual}
            alt={`Visual reference for ${project.title}`}
            sizes="(max-width: 768px) 100vw, 960px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <p className="display-serif text-3xl text-ivory sm:text-4xl">
              {project.title}
            </p>
            <span className="border border-amber/60 bg-ink/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
              {project.status}
            </span>
          </div>
        </div>

        <p className="mt-6 font-display text-2xl leading-snug text-ivory">
          “{project.logline}”
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Written &amp; directed by {project.director} · Added {project.createdAt}
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          <div className="border border-line bg-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Estimated budget</p>
            <p className="mt-2 text-sm text-ivory">{project.budgetDh}</p>
            <p className="mt-1 text-[11px] text-muted">{project.budgetCategory}</p>
          </div>
          <div className="border border-line bg-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Production scale</p>
            <p className="mt-2 text-sm text-ivory">
              {project.locations} location{project.locations === 1 ? "" : "s"} · {project.actors} actor{project.actors === 1 ? "" : "s"}
            </p>
            <p className="mt-1 text-[11px] text-muted">{project.shootingDuration} of shooting</p>
          </div>
          <div className="border border-line bg-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Format &amp; language</p>
            <p className="mt-2 text-sm text-ivory">{project.format}</p>
            <p className="mt-1 text-[11px] text-muted">{project.language}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="eyebrow mb-3">Synopsis</p>
            <p className="text-sm leading-[1.85] text-ivory/90">{project.synopsis}</p>
            <p className="eyebrow mt-7 mb-3">Director&apos;s statement</p>
            <p className="border-l-2 border-amber pl-4 font-display text-xl italic leading-relaxed text-ivory/90">
              {project.directorStatement}
            </p>
          </div>
          <div className="space-y-6">
            <div className="border border-line bg-card p-5">
              <p className="eyebrow mb-3 flex items-center gap-2">
                <Users size={13} /> Key roles
              </p>
              <ul className="space-y-2 text-xs text-ivory/85">
                {project.keyRoles.map((role) => (
                  <li key={role} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-amber" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-card p-5">
              <p className="eyebrow mb-3 flex items-center gap-2">
                <Clapperboard size={13} /> What the director needs
              </p>
              <p className="text-xs leading-relaxed text-muted">
                A producer or co-producer who believes in contained, performance-led
                cinema and can support a focused {project.shootingDuration} shoot in Morocco.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted">
                <MapPin size={12} className="text-amber" /> Morocco ·{" "}
                <Calendar size={12} className="text-amber" /> Pre-production ready
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <p className="text-xs text-muted">Full pitch deck &amp; script excerpts available on request.</p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onToggleSave(project)}
            >
              {saved ? <Check size={13} className="text-amber" /> : <Bookmark size={13} />}
              {saved ? "Saved to slate" : "Save project"}
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setOpen(false);
                onRequestCall(project);
              }}
            >
              <PhoneCall size={13} /> Request a Call
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
