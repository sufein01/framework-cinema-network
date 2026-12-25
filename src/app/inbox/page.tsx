"use client";

import {
  ArrowRight,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock3,
  Film,
  Inbox as InboxIcon,
  MailOpen,
  MapPin,
  PhoneCall,
  Play,
  Send,
  UserRound,
  X,
} from "lucide-react";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppLayout } from "@/components/AppLayout";
import { DemoPlayer } from "@/components/DemoPlayer";
import { PitchComposer } from "@/components/PitchComposer";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useApp } from "@/context/AppContext";
import { getDemo } from "@/data/mockData";
import type { Application, ApplicationStatus } from "@/types";

type ViewMode = "graduate" | "producer";
type GradTab = "all" | "applications" | "responses" | "invitations";

const statusFilters: Array<"All" | ApplicationStatus> = [
  "All",
  "New",
  "Under Review",
  "Shortlisted",
  "Interested",
  "Pass",
];

function statusHint(status: ApplicationStatus) {
  switch (status) {
    case "New":
      return "Your pitch was delivered and is waiting to be opened.";
    case "Under Review":
      return "The producer is reviewing your demo and message.";
    case "Shortlisted":
      return "You made the shortlist. A follow-up may come soon.";
    case "Interested":
      return "The producer wants to speak with you. Be ready for a quick call.";
    case "Pass":
      return "Not selected this time. Keep the demo — the right set will come.";
  }
}

function InboxContent() {
  const { role, applications, notifications, updateApplicationStatus, markAllNotificationsRead, pushToast } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter();

  const requestedView = searchParams.get("view");
  const requestedTab = searchParams.get("tab");
  const initialView: ViewMode =
    requestedView === "producer" || requestedView === "graduate"
      ? requestedView
      : role;

  const [view, setView] = useState<ViewMode>(initialView);
  const [gradTab, setGradTab] = useState<GradTab>(
    requestedTab === "applications" || requestedTab === "responses" || requestedTab === "invitations"
      ? requestedTab
      : "all"
  );
  const [statusFilter, setStatusFilter] = useState<"All" | ApplicationStatus>("All");
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    id: string;
    action: "shortlist" | "invite" | "pass";
  } | null>(null);
  const [watchDemoId, setWatchDemoId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  useEffect(() => {
    if (requestedView === "producer" || requestedView === "graduate") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync view with URL param
      setView(requestedView);
    }
  }, [requestedView]);

  useEffect(() => {
    if (
      requestedTab === "applications" ||
      requestedTab === "responses" ||
      requestedTab === "invitations"
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync tab with URL param
      setGradTab(requestedTab);
    }
  }, [requestedTab]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const graduateApps = useMemo(() => {
    // In this prototype, the signed-in graduate is Nisrine (and we also show all demo apps for realism)
    const mine = applications;
    return mine.filter((a) => {
      if (statusFilter !== "All" && a.status !== statusFilter) return false;
      if (gradTab === "applications") return true;
      if (gradTab === "responses") return a.status !== "New";
      if (gradTab === "invitations") return a.status === "Interested";
      return true;
    });
  }, [applications, statusFilter, gradTab]);

  const producerApps = useMemo(() => {
    return applications.filter((a) => (statusFilter === "All" ? true : a.status === statusFilter));
  }, [applications, statusFilter]);

  const selectedApp: Application | undefined = useMemo(() => {
    const pool = view === "producer" ? producerApps : graduateApps;
    return pool.find((a) => a.id === selectedAppId) ?? pool[0];
  }, [view, producerApps, graduateApps, selectedAppId]);

  const activeDemo = watchDemoId ? getDemo(watchDemoId) : selectedApp ? getDemo(selectedApp.demoId) : null;

  const handleAction = (id: string, action: "shortlist" | "invite" | "pass") => {
    if (action === "invite") {
      setConfirmAction({ id, action });
      return;
    }
    const status: ApplicationStatus = action === "shortlist" ? "Shortlisted" : "Pass";
    updateApplicationStatus(id, status);
    pushToast(
      action === "shortlist"
        ? "Pitch shortlisted. The graduate will see the update."
        : "Pitch marked as passed.",
      action === "shortlist" ? "success" : "neutral"
    );
  };

  const confirmInvite = () => {
    if (!confirmAction) return;
    updateApplicationStatus(confirmAction.id, "Interested");
    setConfirmAction(null);
    pushToast("Quick call invitation sent. The graduate has been notified.", "success");
  };

  const switchView = (next: ViewMode) => {
    setView(next);
    setStatusFilter("All");
    setSelectedAppId(null);
    router.replace(`/inbox?view=${next}${next === "graduate" && gradTab !== "all" ? `&tab=${gradTab}` : ""}`);
  };

  return (
    <AppLayout active="inbox">
      <div className="border-b border-line pb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Micro-pitch &amp; inbox</p>
            <h1 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
              {view === "producer" ? "Pitches, in one place." : "Your next opportunity."}
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
              {view === "producer"
                ? "Review micro-pitches from emerging Moroccan filmmakers, watch their demos and decide who to meet."
                : "Track your applications, read producer responses and reply to quick-call invitations."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {view === "graduate" && (
              <Button size="sm" onClick={() => setComposeOpen(true)}>
                <Send size={13} /> New Micro-Pitch
              </Button>
            )}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex border border-line bg-surface p-0.5" role="group" aria-label="Inbox view">
            <button
              type="button"
              onClick={() => switchView("graduate")}
              aria-pressed={view === "graduate"}
              className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                view === "graduate" ? "bg-amber text-ink font-semibold" : "text-muted hover:text-ivory"
              }`}
            >
              Graduate inbox
            </button>
            <button
              type="button"
              onClick={() => switchView("producer")}
              aria-pressed={view === "producer"}
              className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                view === "producer" ? "bg-amber text-ink font-semibold" : "text-muted hover:text-ivory"
              }`}
            >
              Producer inbox
            </button>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {applications.length} total applications · {unreadCount} unread alert{unreadCount === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        {/* LEFT COLUMN: notifications + filters */}
        <div className="space-y-6">
          <div className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
              <p className="eyebrow flex items-center gap-2">
                <Bell size={13} /> Notifications
              </p>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="font-mono text-[10px] uppercase tracking-[0.1em] text-amber hover:underline cursor-pointer"
                >
                  Mark read
                </button>
              )}
            </div>
            <ul className="divide-y divide-line/70">
              {notifications.slice(0, 4).map((n) => (
                <li key={n.id} className={`px-4 py-3.5 ${!n.read ? "bg-amber/[0.03]" : ""}`}>
                  <div className="flex items-start gap-2.5">
                    <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${!n.read ? "bg-amber" : "bg-line"}`} />
                    <div className="min-w-0">
                      <p className={`text-xs ${!n.read ? "text-ivory" : "text-ivory/75"}`}>{n.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">{n.body}</p>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">{n.time}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line bg-surface p-4">
            <p className="eyebrow mb-3">Filter by status</p>
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  aria-pressed={statusFilter === s}
                  className={`border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    statusFilter === s
                      ? "border-amber bg-amber/10 text-amber"
                      : "border-line text-muted hover:text-ivory"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {view === "graduate" && (
            <div className="border border-line bg-[#161616] p-4">
              <p className="eyebrow mb-2">Graduate tip</p>
              <p className="text-[11px] leading-relaxed text-muted">
                A strong micro-demo shows <span className="text-ivory">one constraint</span> and{" "}
                <span className="text-ivory">one solved problem</span>. Producers hire clarity, not polish alone.
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="min-w-0">
          {view === "graduate" ? (
            <div>
              <div className="flex flex-wrap gap-2 border-b border-line pb-4">
                {([
                  ["all", "All activity"],
                  ["applications", "Sent applications"],
                  ["responses", "Producer responses"],
                  ["invitations", "Quick-call invitations"],
                ] as Array<[GradTab, string]>).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setGradTab(key);
                      router.replace(`/inbox?view=graduate${key !== "all" ? `&tab=${key}` : ""}`);
                    }}
                    className={`border-b-2 px-1 pb-2 text-xs transition-colors cursor-pointer ${
                      gradTab === key
                        ? "border-amber text-ivory"
                        : "border-transparent text-muted hover:text-ivory"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {graduateApps.length === 0 ? (
                <div className="mt-6">
                  <EmptyState
                    title="No applications here yet."
                    description="When you apply to an open call or request a script call, your pitch and its status will appear here."
                    actionLabel="Browse open calls"
                    onAction={() => router.push("/opportunities")}
                  />
                </div>
              ) : (
                <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <div className="space-y-3">
                    {graduateApps.map((app) => {
                      const active = selectedApp?.id === app.id;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => setSelectedAppId(app.id)}
                          className={`w-full border p-4 text-left transition-colors cursor-pointer ${
                            active ? "border-amber bg-amber/[0.05]" : "border-line bg-card hover:border-[#454545]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-ivory">{app.projectTitle}</p>
                              <p className="mt-1 text-[11px] text-muted">
                                To {app.recipientName} · {app.graduateRole}
                              </p>
                            </div>
                            <StatusBadge status={app.status} />
                          </div>
                          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted">
                            “{app.whyInterested}”
                          </p>
                          <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">
                            <span className="flex items-center gap-1.5"><Film size={10} className="text-amber" /> {app.demoTitle}</span>
                            <span>{app.appliedAt}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedApp && (
                    <div className="border border-line bg-surface p-5 sm:p-6">
                      <p className="eyebrow">Application detail</p>
                      <h2 className="display-serif mt-2 text-3xl text-ivory">{selectedApp.projectTitle}</h2>
                      <p className="mt-1 text-xs text-muted">Sent to {selectedApp.recipientName}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <StatusBadge status={selectedApp.status} />
                        <span className="font-mono text-[10px] text-muted">{selectedApp.appliedAt}</span>
                      </div>

                      <div className="mt-5 border border-line bg-card p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Status update</p>
                        <p className="mt-2 text-xs leading-relaxed text-ivory/90">
                          {selectedApp.responseNote || statusHint(selectedApp.status)}
                        </p>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Why you were interested</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{selectedApp.whyInterested}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">What you can contribute</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{selectedApp.contribution}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Availability &amp; equipment</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{selectedApp.availabilityEquipment}</p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-line pt-5">
                        <p className="eyebrow mb-3">Attached micro-demo</p>
                        <button
                          type="button"
                          onClick={() => setWatchDemoId(selectedApp.demoId)}
                          className="group flex w-full items-center gap-4 border border-line bg-card p-3 text-left hover:border-amber/50 cursor-pointer"
                        >
                          <div className="relative h-16 w-28 shrink-0 overflow-hidden border border-line bg-surface">
                            <ImageWithFallback src={getDemo(selectedApp.demoId).thumbnail} alt={selectedApp.demoTitle} sizes="112px" />
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="flex h-8 w-8 items-center justify-center border border-ivory/40 bg-ink/60 text-ivory group-hover:border-amber group-hover:text-amber">
                                <Play size={13} className="ml-0.5" />
                              </span>
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm text-ivory">{selectedApp.demoTitle}</p>
                            <p className="mt-1 font-mono text-[10px] text-muted">{getDemo(selectedApp.demoId).duration} · {getDemo(selectedApp.demoId).category}</p>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="text-xs text-muted">
                  Review incoming pitches. Shortlist the strongest fits, invite to a quick call, or pass with one click.
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {producerApps.length} pitch{producerApps.length === 1 ? "" : "es"}
                </span>
              </div>

              {producerApps.length === 0 ? (
                <div className="mt-6">
                  <EmptyState
                    title="No pitches in this view."
                    description="Clear the status filter to see all received micro-pitches from graduates."
                    actionLabel="Clear filter"
                    onAction={() => setStatusFilter("All")}
                  />
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {producerApps.map((app) => {
                    const demo = getDemo(app.demoId);
                    return (
                      <article key={app.id} className="border border-line bg-card">
                        <div className="flex flex-col gap-5 p-5 lg:flex-row lg:p-6">
                          <div className="flex items-start gap-4 lg:w-[280px] lg:shrink-0">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-line bg-surface">
                              <ImageWithFallback src={app.avatar} alt={app.graduateName} sizes="64px" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-base font-semibold text-ivory">{app.graduateName}</p>
                              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-amber">
                                {app.graduateRole}
                              </p>
                              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted">
                                <MapPin size={11} className="text-amber" /> {app.graduateLocation}
                              </p>
                              <p className="mt-2 text-[10px] text-muted/70">Applied {app.appliedAt}</p>
                            </div>
                          </div>

                          <div className="min-w-0 flex-1 border-line lg:border-l lg:pl-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Pitch for</p>
                                <h3 className="display-serif mt-1 text-2xl text-ivory">{app.projectTitle}</h3>
                              </div>
                              <StatusBadge status={app.status} />
                            </div>

                            <div className="mt-4 grid gap-4 md:grid-cols-[180px_minmax(0,1fr)]">
                              <button
                                type="button"
                                onClick={() => { setSelectedAppId(app.id); setWatchDemoId(app.demoId); }}
                                className="group relative aspect-[16/10] overflow-hidden border border-line bg-surface cursor-pointer"
                                aria-label={`Watch ${app.graduateName}'s demo`}
                              >
                                <ImageWithFallback src={demo.thumbnail} alt={demo.title} sizes="180px" />
                                <div className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/10" />
                                <span className="absolute bottom-2 left-2 bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] text-amber">
                                  {demo.duration}
                                </span>
                                <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-ivory/40 bg-ink/55 text-ivory group-hover:border-amber group-hover:text-amber">
                                  <Play size={14} className="ml-0.5" />
                                </span>
                              </button>
                              <div className="space-y-3">
                                <div>
                                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber">Why interested</p>
                                  <p className="mt-1 text-xs leading-relaxed text-muted">{app.whyInterested}</p>
                                </div>
                                <div>
                                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber">Contribution</p>
                                  <p className="mt-1 text-xs leading-relaxed text-muted">{app.contribution}</p>
                                </div>
                                <div>
                                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber">Availability &amp; equipment</p>
                                  <p className="mt-1 text-xs leading-relaxed text-muted">{app.availabilityEquipment}</p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                                <Film size={12} className="text-amber" /> Attached: {app.demoTitle}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                <Button
                                  size="sm"
                                  variant={app.status === "Shortlisted" ? "primary" : "outline"}
                                  onClick={() => handleAction(app.id, "shortlist")}
                                  aria-pressed={app.status === "Shortlisted"}
                                >
                                  <Check size={12} /> {app.status === "Shortlisted" ? "Shortlisted" : "Shortlist"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant={app.status === "Interested" ? "primary" : "secondary"}
                                  onClick={() => handleAction(app.id, "invite")}
                                >
                                  <PhoneCall size={12} /> {app.status === "Interested" ? "Invited" : "Invite to Quick Call"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="danger"
                                  onClick={() => handleAction(app.id, "pass")}
                                >
                                  <X size={12} /> Pass
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Watch demo modal */}
      <Modal
        open={watchDemoId !== null}
        onClose={() => setWatchDemoId(null)}
        eyebrow="Attached micro-demo"
        title={activeDemo?.title ?? "Micro-demo"}
        size="lg"
      >
        {activeDemo && (
          <div>
            <DemoPlayer demo={activeDemo} />
            <div className="mt-5 grid gap-4 sm:grid-cols-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Tools</p>
                <p className="mt-1 text-muted">{activeDemo.tools.join(" · ")}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Constraint</p>
                <p className="mt-1 text-muted">{activeDemo.constraint}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">Problem solved</p>
                <p className="mt-1 text-muted">{activeDemo.problemSolved}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Invite confirmation modal */}
      <Modal
        open={confirmAction !== null}
        onClose={() => setConfirmAction(null)}
        eyebrow="Producer action"
        title="Invite to a quick call?"
        size="md"
      >
        {confirmAction && (() => {
          const target = applications.find((a) => a.id === confirmAction.id);
          if (!target) return null;
          return (
            <div>
              <div className="flex items-center gap-4 border border-line bg-card p-4">
                <div className="relative h-12 w-12 overflow-hidden border border-line">
                  <ImageWithFallback src={target.avatar} alt={target.graduateName} sizes="48px" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ivory">{target.graduateName}</p>
                  <p className="text-[11px] text-muted">{target.graduateRole} · {target.projectTitle}</p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3 border border-line bg-[#161616] p-4">
                <CalendarClock size={18} className="mt-0.5 shrink-0 text-amber" />
                <p className="text-xs leading-relaxed text-muted">
                  This sends a quick-call invitation for a 15-minute introductory conversation. The application status will
                  update to <span className="text-ivory">Interested</span> and the graduate will see a notification in their inbox.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <Button variant="outline" size="sm" onClick={() => setConfirmAction(null)}>Cancel</Button>
                <Button size="sm" onClick={confirmInvite}>
                  <PhoneCall size={13} /> Confirm Invitation
                </Button>
              </div>
            </div>
          );
        })()}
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

export default function InboxPage() {
  return (
    <Suspense
      fallback={
        <AppLayout active="inbox">
          <div className="h-64 animate-pulse border border-line bg-surface" />
        </AppLayout>
      }
    >
      <InboxContent />
    </Suspense>
  );
}
