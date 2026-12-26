"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";

const PRICING_TIERS = [
  {
    name: "Starter",
    monthly: "$249",
    annual: "$2,988/yr",
    target: "Seed & Export SMBs (10–40 staff)",
    highlight: false,
    features: [
      "1 Global Framework + BD Local Pack (PDPA 2026 & BB ICT v4.0)",
      "AI Evidence Analyzer (18-rule KB grounding)",
      "Policy Drafting Agent + Human Approval Gate",
      "Tamper-Evident SHA-256 Audit Ledger",
      "Residency choice: Dhaka-BD / EU / US",
    ],
  },
  {
    name: "Growth Multi-Framework",
    monthly: "$599",
    annual: "$7,188/yr",
    target: "Scaling B2B SaaS & FinTech (40–150 staff)",
    highlight: true,
    features: [
      "All 7 Frameworks (SOC 2, ISO 27001, GDPR, HIPAA, CMMC, Insurance, BD)",
      "Cross-Framework Overlap Engine (40%–75% reuse savings)",
      "Continuous Drift Monitor & Alert Triage",
      "Cyber Insurance Readiness & Premium Simulator",
      "Certified Audit Binder JSON/CSV Exports",
    ],
  },
  {
    name: "Managed vCISO / MSP Partner",
    monthly: "$1,499",
    annual: "$17,988/yr",
    target: "MSPs, Audit Firms & Regulated Enterprises",
    highlight: false,
    features: [
      "Multi-tenant SMB client portfolio dashboard",
      "White-label executive & auditor binders",
      "Custom rule pack toggles & strict risk gates",
      "Priority BGD-CIRT & GDPR 72h workflow templates",
      "Dedicated compliance advisor partner desk",
    ],
  },
];

const ARR_PROJECTIONS = [
  {
    year: "Year 1",
    phase: "Phase 1 — Dhaka Launch",
    smbs: 250,
    blendedAcv: "$4,400",
    arrUsdM: 1.1,
    geography: "Karwan Bazar, Banani, Gulshan, Uttara, Mirpur (ITES/SaaS exporters, startups, fintechs, BPOs)",
  },
  {
    year: "Year 2",
    phase: "Phase 2 — Nationwide Bangladesh",
    smbs: 1400,
    blendedAcv: "$4,860",
    arrUsdM: 6.8,
    geography: "Chattogram, Sylhet, Rajshahi, Khulna SMEs, NBFIs, clinics & local audit/MSP partners",
  },
  {
    year: "Year 3",
    phase: "Phase 3 — South Asia & MENA",
    smbs: 4800,
    blendedAcv: "$5,100",
    arrUsdM: 24.5,
    geography: "India, Sri Lanka, UAE & Singapore export-driven SMBs via regional MSP channels",
  },
  {
    year: "Year 4",
    phase: "Phase 4 — Global SMB Scale (I)",
    smbs: 11500,
    blendedAcv: "$5,040",
    arrUsdM: 58.0,
    geography: "Self-serve PLG + cyber insurance brokers across North America, UK & EU",
  },
  {
    year: "Year 5",
    phase: "Phase 4 — Global SMB Scale (II)",
    smbs: 19200,
    blendedAcv: "$5,450",
    arrUsdM: 104.6,
    geography: "Global SMB standard for SOC 2, ISO 27001, GDPR, HIPAA, CMMC & Cyber Insurance",
  },
];

const COMPETITOR_ROWS = [
  {
    dimension: "Annual Cost (SMB Year 1)",
    shield: "$2,988 – $7,188/yr",
    grc: "$10,000 – $28,000/yr",
    consultant: "$30,000 – $90,000",
  },
  {
    dimension: "Engineering Hours to Readiness",
    shield: "25 – 60 hrs (40–75% reuse)",
    grc: "80 – 150 hrs",
    consultant: "120 – 260 hrs",
  },
  {
    dimension: "BD PDPA 2026 & BB ICT v4.0",
    shield: "Native Built-In Pack",
    grc: "Not Supported",
    consultant: "Manual Spreadsheets",
  },
  {
    dimension: "Cyber Insurance Premium Simulator",
    shield: "Live 8-Control Model",
    grc: "Separate Add-on",
    consultant: "None",
  },
  {
    dimension: "Strict Rule-ID Grounding + Fallback",
    shield: "Verified R-01 to R-18 + NO_MATCHING_RULE",
    grc: "Partial / Black-box AI",
    consultant: "Human Variability",
  },
  {
    dimension: "Tamper-Evident SHA-256 Ledger",
    shield: "Built-in & Verifiable",
    grc: "Enterprise Tier Only",
    consultant: "Static PDFs",
  },
];

export default function PitchDeckPage() {
  const [billing, setBilling] = useState<"annual" | "monthly">("monthly");
  const maxArr = 104.6;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0c1630] via-[#091122] to-[#060911] p-6 lg:p-10 space-y-5 cs-grid-bg">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label="INVESTOR PITCH DECK" tone="emerald" />
          <StatusBadge label="5-YEAR US$104.6M ARR MODEL" tone="cyan" />
          <StatusBadge label="DHAKA → GLOBAL" tone="amber" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white max-w-4xl leading-tight">
          Unlocking Global Trust for 19,200+ SMBs —{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            Path to US$104.6M ARR
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          First-year SOC 2 / ISO 27001 readiness costs SMBs <strong>$30K–$90K</strong> and <strong>120–260 engineering hours</strong>, while incumbent GRC tools charge <strong>$10K–$28K/yr</strong>. ComplianceShield AI delivers multi-framework, rule-grounded compliance readiness starting at <strong>$249/mo</strong> — launching in Dhaka, expanding nationwide across Bangladesh, and scaling globally via MSP and cyber insurance broker channels.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {[
            { label: "Year 5 ARR Target", value: "$104.6M", sub: "19,200 SMBs @ ~$5,450 ACV" },
            { label: "Gross Margin", value: "~82%", sub: "Deterministic rule engine" },
            { label: "LTV : CAC Ratio", value: "> 6 : 1", sub: "MSP + Broker PLG leverage" },
            { label: "CAC Payback", value: "< 7 mo", sub: "Fast SMB deal velocity" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-700/80 bg-slate-900/80 p-4"
            >
              <div className="text-[10px] uppercase tracking-wider text-slate-400">
                {kpi.label}
              </div>
              <div className="text-2xl font-extrabold text-emerald-300 mt-1">
                {kpi.value}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">
              Transparent SMB-First Pricing Tiers
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Built to undercut incumbent $10K–$28K/yr enterprise GRC platforms by 70%+.
            </p>
          </div>
          <div className="inline-flex rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs self-start">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                billing === "monthly"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/30"
                  : "text-slate-400"
              }`}
            >
              Monthly Rate
            </button>
            <button
              onClick={() => setBilling("annual")}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                billing === "annual"
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30"
                  : "text-slate-400"
              }`}
            >
              Annual ACV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-6 flex flex-col justify-between gap-5 ${
                tier.highlight
                  ? "border-cyan-500/60 bg-gradient-to-b from-cyan-500/10 to-[#0b1120] shadow-xl shadow-cyan-500/10"
                  : "border-slate-800 bg-[#0b1120]"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  {tier.highlight && (
                    <StatusBadge label="MOST POPULAR" tone="cyan" />
                  )}
                </div>
                <div className="text-xs text-slate-400">{tier.target}</div>
                <div className="flex items-baseline gap-1.5 pt-1">
                  <span className="text-3xl font-extrabold text-white">
                    {billing === "monthly" ? tier.monthly : tier.annual}
                  </span>
                  {billing === "monthly" && (
                    <span className="text-xs text-slate-400">/mo ({tier.annual})</span>
                  )}
                </div>
                <ul className="space-y-2 pt-2">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/demo-user"
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition ${
                  tier.highlight
                    ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950"
                    : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                }`}
              >
                Test Tier Live <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Year ARR Projection Chart + Table */}
      <section className="cs-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">
              5-Year US$100M ARR Expansion Model
            </h2>
          </div>
          <StatusBadge label="PHASES 1 → 4" tone="emerald" />
        </div>

        {/* Visual Bar Chart */}
        <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-56 px-2 pt-6 pb-2 border-b border-slate-800">
          {ARR_PROJECTIONS.map((row) => {
            const pct = Math.max(6, Math.round((row.arrUsdM / maxArr) * 100));
            return (
              <div
                key={row.year}
                className="flex flex-col items-center justify-end h-full gap-2"
              >
                <div className="text-xs sm:text-sm font-extrabold text-emerald-300">
                  ${row.arrUsdM}M
                </div>
                <div
                  className="w-full max-w-[76px] rounded-t-lg bg-gradient-to-t from-cyan-500/80 to-emerald-400 transition-all duration-500 shadow-lg shadow-cyan-500/15"
                  style={{ height: `${pct}%` }}
                />
                <div className="text-[11px] font-bold text-slate-200">
                  {row.year}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2 pr-3">Year / Phase</th>
                <th className="py-2 px-3">Target SMBs</th>
                <th className="py-2 px-3">Blended ACV</th>
                <th className="py-2 px-3">ARR Target</th>
                <th className="py-2 pl-3">Geographic & Channel Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {ARR_PROJECTIONS.map((row) => (
                <tr key={row.year} className="align-top">
                  <td className="py-3 pr-3 whitespace-nowrap">
                    <div className="font-bold text-white">{row.year}</div>
                    <div className="text-[11px] text-cyan-300">{row.phase}</div>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-200">
                    {row.smbs.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-300">
                    {row.blendedAcv}
                  </td>
                  <td className="py-3 px-3 font-mono font-extrabold text-emerald-300">
                    ${row.arrUsdM}M ARR
                  </td>
                  <td className="py-3 pl-3 text-slate-400">{row.geography}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Competitive Comparison */}
      <section className="cs-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">
            Competitive Differentiation Matrix
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2.5 pr-3">Evaluation Dimension</th>
                <th className="py-2.5 px-3 text-cyan-300">ComplianceShield AI</th>
                <th className="py-2.5 px-3">Enterprise GRC Tools</th>
                <th className="py-2.5 pl-3">Legacy Consultants</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {COMPETITOR_ROWS.map((c) => (
                <tr key={c.dimension}>
                  <td className="py-3 pr-3 font-semibold text-white">
                    {c.dimension}
                  </td>
                  <td className="py-3 px-3 text-emerald-300 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {c.shield}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{c.grc}</td>
                  <td className="py-3 pl-3 text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-400/70 shrink-0" />
                      {c.consultant}
                    </span>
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
