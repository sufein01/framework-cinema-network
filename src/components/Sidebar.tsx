"use client";

import {
  ArrowUpRight,
  Bookmark,
  Clapperboard,
  Film,
  Inbox,
  Layers,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

type Context = "discover" | "scripts" | "opportunities" | "inbox" | "portfolio";

const graduateNav = [
  { label: "My Portfolio", href: "/portfolio", icon: Clapperboard },
  { label: "Open Calls", href: "/opportunities", icon: Layers },
  { label: "Script Hub", href: "/scripts", icon: Film },
  { label: "My Applications", href: "/inbox?view=graduate&tab=applications", icon: Inbox },
];

const producerNav = [
  { label: "Discover Talent", href: "/discover", icon: Clapperboard },
  { label: "Script Hub", href: "/scripts", icon: Film },
  { label: "Open Calls", href: "/opportunities", icon: Layers },
  { label: "Producer Inbox", href: "/inbox?view=producer", icon: Inbox },
];

export function Sidebar({ active }: { active: Context }) {
  const {
    role,
    setRole,
    shortlistedDemoIds,
    savedScriptIds,
    applications,
    notifications,
    resetDemo,
  } = useApp();
  const pathname = usePathname();
  const links = role === "producer" ? producerNav : graduateNav;
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <aside className="hidden w-60 shrink-0 lg:block" aria-label="Workspace sidebar">
      <div className="sticky top-24 space-y-6">
        <div className="border border-line bg-surface p-5">
          <p className="eyebrow mb-3">Workspace</p>
          <p className="display-serif text-2xl leading-tight text-ivory">
            {role === "producer" ? "Producer desk" : "Graduate desk"}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            {role === "producer"
              ? "Curate talent, read pitches and build your next crew."
              : "Present your craft, follow applications and answer invitations."}
          </p>
          <button
            type="button"
            onClick={() => setRole(role === "producer" ? "graduate" : "producer")}
            className="mt-4 inline-flex w-full items-center justify-between border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-amber transition-colors hover:border-amber cursor-pointer"
          >
            Switch to {role === "producer" ? "Graduate" : "Producer"}
            <ArrowUpRight size={13} />
          </button>
        </div>

        <nav aria-label="Workspace sections" className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            const isActive =
              active === "inbox"
                ? pathname === "/inbox"
                : pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 border px-3.5 py-3 text-xs transition-colors ${
                  isActive
                    ? "border-amber/50 bg-amber/[0.07] text-ivory"
                    : "border-transparent text-muted hover:border-line hover:bg-surface hover:text-ivory"
                }`}
              >
                <Icon size={15} className={isActive ? "text-amber" : "text-muted"} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border border-line bg-surface p-5">
          <p className="eyebrow mb-4">Your slate</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-muted">
                <Sparkles size={13} className="text-amber" /> Shortlisted demos
              </span>
              <span className="font-mono text-ivory">{shortlistedDemoIds.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-muted">
                <Bookmark size={13} className="text-amber" /> Saved scripts
              </span>
              <span className="font-mono text-ivory">{savedScriptIds.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-muted">
                <Inbox size={13} className="text-amber" /> Applications
              </span>
              <span className="font-mono text-ivory">{applications.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted">Unread alerts</span>
              <span className="font-mono text-amber">{unread}</span>
            </div>
          </div>
        </div>

        <div className="border border-line bg-[#161616] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Demo prototype
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-muted/80">
            Actions are saved in your browser only. No real accounts, payments
            or production services are connected.
          </p>
          <button
            type="button"
            onClick={resetDemo}
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-amber hover:underline cursor-pointer"
          >
            <RotateCcw size={11} /> Reset demo data
          </button>
        </div>
      </div>
    </aside>
  );
}
