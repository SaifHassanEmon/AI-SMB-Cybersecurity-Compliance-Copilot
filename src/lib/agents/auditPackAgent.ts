import { COMPLIANCE_RULES } from "@/data/rules";
import type {
  AuditLedgerEntry,
  ComplianceAppState,
  FindingStatus,
  GeneratedPolicy,
  OrgProfile,
} from "@/data/types";

export interface AuditBinderPackage {
  generatedAt: string;
  generatedBy: "AuditPackAgent";
  syntheticDisclaimer: "SYNTHETIC DEMO DATA — ZERO REAL PII";
  organization: {
    id: string;
    name: string;
    city: string;
    country: string;
    sector: string;
    residency: string;
    retentionDays: number;
  };
  exclusionWarning: {
    excludedDraftPoliciesCount: number;
    excludedUnverifiedFindingsCount: number;
    message: string;
  };
  certifiedPolicies: Pick<
    GeneratedPolicy,
    "id" | "title" | "status" | "version" | "ruleIds" | "frameworks" | "reviewedBy" | "reviewedAt" | "reviewerNote"
  >[];
  verifiedEvidenceMappings: {
    requestId: string;
    artifactTitle: string;
    status: FindingStatus;
    matchedRuleIds: string[];
    rationale: string;
    timestamp: string;
  }[];
  controlMatrix: {
    rule_id: string;
    framework: string;
    control_code: string;
    title: string;
    severity: string;
    status: FindingStatus;
    overlaps: string[];
  }[];
  auditLedgerCount: number;
  latestChainHash: string;
  auditLedgerTail: AuditLedgerEntry[];
}

/**
 * Isolated AuditPackAgent
 * Permissions: READ ONLY records where approved === true or verified === true.
 * CANNOT: include DRAFT_PENDING_APPROVAL policies or mutate compliance scores.
 */
export function runAuditPackAgent(
  state: ComplianceAppState,
  org: OrgProfile
): AuditBinderPackage {
  const orgPolicies = state.policies.filter((p) => p.orgId === org.id);
  const approvedPolicies = orgPolicies.filter((p) => p.status === "APPROVED");
  const excludedDrafts = orgPolicies.filter(
    (p) => p.status !== "APPROVED"
  ).length;

  const orgFindings = state.findings.filter((f) => f.orgId === org.id);
  const verifiedFindings = orgFindings.filter((f) => f.verified === true);
  const excludedFindings = orgFindings.filter((f) => !f.verified).length;

  const overrides = state.controlOverridesByOrg[org.id] ?? {};
  const controlMatrix = COMPLIANCE_RULES.map((rule) => ({
    rule_id: rule.rule_id,
    framework: rule.frameworkLabel,
    control_code: rule.control_code,
    title: rule.title,
    severity: rule.risk_severity,
    status: overrides[rule.rule_id] ?? org.baselineControlStatus[rule.rule_id] ?? "NEEDS_REVIEW",
    overlaps: rule.overlaps,
  }));

  const latestChainHash =
    state.auditLedger.length > 0
      ? state.auditLedger[state.auditLedger.length - 1].hash
      : "0".repeat(64);

  return {
    generatedAt: new Date().toISOString(),
    generatedBy: "AuditPackAgent",
    syntheticDisclaimer: "SYNTHETIC DEMO DATA — ZERO REAL PII",
    organization: {
      id: org.id,
      name: org.name,
      city: org.city,
      country: org.country,
      sector: org.sector,
      residency: state.settings.dataResidency,
      retentionDays: state.settings.retentionDays,
    },
    exclusionWarning: {
      excludedDraftPoliciesCount: excludedDrafts,
      excludedUnverifiedFindingsCount: excludedFindings,
      message:
        excludedDrafts > 0
          ? `${excludedDrafts} unapproved policy draft(s) and ${excludedFindings} unverified scan(s) were explicitly EXCLUDED from this certified binder.`
          : "All policies for this organization are admin-approved and eligible for audit certification.",
    },
    certifiedPolicies: approvedPolicies.map((p) => ({
      id: p.id,
      title: p.title,
      status: p.status,
      version: p.version,
      ruleIds: p.ruleIds,
      frameworks: p.frameworks,
      reviewedBy: p.reviewedBy,
      reviewedAt: p.reviewedAt,
      reviewerNote: p.reviewerNote,
    })),
    verifiedEvidenceMappings: verifiedFindings.map((f) => ({
      requestId: f.requestId,
      artifactTitle: f.artifactTitle,
      status: f.status,
      matchedRuleIds: f.matchedRuleIds,
      rationale: f.rationale,
      timestamp: f.timestamp,
    })),
    controlMatrix,
    auditLedgerCount: state.auditLedger.length,
    latestChainHash,
    auditLedgerTail: state.auditLedger.slice(-25),
  };
}

export function auditBinderToCsv(binder: AuditBinderPackage): string {
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines: string[] = [
    ["SECTION", "ID", "FRAMEWORK", "CONTROL_CODE", "TITLE", "STATUS", "SEVERITY_OR_DETAIL", "OVERLAPS_OR_RULES"].map(esc).join(","),
  ];
  for (const row of binder.controlMatrix) {
    lines.push(
      ["CONTROL", row.rule_id, row.framework, row.control_code, row.title, row.status, row.severity, row.overlaps.join(";")].map(esc).join(",")
    );
  }
  for (const p of binder.certifiedPolicies) {
    lines.push(
      ["APPROVED_POLICY", p.id, p.frameworks.join(";"), p.version, p.title, p.status, p.reviewedBy ?? "Admin", p.ruleIds.join(";")].map(esc).join(",")
    );
  }
  for (const ev of binder.verifiedEvidenceMappings) {
    lines.push(
      ["VERIFIED_EVIDENCE", ev.requestId, "EVIDENCE", ev.timestamp, ev.artifactTitle, ev.status, ev.rationale, ev.matchedRuleIds.join(";")].map(esc).join(",")
    );
  }
  return lines.join("\n");
}
