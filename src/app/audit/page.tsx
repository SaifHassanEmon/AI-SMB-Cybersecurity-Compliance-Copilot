"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Download,
  Lock,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { ChainVerificationResult } from "@/lib/auditLedger";
import {
  auditBinderToCsv,
  runAuditPackAgent,
} from "@/lib/agents/auditPackAgent";
import { useCompliance } from "@/lib/store";
import { StatusBadge, downloadTextFile } from "@/components/StatusBadge";

export default function AuditPage() {
  const { state, activeOrg, verifyChain } = useCompliance();
  const [query, setQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("ALL");
  const [verification, setVerification] =
    useState<ChainVerificationResult | null>(null);
  const [verifying, setVerifying] = useState(false);

  const uniqueActions = useMemo(() => {
    return ["ALL", ...Array.from(new Set(state.auditLedger.map((e) => e.action)))];
  }, [state.auditLedger]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...state.auditLedger]
      .reverse()
      .filter((entry) => {
        if (actionFilter !== "ALL" && entry.action !== actionFilter) {
          return false;
        }
        if (!q) return true;
        return (
          entry.id.toLowerCase().includes(q) ||
          entry.action.toLowerCase().includes(q) ||
          entry.actor.toLowerCase().includes(q) ||
          entry.agentName.toLowerCase().includes(q) ||
          entry.outcome.toLowerCase().includes(q) ||
          entry.ruleIds.some((r) => r.toLowerCase().includes(q)) ||
          entry.hash.toLowerCase().includes(q)
        );
      });
  }, [state.auditLedger, query, actionFilter]);

  const handleVerifyChain = async () => {
    setVerifying(true);
    const res = await verifyChain();
    setVerification(res);
    setVerifying(false);
  };

  const handleExportJson = () => {
    const binder = runAuditPackAgent(state, activeOrg);
    downloadTextFile(
      `complianceshield-audit-ledger-${activeOrg.regionKey.toLowerCase()}.json`,
      JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          organization: activeOrg.name,
          syntheticTag: "SYNTHETIC DEMO DATA",
          totalEntries: state.auditLedger.length,
          binderSummary: {
            certifiedPoliciesCount: binder.certifiedPolicies.length,
            excludedDraftsCount: binder.exclusionWarning.excludedDraftPoliciesCount,
          },
          entries: state.auditLedger,
        },
        null,
        2
      ),
      "application/json"
    );
  };

  const handleExportCsv = () => {
    const binder = runAuditPackAgent(state, activeOrg);
    downloadTextFile(
      `complianceshield-audit-binder-${activeOrg.regionKey.toLowerCase()}.csv`,
      auditBinderToCsv(binder),
      "text/csv;charset=utf-8"
    );
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge label="TAMPER-EVIDENT LEDGER" tone="emerald" />
            <StatusBadge label="SHA-256 HASH CHAIN" tone="cyan" />
            <StatusBadge label="F8 · F9" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Cryptographic Audit Ledger & Export
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Every agent run, rule lookup, schema rejection, injection block, drift alert, and human approval appends a SHA-256 hash-chained record.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleVerifyChain}
            disabled={verifying}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <ShieldCheck className="w-4 h-4" />
            {verifying ? "Verifying SHA-256..." : "Verify Chain Integrity"}
          </button>
          <button
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </section>

      {/* Chain Integrity Result Banner */}
      {verification && (
        <div
          className={`rounded-xl border p-4 flex items-start gap-3 ${
            verification.valid
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          {verification.valid ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
          )}
          <div className="text-xs space-y-1">
            <div className="font-bold text-sm">
              {verification.valid
                ? `CHAIN INTEGRITY VERIFIED — ${verification.checkedCount} / ${verification.checkedCount} SHA-256 hashes valid`
                : `TAMPERING DETECTED at entry ${verification.brokenEntryId}`}
            </div>
            <div className="opacity-90">
              {verification.reason ??
                `Verified using Web Crypto SHA-256 (with FIPS-180-4 fallback) at ${verification.verifiedAt}. Zero broken links from genesis hash.`}
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <section className="cs-card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by rule_id, action, agent, actor, outcome, or SHA-256 hash..."
            className="w-full rounded-lg bg-slate-950 border border-slate-700 pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-200"
        >
          {uniqueActions.map((act) => (
            <option key={act} value={act}>
              {act}
            </option>
          ))}
        </select>
      </section>

      {/* Ledger Table */}
      <section className="cs-card overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 font-semibold text-white">
            <Activity className="w-4 h-4 text-cyan-400" />
            Showing {filtered.length} of {state.auditLedger.length} immutable records (newest first)
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Lock className="w-3 h-3" /> Append-Only Chain
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-4">ID / Time</th>
                <th className="py-2.5 px-3">Actor / Agent</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Rule IDs</th>
                <th className="py-2.5 px-3">Outcome</th>
                <th className="py-2.5 px-4">Hash Chain (prev → hash)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filtered.map((entry) => {
                const actionTone = entry.action.includes("REJECTED") ||
                  entry.action.includes("DRIFT")
                  ? "rose"
                  : entry.action.includes("BLOCKED")
                  ? "amber"
                  : entry.action.includes("APPROVED") ||
                    entry.action.includes("PASS")
                  ? "emerald"
                  : "cyan";
                return (
                  <tr key={entry.id} className="align-top hover:bg-slate-900/40">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-mono font-semibold text-slate-200">
                        {entry.id}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {entry.timestamp.replace("T", " ").slice(0, 19)}Z
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="text-slate-200 font-medium">
                        {entry.actor}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">
                        {entry.agentName}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <StatusBadge label={entry.action} tone={actionTone} />
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-cyan-300">
                      {entry.ruleIds.length > 0
                        ? entry.ruleIds.join(", ")
                        : "—"}
                    </td>
                    <td className="py-3 px-3 max-w-xs">
                      <div className="text-slate-200">{entry.outcome}</div>
                      {entry.details && (
                        <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-2">
                          {entry.details}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-[10px] whitespace-nowrap">
                      <div className="text-slate-500">
                        p: {entry.prevHash.slice(0, 12)}…
                      </div>
                      <div className="text-emerald-300">
                        h: {entry.hash.slice(0, 16)}…
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
