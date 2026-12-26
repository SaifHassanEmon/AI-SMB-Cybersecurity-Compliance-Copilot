"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Layers,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import {
  computeFrameworkReadiness,
  computeOverallReadiness,
  getGlobalControlCounts,
} from "@/lib/readiness";
import { useCompliance } from "@/lib/store";
import { StatusBadge } from "@/components/StatusBadge";

const ROLLOUT_PHASES = [
  {
    phase: "Phase 1 · Year 1",
    region: "Dhaka Launch",
    target: "250 SMBs · $1.1M ARR",
    detail:
      "Karwan Bazar, Banani, Gulshan, Uttara & Mirpur SaaS/ITES exporters and fintechs needing SOC 2, ISO 27001, PDPA 2026 & BB ICT v4.0.",
  },
  {
    phase: "Phase 2 · Year 2",
    region: "Nationwide Bangladesh",
    target: "1,400 SMBs · $6.8M ARR",
    detail:
      "Chattogram, Sylhet, Rajshahi, Khulna SMEs, NBFIs, healthcare clinics & local audit/MSP partner networks.",
  },
  {
    phase: "Phase 3 · Year 3",
    region: "South Asia & MENA",
    target: "4,800 SMBs · $24.5M ARR",
    detail:
      "Export-driven SMBs across India, Sri Lanka, UAE & Singapore via regional managed security service providers.",
  },
  {
    phase: "Phase 4 · Years 4–5",
    region: "Global SMB Scale",
    target: "19,200 SMBs · $104.6M ARR",
    detail:
      "Self-serve PLG & cyber insurance broker distribution across North America, UK & EU (~$5,450 blended ACV).",
  },
];

export default function HomePage() {
  const { state, activeOrg } = useCompliance();
  const cards = computeFrameworkReadiness(state, activeOrg);
  const overall = computeOverallReadiness(cards);
  const counts = getGlobalControlCounts(state, activeOrg);
  const pendingDrafts = state.policies.filter(
    (p) => p.orgId === activeOrg.id && p.status === "DRAFT_PENDING_APPROVAL"
  ).length;
  const openDrifts = state.driftEvents.filter(
    (d) => d.orgId === activeOrg.id && d.status === "OPEN_PENDING_SIGNOFF"
  ).length;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0b1329] via-[#091022] to-[#060911] p-6 lg:p-10 cs-grid-bg">
        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="EXECUTIVE CONTROL TOWER" tone="cyan" />
            <StatusBadge label="SYNTHETIC DEMO DATA" tone="amber" />
            <StatusBadge label="PUBLIC · NO LOGIN REQUIRED" tone="emerald" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            Audit-Ready Cybersecurity Compliance for SMBs —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Starting at $249/mo
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            <strong>ComplianceShield AI</strong> is a lightweight, rule-grounded multi-agent copilot automating{" "}
            <span className="text-white font-medium">
              SOC 2, ISO 27001:2022, GDPR, HIPAA, CMMC 2.0, Cyber Insurance
            </span>
            , and the integrated{" "}
            <span className="text-cyan-300 font-medium">
              Bangladesh Local Pack (PDPA 2026 [Act No. 63 of 2026] & BD Bank ICT Security Guideline v4.0)
            </span>
            . Zero fabricated citations, mandatory human approval gates, and a tamper-evident SHA-256 audit ledger.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/demo-user"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20"
            >
              <Users className="w-4 h-4" />
              Launch Demo User Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/demo-admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm transition"
            >
              <UserCheck className="w-4 h-4 text-amber-400" />
              Demo Admin & Binder
              {pendingDrafts + openDrifts > 0 && (
                <span className="rounded-full bg-amber-500/20 border border-amber-500/40 px-1.5 py-0.5 text-[10px] text-amber-300">
                  {pendingDrafts + openDrifts} pending
                </span>
              )}
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-cyan-200 font-medium text-sm transition"
            >
              Feature Claims (F1–F10)
            </Link>
            <Link
              href="/pitchdeck"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-emerald-500/40 text-emerald-300 hover:text-emerald-200 font-medium text-sm transition"
            >
              <TrendingUp className="w-4 h-4" />
              $100M ARR Pitch Deck
            </Link>
          </div>
        </div>
      </section>

      {/* Active Org KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cs-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Synthetic Organization</span>
            <Building2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-bold text-white mt-2 leading-snug">
            {activeOrg.name}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {activeOrg.city}, {activeOrg.country} · {activeOrg.headcount} staff ·{" "}
            {activeOrg.sector}
          </div>
        </div>

        <div className="cs-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Overall Readiness Score</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-white">{overall}%</span>
            <span className="text-xs text-emerald-300">
              {counts.pass}/{counts.total} rules PASS
            </span>
          </div>
          <div className="mt-2.5 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${overall}%` }}
            />
          </div>
        </div>

        <div className="cs-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Open Control Gaps & Drift</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-rose-300">
              {counts.gap}
            </span>
            <span className="text-xs text-amber-300">
              {counts.review} needs review
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {openDrifts} active critical drift alert(s) awaiting human sign-off
          </div>
        </div>

        <div className="cs-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Audit Ledger & Residency</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-white">
              {state.auditLedger.length}
            </span>
            <span className="text-xs text-emerald-300">SHA-256 chained</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Region: <span className="text-slate-200">{state.settings.dataResidency}</span> · Retention: {state.settings.retentionDays}d
          </div>
        </div>
      </section>

      {/* F1: Live Multi-Framework Readiness Cards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">
                Multi-Framework Readiness Breakdown (F1)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Live coverage calculated from the 18-rule Knowledge Base (<code className="text-cyan-300">R-01</code> to <code className="text-cyan-300">R-18</code>). Switch region in the top bar (<strong className="text-slate-200">Dhaka / Bangladesh / Global</strong>) to compare organizations.
            </p>
          </div>
          <Link
            href="/demo-user#evidence-analyzer"
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
          >
            Analyze evidence to update scores <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {cards.map((card) => {
            const barColor =
              card.readinessPct >= 80
                ? "from-emerald-400 to-cyan-400"
                : card.readinessPct >= 55
                ? "from-cyan-400 to-amber-400"
                : "from-rose-500 to-amber-400";
            return (
              <div
                key={card.id}
                className={`cs-card cs-card-hover p-5 flex flex-col justify-between gap-4 ${
                  !card.enabled ? "opacity-55" : ""
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">
                        {card.name}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {card.regionTag} · {card.totalRules} mapped rules
                      </div>
                    </div>
                    <StatusBadge
                      label={card.enabled ? `${card.readinessPct}%` : "DISABLED"}
                      tone={
                        !card.enabled
                          ? "slate"
                          : card.readinessPct >= 80
                          ? "emerald"
                          : card.readinessPct >= 55
                          ? "cyan"
                          : "rose"
                      }
                    />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-300`}
                      style={{ width: `${card.readinessPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-emerald-300 font-medium">
                      {card.passCount} PASS
                    </span>
                    <span className="text-amber-300 font-medium">
                      {card.reviewCount} REVIEW
                    </span>
                    <span className="text-rose-300 font-medium">
                      {card.gapCount} GAP
                    </span>
                    <span className="text-slate-500 font-mono">
                      {card.ruleIds.join(", ")}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Local-to-Global Rollout Summary */}
      <section className="cs-card p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">
                Dhaka → Bangladesh → Global Rollout Roadmap
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Grounded path from Dhaka&apos;s ITES/SaaS export corridor to US$104.6M ARR by Year 5.
            </p>
          </div>
          <Link
            href="/pitchdeck"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
          >
            View full financial model <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLLOUT_PHASES.map((item) => (
            <div
              key={item.phase}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2"
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                {item.phase}
              </div>
              <div className="text-sm font-bold text-white">{item.region}</div>
              <div className="text-xs font-semibold text-emerald-300">
                {item.target}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Verification & Trust Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/architecture"
          className="cs-card cs-card-hover p-5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">
              4 Isolated Sub-Agents + Safe Fallback
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Least-privilege boundaries, runtime schema validator, and prompt-injection filter verified live.
            </p>
          </div>
        </Link>
        <Link
          href="/audit"
          className="cs-card cs-card-hover p-5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">
              SHA-256 Tamper-Evident Audit Ledger
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Every scan, rejection, policy gate, and drift alert is cryptographically chained & verifiable in one click.
            </p>
          </div>
        </Link>
        <Link
          href="/prompt"
          className="cs-card cs-card-hover p-5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">
              Zero Secrets · Full Public Transparency
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Inspect the exact executed Master Prompt, documentation, slides, and 18-rule JSON catalog publicly.
            </p>
          </div>
        </Link>
      </section>
    </div>
  );
}
