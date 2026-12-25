"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  Film,
  MapPin,
  Pencil,
  Play,
  Plus,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { DemoPlayer } from "@/components/DemoPlayer";
import { PitchComposer } from "@/components/PitchComposer";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useApp } from "@/context/AppContext";
import { getDemo, opportunities, videoDemos } from "@/data/mockData";
import type { VideoDemo } from "@/types";

const graduateProfile = {
  name: "Nisrine Hamdi",
  role: "Video Editor",
  discipline: "Editing",
  location: "Casablanca, Morocco",
  bio: "Editor drawn to rhythm, silence and the tension between cuts. Recently graduated from the Higher Institute of Cinema and Audiovisual Arts (ISCA), I build stories from imperfect footage — street noise, one-camera setups, tight deadlines — and turn constraints into style.",
  avatar: "/images/portrait-1.jpg",
  cover: "/images/edit-suite.jpg",
  skills: ["Adobe Premiere Pro", "DaVinci Resolve", "Audition", "Sound Cleanup", "Narrative Pacing", "Color Grading", "Subtitling"],
  tools: ["MacBook Pro + Premiere Pro", "Audition for dialogue cleanup", "DaVinci Resolve for finish", "SSD media kit"],
  availability: "Available from January 2027 · Casablanca & remote post-production",
  education: "ISCA — Higher Institute of Cinema and Audiovisual Arts, Casablanca (2026)",
};

export default function PortfolioPage() {
  const { applications, shortlistedDemoIds, pushToast } = useApp();
  const [watchDemo, setWatchDemo] = useState<VideoDemo | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [draftBio, setDraftBio] = useState(graduateProfile.bio);
  const [savedBio, setSavedBio] = useState(graduateProfile.bio);
  const [draftAvailability, setDraftAvailability] = useState(graduateProfile.availability);
  const [savedAvailability, setSavedAvailability] = useState(graduateProfile.availability);

  // Demos owned by Nisrine (fm-1) in mock data
  const myDemos = useMemo(() => videoDemos.filter((d) => d.creatorId === "fm-1"), []);
  const myApplications = useMemo(
    () => applications.filter((a) => a.graduateName === graduateProfile.name),
    [applications]
  );
  const shortlistedCount = myDemos.filter((d) => shortlistedDemoIds.includes(d.id)).length;

  const handleSaveProfile = () => {
    setSavedBio(draftBio.trim() || graduateProfile.bio);
    setSavedAvailability(draftAvailability.trim() || graduateProfile.availability);
    setEditOpen(false);
    pushToast("Portfolio profile updated (saved in this demo session).", "success");
  };

  return (
    <AppLayout active="portfolio">
      {/* Header / cover */}
      <div className="border border-line bg-surface">
        <div className="relative h-52 overflow-hidden border-b border-line sm:h-64">
          <ImageWithFallback
            src={graduateProfile.cover}
            alt="Editing suite cover image"
            sizes="100vw"
            priority
            className="opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:left-6 sm:right-6">
            <p className="eyebrow">Graduate portfolio · Public profile preview</p>
            <Button size="sm" variant="outline" onClick={() => { setDraftBio(savedBio); setDraftAvailability(savedAvailability); setEditOpen(true); }}>
              <Pencil size={13} /> Edit profile
            </Button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="relative -mt-16 h-28 w-28 shrink-0 overflow-hidden border-2 border-line bg-card sm:-mt-20 sm:h-36 sm:w-36">
              <ImageWithFallback
                src={graduateProfile.avatar}
                alt={`Portrait of ${graduateProfile.name}`}
                sizes="144px"
                priority
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{graduateProfile.discipline}</p>
                  <h1 className="display-serif mt-2 text-4xl text-ivory sm:text-5xl">
                    {graduateProfile.name}
                  </h1>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="text-ivory/90">{graduateProfile.role}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={13} className="text-amber" /> {graduateProfile.location}</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setComposeOpen(true)}>
                    <Sparkles size={13} /> New Micro-Pitch
                  </Button>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{savedBio}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {graduateProfile.skills.map((skill) => (
                  <span key={skill} className="border border-line bg-card px-2.5 py-1.5 font-mono text-[10px] text-ivory/85">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-line pt-5 text-xs text-muted sm:grid-cols-2">
                <p className="flex items-start gap-2">
                  <Clock size={14} className="mt-0.5 shrink-0 text-amber" />
                  <span><span className="text-ivory">Availability:</span> {savedAvailability}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Film size={14} className="mt-0.5 shrink-0 text-amber" />
                  <span><span className="text-ivory">Education:</span> {graduateProfile.education}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Micro-demos", value: String(myDemos.length), note: "Practical proof of craft" },
          { label: "Applications sent", value: String(myApplications.length), note: "Across open calls & scripts" },
          { label: "Shortlisted by producers", value: String(Math.max(shortlistedCount, 1)), note: "Visible in producer discovery" },
          { label: "Profile status", value: "Live", note: "Ready to be discovered" },
        ].map((stat) => (
          <div key={stat.label} className="border border-line bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{stat.label}</p>
            <p className="display-serif mt-3 text-4xl text-amber">{stat.value}</p>
            <p className="mt-1.5 text-[11px] text-muted">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Demos */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow">Micro-demo portfolio</p>
              <h2 className="display-serif mt-2 text-4xl text-ivory">Show, don&apos;t tell.</h2>
              <p className="mt-2 text-sm text-muted">Each demo states the tools, the constraint and the problem solved.</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => pushToast("Demo upload is simulated in this prototype. Your existing demos are ready to share.", "info")}
            >
              <Plus size={13} /> Add demo
            </Button>
          </div>

          <div className="mt-6 space-y-5">
            {myDemos.map((demo) => (
              <article key={demo.id} className="border border-line bg-card">
                <div className="grid gap-0 md:grid-cols-[260px_minmax(0,1fr)]">
                  <button
                    type="button"
                    onClick={() => setWatchDemo(demo)}
                    className="group relative aspect-video w-full overflow-hidden bg-surface md:aspect-auto md:min-h-[220px] cursor-pointer"
                    aria-label={`Play ${demo.title}`}
                  >
                    <ImageWithFallback src={demo.thumbnail} alt={demo.title} sizes="(max-width: 768px) 100vw, 260px" className="transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-ink/30" />
                    <span className="absolute bottom-3 left-3 bg-ink/80 px-2 py-1 font-mono text-[10px] text-amber">{demo.duration}</span>
                    <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-ivory/40 bg-ink/55 text-ivory group-hover:border-amber group-hover:text-amber">
                      <Play size={16} className="ml-0.5" />
                    </span>
                  </button>
                  <div className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">{demo.category}</p>
                        <h3 className="display-serif mt-1.5 text-2xl text-ivory">{demo.title}</h3>
                      </div>
                      {shortlistedDemoIds.includes(demo.id) && (
                        <span className="border border-amber/50 bg-amber/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-amber">
                          Shortlisted
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted">{demo.description}</p>
                    <dl className="mt-4 space-y-2 text-xs">
                      <div className="flex gap-2"><dt className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Tools</dt><dd className="text-ivory/85">{demo.tools.join(" · ")}</dd></div>
                      <div className="flex gap-2"><dt className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Constraint</dt><dd className="text-muted">{demo.constraint}</dd></div>
                      <div className="flex gap-2"><dt className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Solved</dt><dd className="text-ivory/85">{demo.problemSolved}</dd></div>
                    </dl>
                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setWatchDemo(demo)}>
                        <Play size={12} /> Watch demo
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {myDemos.length === 0 && (
              <div className="border border-dashed border-line bg-surface/50 px-6 py-14 text-center">
                <Camera size={24} className="mx-auto text-amber" />
                <p className="display-serif mt-4 text-2xl text-ivory">No demos yet.</p>
                <p className="mt-2 text-sm text-muted">Add a 30–60 second clip that proves one practical skill.</p>
              </div>
            )}
          </div>
        </section>

        {/* Side column */}
        <div className="space-y-6">
          <div className="border border-line bg-surface p-5">
            <p className="eyebrow mb-4">My kit &amp; workflow</p>
            <ul className="space-y-3">
              {graduateProfile.tools.map((tool) => (
                <li key={tool} className="flex items-start gap-2.5 text-xs text-muted">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line bg-surface p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Recent applications</p>
              <Link href="/inbox?view=graduate&tab=applications" className="font-mono text-[10px] uppercase tracking-[0.1em] text-amber hover:underline">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {myApplications.length === 0 ? (
                <p className="text-xs leading-relaxed text-muted">
                  No applications sent yet. Find a role that fits your craft.
                </p>
              ) : (
                myApplications.slice(0, 3).map((app) => (
                  <div key={app.id} className="border border-line bg-card p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-ivory">{app.projectTitle}</p>
                        <p className="mt-1 text-[10px] text-muted">{app.recipientName}</p>
                      </div>
                      <StatusBadge status={app.status} />
                    </div>
                  </div>
                ))
              )}
            </div>
            <Button href="/opportunities" variant="outline" size="sm" className="mt-5 w-full">
              Browse open calls <ArrowUpRight size={13} />
            </Button>
          </div>

          <div className="border border-line bg-card p-5">
            <p className="eyebrow mb-2">Recommended for you</p>
            <p className="display-serif text-2xl text-ivory">A good next fit.</p>
            <div className="mt-4 space-y-3">
              {opportunities.filter((o) => o.category === "Editing").slice(0, 2).map((opp) => (
                <Link
                  key={opp.id}
                  href={`/opportunities?apply=${opp.id}`}
                  className="block border border-line bg-surface p-4 transition-colors hover:border-amber/50"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber">{opp.project}</p>
                  <p className="mt-1 text-sm text-ivory">{opp.title}</p>
                  <p className="mt-1 text-[11px] text-muted">{opp.location} · {opp.compensationDh}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-amber">
                    Apply with demo <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Watch modal */}
      <Modal
        open={watchDemo !== null}
        onClose={() => setWatchDemo(null)}
        eyebrow={watchDemo ? `${watchDemo.category} · ${watchDemo.duration}` : "Demo"}
        title={watchDemo?.title ?? "Demo"}
        size="lg"
      >
        {watchDemo && (
          <div>
            <DemoPlayer demo={watchDemo} />
            <div className="mt-5 grid gap-4 sm:grid-cols-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Tools</p>
                <p className="mt-1 text-muted">{watchDemo.tools.join(" · ")}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Constraint</p>
                <p className="mt-1 leading-relaxed text-muted">{watchDemo.constraint}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Problem solved</p>
                <p className="mt-1 leading-relaxed text-muted">{watchDemo.problemSolved}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit profile modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        eyebrow="Portfolio settings"
        title="Edit your profile"
        size="md"
      >
        <div className="space-y-5">
          <div>
            <label htmlFor="portfolio-bio" className="eyebrow mb-2 block">Bio</label>
            <textarea
              id="portfolio-bio"
              rows={5}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="w-full border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-ivory focus:border-amber focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="portfolio-availability" className="eyebrow mb-2 block">Availability</label>
            <input
              id="portfolio-availability"
              type="text"
              value={draftAvailability}
              onChange={(e) => setDraftAvailability(e.target.value)}
              className="w-full border border-line bg-surface px-4 py-3 text-sm text-ivory focus:border-amber focus:outline-none"
            />
          </div>
          <p className="text-[11px] leading-relaxed text-muted">
            This is a frontend prototype. Profile edits are stored locally in your browser for this demo session.
          </p>
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Button variant="outline" size="sm" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={handleSaveProfile}>Save profile</Button>
          </div>
        </div>
      </Modal>

      <PitchComposer
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        mode="micro-pitch"
        contextTitle="General Micro-Pitch"
        recipient="FRAMEWORK Producers Network"
      />
    </AppLayout>
  );
}
