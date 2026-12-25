"use client";

import React from "react";

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}

export function FilterChip({ label, active, onClick, count }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 whitespace-nowrap border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer ${
        active
          ? "border-amber bg-amber/10 text-amber"
          : "border-line bg-surface text-muted hover:border-[#4a4a4a] hover:text-ivory"
      }`}
    >
      <span>{label}</span>
      {typeof count === "number" && (
        <span className={`font-mono text-[10px] ${active ? "text-amber/80" : "text-muted/60"}`}>
          {count}
        </span>
      )}
    </button>
  );
}
