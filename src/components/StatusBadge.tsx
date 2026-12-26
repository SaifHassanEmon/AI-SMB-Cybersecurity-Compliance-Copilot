import React from "react";

export type BadgeTone =
  | "emerald"
  | "rose"
  | "amber"
  | "cyan"
  | "indigo"
  | "slate"
  | "violet";

const TONE_MAP: Record<BadgeTone, string> = {
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  indigo: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  slate: "bg-slate-700/40 text-slate-300 border-slate-600/50",
};

export function StatusBadge({
  label,
  tone = "slate",
  className = "",
}: {
  label: string;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide whitespace-nowrap ${TONE_MAP[tone]} ${className}`}
    >
      {label}
    </span>
  );
}

export function findingStatusTone(status: string): BadgeTone {
  switch (status) {
    case "PASS":
    case "APPROVED":
    case "RESOLVED":
    case "Implemented":
      return "emerald";
    case "GAP":
    case "REJECTED":
    case "CRITICAL":
    case "Declined":
    case "Not built":
      return "rose";
    case "NEEDS_REVIEW":
    case "DRAFT_PENDING_APPROVAL":
    case "PENDING_HUMAN_SIGNOFF":
    case "OPEN_PENDING_SIGNOFF":
    case "HIGH":
    case "High Risk":
      return "amber";
    case "NO_MATCHING_RULE":
    case "MEDIUM":
      return "slate";
    default:
      return "cyan";
  }
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = "text/plain;charset=utf-8"
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
