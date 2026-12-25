"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Film,
  MapPin,
  Play,
  Send,
  UserRound,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { getCreator, videoDemos } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import type { Application, Opportunity } from "@/types";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Modal } from "./ui/Modal";

interface PitchComposerProps {
  open: boolean;
  onClose: () => void;
  mode: "opportunity" | "micro-pitch" | "script-call";
  contextTitle: string;
  recipient: string;
  opportunity?: Opportunity;
  fixedDemoId?: string;
}

const graduateProfile = {
  name: "Nisrine Hamdi",
  role: "Video Editor",
  location: "Casablanca",
  avatar: "/images/portrait-1.jpg",
};

export function PitchComposer({
  open,
  onClose,
  mode,
  contextTitle,
  recipient,
  opportunity,
  fixedDemoId,
}: PitchComposerProps) {
  const { addApplication } = useApp();
  const [demoId, setDemoId] = useState(fixedDemoId ?? "demo-1");
  const [why, setWhy] = useState("");
  const [contribution, setContribution] = useState("");
  const [availability, setAvailability] = useState("");
  const [view, setView] = useState<"compose" | "preview" | "sent">("compose");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const idCounter = useRef(0);

  useEffect(() => {
    if (open) {
      // Reset the composer each time it opens for a fresh submission.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional reset on modal open
      setDemoId(fixedDemoId ?? "demo-1");
      setView("compose");
      setErrors({});
      setWhy("");
      setContribution("");
      setAvailability("");
    }
  }, [open, fixedDemoId, contextTitle]);

  const selectedDemo = videoDemos.find((d) => d.id === demoId) ?? videoDemos[0];
  const demoCreator = getCreator(selectedDemo.creatorId);

  const labels =
    mode === "micro-pitch"
      ? {
          why: "Why are you interested in this project?",
          whyHint: "Connect your instinct for the story to something specific in the brief.",
          contribution: "What can you contribute?",
          contributionHint: "Be concrete about your craft, workflow or on-set attitude.",
          availability: "What is your availability and equipment?",
          availabilityHint: "Dates, location, and the kit you can bring on day one.",
        }
      : {
          why: "Why are you a fit for this role?",
          whyHint: "Reference the project, the location or the specific challenge.",
          contribution: "What can you contribute to the production?",
          contributionHint: "Describe the practical skills and solutions you bring.",
          availability: "Availability & equipment",
          availabilityHint: "When you can start, where you are based, and your kit.",
        };

  const validate = () => {
    const next: Record<string, string> = {};
    if (why.trim().length < 15) next.why = "Write at least 15 characters.";
    if (contribution.trim().length < 15)
      next.contribution = "Write at least 15 characters.";
    if (availability.trim().length < 15)
      next.availability = "Write at least 15 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildApplication = (id: string, appliedAt: string): Application => ({
    id,
    type:
      mode === "opportunity"
        ? "opportunity"
        : mode === "script-call"
        ? "script-call"
        : "micro-pitch",
    opportunityId: opportunity?.id,
    projectTitle: contextTitle,
    recipientName: recipient,
    graduateName: graduateProfile.name,
    graduateRole: graduateProfile.role,
    graduateLocation: graduateProfile.location,
    avatar: graduateProfile.avatar,
    demoId: selectedDemo.id,
    demoTitle: selectedDemo.title,
    whyInterested: why.trim(),
    contribution: contribution.trim(),
    availabilityEquipment: availability.trim(),
    appliedAt,
    status: "New",
  });

  const handlePreview = () => {
    if (validate()) setView("preview");
  };

  const handleSubmit = () => {
    if (!validate()) {
      setView("compose");
      return;
    }
    idCounter.current += 1;
    const id = `app-submission-${idCounter.current}`;
    const appliedAt = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    addApplication(buildApplication(id, appliedAt));
    setView("sent");
  };

  const fieldClass = (key: string) =>
    `w-full resize-y border bg-surface px-4 py-3 text-sm text-ivory placeholder:text-muted/50 focus:outline-none ${
      errors[key] ? "border-[#b06b5a]" : "border-line focus:border-amber"
    }`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={
        view === "sent"
          ? "Submission complete"
          : mode === "micro-pitch"
          ? "Guided micro-pitch · 3 steps"
          : "Application with micro-demo"
      }
      title={
        view === "sent"
          ? "Pitch sent"
          : view === "preview"
          ? "Preview your application"
          : `Apply · ${contextTitle}`
      }
      size="lg"
    >
      {view === "sent" ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center border border-amber/60 bg-amber/10 text-amber">
            <CheckCircle2 size={30} strokeWidth={1.5} />
          </div>
          <h3 className="display-serif mt-6 text-3xl text-ivory">
            Your pitch has been sent successfully.
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            {recipient} now has your three-line pitch and attached micro-demo.
            Track the response in your Graduate Inbox.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              href="/inbox?view=graduate&tab=applications"
              onClick={onClose}
            >
              View My Applications <ArrowRight size={14} />
            </Button>
            <Button variant="outline" onClick={onClose}>
              Back to Open Calls
            </Button>
          </div>
        </div>
      ) : view === "preview" ? (
        <div>
          <div className="border border-line bg-card p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="eyebrow">Application preview</p>
                <h3 className="display-serif mt-2 text-3xl text-ivory">
                  {contextTitle}
                </h3>
                <p className="mt-1.5 text-xs text-muted">
                  To: {recipient}
                  {opportunity ? ` · ${opportunity.requiredRole}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="relative h-10 w-10 overflow-hidden border border-line">
                  <ImageWithFallback
                    src={graduateProfile.avatar}
                    alt={graduateProfile.name}
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ivory">
                    {graduateProfile.name}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] text-muted">
                    <MapPin size={10} className="text-amber" /> {graduateProfile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-4 border border-line bg-[#181818] p-3">
              <div className="relative h-14 w-24 shrink-0 overflow-hidden border border-line bg-surface">
                <ImageWithFallback
                  src={selectedDemo.thumbnail}
                  alt={selectedDemo.title}
                  sizes="96px"
                />
                <span className="absolute bottom-1 right-1 bg-ink/85 px-1.5 py-0.5 font-mono text-[9px] text-amber">
                  {selectedDemo.duration}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                  Attached micro-demo
                </p>
                <p className="mt-1 truncate text-sm text-ivory">{selectedDemo.title}</p>
                <p className="truncate text-[11px] text-muted">
                  {demoCreator.role} · {selectedDemo.tools.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {[
                [labels.why, why.trim()],
                [labels.contribution, contribution.trim()],
                [labels.availability, availability.trim()],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                    {label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("compose")}
            >
              <ArrowLeft size={13} /> Edit pitch
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSubmit}>
                <Send size={13} /> Submit application
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3 border border-line bg-card px-4 py-3 text-xs">
            <span className="flex items-center gap-2 text-amber">
              <UserRound size={14} /> {graduateProfile.name}
            </span>
            <span className="text-muted">→</span>
            <span className="text-ivory">{recipient}</span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {opportunity ? opportunity.location : "Morocco"}
            </span>
          </div>

          <p className="eyebrow mb-3">
            {mode === "micro-pitch"
              ? "Attached micro-demo (selected)"
              : "1 · Select a portfolio demo"}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {videoDemos.slice(0, 4).map((demo) => {
              const active = demo.id === demoId;
              return (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => setDemoId(demo.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-3 border p-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-amber bg-amber/[0.07]"
                      : "border-line bg-card hover:border-[#4a4a4a]"
                  }`}
                >
                  <div className="relative h-12 w-20 shrink-0 overflow-hidden border border-line bg-surface">
                    <ImageWithFallback
                      src={demo.thumbnail}
                      alt={demo.title}
                      sizes="80px"
                    />
                    <span className="absolute bottom-0.5 right-0.5 bg-ink/85 px-1 font-mono text-[8px] text-amber">
                      {demo.duration}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-ivory">
                      {demo.title}
                    </p>
                    <p className="truncate font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                      {demo.category} · <Play size={8} className="inline" /> demo
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-7 space-y-5">
            {[
              {
                key: "why",
                label: `2 · ${labels.why}`,
                hint: labels.whyHint,
                value: why,
                setter: setWhy,
                rows: 3,
              },
              {
                key: "contribution",
                label: `3 · ${labels.contribution}`,
                hint: labels.contributionHint,
                value: contribution,
                setter: setContribution,
                rows: 3,
              },
              {
                key: "availability",
                label: `4 · ${labels.availability}`,
                hint: labels.availabilityHint,
                value: availability,
                setter: setAvailability,
                rows: 2,
              },
            ].map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`pitch-${field.key}`}
                  className="eyebrow block mb-1.5"
                >
                  {field.label}
                </label>
                <p className="mb-2 text-[11px] text-muted">{field.hint}</p>
                <textarea
                  id={`pitch-${field.key}`}
                  rows={field.rows}
                  value={field.value}
                  onChange={(e) => {
                    field.setter(e.target.value);
                    if (errors[field.key]) {
                      setErrors((prev) => ({ ...prev, [field.key]: "" }));
                    }
                  }}
                  aria-invalid={Boolean(errors[field.key])}
                  className={fieldClass(field.key)}
                  placeholder={
                    field.key === "why"
                      ? "e.g. The contained two-hander structure and Tangier atmosphere match the work I have been building..."
                      : field.key === "contribution"
                      ? "e.g. A disciplined first assembly plus clean location-audio repair from noisy street takes..."
                      : "e.g. Available from 5 January in Casablanca; Premiere Pro, Audition, portable SSDs..."
                  }
                />
                {errors[field.key] && (
                  <p className="mt-1.5 text-[11px] text-[#d59a8b]">
                    {errors[field.key]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <Film size={13} className="text-amber" /> Demo attached automatically
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button size="sm" onClick={handlePreview}>
                <Eye size={13} /> Preview Application <ArrowRight size={13} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
