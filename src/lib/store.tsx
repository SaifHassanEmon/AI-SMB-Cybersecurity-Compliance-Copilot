"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SYNTHETIC_ORGS, getOrgById } from "@/data/orgs";
import { FRAMEWORK_TO_GROUP, getRuleById } from "@/data/rules";
import type {
  AuditLedgerEntry,
  ComplianceAppState,
  DataResidency,
  DriftEvent,
  EvidenceFinding,
  FrameworkGroupId,
  OrgProfile,
  RemediationTask,
  SchemaValidationTrace,
  TaskStatus,
} from "@/data/types";
import {
  GENESIS_HASH,
  createLedgerEntrySync,
  type ChainVerificationResult,
  verifyLedgerChain,
} from "@/lib/auditLedger";
import { runGapRemediationAgent } from "@/lib/agents/gapRemediationAgent";
import { orchestrateEvidenceAnalysis } from "@/lib/agents/orchestrator";
import { runPolicyDraftingAgent } from "@/lib/agents/policyDraftingAgent";
import { validatePolicyDraft } from "@/lib/validator";

export const STORAGE_KEY = "complianceshield_state_v1";

function buildSeededState(): ComplianceAppState {
  const defaultOrg = SYNTHETIC_ORGS[0];
  const seedTs1 = "2026-12-20T09:00:00.000Z";
  const seedTs2 = "2026-12-21T11:30:00.000Z";
  const seedTs3 = "2026-12-22T14:15:00.000Z";

  const e1 = createLedgerEntrySync(
    {
      id: "AUD-SEED-001",
      timestamp: seedTs1,
      actor: "System Bootstrap",
      agentName: "Orchestrator",
      action: "KNOWLEDGE_BASE_LOADED",
      ruleIds: ["R-01", "R-18"],
      outcome: "18 rules seeded (SOC 2, ISO 27001, GDPR, HIPAA, CMMC, Cyber Insurance, BD Local Pack)",
      details: "SYNTHETIC DEMO DATA initialization completed with zero runtime secrets.",
    },
    GENESIS_HASH
  );
  const e2 = createLedgerEntrySync(
    {
      id: "AUD-SEED-002",
      timestamp: seedTs2,
      actor: "Demo User (PadmaStack)",
      agentName: "EvidenceAnalyzerAgent",
      action: "BASELINE_ASSESSMENT",
      ruleIds: ["R-01", "R-02", "R-04", "R-11", "R-13", "R-15"],
      outcome: "PASS (Synthetic IAM & KMS baseline verified)",
      details: "6 synthetic core controls verified across overlapping frameworks.",
    },
    e1.hash
  );
  const e3 = createLedgerEntrySync(
    {
      id: "AUD-SEED-003",
      timestamp: seedTs3,
      actor: "Demo Admin",
      agentName: "HumanApprovalGate",
      action: "POLICY_APPROVED",
      ruleIds: ["R-01", "R-04", "R-09", "R-11", "R-13", "R-17"],
      outcome: "APPROVED baseline Access Control Policy v1.0",
      details: "Verified by Demo Admin for PadmaStack Technologies Ltd.",
    },
    e2.hash
  );

  const baselinePolicy = runPolicyDraftingAgent(defaultOrg, "access-control");
  const approvedBaseline = {
    ...baselinePolicy,
    id: "POL-BASE-ACC01",
    version: "1.0",
    status: "APPROVED" as const,
    reviewedBy: "Demo Admin (Synthetic CISO)",
    reviewedAt: seedTs3,
    reviewerNote: "Approved synthetic baseline policy for executive demo audit binder.",
    content: baselinePolicy.content.replace(
      "DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)",
      "APPROVED (Certified by Demo Admin)"
    ),
  };

  const pendingSeedDraft = runPolicyDraftingAgent(defaultOrg, "incident-response");
  pendingSeedDraft.id = "POL-PEND-IR01";
  pendingSeedDraft.createdAt = "2026-12-23T08:45:00.000Z";

  const insuranceByOrg: Record<string, Record<string, boolean>> = {};
  for (const org of SYNTHETIC_ORGS) {
    insuranceByOrg[org.id] = { ...org.baselineInsurance };
  }

  const baselineTasks: RemediationTask[] = [
    {
      id: "TSK-SEED-R17",
      orgId: defaultOrg.id,
      control_id: "Sec. 7.3",
      rule_id: "R-17",
      title: "Disable Telnet port 23, enforce SSH key-only + MFA, and publish DMARC p=reject",
      priority: "CRITICAL",
      owner_role: "Network & Infrastructure Lead",
      est_hours: 6,
      affected_frameworks: ["BD_LOCAL_PACK", "SOC2", "ISO27001", "CMMC", "CYBER_INSURANCE"],
      status: "PENDING_HUMAN_SIGNOFF",
      source: "BASELINE",
      createdAt: seedTs2,
      requiresHumanApproval: true,
    },
    {
      id: "TSK-SEED-R18",
      orgId: defaultOrg.id,
      control_id: "Sec. 11.2",
      rule_id: "R-18",
      title: "Extend immutable SIEM log retention to 730 days (2 years) & wire BGD-CIRT 72h reporting",
      priority: "HIGH",
      owner_role: "CISO / Compliance Officer",
      est_hours: 8,
      affected_frameworks: ["BD_LOCAL_PACK", "SOC2", "ISO27001", "GDPR", "HIPAA"],
      status: "OPEN",
      source: "BASELINE",
      createdAt: seedTs2,
      requiresHumanApproval: false,
    },
    {
      id: "TSK-SEED-R12",
      orgId: defaultOrg.id,
      control_id: "SI.L2-3.14.1",
      rule_id: "R-12",
      title: "Enforce 14-day critical CVE patching SLA with automated weekly scanning",
      priority: "HIGH",
      owner_role: "DevSecOps Engineer",
      est_hours: 10,
      affected_frameworks: ["CMMC", "BD_LOCAL_PACK"],
      status: "OPEN",
      source: "BASELINE",
      createdAt: seedTs2,
      requiresHumanApproval: false,
    },
    {
      id: "TSK-SEED-R08",
      orgId: defaultOrg.id,
      control_id: "Art. 33",
      rule_id: "R-08",
      title: "Approve 72-hour GDPR & BGD-CIRT breach notification runbook and contact matrix",
      priority: "HIGH",
      owner_role: "DPO / Legal Counsel",
      est_hours: 6,
      affected_frameworks: ["GDPR", "ISO27001", "BD_LOCAL_PACK"],
      status: "IN_PROGRESS",
      source: "BASELINE",
      createdAt: seedTs2,
      requiresHumanApproval: false,
    },
  ];

  const baselineFinding: EvidenceFinding = {
    requestId: "EVD-SEED-IAM01",
    artifactId: "art-iam-mfa",
    artifactTitle: "IAM MFA Enforcement Export (Baseline)",
    timestamp: seedTs2,
    orgId: defaultOrg.id,
    status: "PASS",
    matchedRuleIds: ["R-01", "R-04", "R-11", "R-13", "R-17"],
    matchedControlCodes: ["CC6.1", "A.8.5", "IA.L2-3.5.3", "CI-01", "Sec. 7.3"],
    overlappingRuleIds: ["R-09", "R-12"],
    confidence: 0.94,
    rationale:
      "Verified FIDO2/TOTP MFA enforcement on 100% of production accounts with zero exemptions.",
    injectionDetected: false,
    injectionPatterns: [],
    sanitizedExcerpt: '{"mfa_enabled": true, "mfa_enforced_pct": "100%", "exempt_accounts": 0}',
    schemaValid: true,
    fallbackUsed: false,
    verified: true,
    reviewerNote: "Verified synthetic baseline export.",
  };

  return {
    version: 1,
    activeOrgId: defaultOrg.id,
    findings: [baselineFinding],
    tasks: baselineTasks,
    policies: [approvedBaseline, pendingSeedDraft],
    driftEvents: [],
    insuranceByOrg,
    auditLedger: [e1, e2, e3],
    settings: {
      enabledFrameworks: {
        SOC2: true,
        ISO27001: true,
        GDPR: true,
        HIPAA: true,
        CMMC: true,
        CYBER_INSURANCE: true,
        BD_LOCAL_PACK: true,
      },
      dataResidency: "Dhaka-BD",
      retentionDays: 730,
      riskThreshold: "STRICT",
    },
    controlOverridesByOrg: {},
    agentMetrics: {
      totalRuns: 3,
      schemaRejections: 0,
      injectionBlocks: 0,
      humanApprovals: 1,
      humanRejections: 0,
      driftAlertsTriggered: 0,
    },
  };
}

interface SessionMemory {
  activeFrameworkFilter: FrameworkGroupId | "ALL";
  lastValidationTrace: SchemaValidationTrace | null;
  lastScanText: string;
}

interface ComplianceContextValue {
  state: ComplianceAppState;
  hydrated: boolean;
  activeOrg: OrgProfile;
  session: SessionMemory;
  setActiveFrameworkFilter: (f: FrameworkGroupId | "ALL") => void;
  setLastScanText: (t: string) => void;
  switchOrg: (orgId: string) => void;
  analyzeEvidence: (params: {
    artifactId?: string;
    artifactTitle: string;
    rawText: string;
    injectMalformed?: boolean;
  }) => { finding: EvidenceFinding; trace: SchemaValidationTrace };
  generatePolicyDraft: (templateKey: string) => { ok: boolean; error?: string };
  reviewPolicy: (
    policyId: string,
    decision: "APPROVED" | "REJECTED",
    reviewerNote: string
  ) => void;
  toggleInsuranceControl: (controlId: string) => void;
  updateTaskStatus: (
    taskId: string,
    status: TaskStatus,
    reviewerNote?: string,
    isAdmin?: boolean
  ) => void;
  simulateControlDrift: (target?: "MFA" | "BACKUP") => DriftEvent;
  resolveDriftEvent: (
    eventId: string,
    decision: "RESOLVED" | "WAIVED",
    reviewerNote: string
  ) => void;
  toggleFrameworkEnabled: (framework: FrameworkGroupId) => void;
  setDataResidency: (residency: DataResidency) => void;
  setRetentionDays: (days: number) => void;
  setRiskThreshold: (threshold: "STRICT" | "BALANCED" | "ADVISORY") => void;
  verifyChain: () => Promise<ChainVerificationResult>;
  resetDemoState: () => void;
}

const ComplianceContext = createContext<ComplianceContextValue | null>(null);

function appendLedger(
  prev: AuditLedgerEntry[],
  params: Omit<AuditLedgerEntry, "hash" | "prevHash" | "id" | "timestamp">
): AuditLedgerEntry[] {
  const prevHash = prev.length > 0 ? prev[prev.length - 1].hash : GENESIS_HASH;
  const entry = createLedgerEntrySync(params, prevHash);
  return [...prev, entry];
}

export function ComplianceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ComplianceAppState>(() => buildSeededState());
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<SessionMemory>({
    activeFrameworkFilter: "ALL",
    lastValidationTrace: null,
    lastScanText: "",
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ComplianceAppState;
        if (parsed && parsed.version === 1 && Array.isArray(parsed.auditLedger)) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore corrupt localStorage and retain clean synthetic seed
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const activeOrg = useMemo(
    () => getOrgById(state.activeOrgId),
    [state.activeOrgId]
  );

  const setActiveFrameworkFilter = useCallback(
    (activeFrameworkFilter: FrameworkGroupId | "ALL") => {
      setSession((s) => ({ ...s, activeFrameworkFilter }));
    },
    []
  );

  const setLastScanText = useCallback((lastScanText: string) => {
    setSession((s) => ({ ...s, lastScanText }));
  }, []);

  const switchOrg = useCallback((orgId: string) => {
    const nextOrg = getOrgById(orgId);
    setState((prev) => ({
      ...prev,
      activeOrgId: nextOrg.id,
      settings: {
        ...prev.settings,
        dataResidency: nextOrg.primaryResidency,
      },
      auditLedger: appendLedger(prev.auditLedger, {
        actor: "Demo User",
        agentName: "WorkspaceController",
        action: "ORG_SWITCHED",
        ruleIds: [],
        outcome: `Active profile changed to ${nextOrg.name} (${nextOrg.regionKey})`,
      }),
    }));
  }, []);

  const analyzeEvidence = useCallback(
    (params: {
      artifactId?: string;
      artifactTitle: string;
      rawText: string;
      injectMalformed?: boolean;
    }) => {
      const { finding, validationTrace } = orchestrateEvidenceAnalysis({
        orgId: state.activeOrgId,
        artifactId: params.artifactId,
        artifactTitle: params.artifactTitle,
        rawText: params.rawText,
        injectMalformed: params.injectMalformed,
      });

      setSession((s) => ({
        ...s,
        lastValidationTrace: validationTrace,
      }));

      setState((prev) => {
        let nextLedger = prev.auditLedger;

        if (finding.injectionDetected) {
          nextLedger = appendLedger(nextLedger, {
            actor: "PromptInjectionGuard",
            agentName: "InputSanitizer",
            action: "INJECTION_ATTEMPT_BLOCKED",
            ruleIds: finding.matchedRuleIds,
            outcome: `Neutralized ${finding.injectionPatterns.length} override pattern(s): ${finding.injectionPatterns.join(", ")}`,
            details: `Source: ${params.artifactTitle}`,
          });
        }

        if (!validationTrace.valid) {
          nextLedger = appendLedger(nextLedger, {
            actor: "SchemaValidator",
            agentName: "EvidenceAnalyzerAgent",
            action: "SCHEMA_VALIDATION_REJECTED",
            ruleIds: [],
            outcome: `Rejected malformed output; deterministic fallback returned. Errors: ${validationTrace.errors.length}`,
            details: validationTrace.errors.join(" | "),
          });

          return {
            ...prev,
            auditLedger: nextLedger,
            agentMetrics: {
              ...prev.agentMetrics,
              totalRuns: prev.agentMetrics.totalRuns + 1,
              schemaRejections: prev.agentMetrics.schemaRejections + 1,
              injectionBlocks:
                prev.agentMetrics.injectionBlocks +
                (finding.injectionDetected ? 1 : 0),
            },
          };
        }

        // Valid evidence run — update ledger, findings, tasks, and control statuses
        nextLedger = appendLedger(nextLedger, {
          actor: "Demo User",
          agentName: "EvidenceAnalyzerAgent",
          action: "EVIDENCE_ANALYZED",
          ruleIds: finding.matchedRuleIds,
          outcome: `${finding.status} (${finding.matchedRuleIds.join(", ") || "NONE"})`,
          details: finding.rationale,
        });

        const newTasks = runGapRemediationAgent(
          prev.activeOrgId,
          finding,
          prev.tasks
        );
        if (newTasks.length > 0) {
          nextLedger = appendLedger(nextLedger, {
            actor: "Orchestrator",
            agentName: "GapRemediationAgent",
            action: "REMEDIATION_PROPOSED",
            ruleIds: newTasks.map((t) => t.rule_id),
            outcome: `Proposed ${newTasks.length} remediation task(s) from ${finding.status} finding`,
          });
        }

        const nextOverrides = { ...(prev.controlOverridesByOrg[prev.activeOrgId] ?? {}) };
        if (finding.status !== "NO_MATCHING_RULE") {
          for (const rid of finding.matchedRuleIds) {
            nextOverrides[rid] = finding.status;
          }
        }

        return {
          ...prev,
          findings: [finding, ...prev.findings].slice(0, 30),
          tasks: [...newTasks, ...prev.tasks],
          controlOverridesByOrg: {
            ...prev.controlOverridesByOrg,
            [prev.activeOrgId]: nextOverrides,
          },
          auditLedger: nextLedger,
          agentMetrics: {
            ...prev.agentMetrics,
            totalRuns: prev.agentMetrics.totalRuns + 1 + (newTasks.length > 0 ? 1 : 0),
            injectionBlocks:
              prev.agentMetrics.injectionBlocks +
              (finding.injectionDetected ? 1 : 0),
          },
        };
      });

      return { finding, trace: validationTrace };
    },
    [state.activeOrgId]
  );

  const generatePolicyDraft = useCallback(
    (templateKey: string) => {
      const org = getOrgById(state.activeOrgId);
      const draft = runPolicyDraftingAgent(org, templateKey);
      const check = validatePolicyDraft(draft);
      if (!check.valid) {
        return { ok: false, error: check.errors.join(" ") };
      }

      setState((prev) => ({
        ...prev,
        policies: [draft, ...prev.policies],
        auditLedger: appendLedger(prev.auditLedger, {
          actor: "Demo User",
          agentName: "PolicyDraftingAgent",
          action: "POLICY_DRAFT_CREATED",
          ruleIds: draft.ruleIds,
          outcome: `Created ${draft.id} strictly in DRAFT_PENDING_APPROVAL (requires human gate)`,
          details: draft.title,
        }),
        agentMetrics: {
          ...prev.agentMetrics,
          totalRuns: prev.agentMetrics.totalRuns + 1,
        },
      }));
      return { ok: true };
    },
    [state.activeOrgId]
  );

  const reviewPolicy = useCallback(
    (
      policyId: string,
      decision: "APPROVED" | "REJECTED",
      reviewerNote: string
    ) => {
      const reviewedAt = new Date().toISOString();
      setState((prev) => {
        const target = prev.policies.find((p) => p.id === policyId);
        if (!target) return prev;
        const updated = prev.policies.map((p) =>
          p.id === policyId
            ? {
                ...p,
                status: decision,
                version: decision === "APPROVED" ? "1.0" : p.version,
                reviewedBy: "Demo Admin (Human Gate)",
                reviewedAt,
                reviewerNote: reviewerNote.trim() || `${decision} via Human Approval Queue`,
                content:
                  decision === "APPROVED"
                    ? p.content.replace(
                        "DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)",
                        "APPROVED (Certified by Demo Admin)"
                      )
                    : p.content,
              }
            : p
        );

        return {
          ...prev,
          policies: updated,
          auditLedger: appendLedger(prev.auditLedger, {
            actor: "Demo Admin",
            agentName: "HumanApprovalGate",
            action: decision === "APPROVED" ? "POLICY_APPROVED" : "POLICY_REJECTED",
            ruleIds: target.ruleIds,
            outcome: `${decision} ${target.id} (${target.title})`,
            details: reviewerNote.trim() || "No additional note provided.",
          }),
          agentMetrics: {
            ...prev.agentMetrics,
            humanApprovals:
              prev.agentMetrics.humanApprovals + (decision === "APPROVED" ? 1 : 0),
            humanRejections:
              prev.agentMetrics.humanRejections + (decision === "REJECTED" ? 1 : 0),
          },
        };
      });
    },
    []
  );

  const toggleInsuranceControl = useCallback((controlId: string) => {
    setState((prev) => {
      const orgId = prev.activeOrgId;
      const current = prev.insuranceByOrg[orgId] ?? {};
      const nextVal = !current[controlId];
      return {
        ...prev,
        insuranceByOrg: {
          ...prev.insuranceByOrg,
          [orgId]: {
            ...current,
            [controlId]: nextVal,
          },
        },
        auditLedger: appendLedger(prev.auditLedger, {
          actor: "Demo User",
          agentName: "InsuranceSimulator",
          action: "INSURANCE_CONTROL_TOGGLED",
          ruleIds: ["R-13", "R-14"],
          outcome: `Control "${controlId}" set to ${nextVal ? "ENABLED" : "DISABLED"}`,
        }),
      };
    });
  }, []);

  const updateTaskStatus = useCallback(
    (
      taskId: string,
      status: TaskStatus,
      reviewerNote?: string,
      isAdmin = false
    ) => {
      setState((prev) => {
        const task = prev.tasks.find((t) => t.id === taskId);
        if (!task) return prev;
        // Guardrail: cannot auto-close CRITICAL finding without human admin confirmation
        if (task.priority === "CRITICAL" && status === "RESOLVED" && !isAdmin) {
          return prev;
        }
        return {
          ...prev,
          tasks: prev.tasks.map((t) =>
            t.id === taskId
              ? { ...t, status, reviewerNote: reviewerNote ?? t.reviewerNote }
              : t
          ),
          auditLedger: appendLedger(prev.auditLedger, {
            actor: isAdmin ? "Demo Admin" : "Demo User",
            agentName: isAdmin ? "HumanApprovalGate" : "GapRemediationAgent",
            action: "TASK_STATUS_UPDATED",
            ruleIds: [task.rule_id],
            outcome: `Task ${task.control_id} (${task.rule_id}) → ${status}`,
            details: reviewerNote,
          }),
        };
      });
    },
    []
  );

  const simulateControlDrift = useCallback(
    (target: "MFA" | "BACKUP" = "MFA"): DriftEvent => {
      const ruleId = target === "MFA" ? "R-01" : "R-05";
      const rule = getRuleById(ruleId)!;
      const detectedAt = new Date().toISOString();
      const event: DriftEvent = {
        id: `DRF-${Date.now().toString(36).toUpperCase().slice(-5)}`,
        orgId: state.activeOrgId,
        rule_id: rule.rule_id,
        control_code: rule.control_code,
        title:
          target === "MFA"
            ? "CRITICAL Drift: Production IAM MFA Bypass Detected"
            : "CRITICAL Drift: Immutable Backup Restore Test Failed",
        severity: "CRITICAL",
        detectedAt,
        previousStatus: "PASS",
        newStatus: "GAP",
        summary:
          target === "MFA"
            ? "Synthetic monitor detected an admin IAM policy change disabling MFA enforcement on 2 privileged cloud accounts."
            : "Synthetic DR monitor detected S3 Object Lock disabled and overdue quarterly restore verification.",
        status: "OPEN_PENDING_SIGNOFF",
      };

      setState((prev) => {
        const org = getOrgById(prev.activeOrgId);
        const currentOverrides = prev.controlOverridesByOrg[org.id] ?? {};
        const affectedRuleIds =
          target === "MFA" ? ["R-01", "R-11", "R-13"] : ["R-05", "R-14"];
        const updatedOverrides = { ...currentOverrides };
        for (const rid of affectedRuleIds) {
          updatedOverrides[rid] = "GAP";
        }

        const driftTask: RemediationTask = {
          id: `TSK-DRF-${event.id}`,
          orgId: org.id,
          control_id: rule.control_code,
          rule_id: rule.rule_id,
          title: `[DRIFT] ${event.title} — Restore enforcement & obtain human admin sign-off`,
          priority: "CRITICAL",
          owner_role: rule.owner_role,
          est_hours: 4,
          affected_frameworks:
            target === "MFA"
              ? ["SOC2", "ISO27001", "CMMC", "CYBER_INSURANCE", "BD_LOCAL_PACK"]
              : ["ISO27001", "CYBER_INSURANCE"],
          status: "PENDING_HUMAN_SIGNOFF",
          source: "DRIFT_ALERT",
          createdAt: detectedAt,
          requiresHumanApproval: true,
        };

        return {
          ...prev,
          driftEvents: [event, ...prev.driftEvents],
          tasks: [driftTask, ...prev.tasks],
          controlOverridesByOrg: {
            ...prev.controlOverridesByOrg,
            [org.id]: updatedOverrides,
          },
          insuranceByOrg: {
            ...prev.insuranceByOrg,
            [org.id]: {
              ...(prev.insuranceByOrg[org.id] ?? {}),
              [target === "MFA" ? "mfa" : "immutable_backups"]: false,
            },
          },
          auditLedger: appendLedger(prev.auditLedger, {
            actor: "ContinuousMonitor",
            agentName: "DriftDetector",
            action: "CONTROL_DRIFT_DETECTED",
            ruleIds: affectedRuleIds,
            outcome: `CRITICAL drift on ${rule.rule_id} (${rule.control_code}); queued human sign-off`,
            details: event.summary,
          }),
          agentMetrics: {
            ...prev.agentMetrics,
            driftAlertsTriggered: prev.agentMetrics.driftAlertsTriggered + 1,
          },
        };
      });

      return event;
    },
    [state.activeOrgId]
  );

  const resolveDriftEvent = useCallback(
    (
      eventId: string,
      decision: "RESOLVED" | "WAIVED",
      reviewerNote: string
    ) => {
      const resolvedAt = new Date().toISOString();
      setState((prev) => {
        const target = prev.driftEvents.find((d) => d.id === eventId);
        if (!target) return prev;
        const ruleIdsToRestore =
          target.rule_id === "R-01" ? ["R-01", "R-11", "R-13"] : ["R-05", "R-14"];
        const currentOverrides = {
          ...(prev.controlOverridesByOrg[target.orgId] ?? {}),
        };
        if (decision === "RESOLVED") {
          for (const rid of ruleIdsToRestore) {
            currentOverrides[rid] = "PASS";
          }
        }
        return {
          ...prev,
          driftEvents: prev.driftEvents.map((d) =>
            d.id === eventId
              ? { ...d, status: decision, reviewerNote, resolvedAt }
              : d
          ),
          tasks: prev.tasks.map((t) =>
            t.id === `TSK-DRF-${eventId}`
              ? { ...t, status: "RESOLVED", reviewerNote }
              : t
          ),
          controlOverridesByOrg: {
            ...prev.controlOverridesByOrg,
            [target.orgId]: currentOverrides,
          },
          insuranceByOrg:
            decision === "RESOLVED"
              ? {
                  ...prev.insuranceByOrg,
                  [target.orgId]: {
                    ...(prev.insuranceByOrg[target.orgId] ?? {}),
                    [target.rule_id === "R-01" ? "mfa" : "immutable_backups"]: true,
                  },
                }
              : prev.insuranceByOrg,
          auditLedger: appendLedger(prev.auditLedger, {
            actor: "Demo Admin",
            agentName: "HumanApprovalGate",
            action: `DRIFT_${decision}`,
            ruleIds: ruleIdsToRestore,
            outcome: `CRITICAL drift ${eventId} marked ${decision} by human admin`,
            details: reviewerNote || "Signed off in approval queue.",
          }),
          agentMetrics: {
            ...prev.agentMetrics,
            humanApprovals: prev.agentMetrics.humanApprovals + 1,
          },
        };
      });
    },
    []
  );

  const toggleFrameworkEnabled = useCallback((framework: FrameworkGroupId) => {
    setState((prev) => {
      const next = !prev.settings.enabledFrameworks[framework];
      return {
        ...prev,
        settings: {
          ...prev.settings,
          enabledFrameworks: {
            ...prev.settings.enabledFrameworks,
            [framework]: next,
          },
        },
        auditLedger: appendLedger(prev.auditLedger, {
          actor: "Demo Admin",
          agentName: "AdminConsole",
          action: "RULE_PACK_TOGGLED",
          ruleIds: [],
          outcome: `Framework pack ${framework} ${next ? "ENABLED" : "DISABLED"}`,
        }),
      };
    });
  }, []);

  const setDataResidency = useCallback((dataResidency: DataResidency) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, dataResidency },
      auditLedger: appendLedger(prev.auditLedger, {
        actor: "Demo Admin",
        agentName: "SovereigntyControl",
        action: "DATA_RESIDENCY_CHANGED",
        ruleIds: ["R-15", "R-07"],
        outcome: `Primary residency region set to ${dataResidency}`,
      }),
    }));
  }, []);

  const setRetentionDays = useCallback((retentionDays: number) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, retentionDays },
      auditLedger: appendLedger(prev.auditLedger, {
        actor: "Demo Admin",
        agentName: "SovereigntyControl",
        action: "RETENTION_UPDATED",
        ruleIds: ["R-03", "R-18"],
        outcome: `Log retention window updated to ${retentionDays} days`,
      }),
    }));
  }, []);

  const setRiskThreshold = useCallback(
    (riskThreshold: "STRICT" | "BALANCED" | "ADVISORY") => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, riskThreshold },
        auditLedger: appendLedger(prev.auditLedger, {
          actor: "Demo Admin",
          agentName: "AdminConsole",
          action: "RISK_THRESHOLD_UPDATED",
          ruleIds: [],
          outcome: `Risk gate threshold changed to ${riskThreshold}`,
        }),
      }));
    },
    []
  );

  const verifyChain = useCallback(async () => {
    return verifyLedgerChain(state.auditLedger);
  }, [state.auditLedger]);

  const resetDemoState = useCallback(() => {
    const fresh = buildSeededState();
    const withResetLog: ComplianceAppState = {
      ...fresh,
      auditLedger: appendLedger(fresh.auditLedger, {
        actor: "Demo Admin",
        agentName: "MemoryController",
        action: "DEMO_STATE_RESET",
        ruleIds: [],
        outcome: "Local storage cleared and restored to clean synthetic baseline",
      }),
    };
    setState(withResetLog);
    setSession({
      activeFrameworkFilter: "ALL",
      lastValidationTrace: null,
      lastScanText: "",
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(withResetLog));
    } catch {
      // ignore
    }
  }, []);

  const value: ComplianceContextValue = {
    state,
    hydrated,
    activeOrg,
    session,
    setActiveFrameworkFilter,
    setLastScanText,
    switchOrg,
    analyzeEvidence,
    generatePolicyDraft,
    reviewPolicy,
    toggleInsuranceControl,
    updateTaskStatus,
    simulateControlDrift,
    resolveDriftEvent,
    toggleFrameworkEnabled,
    setDataResidency,
    setRetentionDays,
    setRiskThreshold,
    verifyChain,
    resetDemoState,
  };

  return (
    <ComplianceContext.Provider value={value}>
      {children}
    </ComplianceContext.Provider>
  );
}

export function useCompliance() {
  const ctx = useContext(ComplianceContext);
  if (!ctx) {
    throw new Error("useCompliance must be used inside ComplianceProvider");
  }
  return ctx;
}
