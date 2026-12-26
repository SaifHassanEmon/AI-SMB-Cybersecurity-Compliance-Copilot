import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { FEATURE_CLAIMS } from "@/data/features";
import { StatusBadge, findingStatusTone } from "@/components/StatusBadge";

export default function FeaturesPage() {
  const implementedCount = FEATURE_CLAIMS.filter(
    (f) => f.status === "Implemented"
  ).length;

  return (
    <div className="space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="PUBLIC FEATURE REGISTRY" tone="emerald" />
            <StatusBadge
              label={`${implementedCount} / ${FEATURE_CLAIMS.length} IMPLEMENTED`}
              tone="cyan"
            />
            <StatusBadge label="VERIFIABLE LIVE" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Feature Claims & Live Verification Matrix (F1–F10)
          </h1>
          <p className="text-sm text-slate-400 max-w-3xl">
            Every claimed capability is mirrored below with honest status indicators, clickable deep links to test live without logging in, and step-by-step verification checks.
          </p>
        </div>
        <Link
          href="/demo-user"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs shrink-0"
        >
          Open Interactive Demo <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      <section className="space-y-4">
        {FEATURE_CLAIMS.map((feat) => (
          <div key={feat.id} className="cs-card p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
              <div className="space-y-1.5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 rounded px-2 py-0.5">
                    {feat.id}
                  </span>
                  <h2 className="text-base font-bold text-white">
                    {feat.title}
                  </h2>
                  <StatusBadge
                    label={feat.status}
                    tone={findingStatusTone(feat.status)}
                  />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                {feat.routes.map((rt) => (
                  <Link
                    key={rt.href}
                    href={rt.href}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500/40 text-xs font-semibold text-white transition"
                  >
                    Try Live: {rt.label}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Verification Steps
              </div>
              <ul className="space-y-1">
                {feat.verificationSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-300 flex items-start gap-2"
                  >
                    {feat.status === "Implemented" ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              {feat.failureReason && (
                <div className="mt-2 text-xs text-rose-300">
                  <strong>Failure Reason:</strong> {feat.failureReason}
                </div>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
