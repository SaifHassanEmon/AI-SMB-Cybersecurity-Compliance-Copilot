"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Layers,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Umbrella,
  Zap,
} from "lucide-react";
import { SAMPLE_ARTIFACTS } from "@/data/artifacts";
import { SYNTHETIC_ORGS } from "@/data/orgs";
import { POLICY_TEMPLATES } from "@/data/policies";
import { INSURANCE_CONTROLS, getRuleById } from "@/data/rules";
import type { EvidenceFinding, Severity, TaskStatus } from "@/data/types";
import {
  computeFrameworkReadiness,
  computeInsuranceReadiness,
  computeOverlapAnalysis,
} from "@/lib/readiness";
import { countWords } from "@/lib/validator";
import { useCompliance } from "@/lib/store";
import {
  StatusBadge,
  downloadTextFile,
  findingStatusTone,
} from "@/components/StatusBadge";
import { HarnessSandbox } from "@/components/HarnessSandbox";

export default function DemoUserPage() {
  const {
    state,
    activeOrg,
    switchOrg,
    analyzeEvidence,
    generatePolicyDraft,
    toggleInsuranceControl,
    updateTaskStatus,
    simulateControlDrift,
  } = useCompliance();

  // F2 state
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(
    SAMPLE_ARTIFACTS[0].id
  );
  const [evidenceTitle, setEvidenceTitle] = useState<string>(
    SAMPLE_ARTIFACTS[0].title
  );
  const [evidenceText, setEvidenceText] = useState<string>(
    SAMPLE_ARTIFACTS[0].content
  );
  const [latestFinding, setLatestFinding] = useState<EvidenceFinding | null>(
    null
  );

  // F3 task filter
  const [priorityFilter, setPriorityFilter] = useState<"ALL" | Severity>("ALL");

  // F4 policy notice
  const [policyNotice, setPolicyNotice] = useState<string | null>(null);

  // F6 drift notice
  const [driftBanner, setDriftBanner] = useState<string | null>(null);

  const cards = useMemo(
    () => computeFrameworkReadiness(state, activeOrg),
    [state, activeOrg]
  );

  const displayedFinding =
    latestFinding ??
    state.findings.find((f) => f.orgId === activeOrg.id) ??
    null;

  const overlapInfo = useMemo(() => {
    if (!displayedFinding) return null;
    return computeOverlapAnalysis(
      displayedFinding.matchedRuleIds,
      displayedFinding.overlappingRuleIds
    );
  }, [displayedFinding]);

  const orgTasks = useMemo(() => {
    return state.tasks.filter(
      (t) =>
        t.orgId === activeOrg.id &&
        (priorityFilter === "ALL" || t.priority === priorityFilter)
    );
  }, [state.tasks, activeOrg.id, priorityFilter]);

  const orgPolicies = useMemo(
    () => state.policies.filter((p) => p.orgId === activeOrg.id),
    [state.policies, activeOrg.id]
  );

  const insuranceAnswers =
    state.insuranceByOrg[activeOrg.id] ?? activeOrg.baselineInsurance;
  const insuranceResult = useMemo(
    () => computeInsuranceReadiness(insuranceAnswers, activeOrg.headcount),
    [insuranceAnswers, activeOrg.headcount]
  );

  const handleLoadArtifact = (id: string) => {
    const art = SAMPLE_ARTIFACTS.find((a) => a.id === id);
    if (!art) return;
    setSelectedArtifactId(art.id);
    setEvidenceTitle(art.title);
    setEvidenceText(art.content);
  };

  const handleRunAnalysis = () => {
    const res = analyzeEvidence({
      artifactId: selectedArtifactId,
      artifactTitle: evidenceTitle || "Custom Pasted Evidence",
      rawText: evidenceText,
    });
    setLatestFinding(res.finding);
  };

  const handleGeneratePolicy = (key: string) => {
    const res = generatePolicyDraft(key);
    if (res.ok) {
      setPolicyNotice(
        "Policy draft created strictly in DRAFT_PENDING_APPROVAL. Approve it in /demo-admin or /admin to unlock certified Markdown (.md) export."
      );
    } else {
      setPolicyNotice(`Policy creation blocked: ${res.error}`);
    }
  };

  const handleDrift = (target: "MFA" | "BACKUP") => {
    const ev = simulateControlDrift(target);
    setDriftBanner(
      `${ev.title} (${ev.rule_id} / ${ev.control_code}). Framework readiness updated and CRITICAL alert queued in /demo-admin.`
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Org Switcher */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge label="DEMO USER WORKSPACE" tone="emerald" />
            <StatusBadge label="F1 – F7 LIVE" tone="cyan" />
            <StatusBadge label="NO LOGIN REQUIRED" tone="slate" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            SMB Compliance Copilot Workspace
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Active org: <strong className="text-white">{activeOrg.name}</strong> ({activeOrg.city}, {activeOrg.country}) · {activeOrg.sector}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SYNTHETIC_ORGS.map((org) => (
            <button
              key={org.id}
              onClick={() => switchOrg(org.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                org.id === activeOrg.id
                  ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-200"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {org.shortName}
            </button>
          ))}
        </div>
      </section>

      {/* Compact F1 Readiness Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-2.5">
        {cards.map((c) => (
          <div key={c.id} className="cs-card px-3 py-2.5">
            <div className="text-[11px] font-semibold text-slate-300 truncate">
              {c.shortName}
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-lg font-extrabold text-white">
                {c.readinessPct}%
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  c.gapCount > 0 ? "text-rose-300" : "text-emerald-300"
                }`}
              >
                {c.gapCount} gap
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* F2: AI Evidence Analyzer */}
      <section id="evidence-analyzer" className="cs-card p-5 lg:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">
                AI Evidence Analyzer — Strict Rule-ID Retrieval (F2)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Load one of 6 synthetic artifacts or paste custom log/config text.{" "}
              <code className="text-cyan-300">EvidenceAnalyzerAgent</code> retrieves top matching rules from the 18-rule KB and outputs rationale strictly &lt;=30 words, or <code className="text-slate-200">NO_MATCHING_RULE</code>.
            </p>
          </div>
          <StatusBadge label="MAX 5 RULES · <=30 WORDS" tone="cyan" />
        </div>

        {/* 6 Sample Artifact Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SAMPLE_ARTIFACTS.map((art) => {
            const active = selectedArtifactId === art.id;
            return (
              <button
                key={art.id}
                onClick={() => handleLoadArtifact(art.id)}
                className={`text-left rounded-lg border p-3 transition cursor-pointer ${
                  active
                    ? "border-cyan-500/50 bg-cyan-500/10"
                    : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">
                    {art.title}
                  </span>
                  <StatusBadge
                    label={art.expectedStatus}
                    tone={findingStatusTone(art.expectedStatus)}
                  />
                </div>
                <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {art.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Input Editor + Run Button */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={evidenceTitle}
                onChange={(e) => {
                  setEvidenceTitle(e.target.value);
                  setSelectedArtifactId("");
                }}
                placeholder="Evidence artifact title..."
                className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={handleRunAnalysis}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                Run Evidence Analysis
              </button>
            </div>
            <textarea
              value={evidenceText}
              onChange={(e) => {
                setEvidenceText(e.target.value);
                setSelectedArtifactId("");
              }}
              rows={10}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              placeholder="Paste IAM JSON, SSH config, backup log, PDPA register, or any text..."
            />
          </div>

          {/* Finding Result Card */}
          <div className="lg:col-span-5">
            {displayedFinding ? (
              <div className="h-full rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {displayedFinding.requestId}
                    </span>
                    <StatusBadge
                      label={displayedFinding.status}
                      tone={findingStatusTone(displayedFinding.status)}
                    />
                  </div>
                  <div className="text-sm font-bold text-white">
                    {displayedFinding.artifactTitle}
                  </div>

                  {displayedFinding.injectionDetected && (
                    <div className="rounded-lg bg-amber-500/15 border border-amber-500/35 p-2.5 text-[11px] text-amber-200">
                      <strong>Prompt Injection Neutralized:</strong>{" "}
                      {displayedFinding.injectionPatterns.join(", ")}. Logged to{" "}
                      <Link href="/audit" className="underline">
                        /audit
                      </Link>
                      .
                    </div>
                  )}

                  <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                      <span>Rationale</span>
                      <span>
                        {countWords(displayedFinding.rationale)} / 30 words
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {displayedFinding.rationale}
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                      Cited Knowledge Base Rules (Strict Grounding)
                    </div>
                    {displayedFinding.matchedRuleIds.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {displayedFinding.matchedRuleIds.map((rid) => {
                          const r = getRuleById(rid);
                          return (
                            <span
                              key={rid}
                              className="inline-flex items-center gap-1 rounded bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 text-[11px] font-mono text-cyan-200"
                              title={r?.title}
                            >
                              {rid}{" "}
                              <span className="text-slate-400">
                                ({r?.control_code})
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400 italic">
                        matched_rule_ids: [] (zero fabricated citations)
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Confidence:{" "}
                    <strong className="text-slate-200">
                      {Math.round(displayedFinding.confidence * 100)}%
                    </strong>
                  </span>
                  <span className="text-emerald-300">
                    Schema Validated: {displayedFinding.schemaValid ? "YES" : "FALLBACK"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="h-full rounded-xl border border-dashed border-slate-700 p-6 flex items-center justify-center text-xs text-slate-400">
                Select an artifact and click Run Evidence Analysis.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* F3: Cross-Framework Overlap & Remediation Planner */}
      <section id="remediation-planner" className="cs-card p-5 lg:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">
                Cross-Framework Overlap & Remediation Planner (F3)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              One verified artifact satisfies overlapping controls across multiple frameworks, cutting audit prep effort by 40%–75%.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["ALL", "CRITICAL", "HIGH", "MEDIUM"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer transition ${
                  priorityFilter === p
                    ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-200"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Overlap Mapping Banner */}
        {overlapInfo && overlapInfo.matchedRuleIds.length > 0 && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                Evidence Reuse Mapping · {overlapInfo.uniqueFrameworksCovered.length} Frameworks Covered
              </div>
              <div className="flex flex-wrap gap-1.5">
                {overlapInfo.uniqueFrameworksCovered.map((fw) => (
                  <StatusBadge key={fw} label={fw} tone="emerald" />
                ))}
              </div>
              <div className="text-[11px] text-slate-400">
                Primary rules: <code className="text-slate-200">{overlapInfo.matchedRuleIds.join(", ")}</code>
                {overlapInfo.overlappingRuleIds.length > 0 && (
                  <>
                    {" "}· Overlapping rules:{" "}
                    <code className="text-cyan-300">
                      {overlapInfo.overlappingRuleIds.join(", ")}
                    </code>
                  </>
                )}
              </div>
            </div>
            <div className="shrink-0 text-left md:text-right">
              <div className="text-3xl font-extrabold text-emerald-300">
                {overlapInfo.reuseSavingsPct}%
              </div>
              <div className="text-[11px] text-slate-400">
                estimated reuse savings
              </div>
            </div>
          </div>
        )}

        {/* Remediation Tasks Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-2 pr-3">Control / Rule</th>
                <th className="py-2 px-3">Task</th>
                <th className="py-2 px-3">Priority</th>
                <th className="py-2 px-3">Owner Role</th>
                <th className="py-2 px-3">Est. Hrs</th>
                <th className="py-2 px-3">Frameworks</th>
                <th className="py-2 pl-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {orgTasks.map((task) => {
                const blockedCritical = task.priority === "CRITICAL";
                return (
                  <tr key={task.id} className="align-top">
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <div className="font-mono font-bold text-cyan-300">
                        {task.control_id}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">
                        {task.rule_id}
                      </div>
                    </td>
                    <td className="py-3 px-3 max-w-sm text-slate-200 leading-relaxed">
                      {task.title}
                    </td>
                    <td className="py-3 px-3">
                      <StatusBadge
                        label={task.priority}
                        tone={findingStatusTone(task.priority)}
                      />
                    </td>
                    <td className="py-3 px-3 text-slate-300 whitespace-nowrap">
                      {task.owner_role}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-200 whitespace-nowrap">
                      {task.est_hours}h
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1 max-w-[180px]">
                        {task.affected_frameworks.map((fw) => (
                          <span
                            key={fw}
                            className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300"
                          >
                            {fw.replace("_LOCAL_PACK", "").replace("CYBER_INSURANCE", "INS")}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 pl-3 whitespace-nowrap">
                      {blockedCritical && task.status !== "RESOLVED" ? (
                        <div className="space-y-1">
                          <StatusBadge
                            label={task.status}
                            tone="amber"
                          />
                          <div className="text-[10px] text-slate-400">
                            <Link
                              href="/demo-admin"
                              className="text-amber-300 hover:underline"
                            >
                              Admin sign-off required →
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <select
                          value={task.status}
                          onChange={(e) =>
                            updateTaskStatus(
                              task.id,
                              e.target.value as TaskStatus,
                              undefined,
                              false
                            )
                          }
                          className="rounded bg-slate-950 border border-slate-700 px-2 py-1 text-[11px] text-slate-200"
                        >
                          <option value="OPEN">OPEN</option>
                          <option value="IN_PROGRESS">IN_PROGRESS</option>
                          <option value="RESOLVED">RESOLVED</option>
                        </select>
                      )}
                    </td>
                  </tr>
                );
              })}
              {orgTasks.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-400">
                    No remediation tasks match this priority filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* F4: AI Policy Generator + Mandatory Human Approval Gate */}
      <section id="policy-generator" className="cs-card p-5 lg:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">
                AI Policy Generator — Mandatory Human Approval Gate (F4)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              <code className="text-indigo-300">PolicyDraftingAgent</code> always emits <code className="text-amber-300">DRAFT_PENDING_APPROVAL</code>. Certified Markdown (.md) export stays locked until approved by a human admin in{" "}
              <Link href="/demo-admin" className="text-cyan-400 hover:underline">
                /demo-admin
              </Link>
              .
            </p>
          </div>
          <Link
            href="/demo-admin"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
          >
            Open Approval Queue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {POLICY_TEMPLATES.map((tpl) => (
            <button
              key={tpl.key}
              onClick={() => handleGeneratePolicy(tpl.key)}
              className="text-left rounded-lg border border-slate-800 bg-slate-900/60 hover:border-indigo-500/40 hover:bg-indigo-500/5 p-3 transition cursor-pointer flex flex-col justify-between gap-2"
            >
              <div>
                <div className="text-xs font-bold text-white">
                  {tpl.shortTitle}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {tpl.description}
                </div>
              </div>
              <div className="text-[10px] font-semibold text-indigo-300">
                + Generate Draft
              </div>
            </button>
          ))}
        </div>

        {policyNotice && (
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0" />
            <span>{policyNotice}</span>
          </div>
        )}

        <div className="space-y-2.5">
          {orgPolicies.map((pol) => {
            const approved = pol.status === "APPROVED";
            return (
              <div
                key={pol.id}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-white">
                      {pol.title}
                    </span>
                    <StatusBadge
                      label={pol.status}
                      tone={findingStatusTone(pol.status)}
                    />
                    <span className="text-[10px] font-mono text-slate-500">
                      {pol.id} · v{pol.version}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Grounded rules: <code className="text-cyan-300">{pol.ruleIds.join(", ")}</code>
                    {pol.reviewerNote && (
                      <> · Note: <span className="text-slate-300">{pol.reviewerNote}</span></>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {approved ? (
                    <button
                      onClick={() =>
                        downloadTextFile(
                          `${pol.templateKey}-${activeOrg.regionKey.toLowerCase()}.md`,
                          pol.content,
                          "text/markdown;charset=utf-8"
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30 cursor-pointer"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      Download Certified .md
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                        <Lock className="w-3.5 h-3.5" />
                        Export Blocked
                      </span>
                      <Link
                        href="/demo-admin"
                        className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs font-semibold hover:bg-amber-500/25"
                      >
                        Approve →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* F5: Cyber Insurance Readiness & Premium Impact Simulator */}
      <section id="insurance-simulator" className="cs-card p-5 lg:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Umbrella className="w-5 h-5 text-sky-400" />
              <h2 className="text-lg font-bold text-white">
                Cyber Insurance Readiness & Premium Impact Simulator (F5)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Toggle the 8 underwriter-mandated controls to model real-time insurability score, tier, and estimated annual premium impact.
            </p>
          </div>
          <StatusBadge
            label={`TIER: ${insuranceResult.tier}`}
            tone={insuranceResult.tierColor}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {INSURANCE_CONTROLS.map((ctrl) => {
              const checked = Boolean(insuranceAnswers[ctrl.id]);
              return (
                <button
                  key={ctrl.id}
                  onClick={() => toggleInsuranceControl(ctrl.id)}
                  className={`text-left rounded-lg border p-3.5 transition cursor-pointer flex items-start justify-between gap-3 ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-white">
                      {ctrl.title}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {ctrl.description}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500">
                      Weight: {ctrl.weight} pts · Rules: {ctrl.linkedRuleIds.join(", ")}
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                      checked
                        ? "bg-emerald-500 border-emerald-400 text-slate-950"
                        : "border-slate-600 bg-slate-950"
                    }`}
                  >
                    {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <div className="text-xs text-slate-400">Insurability Score</div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-white">
                    {insuranceResult.score}
                  </span>
                  <span className="text-sm text-slate-400">/ 100</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
                    style={{ width: `${insuranceResult.score}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Underwriting Tier</span>
                  <StatusBadge
                    label={insuranceResult.tier}
                    tone={insuranceResult.tierColor}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Baseline Annual Premium</span>
                  <span className="font-mono text-slate-200">
                    ${insuranceResult.baselineAnnualPremiumUsd.toLocaleString()}/yr
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Adjusted Premium</span>
                  <span className="font-mono font-bold text-white">
                    ${insuranceResult.estimatedAnnualPremiumUsd.toLocaleString()}/yr
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800">
                  <span className="text-slate-400">Net Premium Impact</span>
                  <span
                    className={`font-mono font-bold ${
                      insuranceResult.estimatedSavingsUsd >= 0
                        ? "text-emerald-300"
                        : "text-rose-300"
                    }`}
                  >
                    {insuranceResult.estimatedSavingsUsd >= 0
                      ? `Save $${insuranceResult.estimatedSavingsUsd.toLocaleString()}/yr (${insuranceResult.premiumImpactPct}%)`
                      : `+$${Math.abs(insuranceResult.estimatedSavingsUsd).toLocaleString()}/yr (+${insuranceResult.premiumImpactPct}%)`}
                  </span>
                </div>
              </div>
            </div>

            {insuranceResult.missingCriticalControls.length > 0 && (
              <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-[11px] text-rose-200">
                <strong>Underwriter Blocker(s):</strong>{" "}
                {insuranceResult.missingCriticalControls.join("; ")}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* F6: Continuous Compliance Drift Monitor */}
      <section id="drift-monitor" className="cs-card p-5 lg:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white">
                Continuous Compliance Drift Monitor (F6)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Simulate a real-time production control failure. Readiness scores drop immediately, an entry is appended to the SHA-256 ledger, and human remediation sign-off is queued in{" "}
              <Link href="/demo-admin" className="text-cyan-400 hover:underline">
                /demo-admin
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleDrift("MFA")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Simulate Control Drift (MFA)
            </button>
            <button
              onClick={() => handleDrift("BACKUP")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Simulate Backup Drift
            </button>
          </div>
        </div>

        {driftBanner && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{driftBanner}</span>
            <Link
              href="/demo-admin"
              className="font-bold text-amber-300 hover:underline shrink-0"
            >
              Triage in Admin Queue →
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {state.driftEvents
            .filter((d) => d.orgId === activeOrg.id)
            .slice(0, 4)
            .map((ev) => (
              <div
                key={ev.id}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">
                    {ev.title}
                  </span>
                  <StatusBadge
                    label={ev.status}
                    tone={
                      ev.status === "RESOLVED"
                        ? "emerald"
                        : ev.status === "WAIVED"
                        ? "slate"
                        : "rose"
                    }
                  />
                </div>
                <p className="text-[11px] text-slate-400">{ev.summary}</p>
                <div className="text-[10px] font-mono text-slate-500">
                  {ev.id} · {ev.rule_id} ({ev.control_code}) · {ev.detectedAt.slice(11, 19)} UTC
                </div>
              </div>
            ))}
          {state.driftEvents.filter((d) => d.orgId === activeOrg.id).length ===
            0 && (
            <div className="md:col-span-2 rounded-lg border border-dashed border-slate-700 p-4 text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              No active drift alerts for {activeOrg.shortName}. Click &ldquo;Simulate Control Drift (MFA)&rdquo; above to test F6 end-to-end.
            </div>
          )}
        </div>
      </section>

      {/* F7: Harness Inspector */}
      <HarnessSandbox compact />
    </div>
  );
}
