import { FRAMEWORK_TO_GROUP, getRulesByIds } from "@/data/rules";
import type {
  EvidenceFinding,
  FrameworkGroupId,
  RemediationTask,
} from "@/data/types";

/**
 * Isolated GapRemediationAgent
 * Permissions: READ evidence verdicts and rule records, PROPOSE remediation tasks.
 * CANNOT: auto-close CRITICAL findings without human confirmation.
 */
export function runGapRemediationAgent(
  orgId: string,
  finding: EvidenceFinding,
  existingTasks: RemediationTask[]
): RemediationTask[] {
  if (finding.status === "PASS" || finding.status === "NO_MATCHING_RULE") {
    return [];
  }

  const matchedRules = getRulesByIds(finding.matchedRuleIds);
  const existingKeys = new Set(
    existingTasks
      .filter((t) => t.orgId === orgId && t.status !== "RESOLVED")
      .map((t) => `${t.rule_id}`)
  );

  const proposals: RemediationTask[] = [];
  for (const rule of matchedRules) {
    if (existingKeys.has(rule.rule_id)) continue;
    const affectedSet = new Set<FrameworkGroupId>([
      FRAMEWORK_TO_GROUP[rule.framework],
    ]);
    for (const ovRule of getRulesByIds(rule.overlaps)) {
      affectedSet.add(FRAMEWORK_TO_GROUP[ovRule.framework]);
    }
    proposals.push({
      id: `TSK-${rule.rule_id}-${Date.now().toString(36).slice(-4).toUpperCase()}`,
      orgId,
      control_id: rule.control_code,
      rule_id: rule.rule_id,
      title: `${rule.title} — ${rule.remediation_summary}`,
      priority: rule.risk_severity,
      owner_role: rule.owner_role,
      est_hours: rule.est_hours,
      affected_frameworks: Array.from(affectedSet),
      status:
        rule.risk_severity === "CRITICAL" ? "PENDING_HUMAN_SIGNOFF" : "OPEN",
      source: "EVIDENCE_SCAN",
      createdAt: new Date().toISOString(),
      requiresHumanApproval: rule.risk_severity === "CRITICAL",
    });
  }

  return proposals;
}
