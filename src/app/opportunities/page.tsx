"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppLayout } from "@/components/AppLayout";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PitchComposer } from "@/components/PitchComposer";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterChip } from "@/components/ui/FilterChip";
import { SearchField } from "@/components/ui/SearchField";
import { useApp } from "@/context/AppContext";
import { opportunities, OPPORTUNITY_FILTERS } from "@/data/mockData";
import type { Opportunity, OpportunityCategory } from "@/types";

function OpportunitiesContent() {
  const searchParams = useSearchParams();
  const initialApplyId = searchParams.get("apply");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All Opportunities" | OpportunityCategory>(
    "All Opportunities"
  );
  const [applyTarget, setApplyTarget] = useState<Opportunity | null>(() =>
    opportunities.find((o) => o.id === initialApplyId) ?? null
  );
  const { applications } = useApp();

  const appliedIds = useMemo(
    () =>
      new Set(
        applications
          .filter((a) => a.type === "opportunity" && a.opportunityId)
          .map((a) => a.opportunityId as string)
      ),
    [applications]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((opp) => {
      if (category !== "All Opportunities" && opp.category !== category) return false;
      if (!q) return true;
      return [
        opp.title,
        opp.project,
        opp.company,
        opp.location,
        opp.type,
        opp.requiredRole,
        opp.experience,
        opp.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  return (
    <AppLayout active="opportunities">
      <div className="border-b border-line pb-8">
        <p className="eyebrow">Open calls &amp; crew board</p>
        <h1 className="display-serif mt-3 text-5xl text-ivory sm:text-6xl">
          Find your next set.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          Real opportunities for emerging filmmakers and creative professionals.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchField
            label="Search open calls"
            value={query}
            onChange={setQuery}
            placeholder="Search role, project, company or city…"
            className="max-w-lg flex-1"
          />
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {appliedIds.size} application{appliedIds.size === 1 ? "" : "s"} sent
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter opportunities by discipline"
        >
          {OPPORTUNITY_FILTERS.map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={category === item}
              onClick={() => setCategory(item)}
              count={
                item === "All Opportunities"
                  ? opportunities.length
                  : opportunities.filter((o) => o.category === item).length
              }
            />
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-y border-line py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>{visible.length} open calls</span>
        <span>Apply with a 30–60 sec micro-demo</span>
      </div>

      {visible.length > 0 ? (
        <div className="mt-7 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
          {visible.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              applied={appliedIds.has(opportunity.id)}
              onApply={setApplyTarget}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7">
          <EmptyState
            title="No open calls match this search."
            description="Try another role category or clear your search to see every active production in Morocco."
            actionLabel="Clear filters"
            onAction={() => {
              setQuery("");
              setCategory("All Opportunities");
            }}
          />
        </div>
      )}

      <PitchComposer
        open={applyTarget !== null}
        onClose={() => setApplyTarget(null)}
        mode="opportunity"
        contextTitle={applyTarget ? `${applyTarget.title} · ${applyTarget.project}` : ""}
        recipient={applyTarget?.company ?? ""}
        opportunity={applyTarget ?? undefined}
      />
    </AppLayout>
  );
}

export default function OpportunitiesPage() {
  return (
    <Suspense
      fallback={
        <AppLayout active="opportunities">
          <div className="h-64 animate-pulse border border-line bg-surface" />
        </AppLayout>
      }
    >
      <OpportunitiesContent />
    </Suspense>
  );
}
