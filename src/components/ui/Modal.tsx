"use client";

import { X } from "lucide-react";
import React, { useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  eyebrow?: string;
  size?: "md" | "lg" | "xl";
  children: React.ReactNode;
}

const widths = {
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
};

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  size = "lg",
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title || "Dialog"}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex max-h-[92vh] w-full ${widths[size]} flex-col overflow-hidden border border-line bg-surface shadow-[0_32px_90px_rgba(0,0,0,0.7)] animate-fade-up`}
      >
        {(title || eyebrow) && (
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
            <div>
              {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
              {title && (
                <h2 className="display-serif text-2xl text-ivory sm:text-3xl">
                  {title}
                </h2>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-amber hover:text-amber cursor-pointer"
            >
              <X size={17} />
            </button>
          </div>
        )}
        <div className="scrollbar-subtle overflow-y-auto px-5 py-5 sm:px-7 sm:py-7">
          {children}
        </div>
      </div>
    </div>
  );
}
