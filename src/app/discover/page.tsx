"use client";

import { RotateCcw, Sparkles } from "lucide-react";
import React, { useMemo, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { VideoDemoCard } from "@/components/VideoDemoCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterChip } from "@/components/ui/FilterChip";
import { SearchField } from "@/components/ui/SearchField";
import { useApp } from "@/context/AppContext";
import { DISCIPLINES, getCreator, videoDemos } from "@/data/mockData";
import type { Discipline } from "@/types";

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | Discipline>("All");
  const { passedDemoIds, shortlistedDemoIds, restorePassedDemos } = useApp();

  const visibleDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videoDemos.filter((demo) => {
      if (passedDemoIds.includes(demo.id)) return false;
      if (activeFilter !== "All" && demo.category !== activeFilter) return false;
      if (!q) return true;
      const creator = getCreator(demo.creatorId);
      const haystack = [
        creator.name,
        creator.role,
        creator.location,
        creator.discipline,
        ...creator.skills,
        demo.title,
        demo.description,
        demo.tools.join(" "),
        demo.constraint,
        demo.problemSolved,
        demo.category,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeFilter, passedDemoIds]);

  const hiddenCount = passedDemoIds.length;

  return (
    <AppLayout active="discover">
      <div className="border-b border-line pb-8">
        <p className="eyebrow">Producer discovery · Video demo feed</p>
        <h1 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
          Discover emerging talent.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          Real skills. Real creativity. The next generation of cinema.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchField
            label="Search filmmakers and skills"
            value={query}
            onChange={setQuery}
            placeholder="Search by name, city, skill or tool…"
            className="max-w-lg flex-1"
          />
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <span className="flex items-center gap-1.5">
              <Sparkles size={12} className="text-amber" />
              {shortlistedDemoIds.length} shortlisted
            </span>
            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={restorePassedDemos}
                className="inline-flex items-center gap-1.5 text-amber hover:underline cursor-pointer"
              >
                <RotateCcw size={12} /> Restore {hiddenCount} passed
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by discipline">
          {DISCIPLINES.map((discipline) => (
            <FilterChip
              key={discipline}
              label={discipline}
              active={activeFilter === discipline}
              onClick={() => setActiveFilter(discipline)}
              count={
                discipline === "All"
                  ? videoDemos.length - hiddenCount
                  : videoDemos.filter(
                      (d) => d.category === discipline && !passedDemoIds.includes(d.id)
                    ).length
              }
            />
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-y border-line py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>Showing {visibleDemos.length} micro-demos</span>
        <span>30–60 sec · Practical proof of craft</span>
      </div>

      {visibleDemos.length > 0 ? (
        <div className="mt-7 grid gap-6 xl:grid-cols-2">
          {visibleDemos.map((demo) => (
            <VideoDemoCard key={demo.id} demo={demo} />
          ))}
        </div>
      ) : (
        <div className="mt-7">
          <EmptyState
            title="No demos match this cut."
            description="Try a different discipline or clear your search. If you passed on several demos, you can restore them back into the feed."
            actionLabel={
              hiddenCount > 0 || query || activeFilter !== "All"
                ? "Reset feed & filters"
                : undefined
            }
            onAction={() => {
              setQuery("");
              setActiveFilter("All");
              restorePassedDemos();
            }}
          />
        </div>
      )}
    </AppLayout>
  );
}
