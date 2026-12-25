"use client";

import {
  ArrowRight,
  Menu,
  Play,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/types";
import { Button } from "./ui/Button";
import { Modal } from "./ui/Modal";

const graduateLinks = [
  { label: "My Portfolio", href: "/portfolio" },
  { label: "Discover Opportunities", href: "/opportunities" },
  { label: "My Applications", href: "/inbox?view=graduate&tab=applications" },
  { label: "Inbox", href: "/inbox?view=graduate" },
];

const producerLinks = [
  { label: "Discover Talent", href: "/discover" },
  { label: "Script Hub", href: "/scripts" },
  { label: "Open Calls", href: "/opportunities" },
  { label: "Inbox", href: "/inbox?view=producer" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, notifications, hydrated } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accessModal, setAccessModal] = useState<"signin" | "start" | null>(null);

  useEffect(() => {
    // Close the mobile menu when navigation changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync on route change
    setMobileOpen(false);
  }, [pathname]);

  const links = role === "producer" ? producerLinks : graduateLinks;
  const unread = notifications.filter((n) => !n.read).length;

  const chooseRole = (next: Role, go?: string) => {
    setRole(next);
    setAccessModal(null);
    setMobileOpen(false);
    if (go) router.push(go);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0"
            aria-label="FRAMEWORK home"
          >
            <span className="relative flex h-7 w-7 items-center justify-center border border-amber/70">
              <span className="h-2.5 w-2.5 bg-amber transition-transform duration-300 group-hover:scale-75" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-[0.28em] text-ivory">
              FRAMEWORK
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 xl:flex"
          >
            {links.map((link) => {
              const active =
                pathname === link.href ||
                (link.href === "/inbox?view=producer" &&
                  pathname === "/inbox" &&
                  role === "producer");
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative text-[12px] font-medium tracking-[0.02em] transition-colors ${
                    active
                      ? "text-ivory"
                      : "text-muted hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-amber" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/#about"
              className="text-[12px] font-medium text-muted transition-colors hover:text-ivory"
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <div
              className="hidden items-center border border-line bg-surface p-0.5 md:flex"
              role="group"
              aria-label="Demo role switcher"
            >
              <button
                type="button"
                onClick={() => setRole("graduate")}
                aria-pressed={role === "graduate"}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  role === "graduate"
                    ? "bg-amber text-ink font-semibold"
                    : "text-muted hover:text-ivory"
                }`}
              >
                Graduate
              </button>
              <button
                type="button"
                onClick={() => setRole("producer")}
                aria-pressed={role === "producer"}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  role === "producer"
                    ? "bg-amber text-ink font-semibold"
                    : "text-muted hover:text-ivory"
                }`}
              >
                Producer
              </button>
            </div>

            <Link
              href="/inbox"
              aria-label={`Inbox, ${unread} unread notifications`}
              className="relative hidden h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-amber hover:text-amber sm:flex"
            >
              <span className="font-mono text-[11px]">{hydrated ? unread : 0}</span>
              {hydrated && unread > 0 && (
                <span className="absolute -right-1 -top-1 h-2 w-2 bg-amber" />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setAccessModal("signin")}
              className="hidden text-[12px] font-medium text-muted transition-colors hover:text-ivory sm:block cursor-pointer"
            >
              Sign In
            </button>

            <Button
              size="sm"
              onClick={() => setAccessModal("start")}
              className="hidden sm:inline-flex"
            >
              Get Started <ArrowRight size={13} />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-line text-ivory xl:hidden cursor-pointer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-surface px-4 py-5 xl:hidden">
            <p className="eyebrow mb-3">Demo Experience</p>
            <div className="mb-6 grid grid-cols-2 border border-line">
              <button
                type="button"
                onClick={() => setRole("graduate")}
                aria-pressed={role === "graduate"}
                className={`py-3 font-mono text-[11px] uppercase tracking-[0.12em] cursor-pointer ${
                  role === "graduate" ? "bg-amber text-ink font-semibold" : "text-muted"
                }`}
              >
                Graduate
              </button>
              <button
                type="button"
                onClick={() => setRole("producer")}
                aria-pressed={role === "producer"}
                className={`py-3 font-mono text-[11px] uppercase tracking-[0.12em] cursor-pointer ${
                  role === "producer" ? "bg-amber text-ink font-semibold" : "text-muted"
                }`}
              >
                Producer
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-line/70 py-3.5 text-sm text-ivory"
                >
                  {link.label}
                  <ArrowRight size={14} className="text-amber" />
                </Link>
              ))}
              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-3.5 text-sm text-ivory"
              >
                About
                <ArrowRight size={14} className="text-amber" />
              </Link>
            </nav>

            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setMobileOpen(false);
                  setAccessModal("signin");
                }}
                className="flex-1"
              >
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  setMobileOpen(false);
                  setAccessModal("start");
                }}
                className="flex-1"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>

      <Modal
        open={accessModal !== null}
        onClose={() => setAccessModal(null)}
        eyebrow="Interactive Prototype"
        title={accessModal === "signin" ? "Welcome back to FRAMEWORK" : "Choose your experience"}
        size="lg"
      >
        <p className="mb-6 text-sm leading-relaxed text-muted">
          FRAMEWORK is a frontend-only design prototype built around fictional
          Moroccan filmmakers and productions. Select a role to explore the
          corresponding demo experience — no account or password is required.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              chooseRole("graduate", "/portfolio")
            }
            className="group border border-line bg-card p-5 text-left transition-colors hover:border-amber cursor-pointer"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center border border-line text-amber">
              <Play size={16} />
            </div>
            <p className="eyebrow mb-1.5">Cinema Graduate</p>
            <h3 className="display-serif text-2xl text-ivory">
              Show what you can do
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Build your micro-demo portfolio, apply to open calls and track
              producer responses.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-amber">
              Enter as Graduate <ArrowRight size={13} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => chooseRole("producer", "/discover")}
            className="group border border-line bg-card p-5 text-left transition-colors hover:border-amber cursor-pointer"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center border border-line text-amber">
              <UserRound size={16} />
            </div>
            <p className="eyebrow mb-1.5">Producer</p>
            <h3 className="display-serif text-2xl text-ivory">
              Find your next crew
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Watch practical video demos, shortlist emerging talent and review
              original scripts.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-amber">
              Enter as Producer <ArrowRight size={13} />
            </span>
          </button>
        </div>
      </Modal>
    </>
  );
}
