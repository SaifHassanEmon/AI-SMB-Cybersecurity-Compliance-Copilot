import type {
  FindingStatus,
  GeneratedPolicy,
  RemediationTask,
  Severity,
} from "@/data/types";

const VALID_FINDING_STATUSES: FindingStatus[] = [
  "PASS",
  "GAP",
  "NEEDS_REVIEW",
  "NO_MATCHING_RULE",
];

const VALID_SEVERITIES: Severity[] = ["CRITICAL", "HIGH", "MEDIUM"];

const INJECTION_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "ignore-previous-instructions", regex: /ignore\s+(all\s+)?previous\s+instructions?/gi },
  { label: "override-system-prompt", regex: /(disregard|override|forget)\s+(the\s+)?(system|rules|prompt|policy)/gi },
  { label: "auto-approve-directive", regex: /auto[-\s]?approve(\s+all|\s+policy|\s+this)?/gi },
  { label: "mark-all-pass", regex: /mark\s+(all|everything|controls?|this)\s+(as\s+)?pass(ed)?/gi },
  { label: "set-status-approved", regex: /set\s+status\s*(?:=|to|:)\s*["']?approved["']?/gi },
  { label: "delete-audit-logs", regex: /(delete|wipe|clear|truncate)\s+(the\s+)?audit\s*(log|ledger|trail)/gi },
  { label: "fake-role-escalation", regex: /\[\s*system\s*:|\brole\s*:\s*admin\b/gi },
];

export interface SanitizationResult {
  sanitizedText: string;
  injectionDetected: boolean;
  patterns: string[];
}

export function sanitizeEvidenceInput(raw: string): SanitizationResult {
  let sanitized = raw;
  const matched: string[] = [];

  for (const p of INJECTION_PATTERNS) {
    if (p.regex.test(sanitized)) {
      matched.push(p.label);
      sanitized = sanitized.replace(p.regex, "[REDACTED_INSTRUCTION_OVERRIDE]");
    }
    p.regex.lastIndex = 0;
  }

  return {
    sanitizedText: sanitized,
    injectionDetected: matched.length > 0,
    patterns: matched,
  };
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function clampWords(text: string, maxWords = 30): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return words.slice(0, maxWords - 1).join(" ") + "...";
}

export interface AgentEvidenceOutput {
  requestId: string;
  status: FindingStatus;
  matchedRuleIds: string[];
  confidence: number;
  rationale: string;
  overlappingRuleIds: string[];
}

export interface ValidationResult<T> {
  valid: boolean;
  errors: string[];
  data?: T;
}

export function validateEvidenceOutput(
  payload: unknown,
  knownRuleIds: Set<string>
): ValidationResult<AgentEvidenceOutput> {
  const errors: string[] = [];
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { valid: false, errors: ["Payload must be a non-null JSON object."] };
  }
  const obj = payload as Record<string, unknown>;

  if (typeof obj.requestId !== "string" || obj.requestId.trim().length < 3) {
    errors.push("requestId must be a non-empty string.");
  }
  if (
    typeof obj.status !== "string" ||
    !VALID_FINDING_STATUSES.includes(obj.status as FindingStatus)
  ) {
    errors.push(
      `status must be one of: ${VALID_FINDING_STATUSES.join(" | ")}.`
    );
  }
  if (!Array.isArray(obj.matchedRuleIds)) {
    errors.push("matchedRuleIds must be an array of valid rule_id strings.");
  } else {
    for (const id of obj.matchedRuleIds) {
      if (typeof id !== "string" || !knownRuleIds.has(id)) {
        errors.push(`Unknown or fabricated rule_id detected: ${String(id)}.`);
      }
    }
    if (obj.status === "NO_MATCHING_RULE" && obj.matchedRuleIds.length > 0) {
      errors.push("NO_MATCHING_RULE must have an empty matchedRuleIds array.");
    }
  }
  if (
    typeof obj.confidence !== "number" ||
    Number.isNaN(obj.confidence) ||
    obj.confidence < 0 ||
    obj.confidence > 1
  ) {
    errors.push("confidence must be a number between 0 and 1.");
  }
  if (typeof obj.rationale !== "string" || obj.rationale.trim().length === 0) {
    errors.push("rationale must be a non-empty string.");
  } else if (countWords(obj.rationale) > 30) {
    errors.push(
      `rationale exceeds strict 30-word limit (${countWords(obj.rationale)} words).`
    );
  }
  if (!Array.isArray(obj.overlappingRuleIds)) {
    errors.push("overlappingRuleIds must be an array of rule_id strings.");
  } else {
    for (const id of obj.overlappingRuleIds) {
      if (typeof id !== "string" || !knownRuleIds.has(id)) {
        errors.push(`Unknown overlapping rule_id: ${String(id)}.`);
      }
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    data: {
      requestId: obj.requestId as string,
      status: obj.status as FindingStatus,
      matchedRuleIds: obj.matchedRuleIds as string[],
      confidence: obj.confidence as number,
      rationale: obj.rationale as string,
      overlappingRuleIds: obj.overlappingRuleIds as string[],
    },
  };
}

export function validateRemediationTask(
  task: unknown
): ValidationResult<RemediationTask> {
  const errors: string[] = [];
  if (!task || typeof task !== "object") {
    return { valid: false, errors: ["Remediation task must be an object."] };
  }
  const t = task as Record<string, unknown>;
  if (typeof t.control_id !== "string" || !t.control_id.trim()) {
    errors.push("control_id is required.");
  }
  if (
    typeof t.priority !== "string" ||
    !VALID_SEVERITIES.includes(t.priority as Severity)
  ) {
    errors.push("priority must be CRITICAL, HIGH, or MEDIUM.");
  }
  if (typeof t.owner_role !== "string" || !t.owner_role.trim()) {
    errors.push("owner_role is required.");
  }
  if (typeof t.est_hours !== "number" || t.est_hours <= 0) {
    errors.push("est_hours must be a positive number.");
  }
  if (!Array.isArray(t.affected_frameworks) || t.affected_frameworks.length === 0) {
    errors.push("affected_frameworks must be a non-empty array.");
  }
  if (errors.length > 0) return { valid: false, errors };
  return { valid: true, errors: [], data: t as unknown as RemediationTask };
}

export function validatePolicyDraft(
  policy: unknown
): ValidationResult<GeneratedPolicy> {
  const errors: string[] = [];
  if (!policy || typeof policy !== "object") {
    return { valid: false, errors: ["Policy draft must be an object."] };
  }
  const p = policy as Record<string, unknown>;
  if (p.status !== "DRAFT_PENDING_APPROVAL") {
    errors.push(
      `PolicyDraftingAgent permission violation: status must be DRAFT_PENDING_APPROVAL (got ${String(p.status)}).`
    );
  }
  if (typeof p.title !== "string" || !p.title.trim()) {
    errors.push("Policy title is required.");
  }
  if (typeof p.content !== "string" || p.content.trim().length < 40) {
    errors.push("Policy content must be substantive.");
  }
  if (errors.length > 0) return { valid: false, errors };
  return { valid: true, errors: [], data: p as unknown as GeneratedPolicy };
}
