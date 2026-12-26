"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Presentation,
  ShieldCheck,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";

interface Slide {
  number: number;
  tag: string;
  title: string;
  subtitle: string;
  bullets: string[];
  metrics?: { label: string; value: string }[];
  callout?: string;
}

const SLIDES: Slide[] = [
  {
    number: 1,
    tag: "PROBLEM",
    title: "The SMB Compliance Cost Crisis",
    subtitle:
      "First-year SOC 2 & ISO 27001 readiness locks export-driven SMBs out of enterprise deals.",
    bullets: [
      "SMBs spend $30K–$90K and 120–260 engineering hours preparing first-year audits.",
      "Incumbent GRC platforms charge $10K–$28K/yr — built for funded US enterprises, not 20–200 person exporters.",
      "Bangladesh ITES/SaaS firms face dual compliance pressure: US/EU buyer mandates (SOC 2, GDPR) PLUS local PDPA 2026 & BD Bank ICT v4.0.",
      "Uninsured or unprepared SMBs face cyber insurance declines or 1.4x–2x premium surcharges.",
    ],
    metrics: [
      { label: "Legacy Audit Cost", value: "$30K–$90K" },
      { label: "Engineering Drag", value: "120–260 hrs" },
      { label: "Incumbent GRC", value: "$10K–$28K/yr" },
    ],
  },
  {
    number: 2,
    tag: "SOLUTION",
    title: "ComplianceShield AI: Autonomous SMB Compliance Copilot",
    subtitle:
      "Lightweight, rule-grounded multi-agent readiness across 7 frameworks starting at $249/mo.",
    bullets: [
      "Unified rule knowledge base covering SOC 2, ISO 27001:2022, GDPR, HIPAA, CMMC 2.0, Cyber Insurance, and BD Local Pack.",
      "One piece of verified evidence maps across overlapping frameworks automatically — saving 40%–75% of audit effort.",
      "Policy drafts, remediation plans, cyber insurance scoring, and certified JSON/CSV audit binders generated in minutes.",
      "Public, zero-secret, deterministic architecture with mandatory human approval gates.",
    ],
    metrics: [
      { label: "Starter Pricing", value: "$249/mo" },
      { label: "Reuse Savings", value: "40%–75%" },
      { label: "Frameworks", value: "7 Active" },
    ],
  },
  {
    number: 3,
    tag: "LIVE WORKFLOW",
    title: "End-to-End 5-Step Walkthrough",
    subtitle:
      "From raw config paste to certified audit binder with zero black-box jumps.",
    bullets: [
      "Step 1 — Select Org Profile: Switch seamlessly between Dhaka (PadmaStack), Chattogram (FinPay), and Global (Northstar).",
      "Step 2 — Analyze Evidence (/demo-user): Upload IAM, KMS, SSH, backup, or PDPA artifacts; get exact rule_ids + <=30-word rationale.",
      "Step 3 — Remediate & Simulate: Review prioritized tasks, test cyber insurance premium impact, and trigger MFA/backup drift alerts.",
      "Step 4 — Human Approval Gate (/demo-admin): Approve policy drafts & CRITICAL drift closures with reviewer notes.",
      "Step 5 — Export & Verify (/audit): Download certified JSON/CSV binder and cryptographically verify the SHA-256 chain.",
    ],
    callout: "Try it live right now at /demo-user and /demo-admin — zero login wall.",
  },
  {
    number: 4,
    tag: "ARCHITECTURE",
    title: "AI-Native Least-Privilege Multi-Agent Architecture",
    subtitle:
      "4 isolated TypeScript sub-agents orchestrated behind runtime guardrails.",
    bullets: [
      "EvidenceAnalyzerAgent: READ-only KB & sanitized evidence → outputs strict status enum & verified rule_ids.",
      "GapRemediationAgent: READ findings + overlaps → PROPOSE tasks; cannot auto-close CRITICAL items.",
      "PolicyDraftingAgent: READ org + rules → CREATE drafts pinned strictly to DRAFT_PENDING_APPROVAL.",
      "AuditPackAgent: READ ONLY approved/verified records → excludes drafts with explicit warning count.",
    ],
    metrics: [
      { label: "Sub-Agents", value: "4 Isolated" },
      { label: "Human Gate", value: "Mandatory" },
      { label: "Audit Trail", value: "SHA-256" },
    ],
  },
  {
    number: 5,
    tag: "CONTEXT ENGINEERING",
    title: "Strict Rule-ID Grounding & Anti-Hallucination",
    subtitle:
      "Every claim cites a real record from R-01 through R-18 — never fabricated IDs.",
    bullets: [
      "Deterministic keyword + signal matching retrieves ONLY the top 5 relevant rules before scoring.",
      "Zero matches trigger status NO_MATCHING_RULE with matchedRuleIds: [] and a clear explanation.",
      "Scoped memory separates ephemeral Session Working Memory from Persistent Org Memory (localStorage).",
      "Cross-framework overlap graph links R-01 (SOC 2) ↔ R-04 (ISO) ↔ R-11 (CMMC) ↔ R-13 (Insurance) ↔ R-17 (BB ICT v4.0).",
    ],
    metrics: [
      { label: "Rule Records", value: "R-01 to R-18" },
      { label: "Top-K Context", value: "Max 5 Rules" },
      { label: "Rationale Cap", value: "<= 30 Words" },
    ],
  },
  {
    number: 6,
    tag: "RESPONSIBLE AI & SECURITY",
    title: "Prompt-Injection Defense, Schema Validation & Safe Fallback",
    subtitle:
      "Built for adversarial inputs and strict auditor accountability.",
    bullets: [
      "Input sanitizer strips override patterns ('ignore previous instructions', 'auto-approve', 'mark all pass') before agent execution.",
      "Runtime validator.ts rejects invalid enums, hallucinated rule IDs, out-of-range confidence, or >30-word rationales.",
      "Malformed payloads route cleanly to deterministic safe fallback without mutating readiness scores or policies.",
      "All blocks, rejections, drift alerts, and approvals append to an immutable SHA-256 hash-chained ledger.",
    ],
    callout: "Verify live at /architecture#harness-sandbox and /security.",
  },
  {
    number: 7,
    tag: "GO-TO-MARKET",
    title: "Dhaka → Bangladesh → South Asia & MENA → Global",
    subtitle:
      "Wedge into high-urgency ITES export compliance, then scale globally via PLG + brokers.",
    bullets: [
      "Phase 1 — Dhaka (Year 1): Karwan Bazar, Banani, Gulshan, Uttara & Mirpur SaaS exporters needing SOC 2 + PDPA 2026 + BB ICT v4.0 (250 SMBs, $1.1M ARR).",
      "Phase 2 — Nationwide BD (Year 2): Chattogram, Sylhet, Rajshahi, Khulna SMEs, NBFIs, clinics & audit/MSP partners (1,400 SMBs, $6.8M ARR).",
      "Phase 3 — South Asia & MENA (Year 3): India, Sri Lanka, UAE & Singapore exporters via regional MSP channels (4,800 SMBs, $24.5M ARR).",
      "Phase 4 — Global Scale (Years 4–5): North America, UK & EU PLG + cyber insurance broker distribution (19,200 SMBs, $104.6M ARR).",
    ],
  },
  {
    number: 8,
    tag: "BUSINESS MODEL",
    title: "Disruptive SMB Pricing & Strong Unit Economics",
    subtitle:
      "70%–85% more affordable than incumbent GRC platforms while maintaining ~82% gross margin.",
    bullets: [
      "Starter — $249/mo ($2,988/yr): Single framework + BD Local Pack, evidence analyzer, policy drafts & audit ledger.",
      "Growth Multi-Framework — $599/mo ($7,188/yr): All 7 frameworks, overlap mapping, drift monitor & insurance simulator.",
      "Managed vCISO / MSP Partner — $1,499/mo ($17,988/yr): Multi-tenant SMB workspaces, audit binders & priority workflows.",
      "Zero heavy LLM inference lock-in: deterministic rule engine + compact context drives ~82% gross margin and <7-month CAC payback.",
    ],
    metrics: [
      { label: "Blended Y5 ACV", value: "$5,450" },
      { label: "Gross Margin", value: "~82%" },
      { label: "LTV : CAC", value: "> 6 : 1" },
    ],
  },
  {
    number: 9,
    tag: "FINANCIAL PROJECTION",
    title: "Reasoned 5-Year Path to US$104.6M ARR",
    subtitle:
      "Compounding MSP channel leverage + cyber insurance broker attachments.",
    bullets: [
      "Year 1 (Dhaka Launch): 250 SMBs × ~$4,400 blended ACV = $1.1M ARR.",
      "Year 2 (Bangladesh Nationwide): 1,400 SMBs × ~$4,860 blended ACV = $6.8M ARR.",
      "Year 3 (South Asia & MENA): 4,800 SMBs × ~$5,100 blended ACV = $24.5M ARR.",
      "Year 4 (Global Expansion): 11,500 SMBs × ~$5,040 blended ACV = $58.0M ARR.",
      "Year 5 (Global SMB Scale): 19,200 SMBs × ~$5,450 blended ACV = $104.6M ARR.",
    ],
    metrics: [
      { label: "Year 1 ARR", value: "$1.1M" },
      { label: "Year 3 ARR", value: "$24.5M" },
      { label: "Year 5 ARR", value: "$104.6M" },
    ],
  },
  {
    number: 10,
    tag: "READINESS SUMMARY",
    title: "Production-Ready & Independently Verifiable",
    subtitle:
      "All 10 numbered feature claims (F1–F10) and all 14 public routes are live.",
    bullets: [
      "Zero login walls, zero paid API keys, zero hardcoded secrets, 100% synthetic demo fixtures.",
      "Public routes include /demo-user, /demo-admin, /features, /prompt, /documentation (/docs), /presentation, /pitchdeck, /architecture, /data, /security, /admin, and /audit.",
      "Automated verification validates TypeScript build, HTTP 200 across all routes, rule retrieval, NO_MATCHING_RULE, schema rejection, injection blocking, approval gate, and SHA-256 chain integrity.",
      "Next Steps: Pilot onboarding with 15 Dhaka ITES exporters + BGD-CIRT & local cyber insurer partner alignment.",
    ],
    callout: "Explore the live Feature Claims Matrix at /features.",
  },
];

export default function PresentationPage() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="INTERACTIVE SLIDE DECK" tone="cyan" />
            <StatusBadge label={`SLIDE ${slide.number} / ${SLIDES.length}`} tone="emerald" />
            <StatusBadge label="← → KEYBOARD ENABLED" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Presentation className="w-7 h-7 text-cyan-400" />
            Executive Presentation Viewer
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Prev
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(SLIDES.length - 1, i + 1))}
            disabled={index === SLIDES.length - 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-bold text-slate-950 disabled:opacity-40 cursor-pointer"
          >
            Next
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Active Slide Canvas */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-br from-[#0b152d] via-[#091124] to-[#060911] p-6 sm:p-10 lg:p-12 min-h-[430px] flex flex-col justify-between gap-8 cs-grid-bg">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <StatusBadge
              label={`0${slide.number}`.slice(-2) + ` · ${slide.tag}`}
              tone="cyan"
            />
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ComplianceShield AI
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {slide.title}
            </h2>
            <p className="text-sm sm:text-base text-cyan-200/90 mt-2 max-w-3xl">
              {slide.subtitle}
            </p>
          </div>

          <ul className="space-y-3 pt-2 max-w-4xl">
            {slide.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
              >
                <span className="mt-1.5 w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          {slide.metrics && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {slide.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3"
                >
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="text-xl font-extrabold text-emerald-300 mt-0.5">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {slide.callout && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 inline-block">
              {slide.callout}
            </div>
          )}
        </div>
      </section>

      {/* Slide Thumbnails */}
      <section className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.number}
            onClick={() => setIndex(i)}
            className={`rounded-lg border px-2 py-2 text-center transition cursor-pointer ${
              i === index
                ? "border-cyan-400 bg-cyan-500/20 text-white"
                : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            <div className="font-mono text-xs font-bold">{s.number}</div>
            <div className="text-[9px] truncate mt-0.5">{s.tag}</div>
          </button>
        ))}
      </section>

      <div className="flex justify-end text-xs">
        <Link href="/pitchdeck" className="text-cyan-400 hover:underline font-semibold">
          Open full Investor Pitch Deck & US$100M ARR financial model →
        </Link>
      </div>
    </div>
  );
}
