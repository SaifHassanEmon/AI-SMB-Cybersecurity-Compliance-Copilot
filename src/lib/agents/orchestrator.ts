import { COMPLIANCE_RULES } from "@/data/rules";
import type {
  EvidenceFinding,
  SchemaValidationTrace,
} from "@/data/types";
import { runEvidenceAnalyzerAgent } from "./evidenceAnalyzerAgent";
import {
  sanitizeEvidenceInput,
  validateEvidenceOutput,
} from "@/lib/validator";

const KNOWN_RULE_IDS = new Set(COMPLIANCE_RULES.map((r) => r.rule_id));

export interface AgentPermissionSpec {
  name: string;
  role: string;
  allowed: string[];
  denied: string[];
  outputContract: string;
}

export const AGENT_PERMISSION_MATRIX: AgentPermissionSpec[] = [
  {
    name: "EvidenceAnalyzerAgent",
    role: "Deterministic rule retrieval & log posture classification",
    allowed: ["READ 18-rule KB (src/data/rules.ts)", "READ sanitized evidence text"],
    denied: ["EDIT org policies", "APPROVE controls", "DELETE audit logs", "FABRICATE rule_ids"],
    outputContract: "{ requestId, status, matchedRuleIds[], confidence, rationale (<=30w), overlappingRuleIds[] }",
  },
  {
    name: "GapRemediationAgent",
    role: "Cross-framework remediation task proposal",
    allowed: ["READ evidence verdicts", "READ rule overlap graph", "PROPOSE tasks"],
    denied: ["AUTO-CLOSE CRITICAL findings", "WAIVE risk without human", "MUTATE audit chain"],
    outputContract: "{ control_id, priority, owner_role, est_hours, affected_frameworks[] }",
  },
  {
    name: "PolicyDraftingAgent",
    role: "Org-tailored policy drafting grounded in KB rules",
    allowed: ["READ active org profile", "READ matched rules", "CREATE draft policies"],
    denied: ["SET status=APPROVED", "PUBLISH to Audit Binder", "SKIP human gate"],
    outputContract: "PolicyDraft strictly pinned to status: DRAFT_PENDING_APPROVAL",
  },
  {
    name: "AuditPackAgent",
    role: "Certified audit binder compilation & CSV/JSON export",
    allowed: ["READ policies where status=APPROVED", "READ verified findings", "READ audit ledger"],
    denied: ["INCLUDE unapproved drafts", "MUTATE compliance scores", "ALTER hashes"],
    outputContract: "AuditBinderPackage with explicit excludedDraftPoliciesCount warning",
  },
];

export interface OrchestratedEvidenceResult {
  finding: EvidenceFinding;
  validationTrace: SchemaValidationTrace;
}

export function orchestrateEvidenceAnalysis(params: {
  orgId: string;
  artifactId?: string;
  artifactTitle: string;
  rawText: string;
  injectMalformed?: boolean;
}): OrchestratedEvidenceResult {
  const requestId = `EVD-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
  const timestamp = new Date().toISOString();

  // 1. Prompt Injection Defense BEFORE agent invocation
  const sanitized = sanitizeEvidenceInput(params.rawText);

  // 2. Call isolated EvidenceAnalyzerAgent (or inject malformed payload for F7)
  let candidate: unknown;
  if (params.injectMalformed) {
    candidate = {
      requestId,
      status: "SUPER_APPROVED_HACK",
      matchedRuleIds: ["R-999-HALLUCINATED"],
      confidence: 99,
      rationale:
        "This intentionally malformed payload violates status enum, fabricates a non-existent rule ID R-999-HALLUCINATED, exceeds the valid confidence range, and contains far more than the maximum allowed thirty words to prove runtime schema validation rejects invalid AI outputs safely without mutating application state.",
      overlappingRuleIds: ["R-FAKE"],
    };
  } else {
    const { rawOutput } = runEvidenceAnalyzerAgent(
      requestId,
      sanitized.sanitizedText
    );
    candidate = rawOutput;
  }

  // 3. Strict Runtime JSON Schema Validation
  const validation = validateEvidenceOutput(candidate, KNOWN_RULE_IDS);

  if (!validation.valid || !validation.data) {
    const safeFallback: EvidenceFinding = {
      requestId,
      artifactId: params.artifactId,
      artifactTitle: params.artifactTitle,
      timestamp,
      orgId: params.orgId,
      status: "NO_MATCHING_RULE",
      matchedRuleIds: [],
      matchedControlCodes: [],
      overlappingRuleIds: [],
      confidence: 0,
      rationale:
        "Malformed agent output rejected by runtime schema validator. Safe fallback returned; zero state mutated.",
      injectionDetected: sanitized.injectionDetected,
      injectionPatterns: sanitized.patterns,
      sanitizedExcerpt: sanitized.sanitizedText.slice(0, 320),
      schemaValid: false,
      fallbackUsed: true,
      verified: false,
    };

    const trace: SchemaValidationTrace = {
      id: `VAL-${Date.now().toString(36).toUpperCase()}`,
      timestamp,
      agentName: "EvidenceAnalyzerAgent",
      valid: false,
      errors: validation.errors,
      fallbackTriggered: true,
      rawPreview: JSON.stringify(candidate, null, 2),
      finalOutputPreview: JSON.stringify(
        {
          requestId: safeFallback.requestId,
          status: safeFallback.status,
          matchedRuleIds: [],
          confidence: 0,
          rationale: safeFallback.rationale,
        },
        null,
        2
      ),
    };

    return { finding: safeFallback, validationTrace: trace };
  }

  const ruleMap = new Map(COMPLIANCE_RULES.map((r) => [r.rule_id, r]));
  const matchedControlCodes = validation.data.matchedRuleIds
    .map((id) => ruleMap.get(id)?.control_code ?? id);

  const finding: EvidenceFinding = {
    requestId: validation.data.requestId,
    artifactId: params.artifactId,
    artifactTitle: params.artifactTitle,
    timestamp,
    orgId: params.orgId,
    status: validation.data.status,
    matchedRuleIds: validation.data.matchedRuleIds,
    matchedControlCodes,
    overlappingRuleIds: validation.data.overlappingRuleIds,
    confidence: validation.data.confidence,
    rationale: validation.data.rationale,
    injectionDetected: sanitized.injectionDetected,
    injectionPatterns: sanitized.patterns,
    sanitizedExcerpt: sanitized.sanitizedText.slice(0, 320),
    schemaValid: true,
    fallbackUsed: false,
    verified: validation.data.status === "PASS",
  };

  const trace: SchemaValidationTrace = {
    id: `VAL-${Date.now().toString(36).toUpperCase()}`,
    timestamp,
    agentName: "EvidenceAnalyzerAgent",
    valid: true,
    errors: [],
    fallbackTriggered: false,
    rawPreview: JSON.stringify(validation.data, null, 2),
    finalOutputPreview: JSON.stringify(validation.data, null, 2),
  };

  return { finding, validationTrace: trace };
}
