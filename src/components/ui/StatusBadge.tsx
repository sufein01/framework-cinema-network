import type { ApplicationStatus } from "@/types";

const styles: Record<ApplicationStatus, string> = {
  New: "border-[#5c5548] bg-[#d6a45b]/10 text-amber",
  "Under Review": "border-line bg-white/[0.03] text-ivory/80",
  Shortlisted: "border-[#6b5a3c] bg-amber/15 text-[#e7bc7e]",
  Interested: "border-[#4f6958] bg-[#7fb592]/10 text-[#a6d5b5]",
  Pass: "border-[#4a3532] bg-[#b06b5a]/10 text-[#d59a8b]",
};

const dots: Record<ApplicationStatus, string> = {
  New: "bg-amber",
  "Under Review": "bg-muted",
  Shortlisted: "bg-[#e7bc7e]",
  Interested: "bg-[#8fd0a4]",
  Pass: "bg-[#c07c6c]",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
}
