"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  RotateCcw,
  Settings,
  ShieldAlert,
  Sliders,
  ToggleLeft,
  ToggleRight,
  XCircle,
} from "lucide-react";
import { FRAMEWORK_GROUPS } from "@/data/rules";
import { useCompliance } from "@/lib/store";
import { StatusBadge, findingStatusTone } from "@/components/StatusBadge";

export default function AdminPage() {
  const {
    state,
    activeOrg,
    toggleFrameworkEnabled,
    setRiskThreshold,
    reviewPolicy,
    simulateControlDrift,
    resetDemoState,
  } = useCompliance();

  const [confirmReset, setConfirmReset] = useState(false);

  const orgPolicies = state.policies.filter((p) => p.orgId === activeOrg.id);

  return (
    <div className="space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge label="ADMIN & OPERATIONS CONSOLE" tone="amber" />
            <StatusBadge label="F4 · F6 · F9" tone="cyan" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Governance & Multi-Agent Operations
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Toggle active framework rule packs, configure risk thresholds, review policies, trigger drift tests, and inspect telemetry metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => simulateControlDrift("MFA")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold hover:bg-rose-500/30 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Trigger Synthetic Drift
          </button>
          <button
            onClick={() => {
              if (!confirmReset) {
                setConfirmReset(true);
                return;
              }
              resetDemoState();
              setConfirmReset(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold hover:border-amber-500/50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            {confirmReset ? "Confirm Wipe & Reset?" : "Reset Demo State"}
          </button>
        </div>
      </section>

      {/* Telemetry */}
      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {[
          { label: "Total Agent Runs", value: state.agentMetrics.totalRuns, tone: "text-white" },
          { label: "Schema Rejections", value: state.agentMetrics.schemaRejections, tone: "text-rose-300" },
          { label: "Injection Blocks", value: state.agentMetrics.injectionBlocks, tone: "text-amber-300" },
          { label: "Human Approvals", value: state.agentMetrics.humanApprovals, tone: "text-emerald-300" },
          { label: "Human Rejections", value: state.agentMetrics.humanRejections, tone: "text-rose-300" },
          { label: "Drift Alerts", value: state.agentMetrics.driftAlertsTriggered, tone: "text-cyan-300" },
        ].map((m) => (
          <div key={m.label} className="cs-card p-4">
            <div className="text-[11px] text-slate-400">{m.label}</div>
            <div className={`text-2xl font-extrabold mt-1 ${m.tone}`}>
              {m.value}
            </div>
          </div>
        ))}
      </section>

      {/* Framework Pack Toggles & Risk Threshold */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 cs-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">
              Active Compliance Rule Packs (18 Rules)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FRAMEWORK_GROUPS.map((g) => {
              const enabled = state.settings.enabledFrameworks[g.id] ?? true;
              return (
                <button
                  key={g.id}
                  onClick={() => toggleFrameworkEnabled(g.id)}
                  className={`text-left rounded-lg border p-3.5 flex items-center justify-between gap-3 transition cursor-pointer ${
                    enabled
                      ? "border-emerald-500/35 bg-emerald-500/5"
                      : "border-slate-800 bg-slate-900/50 opacity-70"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {g.name}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                      {g.ruleIds.join(", ")}
                    </div>
                  </div>
                  {enabled ? (
                    <ToggleRight className="w-6 h-6 text-emerald-400 shrink-0" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-slate-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 cs-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">
              Risk Gate Threshold
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Controls how strictly the human approval gate escalates findings before audit binder inclusion.
          </p>
          <div className="space-y-2">
            {(
              [
                {
                  key: "STRICT",
                  desc: "Require admin approval on all policy drafts & CRITICAL/HIGH findings.",
                },
                {
                  key: "BALANCED",
                  desc: "Require admin approval on policy drafts & CRITICAL findings.",
                },
                {
                  key: "ADVISORY",
                  desc: "Policy gate remains mandatory; task review advisory only.",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                onClick={() => setRiskThreshold(opt.key)}
                className={`w-full text-left rounded-lg border p-3 transition cursor-pointer ${
                  state.settings.riskThreshold === opt.key
                    ? "border-cyan-500/50 bg-cyan-500/10"
                    : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                }`}
              >
                <div className="text-xs font-bold text-white">{opt.key}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {opt.desc}
                </div>
              </button>
            ))}
          </div>
          <Link
            href="/audit"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:underline pt-1"
          >
            <Activity className="w-3.5 h-3.5" />
            All changes logged to SHA-256 Audit Ledger →
          </Link>
        </div>
      </section>

      {/* Quick Policy Approval Table */}
      <section className="cs-card p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-white">
            Policy Governance Queue ({activeOrg.shortName})
          </h2>
          <Link
            href="/demo-admin"
            className="text-xs font-semibold text-amber-300 hover:underline"
          >
            Open Full Audit Binder View →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2 pr-3">Policy ID</th>
                <th className="py-2 px-3">Title</th>
                <th className="py-2 px-3">Rules</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 pl-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {orgPolicies.map((pol) => (
                <tr key={pol.id}>
                  <td className="py-3 pr-3 font-mono text-slate-300">{pol.id}</td>
                  <td className="py-3 px-3 font-semibold text-white">
                    {pol.title}
                  </td>
                  <td className="py-3 px-3 font-mono text-cyan-300">
                    {pol.ruleIds.join(", ")}
                  </td>
                  <td className="py-3 px-3">
                    <StatusBadge
                      label={pol.status}
                      tone={findingStatusTone(pol.status)}
                    />
                  </td>
                  <td className="py-3 pl-3 whitespace-nowrap">
                    {pol.status === "DRAFT_PENDING_APPROVAL" ? (
                      <div className="flex gap-1.5">
                        <button
                          onClick={() =>
                            reviewPolicy(pol.id, "APPROVED", "Approved in /admin console")
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500 text-slate-950 font-bold text-[11px] cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            reviewPolicy(pol.id, "REJECTED", "Rejected in /admin console")
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-500/20 border border-rose-500/40 text-rose-200 font-semibold text-[11px] cursor-pointer"
                        >
                          <XCircle className="w-3 h-3" />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-400">
                        {pol.reviewedBy ?? "Reviewed"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
