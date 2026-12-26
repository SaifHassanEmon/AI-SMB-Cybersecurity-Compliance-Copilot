export interface FeatureClaim {
  id: string;
  title: string;
  description: string;
  routes: { label: string; href: string }[];
  status: "Implemented" | "Not built";
  verificationSteps: string[];
  failureReason?: string;
}

export const FEATURE_CLAIMS: FeatureClaim[] = [
  {
    id: "F1",
    title: "Multi-Framework Readiness Dashboard",
    description:
      "Live readiness percentages, control coverage breakdown, and gap counts across SOC 2, ISO 27001:2022, GDPR, HIPAA, CMMC 2.0, Cyber Insurance, and BD Local Pack (PDPA 2026 & BB ICT v4.0), switchable by synthetic org (Dhaka, Bangladesh, Global).",
    routes: [
      { label: "Executive Tower (/)", href: "/" },
      { label: "User Workspace (/demo-user)", href: "/demo-user" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Open `/` and confirm all 7 framework readiness cards render with percentages and gap counts.",
      "Switch region selector between Dhaka (PadmaStack), Bangladesh (FinPay), and Global (Northstar).",
      "Verify readiness percentages and sector metadata update immediately across both `/` and `/demo-user`.",
    ],
  },
  {
    id: "F2",
    title: "AI Evidence Analyzer with Strict Rule-ID Retrieval",
    description:
      "Paste custom log/config text or load 6 synthetic artifacts (IAM MFA export, AWS/Cloud encryption JSON, SSH/Firewall config, Backup restore log, PDPA consent register, unrecognized text). EvidenceAnalyzerAgent retrieves matching records from the 18-rule KB, cites exact rule_ids, outputs status + rationale (<=30 words), or returns NO_MATCHING_RULE when nothing matches.",
    routes: [{ label: "Analyze Evidence (/demo-user)", href: "/demo-user#evidence-analyzer" }],
    status: "Implemented",
    verificationSteps: [
      "Click 'IAM MFA Enforcement Export' and run analysis — confirm status PASS with cited rules R-01/R-04/R-11/R-13/R-17 and rationale <=30 words.",
      "Click 'SSH / Firewall & Email Auth Config' — confirm status GAP citing R-17 and R-12.",
      "Click 'Unrecognized Non-Security Text' — confirm status NO_MATCHING_RULE with empty rule_ids and zero fabricated citations.",
    ],
  },
  {
    id: "F3",
    title: "Cross-Framework Control Overlap & Remediation Planner",
    description:
      "Maps a single verified evidence artifact automatically across overlapping frameworks (showing 40%–75% reuse savings) and generates a filterable remediation task list with priority, estimated hours, and status toggles.",
    routes: [{ label: "Overlap & Tasks (/demo-user)", href: "/demo-user#remediation-planner" }],
    status: "Implemented",
    verificationSteps: [
      "Run evidence analysis on IAM MFA or SSH Firewall artifact.",
      "Confirm overlapping rule IDs and reuse savings percentage (40%–75%) appear automatically.",
      "Filter remediation tasks by priority (CRITICAL/HIGH/MEDIUM) and verify control_id, owner_role, est_hours, and affected_frameworks.",
    ],
  },
  {
    id: "F4",
    title: "AI Policy Generator with Mandatory Human Approval Gate",
    description:
      "PolicyDraftingAgent generates org-tailored policies (Access Control, Incident Response & 72h BGD-CIRT/GDPR Notice, Data Classification & PDPA 2026, Vendor Risk, Backup & Disaster Recovery) in DRAFT_PENDING_APPROVAL status. Publishing or exporting as certified is blocked until an admin approves in /admin or /demo-admin; approved policies download cleanly as .md files.",
    routes: [
      { label: "Generate Draft (/demo-user)", href: "/demo-user#policy-generator" },
      { label: "Approve Queue (/demo-admin)", href: "/demo-admin" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Generate a policy draft in `/demo-user` and confirm status is DRAFT_PENDING_APPROVAL.",
      "Confirm certified export is blocked while unapproved.",
      "Open `/demo-admin` or `/admin`, click Approve with a reviewer note, and verify Markdown (.md) download unlocks.",
    ],
  },
  {
    id: "F5",
    title: "Cyber Insurance Readiness & Premium Impact Simulator",
    description:
      "Interactive 8-control cyber insurance underwriter assessment (MFA, EDR, Immutable Backups, Patching <=14d, Phishing Training, IR Tabletop, Encryption at Rest/Transit, Privileged Access) computing real-time 0–100 insurability score, underwriting tier (Preferred, Standard, High Risk, Declined), and estimated annual premium impact.",
    routes: [{ label: "Insurance Simulator (/demo-user)", href: "/demo-user#insurance-simulator" }],
    status: "Implemented",
    verificationSteps: [
      "Open the 8-control simulator on `/demo-user`.",
      "Toggle MFA, EDR, and Immutable Backups off and observe real-time score drop, tier shift, and annual premium estimate update.",
      "Re-enable controls to confirm Preferred underwriting tier calculation.",
    ],
  },
  {
    id: "F6",
    title: "Continuous Compliance Drift Monitor & Alert Triage",
    description:
      "Live synthetic control monitoring panel with a one-click 'Simulate Control Drift' button (triggers a CRITICAL MFA or backup failure), immediately updating framework readiness scores, appending a drift event to the audit log, and queuing human remediation sign-off.",
    routes: [
      { label: "Trigger Drift (/demo-user)", href: "/demo-user#drift-monitor" },
      { label: "Triage Alerts (/demo-admin)", href: "/demo-admin" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Click 'Simulate Control Drift' on `/demo-user` or `/admin`.",
      "Confirm affected framework readiness percentages drop immediately.",
      "Confirm CRITICAL drift alert appears in `/demo-admin` human sign-off queue and `/audit` hash-chained ledger.",
    ],
  },
  {
    id: "F7",
    title: "Multi-Agent Harness Inspector, Schema Validator & Safe Fallback",
    description:
      "Interactive harness panel displaying sub-agent permissions, runtime JSON schema validation results, and a one-click 'Inject Malformed Agent Payload' button proving invalid AI outputs are rejected and routed to a deterministic safe fallback without mutating application state.",
    routes: [
      { label: "Harness Sandbox (/architecture)", href: "/architecture#harness-sandbox" },
      { label: "Test Guardrails (/demo-user)", href: "/demo-user#harness-panel" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Click 'Inject Malformed Agent Payload' in `/demo-user` or `/architecture`.",
      "Confirm SCHEMA_VALIDATION_REJECTED appears in the validator trace and `/audit` ledger.",
      "Verify active readiness scores and policy approvals remain unmutated.",
    ],
  },
  {
    id: "F8",
    title: "Certified Audit Preparation Binder & Export",
    description:
      "Compiles only admin-approved policies, verified evidence mappings, control pass/fail matrix, and hash-chained logs into downloadable JSON and CSV audit readiness packages; explicitly excludes unapproved drafts with a visible warning count.",
    routes: [
      { label: "Audit Binder (/demo-admin)", href: "/demo-admin#audit-binder" },
      { label: "Export Center (/audit)", href: "/audit" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Ensure at least one policy is DRAFT_PENDING_APPROVAL and one is APPROVED.",
      "Inspect Audit Binder preview in `/demo-admin` and confirm unapproved drafts are excluded with an explicit count warning.",
      "Download both JSON and CSV packages and verify valid structured output.",
    ],
  },
  {
    id: "F9",
    title: "Tamper-Evident SHA-256 Audit Ledger & Data Sovereignty Controls",
    description:
      "Every agent invocation, rule lookup, policy decision, drift event, and reset appends a SHA-256 hash-chained record verifiable via a one-click 'Verify Chain Integrity' button. Includes data residency selector (Dhaka-BD, EU-Frankfurt, US-East), retention window setting, and one-click local memory wipe.",
    routes: [
      { label: "Audit Ledger (/audit)", href: "/audit" },
      { label: "Sovereignty (/data)", href: "/data" },
      { label: "Operations (/admin)", href: "/admin" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Open `/audit` and click 'Verify Chain Integrity' — confirm cryptographic PASS status.",
      "Switch Data Residency between Dhaka-BD, EU-Frankfurt, and US-East on `/data`.",
      "Test retention window setting and verify 'Reset Demo State' cleanly restores synthetic baseline.",
    ],
  },
  {
    id: "F10",
    title: "Public Executive Deliverables, Local-to-Global Rollout & $100M ARR Pitch",
    description:
      "Complete interactive slide viewer (/presentation), reasoned 5-year US$100M ARR financial model and Dhaka → Bangladesh → Global expansion roadmap (/pitchdeck), technical documentation (/documentation & /docs), feature verification matrix (/features), and verbatim Master Prompt viewer (/prompt).",
    routes: [
      { label: "Slides (/presentation)", href: "/presentation" },
      { label: "Pitch Deck (/pitchdeck)", href: "/pitchdeck" },
      { label: "Docs (/documentation)", href: "/documentation" },
      { label: "Prompt (/prompt)", href: "/prompt" },
    ],
    status: "Implemented",
    verificationSteps: [
      "Navigate through all 10 slides on `/presentation` using buttons and keyboard arrow keys.",
      "Review 5-year US$100M ARR model, pricing tiers, and Dhaka → Bangladesh → Global roadmap on `/pitchdeck`.",
      "Verify `/prompt` displays the verbatim Master Prompt with character count and copy button.",
    ],
  },
];
