"use client";

import { Check, Info, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ToastStack() {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-[min(92vw,380px)] flex-col gap-2"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 border border-line bg-[#242220] px-4 py-3.5 shadow-[0_16px_45px_rgba(0,0,0,0.6)] animate-fade-up"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center ${
              toast.tone === "success"
                ? "text-amber"
                : toast.tone === "info"
                ? "text-[#a6d5b5]"
                : "text-muted"
            }`}
          >
            {toast.tone === "neutral" ? <Info size={15} /> : <Check size={15} />}
          </span>
          <p className="flex-1 text-xs leading-relaxed text-ivory">{toast.text}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-muted hover:text-ivory cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
