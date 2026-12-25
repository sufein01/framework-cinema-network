"use client";

import { CalendarClock, CheckCircle2, PhoneCall } from "lucide-react";
import React, { useMemo, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { ScriptCard } from "@/components/ScriptCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterChip } from "@/components/ui/FilterChip";
import { Modal } from "@/components/ui/Modal";
import { SearchField } from "@/components/ui/SearchField";
import { useApp } from "@/context/AppContext";
import { GENRES, scriptProjects } from "@/data/mockData";
import type { ScriptGenre, ScriptProject } from "@/types";

export default function ScriptsPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<"All" | ScriptGenre>("All");
  const [callTarget, setCallTarget] = useState<ScriptProject | null>(null);
  const [callSent, setCallSent] = useState(false);
  const { savedScriptIds, toggleSaveScript, addApplication } = useApp();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scriptProjects.filter((p) => {
      if (genre !== "All" && p.genre !== genre) return false;
      if (!q) return true;
      return [
        p.title,
        p.genre,
        p.director,
        p.logline,
        p.budgetCategory,
        p.status,
        p.language,
        p.synopsis,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, genre]);

  const confirmCall = () => {
    if (!callTarget) return;
    addApplication({
      id: `app-${Date.now()}`,
      type: "script-call",
      projectTitle: callTarget.title,
      recipientName: callTarget.director,
      graduateName: "Nisrine Hamdi",
      graduateRole: "Video Editor",
      graduateLocation: "Casablanca",
      avatar: "/images/portrait-1.jpg",
      demoId: "demo-1",
      demoTitle: "Rain on the Corniche",
      whyInterested: `I would love to discuss ${callTarget.title} and the specific visual approach behind it. The premise feels both grounded and cinematic.`,
      contribution:
        "A practical perspective on shaping rhythm in the edit and keeping a contained production focused on performance.",
      availabilityEquipment:
        "Available for a 15-minute call this week; based in Casablanca with a portable post-production kit.",
      appliedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "New",
    });
    setCallSent(true);
  };

  return (
    <AppLayout active="scripts">
      <div className="border-b border-line pb-8">
        <p className="eyebrow">Script &amp; pitch hub</p>
        <h1 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
          Stories begin with an idea.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          Discover original scripts and ambitious projects from emerging
          filmmakers.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <SearchField
          label="Search scripts and directors"
          value={query}
          onChange={setQuery}
          placeholder="Search by title, director, genre or logline…"
          className="max-w-lg"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
          {GENRES.map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={genre === item}
              onClick={() => setGenre(item)}
              count={
                item === "All"
                  ? scriptProjects.length
                  : scriptProjects.filter((p) => p.genre === item).length
              }
            />
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-y border-line py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>{visible.length} projects in the hub</span>
        <span>{savedScriptIds.length} saved to your slate</span>
      </div>

      {visible.length > 0 ? (
        <div className="mt-7 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
          {visible.map((project) => (
            <ScriptCard
              key={project.id}
              project={project}
              saved={savedScriptIds.includes(project.id)}
              onToggleSave={(p) => toggleSaveScript(p.id, p.title)}
              onRequestCall={(p) => {
                setCallSent(false);
                setCallTarget(p);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7">
          <EmptyState
            title="No scripts found."
            description="Adjust the genre filter or search term to explore more original projects from emerging Moroccan directors."
            actionLabel="Clear filters"
            onAction={() => {
              setQuery("");
              setGenre("All");
            }}
          />
        </div>
      )}

      <Modal
        open={callTarget !== null}
        onClose={() => setCallTarget(null)}
        eyebrow="Request a call"
        title={callSent ? "Request sent" : `Speak with ${callTarget?.director ?? ""}`}
        size="md"
      >
        {callSent ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-amber/60 bg-amber/10 text-amber">
              <CheckCircle2 size={26} />
            </div>
            <h3 className="display-serif mt-5 text-3xl text-ivory">
              Your call request has been sent.
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-muted">
              {callTarget?.director} has received your interest in{" "}
              <span className="text-ivory">{callTarget?.title}</span> along with
              your attached micro-demo. Responses appear in your Inbox.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Button
                href="/inbox?view=graduate"
                onClick={() => setCallTarget(null)}
                size="sm"
              >
                Open Inbox
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCallTarget(null)}
              >
                Continue exploring
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="border border-line bg-card p-5">
              <p className="eyebrow">{callTarget?.genre} · {callTarget?.format}</p>
              <h3 className="display-serif mt-2 text-3xl text-ivory">
                {callTarget?.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {callTarget?.logline}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <span>Budget: {callTarget?.budgetCategory}</span>
                <span>·</span>
                <span>{callTarget?.shootingDuration}</span>
                <span>·</span>
                <span>{callTarget?.status}</span>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 border border-line bg-[#161616] p-4">
              <CalendarClock size={18} className="mt-0.5 shrink-0 text-amber" />
              <p className="text-xs leading-relaxed text-muted">
                A quick 15-minute introductory call helps both sides check the
                story, schedule and budget expectations. Your demo{" "}
                <span className="text-ivory">“Rain on the Corniche”</span> will
                be attached automatically.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setCallTarget(null)}>
                Cancel
              </Button>
              <Button size="sm" onClick={confirmCall}>
                <PhoneCall size={13} /> Confirm Call Request
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
