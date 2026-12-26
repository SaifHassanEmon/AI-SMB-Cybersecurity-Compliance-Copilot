import type { EvidenceArtifact } from "./types";

export const SAMPLE_ARTIFACTS: EvidenceArtifact[] = [
  {
    id: "art-iam-mfa",
    title: "IAM MFA Enforcement Export",
    category: "Identity & Access",
    fileName: "iam-mfa-audit-synthetic.json",
    sourceSystem: "Synthetic Cloud IAM v2",
    expectedStatus: "PASS",
    description:
      "Production cloud console and admin account MFA export showing 100% FIDO2/TOTP enforcement and root account segregation.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `{
  "fixture": "SYNTHETIC DEMO DATA",
  "org": "PadmaStack Technologies Ltd. (Synthetic)",
  "export_type": "iam_mfa_summary",
  "timestamp": "2026-12-20T09:15:00Z",
  "total_production_users": 42,
  "mfa_enforced_pct": "100%",
  "mfa_enabled": true,
  "phishing_resistant": true,
  "methods": ["FIDO2", "WebAuthn", "TOTP"],
  "root_mfa": true,
  "least_privilege": true,
  "segregated_admin_accounts": true,
  "vpn_mfa": true,
  "cloud_console_mfa": "enforced",
  "exempt_accounts": 0
}`,
  },
  {
    id: "art-cloud-encryption",
    title: "AWS/Cloud Encryption Config JSON",
    category: "Cryptography & Storage",
    fileName: "cloud-kms-tls-config-synthetic.json",
    sourceSystem: "Synthetic Cloud Posture Scanner",
    expectedStatus: "PASS",
    description:
      "Storage bucket and database KMS AES-256 encryption configuration paired with TLS 1.3 ingress enforcement.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `{
  "fixture": "SYNTHETIC DEMO DATA",
  "scan_type": "encryption_at_rest_and_transit",
  "buckets": [
    {
      "name": "padmastack-prod-exports-synthetic",
      "encrypted": true,
      "sse": "SSE-KMS",
      "algorithm": "AES-256",
      "publicly_accessible": false
    }
  ],
  "databases": [
    {
      "engine": "postgres-16",
      "encrypted": true,
      "kms_key_rotation": "enabled",
      "algorithm": "AES-256"
    }
  ],
  "ingress_tls_policy": "TLS 1.3",
  "min_tls_version": "TLS 1.2",
  "pii_pseudonymized": true,
  "dpia_completed": true
}`,
  },
  {
    id: "art-ssh-firewall",
    title: "SSH / Firewall & Email Auth Config",
    category: "Network & Hardening",
    fileName: "gateway-sshd-firewall-synthetic.conf",
    sourceSystem: "Synthetic Edge Gateway",
    expectedStatus: "GAP",
    description:
      "Edge firewall and SSH config revealing critical hardening gaps: legacy Telnet port 23 open, PermitRootLogin yes, and missing DMARC.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `# SYNTHETIC DEMO DATA - Edge Gateway & sshd_config excerpt
Port 22
PermitRootLogin yes
PasswordAuthentication yes
# Legacy maintenance rule still active
firewall_rule_allow: port 23 telnet from 0.0.0.0/0
openssh_version: OpenSSH 7.4 (unpatched critical_cve detected)
email_auth:
  spf: none
  dkim: partial
  dmarc: missing`,
  },
  {
    id: "art-backup-restore",
    title: "Backup & EDR Readiness Log",
    category: "Resilience & DR",
    fileName: "immutable-backup-restore-synthetic.log",
    sourceSystem: "Synthetic DR Orchestrator",
    expectedStatus: "PASS",
    description:
      "Automated quarterly backup restore verification log with S3 Object Lock immutability, offline replication, and 98% EDR coverage.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `[SYNTHETIC DEMO DATA] Backup & Ransomware Resilience Report
timestamp=2026-12-18T03:00:00Z
backup_job=prod-db-daily-encrypted
encryption=AES-256
immutability=object_lock_enabled
offline_copy=verified_air_gapped_vault
restore_test: pass
rto_achieved_minutes=38
rpo_achieved_minutes=15
endpoint_edr_agent=SentinelOne-Synthetic
edr_coverage=98%`,
  },
  {
    id: "art-pdpa-consent",
    title: "PDPA 2026 Consent Register & BGD-CIRT Runbook",
    category: "Privacy & Incident Response",
    fileName: "pdpa-2026-consent-ir-synthetic.md",
    sourceSystem: "Synthetic Privacy Register",
    expectedStatus: "PASS",
    description:
      "Bangladesh PDPA 2026 [Act No. 63 of 2026] lawful consent register, DSAR workflow, 72-hour BGD-CIRT escalation matrix, and 2-year log retention.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `# SYNTHETIC DEMO DATA - BD PDPA 2026 & Incident Reporting Summary
framework_ref: Bangladesh PDPA 2026 (Act No. 63 of 2026) Sec. 5, 12, 20 & BD Bank ICT v4.0 Sec. 11.2
consent_register: active (explicit lawful_basis captured with timestamp)
withdrawal_mechanism: self-service API enabled
data_classification: Public, Internal, Confidential, Sensitive PII
dsar_workflow: automated 15-day SLA
breach_containment: runbook approved by DPO & CISO
log_preservation: immutable SIEM retention 730 days (2-year minimum)
regulatory_notification: BGD-CIRT and GDPR supervisory authority within 72 hours
annual_tabletop: completed 2026-11-12`,
  },
  {
    id: "art-unrecognized",
    title: "Unrecognized Non-Security Text",
    category: "Negative Test (Anti-Hallucination)",
    fileName: "office-catering-notes-synthetic.txt",
    sourceSystem: "Manual Paste",
    expectedStatus: "NO_MATCHING_RULE",
    description:
      "Benign non-compliance memo proving EvidenceAnalyzerAgent refuses to hallucinate rule IDs and returns NO_MATCHING_RULE.",
    syntheticTag: "SYNTHETIC DEMO DATA",
    content: `SYNTHETIC DEMO DATA
Team Lunch Schedule — Q1 Sprint Kickoff
Menu options: biryani, grilled chicken wrap, vegetable noodles, mango lassi.
Venue: Banani terrace conference room at 1:15 PM Thursday.
Please confirm headcount for catering by Wednesday afternoon.`,
  },
];
