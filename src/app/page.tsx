"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Film,
  Play,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { OpportunityCard } from "@/components/OpportunityCard";
import { ProfileCard } from "@/components/ProfileCard";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import { filmmakers, opportunities, videoDemos } from "@/data/mockData";
import type { Role } from "@/types";

export default function LandingPage() {
  const router = useRouter();
  const { setRole } = useApp();
  const [joinOpen, setJoinOpen] = useState(false);

  const featuredTalent = filmmakers.filter((f) => f.featured).slice(0, 4);
  const featuredOpportunities = opportunities.slice(0, 3);

  const selectRole = (role: Role, href: string) => {
    setRole(role);
    router.push(href);
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/hero-main.jpg"
            alt="Cinema projector and film atmosphere"
            priority
            sizes="100vw"
            className="opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-10 lg:pb-24 lg:pt-28">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/80 pb-5">
            <p className="eyebrow">The next generation of Moroccan cinema</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Casablanca · Rabat · Marrakech · Tangier
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <h1 className="display-serif max-w-3xl text-[clamp(3.4rem,8vw,7.2rem)] text-ivory">
                Your next scene
                <br />
                <span className="italic text-amber">starts here.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                A space where emerging filmmakers meet independent producers.
                Showcase your craft, discover opportunities and bring new stories
                to life.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Button href="#roles" size="lg">
                  Choose Your Role <ArrowRight size={15} />
                </Button>
                <Button href="#talent" variant="ghost" size="lg">
                  Meet the Talent <ArrowUpRight size={15} />
                </Button>
              </div>
            </div>

            <div className="hidden border-l border-line/80 pl-8 lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">
                Frame 001 / 024
              </p>
              <p className="mt-4 font-display text-2xl italic leading-snug text-ivory/90">
                “Where the next generation of cinema meets opportunity.”
              </p>
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="h-px w-10 bg-amber" />
                FRAMEWORK · EST. 2026
              </div>
            </div>
          </div>

          {/* ROLE CARDS */}
          <div id="roles" className="mt-16 grid gap-5 md:grid-cols-2">
            <article className="group relative overflow-hidden border border-line bg-card/95 backdrop-blur-sm transition-colors duration-300 hover:border-amber/60">
              <div className="absolute right-0 top-0 h-full w-2/5 opacity-35">
                <ImageWithFallback
                  src="/images/camera-rig.jpg"
                  alt="Film camera on set"
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-card via-card/40 to-transparent" />
              </div>
              <div className="relative p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-line text-amber">
                    <Play size={16} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    01 / Graduate
                  </span>
                </div>
                <p className="eyebrow mt-7">Create &amp; apply</p>
                <h2 className="display-serif mt-2 text-4xl text-ivory sm:text-5xl">
                  I&apos;m a Cinema Graduate
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Show what you can do. Build your portfolio, discover film
                  opportunities and connect with producers.
                </p>
                <Button
                  onClick={() => selectRole("graduate", "/portfolio")}
                  size="lg"
                  className="mt-8"
                >
                  Explore as Graduate <ArrowRight size={15} />
                </Button>
              </div>
            </article>

            <article className="group relative overflow-hidden border border-line bg-card/95 backdrop-blur-sm transition-colors duration-300 hover:border-amber/60">
              <div className="absolute right-0 top-0 h-full w-2/5 opacity-35">
                <ImageWithFallback
                  src="/images/cinema-hall.jpg"
                  alt="Cinema interior"
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-card via-card/40 to-transparent" />
              </div>
              <div className="relative p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-line text-amber">
                    <UserRound size={16} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    02 / Producer
                  </span>
                </div>
                <p className="eyebrow mt-7">Discover &amp; produce</p>
                <h2 className="display-serif mt-2 text-4xl text-ivory sm:text-5xl">
                  I&apos;m a Producer
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Discover emerging talent, explore original scripts and find
                  your next production crew.
                </p>
                <Button
                  onClick={() => selectRole("producer", "/discover")}
                  size="lg"
                  className="mt-8"
                >
                  Explore as Producer <ArrowRight size={15} />
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* MANIFESTO / ABOUT */}
      <section id="about" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow">Why FRAMEWORK</p>
              <h2 className="display-serif mt-4 text-5xl leading-[0.98] text-ivory sm:text-6xl">
                Built on craft,
                <br />
                <span className="italic text-amber">not credentials.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
                A CV cannot show how someone handles one camera in a noisy
                street, rescues a dialogue take or cuts a scene for suspense.
                FRAMEWORK makes practical ability visible.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Play,
                  number: "01",
                  title: "Micro-demos",
                  text: "30–60 second proofs of craft: the tools, the constraint and the solution.",
                },
                {
                  icon: Film,
                  number: "02",
                  title: "Original scripts",
                  text: "One-page pitches with honest budgets, locations, cast and shooting days.",
                },
                {
                  icon: Clapperboard,
                  number: "03",
                  title: "Real open calls",
                  text: "Independent Moroccan productions looking for their next collaborator.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border border-line bg-card p-6">
                    <div className="flex items-center justify-between text-amber">
                      <Icon size={18} strokeWidth={1.5} />
                      <span className="font-mono text-[10px] text-muted">{item.number}</span>
                    </div>
                    <h3 className="display-serif mt-6 text-2xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {[
              [String(filmmakers.length), "Emerging filmmakers"],
              [String(videoDemos.length), "Practical micro-demos"],
              ["9", "Original scripts"],
              ["9", "Open calls in Morocco"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="display-serif text-4xl text-amber sm:text-5xl">{value}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TALENT */}
      <section id="talent" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
          <div>
            <p className="eyebrow">Featured talent</p>
            <h2 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
              Meet the next generation.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted">
              Graduates and independent filmmakers from across Morocco, presenting
              what they can actually do on set and in the edit suite.
            </p>
          </div>
          <Button href="/discover" variant="outline" size="md">
            Explore All Talent <ArrowUpRight size={14} />
          </Button>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTalent.map((filmmaker) => (
            <ProfileCard key={filmmaker.id} filmmaker={filmmaker} />
          ))}
        </div>
      </section>

      {/* FEATURED OPPORTUNITIES */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="eyebrow">Open calls</p>
              <h2 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
                Stories waiting to be made.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-muted">
                Independent productions actively looking for editors, camera
                assistants, sound recordists and crew.
              </p>
            </div>
            <Button href="/opportunities" variant="outline" size="md">
              See All Open Calls <ArrowUpRight size={14} />
            </Button>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {featuredOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
                onApply={(opp) => router.push(`/opportunities?apply=${opp.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/cinema-screen.jpg"
            alt="Cinematic screen glow"
            sizes="100vw"
            className="opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 py-24 text-center sm:px-6 lg:px-10 lg:py-32">
          <p className="eyebrow flex items-center justify-center gap-2">
            <Sparkles size={13} /> Your first credit is one frame away
          </p>
          <h2 className="display-serif mx-auto mt-6 max-w-3xl text-5xl text-ivory sm:text-7xl">
            Your work deserves <span className="italic text-amber">to be seen.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted">
            Join a community built around demonstrable talent, honest budgets and
            the next wave of Moroccan storytelling.
          </p>
          <Button size="lg" onClick={() => setJoinOpen(true)} className="mt-9">
            Join FRAMEWORK <ArrowRight size={15} />
          </Button>
        </div>
      </section>

      <Modal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        eyebrow="Get started"
        title="Which side of the frame are you on?"
        size="lg"
      >
        <p className="mb-6 text-sm leading-relaxed text-muted">
          Choose a role to enter the interactive prototype. You can switch
          between Graduate and Producer views at any time from the navigation.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setJoinOpen(false);
              selectRole("graduate", "/portfolio");
            }}
            className="border border-line bg-card p-6 text-left transition-colors hover:border-amber cursor-pointer"
          >
            <Play size={18} className="text-amber" />
            <h3 className="display-serif mt-4 text-2xl text-ivory">Cinema Graduate</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Present your micro-demos, apply to open calls and manage responses.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
              Enter <ArrowRight size={12} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setJoinOpen(false);
              selectRole("producer", "/discover");
            }}
            className="border border-line bg-card p-6 text-left transition-colors hover:border-amber cursor-pointer"
          >
            <UserRound size={18} className="text-amber" />
            <h3 className="display-serif mt-4 text-2xl text-ivory">Producer</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Watch verified craft demos, shortlist talent and discover scripts.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
              Enter <ArrowRight size={12} />
            </span>
          </button>
        </div>
      </Modal>
    </>
  );
}
