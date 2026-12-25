import { Clapperboard } from "lucide-react";
import React from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line bg-surface/60 px-6 py-16 text-center">
      <div className="mb-5 flex h-12 w-12 items-center justify-center border border-line text-amber">
        <Clapperboard size={20} strokeWidth={1.5} />
      </div>
      <h3 className="display-serif text-2xl text-ivory">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
