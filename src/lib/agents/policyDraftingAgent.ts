import { POLICY_TEMPLATES } from "@/data/policies";
import { getRulesByIds } from "@/data/rules";
import type { GeneratedPolicy, OrgProfile } from "@/data/types";

/**
 * Isolated PolicyDraftingAgent
 * Permissions: READ org profile + matched rules, CREATE drafts strictly with
 * status: "DRAFT_PENDING_APPROVAL".
 * CANNOT: set status to APPROVED or publish to the Audit Binder.
 */
export function runPolicyDraftingAgent(
  org: OrgProfile,
  templateKey: string
): GeneratedPolicy {
  const template =
    POLICY_TEMPLATES.find((t) => t.key === templateKey) ?? POLICY_TEMPLATES[0];
  const rules = getRulesByIds(template.ruleIds);
  const content = template.buildBody(org, rules);

  return {
    id: `POL-${template.key.slice(0, 4).toUpperCase()}-${Date.now().toString(36).slice(-5).toUpperCase()}`,
    orgId: org.id,
    templateKey: template.key,
    title: template.title,
    version: "1.0-draft",
    status: "DRAFT_PENDING_APPROVAL",
    content,
    ruleIds: template.ruleIds,
    frameworks: template.frameworks,
    createdAt: new Date().toISOString(),
    createdByAgent: "PolicyDraftingAgent",
  };
}
