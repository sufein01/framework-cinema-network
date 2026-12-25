"use client";

import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Play,
} from "lucide-react";
import React, { useState } from "react";
import type { Opportunity } from "@/types";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Modal } from "./ui/Modal";

interface OpportunityCardProps {
  opportunity: Opportunity;
  onApply: (opportunity: Opportunity) => void;
  applied?: boolean;
  compact?: boolean;
}

export function OpportunityCard({
  opportunity,
  onApply,
  applied = false,
  compact = false,
}: OpportunityCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <article className="group flex flex-col border border-line bg-card transition-colors duration-300 hover:border-[#454545]">
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          aria-label={`View details for ${opportunity.title}`}
          className={`relative w-full overflow-hidden bg-surface cursor-pointer ${
            compact ? "aspect-[16/8]" : "aspect-[16/9]"
          }`}
        >
          <ImageWithFallback
            src={opportunity.thumbnail}
            alt={`Production still for ${opportunity.project}`}
            sizes="(max-width: 768px) 100vw, 420px"
            className="transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 border border-ivory/20 bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
            {opportunity.type}
          </span>
          <span className="absolute bottom-3 right-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
            {opportunity.project} <ArrowUpRight size={12} />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="display-serif text-2xl leading-tight text-ivory">
                {opportunity.title}
              </h3>
              <p className="mt-1.5 text-[11px] text-muted">
                {opportunity.company}
              </p>
            </div>
            {opportunity.microDemoRequired && (
              <span className="flex shrink-0 items-center gap-1 border border-amber/40 bg-amber/[0.08] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-amber">
                <Play size={9} /> Demo
              </span>
            )}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-y-2.5 border-y border-line py-3.5 text-[11px]">
            <div className="flex items-center gap-1.5 text-muted">
              <MapPin size={12} className="text-amber" /> {opportunity.location}
            </div>
            <div className="flex items-center gap-1.5 text-muted">
              <Calendar size={12} className="text-amber" /> {opportunity.deadline}
            </div>
            <div className="text-muted">
              Experience: <span className="text-ivory">{opportunity.experience}</span>
            </div>
            <div className="text-muted">
              Rate: <span className="text-ivory">{opportunity.compensationDh}</span>
            </div>
          </dl>

          <div className="mt-auto flex items-center gap-2 pt-5">
            <Button
              size="sm"
              onClick={() => onApply(opportunity)}
              disabled={applied}
              className="flex-1"
            >
              {applied ? (
                <>
                  <CheckCircle2 size={13} /> Applied
                </>
              ) : (
                <>Apply with Micro-Demo <ArrowUpRight size={13} /></>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setDetailsOpen(true)}
              aria-label={`Details for ${opportunity.title}`}
            >
              Details
            </Button>
          </div>
        </div>
      </article>

      <Modal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        eyebrow={`${opportunity.project} · ${opportunity.type}`}
        title={opportunity.title}
        size="lg"
      >
        <div className="relative aspect-[21/9] overflow-hidden border border-line bg-surface">
          <ImageWithFallback
            src={opportunity.thumbnail}
            alt={`Production still for ${opportunity.project}`}
            sizes="(max-width: 768px) 100vw, 900px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          <p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber">
            {opportunity.company} · {opportunity.location}
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {[
            ["Role", opportunity.requiredRole],
            ["Experience", opportunity.experience],
            ["Deadline", opportunity.deadline],
            ["Compensation", opportunity.compensationDh],
          ].map(([label, value]) => (
            <div key={label} className="border border-line bg-card p-3.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber">{label}</p>
              <p className="mt-1.5 text-xs text-ivory">{value}</p>
            </div>
          ))}
        </div>

        <p className="eyebrow mt-7 mb-2.5">About the production</p>
        <p className="text-sm leading-relaxed text-ivory/90">{opportunity.description}</p>

        <p className="eyebrow mt-6 mb-2.5">What you will deliver</p>
        <ul className="space-y-2.5">
          {opportunity.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-amber" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <p className="text-xs text-muted">
            {opportunity.microDemoRequired
              ? "A 30–60 second practical micro-demo is attached to your application."
              : "A portfolio note is welcome; a micro-demo strengthens your pitch."}
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                setDetailsOpen(false);
                onApply(opportunity);
              }}
              disabled={applied}
            >
              {applied ? "Application Sent" : "Apply with Micro-Demo"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setDetailsOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
