export type FrameworkId =
  | "SOC2"
  | "ISO27001"
  | "GDPR"
  | "HIPAA"
  | "CMMC"
  | "CYBER_INSURANCE"
  | "BD_PDPA_2026"
  | "BD_BANK_ICT_V4";

export type FrameworkGroupId =
  | "SOC2"
  | "ISO27001"
  | "GDPR"
  | "HIPAA"
  | "CMMC"
  | "CYBER_INSURANCE"
  | "BD_LOCAL_PACK";

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM";

export type FindingStatus = "PASS" | "GAP" | "NEEDS_REVIEW" | "NO_MATCHING_RULE";

export type RegionKey = "Dhaka" | "Bangladesh" | "Global";

export type DataResidency = "Dhaka-BD" | "EU-Frankfurt" | "US-East";

export type PolicyStatus = "DRAFT_PENDING_APPROVAL" | "APPROVED" | "REJECTED";

export type TaskStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "PENDING_HUMAN_SIGNOFF";

export interface ComplianceRule {
  rule_id: string;
  framework: FrameworkId;
  frameworkLabel: string;
  control_code: string;
  title: string;
  description: string;
  keywords: string[];
  required_signals: string[];
  gap_signals: string[];
  risk_severity: Severity;
  remediation_summary: string;
  est_hours: number;
  owner_role: string;
  overlaps: string[];
}

export interface OrgProfile {
  id: string;
  regionKey: RegionKey;
  name: string;
  shortName: string;
  city: string;
  country: string;
  sector: string;
  headcount: number;
  primaryResidency: DataResidency;
  activeFrameworks: FrameworkGroupId[];
  exportMarkets: string[];
  annualRevenueUsd: string;
  syntheticTag: "SYNTHETIC DEMO DATA";
  description: string;
  baselineControlStatus: Record<string, FindingStatus>;
  baselineInsurance: Record<string, boolean>;
}

export interface EvidenceArtifact {
  id: string;
  title: string;
  category: string;
  fileName: string;
  sourceSystem: string;
  expectedStatus: FindingStatus;
  description: string;
  content: string;
  syntheticTag: "SYNTHETIC DEMO DATA";
}

export interface PolicyTemplate {
  id: string;
  key: string;
  title: string;
  shortTitle: string;
  description: string;
  frameworks: FrameworkGroupId[];
  ruleIds: string[];
  reviewCadence: string;
  ownerRole: string;
  buildBody: (org: OrgProfile, rules: ComplianceRule[]) => string;
}

export interface EvidenceFinding {
  requestId: string;
  artifactId?: string;
  artifactTitle: string;
  timestamp: string;
  orgId: string;
  status: FindingStatus;
  matchedRuleIds: string[];
  matchedControlCodes: string[];
  overlappingRuleIds: string[];
  confidence: number;
  rationale: string;
  injectionDetected: boolean;
  injectionPatterns: string[];
  sanitizedExcerpt: string;
  schemaValid: boolean;
  fallbackUsed: boolean;
  verified: boolean;
  reviewerNote?: string;
}

export interface RemediationTask {
  id: string;
  orgId: string;
  control_id: string;
  rule_id: string;
  title: string;
  priority: Severity;
  owner_role: string;
  est_hours: number;
  affected_frameworks: FrameworkGroupId[];
  status: TaskStatus;
  source: "EVIDENCE_SCAN" | "DRIFT_ALERT" | "BASELINE";
  createdAt: string;
  requiresHumanApproval: boolean;
  reviewerNote?: string;
}

export interface GeneratedPolicy {
  id: string;
  orgId: string;
  templateKey: string;
  title: string;
  version: string;
  status: PolicyStatus;
  content: string;
  ruleIds: string[];
  frameworks: FrameworkGroupId[];
  createdAt: string;
  createdByAgent: "PolicyDraftingAgent";
  reviewedBy?: string;
  reviewedAt?: string;
  reviewerNote?: string;
}

export interface DriftEvent {
  id: string;
  orgId: string;
  rule_id: string;
  control_code: string;
  title: string;
  severity: Severity;
  detectedAt: string;
  previousStatus: FindingStatus;
  newStatus: FindingStatus;
  summary: string;
  status: "OPEN_PENDING_SIGNOFF" | "RESOLVED" | "WAIVED";
  reviewerNote?: string;
  resolvedAt?: string;
}

export interface AuditLedgerEntry {
  id: string;
  timestamp: string;
  actor: string;
  agentName: string;
  action: string;
  ruleIds: string[];
  outcome: string;
  details?: string;
  prevHash: string;
  hash: string;
}

export interface SchemaValidationTrace {
  id: string;
  timestamp: string;
  agentName: string;
  valid: boolean;
  errors: string[];
  fallbackTriggered: boolean;
  rawPreview: string;
  finalOutputPreview: string;
}

export interface InsuranceControlItem {
  id: string;
  title: string;
  description: string;
  weight: number;
  linkedRuleIds: string[];
  premiumSavingsPct: number;
}

export interface ComplianceSettings {
  enabledFrameworks: Record<FrameworkGroupId, boolean>;
  dataResidency: DataResidency;
  retentionDays: number;
  riskThreshold: "STRICT" | "BALANCED" | "ADVISORY";
}

export interface ComplianceAppState {
  version: 1;
  activeOrgId: string;
  findings: EvidenceFinding[];
  tasks: RemediationTask[];
  policies: GeneratedPolicy[];
  driftEvents: DriftEvent[];
  insuranceByOrg: Record<string, Record<string, boolean>>;
  auditLedger: AuditLedgerEntry[];
  settings: ComplianceSettings;
  controlOverridesByOrg: Record<string, Record<string, FindingStatus>>;
  agentMetrics: {
    totalRuns: number;
    schemaRejections: number;
    injectionBlocks: number;
    humanApprovals: number;
    humanRejections: number;
    driftAlertsTriggered: number;
  };
}
