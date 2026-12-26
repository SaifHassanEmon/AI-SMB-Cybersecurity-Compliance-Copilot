import { COMPLIANCE_RULES } from "@/data/rules";
import type { ComplianceRule, FindingStatus } from "@/data/types";
import { clampWords, type AgentEvidenceOutput } from "@/lib/validator";

export interface RetrievedRuleMatch {
  rule: ComplianceRule;
  score: number;
  positiveHits: string[];
  gapHits: string[];
}

/**
 * Isolated EvidenceAnalyzerAgent
 * Permissions: READ knowledge base rules, READ submitted sanitized evidence text.
 * CANNOT: edit org policies, approve controls, or delete audit logs.
 */
export function runEvidenceAnalyzerAgent(
  requestId: string,
  sanitizedText: string
): {
  rawOutput: AgentEvidenceOutput;
  retrievedRules: RetrievedRuleMatch[];
} {
  // Strip JSON quotes & collapse whitespace around colons so `"mfa_enabled": true` matches `mfa_enabled: true`
  const normalized = sanitizedText
    .toLowerCase()
    .replace(/"/g, "")
    .replace(/:\s+/g, ": ");
  const scored: RetrievedRuleMatch[] = [];

  for (const rule of COMPLIANCE_RULES) {
    let keywordScore = 0;
    const positiveHits: string[] = [];
    const gapHits: string[] = [];

    for (const kw of rule.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        keywordScore += kw.includes(" ") ? 3 : 2;
      }
    }
    for (const sig of rule.required_signals) {
      const s = sig.toLowerCase();
      if (normalized.includes(s)) {
        positiveHits.push(sig);
        keywordScore += 2.5;
      }
    }
    for (const gap of rule.gap_signals) {
      const g = gap.toLowerCase();
      if (!normalized.includes(g)) continue;
      // Ignore negated forms like "telnet: disabled" or "bypass: false" or "exempt_accounts: 0"
      if (g === "telnet" && normalized.includes("telnet: disabled")) continue;
      if (g === "exempt" && /exempt\w*:\s*0\b/.test(normalized)) continue;
      if (g === "unencrypted" && normalized.includes("unencrypted: false")) continue;
      gapHits.push(gap);
      keywordScore += 3;
    }

    if (keywordScore >= 4) {
      scored.push({ rule, score: keywordScore, positiveHits, gapHits });
    }
  }

  // Strictly inject ONLY top matching rules (max 5)
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 5);

  if (top.length === 0) {
    return {
      rawOutput: {
        requestId,
        status: "NO_MATCHING_RULE",
        matchedRuleIds: [],
        confidence: 0,
        rationale:
          "No compliance rule in the active 18-rule knowledge base matched this input. Upload a security config, access log, or policy excerpt.",
        overlappingRuleIds: [],
      },
      retrievedRules: [],
    };
  }

  const matchedRuleIds = top.map((m) => m.rule.rule_id);
  const overlapSet = new Set<string>();
  for (const m of top) {
    for (const ov of m.rule.overlaps) {
      if (!matchedRuleIds.includes(ov)) overlapSet.add(ov);
    }
  }

  const totalGaps = top.reduce((acc, m) => acc + m.gapHits.length, 0);
  const totalPos = top.reduce((acc, m) => acc + m.positiveHits.length, 0);

  let status: FindingStatus;
  let rationale: string;
  let confidence: number;

  if (totalGaps > 0) {
    status = "GAP";
    const gapTerms = Array.from(new Set(top.flatMap((m) => m.gapHits)))
      .slice(0, 3)
      .join(", ");
    rationale = clampWords(
      `Detected control gap signals (${gapTerms}) violating ${matchedRuleIds.slice(0, 3).join(", ")}. Remediate configuration before audit certification.`,
      30
    );
    confidence = Math.min(0.96, 0.72 + totalGaps * 0.06);
  } else if (totalPos >= 2) {
    status = "PASS";
    const posTerms = Array.from(new Set(top.flatMap((m) => m.positiveHits)))
      .slice(0, 3)
      .join(", ");
    rationale = clampWords(
      `Verified strong control signals (${posTerms}) satisfying ${matchedRuleIds.slice(0, 3).join(", ")}. Ready for cross-framework reuse.`,
      30
    );
    confidence = Math.min(0.97, 0.76 + totalPos * 0.04);
  } else {
    status = "NEEDS_REVIEW";
    rationale = clampWords(
      `Matched ${matchedRuleIds.slice(0, 3).join(", ")} by topic, but lacks decisive verification signals. Human auditor review required.`,
      30
    );
    confidence = 0.62;
  }

  return {
    rawOutput: {
      requestId,
      status,
      matchedRuleIds,
      confidence: Number(confidence.toFixed(2)),
      rationale,
      overlappingRuleIds: Array.from(overlapSet),
    },
    retrievedRules: top,
  };
}
