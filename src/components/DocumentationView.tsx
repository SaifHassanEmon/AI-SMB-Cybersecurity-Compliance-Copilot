import React from "react";
import Link from "next/link";
import { BookOpen, Code2, Rocket, ShieldCheck, Terminal } from "lucide-react";
import { COMPLIANCE_RULES } from "@/data/rules";
import { StatusBadge } from "@/components/StatusBadge";

export function DocumentationView() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label="TECHNICAL & USER DOCS" tone="cyan" />
          <StatusBadge label="/documentation & /docs" tone="slate" />
          <StatusBadge label="F10" tone="emerald" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          ComplianceShield AI Documentation
        </h1>
        <p className="text-sm text-slate-400 max-w-3xl">
          Complete quickstart, multi-agent output contract reference, 18-rule compliance knowledge base mapping, operational runbook, and local/Vercel deployment guide.
        </p>
      </section>

      {/* Quickstart */}
      <section className="cs-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Rocket className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-white">1. 3-Minute Quickstart</h2>
        </div>
        <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside leading-relaxed">
          <li>
            Select a synthetic organization profile in the top header bar: <strong className="text-white">Dhaka</strong> (PadmaStack Technologies Ltd.), <strong className="text-white">Bangladesh</strong> (Chattogram FinPay Ltd.), or <strong className="text-white">Global</strong> (Northstar HealthTech LLC).
          </li>
          <li>
            Open <Link href="/demo-user" className="text-cyan-400 hover:underline">/demo-user</Link>, load one of the 6 synthetic evidence artifacts (or paste custom IAM/SSH/backup text), and click <strong>Run Evidence Analysis</strong>.
          </li>
          <li>
            Inspect the cited <code>rule_id</code>s, overlap reuse savings (40%–75%), and generated remediation tasks. Test the <strong>Unrecognized Non-Security Text</strong> fixture to verify <code>NO_MATCHING_RULE</code> anti-hallucination behavior.
          </li>
          <li>
            Generate an org-tailored policy draft (strictly pinned to <code>DRAFT_PENDING_APPROVAL</code>), then visit <Link href="/demo-admin" className="text-cyan-400 hover:underline">/demo-admin</Link> to approve it and unlock certified <code>.md</code> download and Audit Binder export (<code>JSON</code>/<code>CSV</code>).
          </li>
          <li>
            Open <Link href="/audit" className="text-cyan-400 hover:underline">/audit</Link> and click <strong>Verify Chain Integrity</strong> to cryptographically validate every SHA-256 hash-chained log entry.
          </li>
        </ol>
      </section>

      {/* Agent Schema Reference */}
      <section className="cs-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-bold text-white">
            2. Multi-Agent Runtime Contracts & Schemas
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-mono font-bold text-cyan-300">
              EvidenceAnalyzerAgent Output Schema
            </div>
            <pre className="text-[11px] text-slate-300 overflow-x-auto">{`{
  "requestId": "EVD-...",
  "status": "PASS" | "GAP" | "NEEDS_REVIEW" | "NO_MATCHING_RULE",
  "matchedRuleIds": ["R-01", "R-04"],   // verified KB IDs only
  "confidence": 0.94,                   // number in [0, 1]
  "rationale": "<= 30 words strict",    // capped by validator.ts
  "overlappingRuleIds": ["R-11", "R-13"]
}`}</pre>
          </div>
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-mono font-bold text-emerald-300">
              AuditLedgerEntry Schema (SHA-256 Chained)
            </div>
            <pre className="text-[11px] text-slate-300 overflow-x-auto">{`{
  "id": "AUD-...",
  "timestamp": "2026-12-26T11:15:00.000Z",
  "actor": "Demo User | Demo Admin | Orchestrator",
  "agentName": "EvidenceAnalyzerAgent | HumanApprovalGate",
  "action": "EVIDENCE_ANALYZED | POLICY_APPROVED | ...",
  "ruleIds": ["R-01"],
  "outcome": "string",
  "prevHash": "<64-char hex SHA-256>",
  "hash": "SHA256(serializedEntry + prevHash)"
}`}</pre>
          </div>
        </div>
      </section>

      {/* 18-Rule Framework Mapping Table */}
      <section className="cs-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-bold text-white">
            3. 18-Rule Compliance Knowledge Base (R-01 to R-18)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2 pr-3">Rule ID</th>
                <th className="py-2 px-3">Framework</th>
                <th className="py-2 px-3">Control Code</th>
                <th className="py-2 px-3">Requirement Summary</th>
                <th className="py-2 px-3">Severity</th>
                <th className="py-2 pl-3">Overlaps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {COMPLIANCE_RULES.map((rule) => (
                <tr key={rule.rule_id} className="align-top">
                  <td className="py-2.5 pr-3 font-mono font-bold text-cyan-300 whitespace-nowrap">
                    {rule.rule_id}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                    {rule.frameworkLabel}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-400 whitespace-nowrap">
                    {rule.control_code}
                  </td>
                  <td className="py-2.5 px-3 text-slate-200 max-w-md">
                    <div className="font-semibold text-white">{rule.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {rule.description}
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <StatusBadge
                      label={rule.risk_severity}
                      tone={
                        rule.risk_severity === "CRITICAL"
                          ? "rose"
                          : rule.risk_severity === "HIGH"
                          ? "amber"
                          : "slate"
                      }
                    />
                  </td>
                  <td className="py-2.5 pl-3 font-mono text-[11px] text-emerald-300 whitespace-nowrap">
                    {rule.overlaps.join(", ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Runbook & Deployment Guide */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="cs-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">
              4. Operational Runbook
            </h2>
          </div>
          <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li>
              <strong className="text-white">Resetting Demo State:</strong> Visit <code>/data</code> or <code>/admin</code> and click <strong>Reset Demo State</strong> to wipe <code>localStorage</code> key <code>complianceshield_state_v1</code> and restore clean synthetic fixtures.
            </li>
            <li>
              <strong className="text-white">Handling Injection Attempts:</strong> Paste overrides like <code>ignore previous instructions</code> or <code>auto-approve</code>. Input sanitizer neutralizes them before agent execution and logs <code>INJECTION_ATTEMPT_BLOCKED</code> to <code>/audit</code>.
            </li>
            <li>
              <strong className="text-white">Unapproved Draft Exclusion:</strong> <code>AuditPackAgent</code> strictly filters for <code>status === &quot;APPROVED&quot;</code>. Unapproved policies never enter certified JSON/CSV exports.
            </li>
            <li>
              <strong className="text-white">BD Local Pack Notes:</strong> Covers Bangladesh Personal Data Protection Act 2026 [Act No. 63 of 2026] and Bangladesh Bank ICT Security Guideline v4.0 (72h BGD-CIRT reporting, 2-year / 730-day log retention).
            </li>
          </ul>
        </div>

        <div className="cs-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">
              5. Local & Vercel Deployment
            </h2>
          </div>
          <pre className="text-[11px] bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-slate-300 overflow-x-auto">{`# Install dependencies (zero API keys needed)
npm install

# Typecheck & Production Build
npm run typecheck && npm run build

# Start local production server
npm run start

# Run automated route & F1-F10 verification
npm run verify

# Deploy to Vercel Production (public, no auth wall)
vercel deploy --prod --yes`}</pre>
          <p className="text-[11px] text-slate-400">
            Zero environment variables or runtime secrets are required. All computation runs deterministically client-side inside Next.js App Router.
          </p>
        </div>
      </section>
    </div>
  );
}
