"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  FileCheck2,
  Lock,
  ShieldAlert,
  UserCheck,
  XCircle,
} from "lucide-react";
import {
  auditBinderToCsv,
  runAuditPackAgent,
} from "@/lib/agents/auditPackAgent";
import { useCompliance } from "@/lib/store";
import {
  StatusBadge,
  downloadTextFile,
  findingStatusTone,
} from "@/components/StatusBadge";

export default function DemoAdminPage() {
  const {
    state,
    activeOrg,
    reviewPolicy,
    resolveDriftEvent,
    updateTaskStatus,
  } = useCompliance();

  const [reviewerNotes, setReviewerNotes] = useState<Record<string, string>>({});

  const orgPolicies = useMemo(
    () => state.policies.filter((p) => p.orgId === activeOrg.id),
    [state.policies, activeOrg.id]
  );

  const pendingPolicies = orgPolicies.filter(
    (p) => p.status === "DRAFT_PENDING_APPROVAL"
  );
  const approvedPolicies = orgPolicies.filter((p) => p.status === "APPROVED");

  const openDrifts = useMemo(
    () =>
      state.driftEvents.filter(
        (d) => d.orgId === activeOrg.id && d.status === "OPEN_PENDING_SIGNOFF"
      ),
    [state.driftEvents, activeOrg.id]
  );

  const criticalTasks = useMemo(
    () =>
      state.tasks.filter(
        (t) =>
          t.orgId === activeOrg.id &&
          t.priority === "CRITICAL" &&
          t.status !== "RESOLVED" &&
          t.source !== "DRIFT_ALERT"
      ),
    [state.tasks, activeOrg.id]
  );

  const binder = useMemo(
    () => runAuditPackAgent(state, activeOrg),
    [state, activeOrg]
  );

  const handleDownloadJson = () => {
    downloadTextFile(
      `complianceshield-audit-binder-${activeOrg.regionKey.toLowerCase()}.json`,
      JSON.stringify(binder, null, 2),
      "application/json"
    );
  };

  const handleDownloadCsv = () => {
    downloadTextFile(
      `complianceshield-audit-binder-${activeOrg.regionKey.toLowerCase()}.csv`,
      auditBinderToCsv(binder),
      "text/csv;charset=utf-8"
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge label="DEMO ADMIN & AUDITOR" tone="amber" />
            <StatusBadge label="F4 · F6 · F8 HUMAN GATE" tone="cyan" />
            <StatusBadge label="NO LOGIN REQUIRED" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Human Approval Queue & Certified Audit Binder
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Review AI-drafted policies, sign off on CRITICAL drift alerts, and compile certified audit packages for{" "}
            <strong className="text-white">{activeOrg.name}</strong>.
          </p>
        </div>
        <Link
          href="/audit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 hover:border-cyan-500/40 text-xs font-semibold text-white shrink-0"
        >
          <Activity className="w-4 h-4 text-cyan-400" />
          Inspect SHA-256 Ledger
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cs-card p-4">
          <div className="text-xs text-slate-400">Pending Policy Drafts</div>
          <div className="text-2xl font-extrabold text-amber-300 mt-1">
            {pendingPolicies.length}
          </div>
        </div>
        <div className="cs-card p-4">
          <div className="text-xs text-slate-400">Open CRITICAL Drift Alerts</div>
          <div className="text-2xl font-extrabold text-rose-300 mt-1">
            {openDrifts.length}
          </div>
        </div>
        <div className="cs-card p-4">
          <div className="text-xs text-slate-400">Certified Policies</div>
          <div className="text-2xl font-extrabold text-emerald-300 mt-1">
            {approvedPolicies.length}
          </div>
        </div>
        <div className="cs-card p-4">
          <div className="text-xs text-slate-400">Ledger Events Chained</div>
          <div className="text-2xl font-extrabold text-cyan-300 mt-1">
            {state.auditLedger.length}
          </div>
        </div>
      </section>

      {/* Pending Policy Approvals (F4) */}
      <section className="cs-card p-5 lg:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">
              Pending Policy Draft Approvals (F4)
            </h2>
          </div>
          <StatusBadge
            label={`${pendingPolicies.length} awaiting review`}
            tone={pendingPolicies.length > 0 ? "amber" : "emerald"}
          />
        </div>

        {pendingPolicies.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-700 p-5 text-xs text-slate-400 flex items-center justify-between">
            <span>
              All policy drafts for {activeOrg.shortName} have been reviewed.
            </span>
            <Link
              href="/demo-user#policy-generator"
              className="text-cyan-400 hover:underline font-semibold"
            >
              Generate a new draft →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingPolicies.map((pol) => (
              <div
                key={pol.id}
                className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white">
                      {pol.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {pol.id} · Agent: <code>{pol.createdByAgent}</code> · Rules:{" "}
                      <code className="text-cyan-300">{pol.ruleIds.join(", ")}</code>
                    </div>
                  </div>
                  <StatusBadge label={pol.status} tone="amber" />
                </div>

                <pre className="text-[11px] bg-slate-950/90 border border-slate-800 rounded-lg p-3 max-h-40 overflow-y-auto text-slate-300 whitespace-pre-wrap">
                  {pol.content}
                </pre>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Optional reviewer note (recorded in SHA-256 ledger)..."
                    value={reviewerNotes[pol.id] ?? ""}
                    onChange={(e) =>
                      setReviewerNotes((n) => ({ ...n, [pol.id]: e.target.value }))
                    }
                    className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={() =>
                      reviewPolicy(
                        pol.id,
                        "APPROVED",
                        reviewerNotes[pol.id] ?? "Reviewed & approved for Audit Binder"
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve & Certify
                  </button>
                  <button
                    onClick={() =>
                      reviewPolicy(
                        pol.id,
                        "REJECTED",
                        reviewerNotes[pol.id] ?? "Rejected pending control edits"
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Approved Policies Download */}
        {approvedPolicies.length > 0 && (
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-300">
              Certified Approved Policies (Downloadable .md)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {approvedPolicies.map((pol) => (
                <div
                  key={pol.id}
                  className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {pol.title}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {pol.id} · v{pol.version} · {pol.reviewedBy}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      downloadTextFile(
                        `${pol.templateKey}-certified.md`,
                        pol.content,
                        "text/markdown;charset=utf-8"
                      )
                    }
                    className="px-2.5 py-1.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-[11px] font-semibold hover:bg-emerald-500/30 shrink-0 cursor-pointer"
                  >
                    .md
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* CRITICAL Drift & Finding Sign-off Queue (F6) */}
      <section className="cs-card p-5 lg:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          <h2 className="text-lg font-bold text-white">
            CRITICAL Drift Alerts & Risk Sign-Off Queue (F6)
          </h2>
        </div>

        {openDrifts.length === 0 && criticalTasks.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-700 p-4 text-xs text-slate-400 flex items-center justify-between">
            <span>No open CRITICAL drift alerts awaiting human decision.</span>
            <Link
              href="/demo-user#drift-monitor"
              className="text-cyan-400 hover:underline font-semibold"
            >
              Simulate drift on /demo-user →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {openDrifts.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white">{ev.title}</div>
                    <div className="text-[11px] text-rose-200 mt-0.5">
                      {ev.summary}
                    </div>
                  </div>
                  <StatusBadge label="CRITICAL DRIFT" tone="rose" />
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Remediation / waiver note..."
                    value={reviewerNotes[ev.id] ?? ""}
                    onChange={(e) =>
                      setReviewerNotes((n) => ({ ...n, [ev.id]: e.target.value }))
                    }
                    className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    onClick={() =>
                      resolveDriftEvent(
                        ev.id,
                        "RESOLVED",
                        reviewerNotes[ev.id] ?? "Control restored & verified by Demo Admin"
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 cursor-pointer"
                  >
                    Approve Remediation & Restore Score
                  </button>
                  <button
                    onClick={() =>
                      resolveDriftEvent(
                        ev.id,
                        "WAIVED",
                        reviewerNotes[ev.id] ?? "Temporary risk waiver logged"
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-slate-200 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
                  >
                    Log 30d Risk Waiver
                  </button>
                </div>
              </div>
            ))}

            {criticalTasks.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <StatusBadge label="CRITICAL" tone="rose" />
                    <span className="font-mono text-xs text-cyan-300">
                      {t.rule_id} ({t.control_id})
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white">{t.title}</div>
                </div>
                <button
                  onClick={() =>
                    updateTaskStatus(
                      t.id,
                      "RESOLVED",
                      "Confirmed resolved by Demo Admin",
                      true
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30 shrink-0 cursor-pointer"
                >
                  Admin Sign-Off Resolved
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* F8: Certified Audit Preparation Binder */}
      <section id="audit-binder" className="cs-card p-5 lg:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">
                Certified Audit Preparation Binder & Export (F8)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              <code className="text-emerald-300">AuditPackAgent</code> compiles strictly admin-approved policies, verified evidence mappings, the 18-rule matrix, and SHA-256 chain metadata.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export Certified JSON
            </button>
            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export Matrix CSV
            </button>
          </div>
        </div>

        {/* Explicit Draft Exclusion Warning */}
        <div
          className={`rounded-lg border p-3.5 text-xs flex items-start gap-2.5 ${
            binder.exclusionWarning.excludedDraftPoliciesCount > 0
              ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
          }`}
        >
          {binder.exclusionWarning.excludedDraftPoliciesCount > 0 ? (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <div>
            <strong>Binder Exclusion Guard:</strong>{" "}
            {binder.exclusionWarning.message}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg bg-slate-900/70 border border-slate-800 p-4 space-y-1">
            <div className="text-slate-400">Included Certified Policies</div>
            <div className="text-2xl font-extrabold text-emerald-300">
              {binder.certifiedPolicies.length}
            </div>
            <div className="text-[11px] text-amber-300 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              {binder.exclusionWarning.excludedDraftPoliciesCount} draft(s) excluded
            </div>
          </div>
          <div className="rounded-lg bg-slate-900/70 border border-slate-800 p-4 space-y-1">
            <div className="text-slate-400">Verified Evidence Mappings</div>
            <div className="text-2xl font-extrabold text-cyan-300">
              {binder.verifiedEvidenceMappings.length}
            </div>
            <div className="text-[11px] text-slate-400">
              {binder.exclusionWarning.excludedUnverifiedFindingsCount} unverified excluded
            </div>
          </div>
          <div className="rounded-lg bg-slate-900/70 border border-slate-800 p-4 space-y-1">
            <div className="text-slate-400">Latest Audit Chain Hash</div>
            <div className="font-mono text-xs text-emerald-300 break-all mt-1">
              {binder.latestChainHash.slice(0, 28)}…
            </div>
            <div className="text-[11px] text-slate-400">
              {binder.auditLedgerCount} entries signed
            </div>
          </div>
        </div>

        {/* Control Matrix Preview */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2 pr-3">Rule</th>
                <th className="py-2 px-3">Framework</th>
                <th className="py-2 px-3">Control</th>
                <th className="py-2 px-3">Title</th>
                <th className="py-2 px-3">Severity</th>
                <th className="py-2 pl-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {binder.controlMatrix.slice(0, 10).map((row) => (
                <tr key={row.rule_id}>
                  <td className="py-2 pr-3 font-mono text-cyan-300">
                    {row.rule_id}
                  </td>
                  <td className="py-2 px-3 text-slate-300">{row.framework}</td>
                  <td className="py-2 px-3 font-mono text-slate-400">
                    {row.control_code}
                  </td>
                  <td className="py-2 px-3 text-slate-200">{row.title}</td>
                  <td className="py-2 px-3">
                    <StatusBadge
                      label={row.severity}
                      tone={findingStatusTone(row.severity)}
                    />
                  </td>
                  <td className="py-2 pl-3">
                    <StatusBadge
                      label={row.status}
                      tone={findingStatusTone(row.status)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-[11px] text-slate-500 mt-2">
            Showing first 10 of 18 controls. Full 18-rule matrix included in JSON & CSV exports.
          </div>
        </div>
      </section>
    </div>
  );
}
