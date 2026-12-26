import {
  COMPLIANCE_RULES,
  FRAMEWORK_GROUPS,
  INSURANCE_CONTROLS,
  getRulesByIds,
} from "@/data/rules";
import type {
  ComplianceAppState,
  FindingStatus,
  FrameworkGroupId,
  OrgProfile,
} from "@/data/types";

export interface FrameworkReadinessCard {
  id: FrameworkGroupId;
  name: string;
  shortName: string;
  description: string;
  regionTag: string;
  enabled: boolean;
  totalRules: number;
  passCount: number;
  gapCount: number;
  reviewCount: number;
  readinessPct: number;
  ruleIds: string[];
}

export function getEffectiveControlStatus(
  state: ComplianceAppState,
  org: OrgProfile,
  ruleId: string
): FindingStatus {
  return (
    state.controlOverridesByOrg[org.id]?.[ruleId] ??
    org.baselineControlStatus[ruleId] ??
    "NEEDS_REVIEW"
  );
}

export function computeFrameworkReadiness(
  state: ComplianceAppState,
  org: OrgProfile
): FrameworkReadinessCard[] {
  return FRAMEWORK_GROUPS.map((group) => {
    const enabled = state.settings.enabledFrameworks[group.id] ?? true;
    const ruleIds = group.ruleIds;
    let passCount = 0;
    let gapCount = 0;
    let reviewCount = 0;

    for (const rid of ruleIds) {
      const status = getEffectiveControlStatus(state, org, rid);
      if (status === "PASS") passCount++;
      else if (status === "GAP") gapCount++;
      else reviewCount++;
    }

    const total = ruleIds.length;
    // PASS = 100%, NEEDS_REVIEW = 45%, GAP = 0%
    const score =
      total === 0
        ? 0
        : Math.round(((passCount * 100 + reviewCount * 45) / (total * 100)) * 100);

    return {
      id: group.id,
      name: group.name,
      shortName: group.shortName,
      description: group.description,
      regionTag: group.regionTag,
      enabled,
      totalRules: total,
      passCount,
      gapCount,
      reviewCount,
      readinessPct: score,
      ruleIds,
    };
  });
}

export function computeOverallReadiness(cards: FrameworkReadinessCard[]): number {
  const active = cards.filter((c) => c.enabled);
  if (active.length === 0) return 0;
  return Math.round(
    active.reduce((sum, c) => sum + c.readinessPct, 0) / active.length
  );
}

export interface OverlapAnalysis {
  matchedRuleIds: string[];
  overlappingRuleIds: string[];
  uniqueFrameworksCovered: string[];
  totalRulesCovered: number;
  reuseSavingsPct: number;
}

export function computeOverlapAnalysis(
  matchedRuleIds: string[],
  overlappingRuleIds: string[]
): OverlapAnalysis {
  const allIds = Array.from(new Set([...matchedRuleIds, ...overlappingRuleIds]));
  const rules = getRulesByIds(allIds);
  const frameworks = Array.from(new Set(rules.map((r) => r.frameworkLabel)));

  if (matchedRuleIds.length === 0 || allIds.length <= 1) {
    return {
      matchedRuleIds,
      overlappingRuleIds,
      uniqueFrameworksCovered: frameworks,
      totalRulesCovered: allIds.length,
      reuseSavingsPct: 0,
    };
  }

  // Express cross-framework reuse as 40%-75% savings band when multi-framework overlaps exist
  const rawSavings = Math.round(((allIds.length - 1) / allIds.length) * 100);
  const reuseSavingsPct =
    frameworks.length >= 2 ? Math.max(40, Math.min(75, rawSavings)) : Math.min(35, rawSavings);

  return {
    matchedRuleIds,
    overlappingRuleIds,
    uniqueFrameworksCovered: frameworks,
    totalRulesCovered: allIds.length,
    reuseSavingsPct,
  };
}

export interface InsuranceAssessmentResult {
  score: number;
  tier: "Preferred" | "Standard" | "High Risk" | "Declined";
  tierColor: "emerald" | "cyan" | "amber" | "rose";
  baselineAnnualPremiumUsd: number;
  estimatedAnnualPremiumUsd: number;
  estimatedSavingsUsd: number;
  premiumImpactPct: number;
  missingCriticalControls: string[];
}

export function computeInsuranceReadiness(
  answers: Record<string, boolean>,
  orgHeadcount: number
): InsuranceAssessmentResult {
  const baselineAnnualPremiumUsd = Math.max(6500, orgHeadcount * 260);
  let score = 0;
  let savingsPct = 0;
  const missingCriticalControls: string[] = [];

  for (const item of INSURANCE_CONTROLS) {
    if (answers[item.id]) {
      score += item.weight;
      savingsPct += item.premiumSavingsPct;
    } else if (["mfa", "edr", "immutable_backups"].includes(item.id)) {
      missingCriticalControls.push(item.title);
    }
  }

  let tier: InsuranceAssessmentResult["tier"];
  let tierColor: InsuranceAssessmentResult["tierColor"];
  let multiplier: number;

  if (score >= 85 && missingCriticalControls.length === 0) {
    tier = "Preferred";
    tierColor = "emerald";
    multiplier = Math.max(0.58, 1 - savingsPct / 100);
  } else if (score >= 65) {
    tier = "Standard";
    tierColor = "cyan";
    multiplier = Math.max(0.85, 1.08 - savingsPct / 130);
  } else if (score >= 40) {
    tier = "High Risk";
    tierColor = "amber";
    multiplier = 1.42;
  } else {
    tier = "Declined";
    tierColor = "rose";
    multiplier = 2.05;
  }

  const estimatedAnnualPremiumUsd = Math.round(
    (baselineAnnualPremiumUsd * multiplier) / 100
  ) * 100;
  const estimatedSavingsUsd = baselineAnnualPremiumUsd - estimatedAnnualPremiumUsd;
  const premiumImpactPct = Math.round(
    ((estimatedAnnualPremiumUsd - baselineAnnualPremiumUsd) /
      baselineAnnualPremiumUsd) *
      100
  );

  return {
    score,
    tier,
    tierColor,
    baselineAnnualPremiumUsd,
    estimatedAnnualPremiumUsd,
    estimatedSavingsUsd,
    premiumImpactPct,
    missingCriticalControls,
  };
}

export function getGlobalControlCounts(
  state: ComplianceAppState,
  org: OrgProfile
) {
  let pass = 0;
  let gap = 0;
  let review = 0;
  for (const r of COMPLIANCE_RULES) {
    const s = getEffectiveControlStatus(state, org, r.rule_id);
    if (s === "PASS") pass++;
    else if (s === "GAP") gap++;
    else review++;
  }
  return { total: COMPLIANCE_RULES.length, pass, gap, review };
}
