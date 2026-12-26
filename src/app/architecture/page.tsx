import React from "react";
import {
  ArrowDown,
  Cpu,
  Database,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { HarnessSandbox } from "@/components/HarnessSandbox";

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label="SYSTEM & MULTI-AGENT ARCHITECTURE" tone="cyan" />
          <StatusBadge label="F7 HARNESS SANDBOX" tone="emerald" />
          <StatusBadge label="ZERO EXTERNAL SECRETS" tone="slate" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
          <Cpu className="w-7 h-7 text-cyan-400" />
          Multi-Agent Architecture & Trust Boundaries
        </h1>
        <p className="text-sm text-slate-400 max-w-3xl">
          Visual execution pipeline showing least-privilege sub-agents, deterministic 18-rule grounding, runtime JSON schema validation, prompt-injection defense, mandatory human approval gates, and the SHA-256 audit ledger.
        </p>
      </section>

      {/* Visual Architecture Flow Diagram */}
      <section className="cs-card p-6 lg:p-8 space-y-4">
        <h2 className="text-base font-bold text-white">
          End-to-End Deterministic Orchestration Flow
        </h2>

        <div className="flex flex-col items-center gap-3">
          {/* Layer 1: UI */}
          <div className="w-full max-w-4xl rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-4 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">
              Layer 1 · Public Next.js App Router UI (No Login Walls)
            </div>
            <div className="text-xs text-slate-200 mt-1">
              Control Tower (<code>/</code>) · Demo User (<code>/demo-user</code>) · Demo Admin (<code>/demo-admin</code>) · Admin (<code>/admin</code>) · Audit (<code>/audit</code>) · Deliverables
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-slate-500" />

          {/* Layer 2: Prompt Injection Filter + Orchestrator */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Prompt Injection Filter
              </div>
              <div className="text-xs text-slate-200 mt-1">
                Strips override directives before agent invocation; logs <code>INJECTION_ATTEMPT_BLOCKED</code>
              </div>
            </div>
            <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-4 text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                Central Orchestrator (<code>orchestrator.ts</code>)
              </div>
              <div className="text-xs text-slate-200 mt-1">
                Enforces least-privilege routing, request IDs & runtime guardrails
              </div>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-slate-500" />

          {/* Layer 3: 4 Isolated Sub-Agents */}
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: "EvidenceAnalyzerAgent", perm: "READ KB + evidence", rule: "Outputs <=30w or NO_MATCHING_RULE" },
              { name: "GapRemediationAgent", perm: "READ verdicts + overlaps", rule: "Cannot auto-close CRITICAL" },
              { name: "PolicyDraftingAgent", perm: "READ org + rules", rule: "Pinned: DRAFT_PENDING_APPROVAL" },
              { name: "AuditPackAgent", perm: "READ approved/verified ONLY", rule: "Excludes drafts w/ warning" },
            ].map((ag) => (
              <div
                key={ag.name}
                className="rounded-xl border border-slate-700 bg-slate-900/90 p-3.5 text-center space-y-1"
              >
                <div className="font-mono text-[11px] font-bold text-cyan-300 break-words">
                  {ag.name}
                </div>
                <div className="text-[10px] text-emerald-300">{ag.perm}</div>
                <div className="text-[10px] text-slate-400">{ag.rule}</div>
              </div>
            ))}
          </div>

          <ArrowDown className="w-5 h-5 text-slate-500" />

          {/* Layer 4: Knowledge Base & Scoped Memory */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 flex items-center gap-3">
              <Database className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">
                  18-Rule Knowledge Base (<code>src/data/rules.ts</code>)
                </div>
                <div className="text-[11px] text-slate-400">
                  Deterministic retrieval injects top max 5 rules (<code>R-01</code> to <code>R-18</code>)
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">
                  Scoped Memory Architecture
                </div>
                <div className="text-[11px] text-slate-400">
                  Ephemeral session memory + <code>localStorage</code> key <code>complianceshield_state_v1</code>
                </div>
              </div>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-slate-500" />

          {/* Layer 5: Validator -> Human Gate -> SHA-256 Ledger */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-center">
              <ShieldCheck className="w-5 h-5 text-rose-300 mx-auto mb-1" />
              <div className="text-xs font-bold text-white">
                Schema Validator (<code>validator.ts</code>)
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Rejects invalid outputs & triggers safe deterministic fallback
              </div>
            </div>
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-center">
              <UserCheck className="w-5 h-5 text-amber-300 mx-auto mb-1" />
              <div className="text-xs font-bold text-white">
                Mandatory Human Approval Gate
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Policy publishing & CRITICAL drift closure require admin click
              </div>
            </div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center">
              <Lock className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
              <div className="text-xs font-bold text-white">
                SHA-256 Audit Ledger
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Append-only hash chain verifiable in one click at <code>/audit</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live F7 Harness Sandbox & Permission Matrix */}
      <div id="harness-sandbox">
        <HarnessSandbox />
      </div>
    </div>
  );
}
