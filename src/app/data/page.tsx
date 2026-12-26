"use client";

import React, { useState } from "react";
import {
  Database,
  Globe2,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { SAMPLE_ARTIFACTS } from "@/data/artifacts";
import { SYNTHETIC_ORGS } from "@/data/orgs";
import { COMPLIANCE_RULES } from "@/data/rules";
import type { DataResidency } from "@/data/types";
import { STORAGE_KEY, useCompliance } from "@/lib/store";
import { StatusBadge } from "@/components/StatusBadge";

const RESIDENCY_OPTIONS: {
  id: DataResidency;
  label: string;
  region: string;
  alignment: string;
}[] = [
  {
    id: "Dhaka-BD",
    label: "Dhaka-BD (Bangladesh)",
    region: "Local Sovereign Node",
    alignment: "BD PDPA 2026 [Act No. 63 of 2026] & BD Bank ICT v4.0",
  },
  {
    id: "EU-Frankfurt",
    label: "EU-Frankfurt (eu-central-1)",
    region: "European Union Zone",
    alignment: "GDPR (EU 2016/679) Art. 32 & Schrems II readiness",
  },
  {
    id: "US-East",
    label: "US-East (us-east-1)",
    region: "North America Zone",
    alignment: "SOC 2 Type II, HIPAA ePHI & CMMC 2.0 Level 2",
  },
];

export default function DataPage() {
  const {
    state,
    setDataResidency,
    setRetentionDays,
    resetDemoState,
  } = useCompliance();
  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    resetDemoState();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="DATA CATALOG & SOVEREIGNTY" tone="cyan" />
            <StatusBadge label="ZERO REAL PII" tone="emerald" />
            <StatusBadge label="F9" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Database className="w-7 h-7 text-cyan-400" />
            Data Governance, Sovereignty & Rule Catalog
          </h1>
          <p className="text-sm text-slate-400 max-w-3xl">
            Inspect the live 18-rule JSON knowledge base, synthetic dataset manifest, regional residency controls, retention window settings, and one-click local memory wipe.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-200 text-xs font-bold shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo State
        </button>
      </section>

      {resetDone && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
          Local storage key <code>{STORAGE_KEY}</code> wiped and restored to clean synthetic baseline.
        </div>
      )}

      {/* Sovereignty & Retention Controls (F9) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 cs-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">
              Regional Data Residency Selector (F9)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {RESIDENCY_OPTIONS.map((opt) => {
              const selected = state.settings.dataResidency === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setDataResidency(opt.id)}
                  className={`text-left rounded-xl border p-3.5 transition cursor-pointer space-y-1 ${
                    selected
                      ? "border-emerald-500/50 bg-emerald-500/10"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                  }`}
                >
                  <div className="text-xs font-bold text-white">{opt.label}</div>
                  <div className="text-[10px] font-semibold text-cyan-300">
                    {opt.region}
                  </div>
                  <div className="text-[11px] text-slate-400 leading-snug">
                    {opt.alignment}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 cs-card p-5 space-y-4">
          <h2 className="text-base font-bold text-white">
            Audit Log Retention Window
          </h2>
          <p className="text-xs text-slate-400">
            SOC 2 / ISO 27001 require &gt;=365 days; Bangladesh Bank ICT v4.0 Sec. 11.2 requires a minimum <strong>730 days (2 years)</strong>.
          </p>
          <div className="flex items-center gap-3">
            {[365, 730, 1095, 1825].map((days) => (
              <button
                key={days}
                onClick={() => setRetentionDays(days)}
                className={`px-3 py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                  state.settings.retentionDays === days
                    ? "border-cyan-500/50 bg-cyan-500/20 text-cyan-200"
                    : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600"
                }`}
              >
                {days}d
              </button>
            ))}
          </div>
          <div className="text-[11px] text-slate-400 pt-1">
            Storage key: <code className="text-cyan-300">{STORAGE_KEY}</code> · Currently holding <strong>{state.auditLedger.length}</strong> chained log entries.
          </div>
        </div>
      </section>

      {/* Synthetic Dataset Manifest */}
      <section className="cs-card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-bold text-white">
            Synthetic Dataset Manifest (Zero Real Personal Data)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="font-bold text-white">
              {SYNTHETIC_ORGS.length} Synthetic SMB Org Profiles
            </div>
            <ul className="text-slate-400 space-y-1 list-disc list-inside">
              {SYNTHETIC_ORGS.map((o) => (
                <li key={o.id}>
                  {o.name} ({o.regionKey})
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="font-bold text-white">
              {SAMPLE_ARTIFACTS.length} Synthetic Evidence Fixtures
            </div>
            <ul className="text-slate-400 space-y-1 list-disc list-inside">
              {SAMPLE_ARTIFACTS.map((a) => (
                <li key={a.id}>{a.title}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="font-bold text-white">PDPA 2026 & GDPR Alignment</div>
            <p className="text-slate-400 leading-relaxed">
              Zero cookies, zero third-party analytics trackers, zero external API calls, and zero real PII. Every fixture carries the explicit{" "}
              <code className="text-amber-300">SYNTHETIC DEMO DATA</code> marker.
            </p>
          </div>
        </div>
      </section>

      {/* Live 18-Rule JSON Inspector */}
      <section className="cs-card overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-800 bg-slate-900/70 flex items-center justify-between text-xs">
          <span className="font-bold text-white">
            Live Compliance Knowledge Base JSON (R-01 to R-18)
          </span>
          <span className="font-mono text-slate-400">
            src/data/rules.ts · {COMPLIANCE_RULES.length} records
          </span>
        </div>
        <pre className="p-5 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-[500px] overflow-y-auto bg-[#070c18]">
          {JSON.stringify(COMPLIANCE_RULES, null, 2)}
        </pre>
      </section>
    </div>
  );
}
