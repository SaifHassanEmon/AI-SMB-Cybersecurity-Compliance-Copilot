import type { ComplianceRule, OrgProfile, PolicyTemplate } from "./types";

function renderRuleRefs(rules: ComplianceRule[]): string {
  return rules
    .map(
      (r) =>
        `- **${r.rule_id}** (${r.frameworkLabel} \`${r.control_code}\`): ${r.title} — ${r.description}`
    )
    .join("\n");
}

export const POLICY_TEMPLATES: PolicyTemplate[] = [
  {
    id: "tpl-access-control",
    key: "access-control",
    title: "Access Control & Privileged Identity Policy",
    shortTitle: "Access Control",
    description:
      "Enforces phishing-resistant MFA, unique user IDs, RBAC, least privilege, and SSH hardening aligned with SOC 2, ISO 27001, CMMC, HIPAA, and BB ICT v4.0.",
    frameworks: ["SOC2", "ISO27001", "HIPAA", "CMMC", "CYBER_INSURANCE", "BD_LOCAL_PACK"],
    ruleIds: ["R-01", "R-04", "R-09", "R-11", "R-13", "R-17"],
    reviewCadence: "Quarterly access review & annual policy sign-off",
    ownerRole: "IT / Security Lead",
    buildBody: (org: OrgProfile, rules: ComplianceRule[]) => `# Access Control & Privileged Identity Policy
> **Organization:** ${org.name} (${org.city}, ${org.country}) — *${org.syntheticTag}*
> **Status:** DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)
> **Sector / Scale:** ${org.sector} | ${org.headcount} employees | Residency: \`${org.primaryResidency}\`

## 1. Purpose & Scope
This policy governs authentication, authorization, privileged access segregation, and remote administrative access across all ${org.name} cloud consoles, SaaS applications, source repositories, VPN gateways, and production systems.

## 2. Mapped Compliance Controls (Grounded KB Retrieval)
${renderRuleRefs(rules)}

## 3. Mandatory Control Requirements
1. **Multi-Factor Authentication (MFA):** All ${org.headcount} personnel must use phishing-resistant MFA (FIDO2/WebAuthn or TOTP authenticator app) for email, cloud consoles, VPN, remote access, and backup portals. SMS-only MFA is prohibited for privileged roles.
2. **Unique User IDs & RBAC:** Shared administrative or root accounts are disabled for routine operations. Every user receives a unique identity bound to least-privilege RBAC roles reviewed quarterly.
3. **Automatic Session Logoff:** Privileged consoles and systems processing personal/ePHI data enforce a maximum 15-minute idle session timeout.
4. **Hardened Remote Access (BB ICT v4.0 Sec. 7.3):** Legacy Telnet (port 23) and root/password SSH logins are strictly prohibited. All non-console remote access uses SSH Protocol 2 with key-based auth + MFA and IP allowlisting.
5. **Email Authentication:** Corporate export domains enforce SPF, DKIM, and DMARC (\`p=reject\`).

## 4. Roles, Exceptions & Enforcement
- **Policy Owner:** IT / Security Lead
- **Approval Authority:** Human Compliance Admin (mandatory via ComplianceShield AI Approval Gate)
- **Exceptions:** Time-boxed waivers (<=30 days) require compensating controls and tamper-evident audit logging.
`,
  },
  {
    id: "tpl-incident-response",
    key: "incident-response",
    title: "Incident Response & 72h BGD-CIRT / GDPR Notice Policy",
    shortTitle: "Incident Response (72h)",
    description:
      "End-to-end breach containment, forensic log preservation, annual tabletop exercise, and 72-hour regulatory notification workflows.",
    frameworks: ["SOC2", "ISO27001", "GDPR", "HIPAA", "BD_LOCAL_PACK"],
    ruleIds: ["R-03", "R-06", "R-08", "R-10", "R-16", "R-18"],
    reviewCadence: "Annual tabletop exercise & post-incident updates",
    ownerRole: "CISO / Incident Commander",
    buildBody: (org: OrgProfile, rules: ComplianceRule[]) => `# Incident Response & 72-Hour Breach Notification Policy
> **Organization:** ${org.name} (${org.city}, ${org.country}) — *${org.syntheticTag}*
> **Status:** DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)
> **Export Markets:** ${org.exportMarkets.join(", ")}

## 1. Purpose & Regulatory Mandate
Defines how ${org.name} detects, triages, contains, preserves evidence for, and reports cybersecurity and personal data incidents within strict statutory **72-hour** windows (GDPR Art. 33, BD PDPA 2026 Sec. 20, and Bangladesh Bank ICT Security Guideline v4.0 / BGD-CIRT).

## 2. Mapped Compliance Controls (Grounded KB Retrieval)
${renderRuleRefs(rules)}

## 3. Incident Lifecycle & SLAs
| Severity | Definition | Initial Triage | Containment Target | Regulatory Notice |
| :--- | :--- | :--- | :--- | :--- |
| **SEV-1 (CRITICAL)** | Active breach, ransomware, PII/ePHI exfiltration, root compromise | <= 15 min | <= 2 hours | **<= 72h** to BGD-CIRT / EU Supervisory Authority |
| **SEV-2 (HIGH)** | Control drift (MFA/backup failure), confirmed malware on endpoint | <= 1 hour | <= 8 hours | Assess within 24h |
| **SEV-3 (MEDIUM)** | Suspicious probe, minor misconfiguration, failed phishing test | <= 4 hours | <= 48 hours | Internal audit log only |

## 4. Forensic Log Preservation & Retention
- Minimum **365 days** centralized log retention for SOC 2/ISO 27001; extended to **730 days (2 years)** for Bangladesh Bank ICT v4.0 alignment.
- Logs must remain immutable and hash-chained for evidentiary integrity.

## 5. Annual Tabletop Exercise
${org.name} conducts at least one documented cross-functional tabletop simulation annually covering ransomware containment, backup failover, and 72-hour draft regulator notices.
`,
  },
  {
    id: "tpl-data-classification-pdpa",
    key: "data-classification-pdpa",
    title: "Data Classification & PDPA 2026 Privacy Policy",
    shortTitle: "Data & PDPA 2026",
    description:
      "Establishes data tiers, explicit lawful consent register, pseudonymization, encryption, and data-subject rights under BD PDPA 2026 [Act No. 63 of 2026] & GDPR.",
    frameworks: ["SOC2", "GDPR", "HIPAA", "BD_LOCAL_PACK"],
    ruleIds: ["R-02", "R-07", "R-15", "R-16"],
    reviewCadence: "Semi-annual data inventory & DPIA review",
    ownerRole: "Data Protection Officer (DPO)",
    buildBody: (org: OrgProfile, rules: ComplianceRule[]) => `# Data Classification & PDPA 2026 Privacy Policy
> **Organization:** ${org.name} (${org.city}, ${org.country}) — *${org.syntheticTag}*
> **Status:** DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)
> **Configured Data Residency:** \`${org.primaryResidency}\`

## 1. Purpose
Ensures personal and business data handled by ${org.name} complies with the **Bangladesh Personal Data Protection Act 2026 [Act No. 63 of 2026]**, **GDPR (EU 2016/679)**, and SOC 2 confidentiality obligations.

## 2. Mapped Compliance Controls (Grounded KB Retrieval)
${renderRuleRefs(rules)}

## 3. Data Classification Tiers
1. **Public:** Marketing copy, public pricing, published compliance claims.
2. **Internal:** Runbooks, sprint notes, non-sensitive engineering documentation.
3. **Confidential:** Customer contracts, architecture diagrams, source code, audit logs.
4. **Sensitive Personal / Regulated Data (PII / ePHI):** Identities, credentials, payment references, health/clinical records.

## 4. Technical & Lawful Safeguards
- **Encryption & Pseudonymization:** All Confidential & Sensitive data is encrypted at rest (**AES-256** with rotated KMS keys) and in transit (**TLS 1.2/1.3**). PII fields undergo pseudonymization where feasible.
- **Consent Register (PDPA 2026 Sec. 5 & 12):** Explicit lawful basis, collection purpose, timestamp, and withdrawal status are recorded in an auditable register.
- **Data-Subject Rights (DSAR):** Verified access, correction, export, and erasure requests are fulfilled within 15 business days (max 30 days).
`,
  },
  {
    id: "tpl-vendor-risk",
    key: "vendor-risk",
    title: "Third-Party Vendor Risk & Supply Chain Policy",
    shortTitle: "Vendor Risk",
    description:
      "Risk-tiers SaaS, cloud, and sub-processor vendors with encryption, MFA, flaw remediation, and breach notice contractual requirements.",
    frameworks: ["SOC2", "ISO27001", "GDPR", "CMMC", "BD_LOCAL_PACK"],
    ruleIds: ["R-01", "R-02", "R-08", "R-12", "R-15"],
    reviewCadence: "Annual Critical/High vendor reassessment",
    ownerRole: "Security & Procurement Lead",
    buildBody: (org: OrgProfile, rules: ComplianceRule[]) => `# Third-Party Vendor Risk & Supply Chain Policy
> **Organization:** ${org.name} (${org.city}, ${org.country}) — *${org.syntheticTag}*
> **Status:** DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)

## 1. Purpose & Scope
Governs due diligence, onboarding, and annual reassessment of cloud hosting providers, SaaS tools, payment gateways, and sub-processors integrated with ${org.name}.

## 2. Mapped Compliance Controls (Grounded KB Retrieval)
${renderRuleRefs(rules)}

## 3. Vendor Risk Tiers & Onboarding Gates
- **Tier 1 (Critical — accesses prod/PII):** Requires current SOC 2 Type II or ISO 27001:2022 report, signed DPA, TLS 1.2+/AES-256 confirmation, MFA enforcement, and <=72-hour breach notice SLA.
- **Tier 2 (Moderate — internal business ops):** Requires MFA/SSO support, documented privacy policy, and <=14-day critical CVE patching commitment.
- **Tier 3 (Low — no customer data):** Lightweight annual inventory check.

## 4. Ongoing Monitoring & Offboarding
Sub-processors with unaddressed critical CVEs (>14 days) or revoked compliance attestations are flagged for review and compensating isolation. API keys and OAuth tokens are revoked within 24 hours of contract termination.
`,
  },
  {
    id: "tpl-backup-dr",
    key: "backup-dr",
    title: "Backup, Ransomware Resilience & Disaster Recovery Policy",
    shortTitle: "Backup & DR",
    description:
      "Mandates automated encrypted daily backups, immutable/offline storage, >=95% EDR coverage, and quarterly full-restore drills.",
    frameworks: ["ISO27001", "SOC2", "CYBER_INSURANCE", "BD_LOCAL_PACK"],
    ruleIds: ["R-05", "R-14", "R-02", "R-03"],
    reviewCadence: "Quarterly restore test & annual DR review",
    ownerRole: "SRE / Infrastructure Lead",
    buildBody: (org: OrgProfile, rules: ComplianceRule[]) => `# Backup, Ransomware Resilience & Disaster Recovery Policy
> **Organization:** ${org.name} (${org.city}, ${org.country}) — *${org.syntheticTag}*
> **Status:** DRAFT_PENDING_APPROVAL (Requires Human Admin Sign-Off)

## 1. Purpose
Protects ${org.name} against ransomware, accidental deletion, cloud region outages, and corruption while satisfying ISO 27001:2022 A.8.13 and Cyber Insurance underwriting criteria.

## 2. Mapped Compliance Controls (Grounded KB Retrieval)
${renderRuleRefs(rules)}

## 3. Recovery Objectives & Immutable Architecture
- **RPO (Recovery Point Objective):** <= 15 minutes for transactional databases; <= 24 hours for object assets.
- **RTO (Recovery Time Objective):** <= 60 minutes for critical SaaS services.
- **3-2-1-1-0 Backup Standard:** Automated daily AES-256 encrypted backups with immutable Object Lock, geo-redundant offline copy, and zero unverified restore failures.
- **Endpoint Readiness:** Managed EDR deployed on **>= 95%** of corporate endpoints and servers.

## 4. Quarterly Restore Testing
Every quarter, SRE executes an isolated restore drill into a clean staging environment, records checksum integrity and elapsed RTO, and submits evidence to ComplianceShield AI for human verification.
`,
  },
];
