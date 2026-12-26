export const MASTER_PROMPT_TEXT = `# MASTER PROMPT: ComplianceShield AI — SMB Cybersecurity Compliance Copilot

## 1. PRODUCT VISION & EXECUTION DIRECTIVE
Build, test, push to GitHub, and deploy to Vercel Production a complete, publicly accessible, production-ready web application named **ComplianceShield AI** — a lightweight AI-assisted cybersecurity compliance automation copilot helping SMBs achieve **SOC 2**, **ISO 27001:2022**, **GDPR**, **HIPAA**, **CMMC 2.0**, and **Cyber Insurance** readiness (plus an integrated **Bangladesh Local Pack** covering the **Personal Data Protection Act 2026 [Act No. 63 of 2026]** and **Bangladesh Bank ICT Security Guideline v4.0 / Cybersecurity Framework v1.0**).

**Autonomous Execution Rules:**
- Execute end-to-end without pausing to ask clarifying questions. Make sound technical defaults autonomously.
- Use **Next.js (App Router, TypeScript)** + **Tailwind CSS** + **Lucide React** icons.
- Zero external paid API keys or runtime secrets. Never hardcode passwords, tokens, API keys, or real personal data anywhere in the codebase.
- All demo organizations, employees, logs, and evidence artifacts must be 100% synthetic fixtures clearly tagged \`SYNTHETIC DEMO DATA\`.
- Every route must be publicly accessible with **zero login walls** and **zero Vercel deployment protection**.
- Build mobile-responsive, high-contrast dark/slate enterprise UI with clean typography, crisp status badges, and zero dead links or placeholder "Lorem ipsum" text.

---

## 2. MANDATORY BUILD ORDER, CONSTRAINTS & FINISH LINE (PROMPT ENGINEERING)
Follow this exact build sequence:
1. **Core Domain Data & Rule Knowledge Base (\`src/data/\`):** Seed 18 structured compliance rule records (\`R-01\` to \`R-18\`), 3 synthetic SMB organization profiles (primary: **PadmaStack Technologies Ltd., Dhaka, Bangladesh** — 42-person B2B SaaS exporter; secondary: **Chattogram FinPay Ltd., Bangladesh**; tertiary: **Northstar HealthTech LLC, Global**), 6 sample evidence artifacts, and 5 policy templates.
2. **Multi-Agent Harness & Persistence Layer (\`src/lib/\`):** Build the deterministic TypeScript multi-agent engine, runtime schema validator, SHA-256 hash-chained audit logger, and reactive React Context store persisted in \`localStorage\` (with one-click reset).
3. **Shared Responsive App Shell (\`src/components/AppShell.tsx\`):** Persistent top/side navigation linking every required public route, region selector (\`Dhaka\` / \`Bangladesh\` / \`Global\`), active persona indicator (\`Demo User\` / \`Demo Admin\`), and mobile drawer menu.
4. **Interactive Core Application Screens FIRST:** Build \`/\`, \`/demo-user\`, \`/demo-admin\`, \`/admin\`, and \`/audit\` before executive documentation pages.
5. **Public Governance & Executive Deliverable Routes:** Build \`/features\`, \`/prompt\`, \`/documentation\` (plus \`/docs\` alias), \`/presentation\`, \`/pitchdeck\`, \`/architecture\`, \`/data\`, and \`/security\`.
6. **Automated Verification Loop (Max 3 Rounds):** Run build, typecheck, route HTTP 200 verification, and end-to-end checks for \`F1\`–\`F10\`.
7. **GitHub Push & Vercel Production Deployment:** Push to \`https://github.com/SaifHassanEmon/AI-SMB-Cybersecurity-Compliance-Copilot.git\` (\`main\`), deploy publicly to Vercel Production, and verify HTTP \`200\` on all live routes.

**Strict Output & UX Limits:**
- Every AI evidence finding must output one of 4 statuses (\`PASS\`, \`GAP\`, \`NEEDS_REVIEW\`, \`NO_MATCHING_RULE\`), cite exact \`rule_id\`(s), and include a rationale strictly under 30 words.
- Every remediation task must include \`control_id\`, \`priority\` (\`CRITICAL\` | \`HIGH\` | \`MEDIUM\`), \`owner_role\`, \`est_hours\`, and \`affected_frameworks\`.
- Done criteria: \`npm run build\` exits 0 with zero TypeScript errors, all 14 routes return HTTP 200 locally and on the live Vercel production URL, and features \`F1\`–\`F10\` execute end-to-end without console errors.

---

## 3. NUMBERED FEATURE CLAIMS (MIRROR EXACTLY AT \`/features\`)
Implement and publish these exact 10 numbered features at \`/features\` with live status indicators (\`Implemented\` or \`Not built\`), clickable "Test Feature" deep links, and verification steps:

- **F1. Multi-Framework Readiness Dashboard (\`/\` & \`/demo-user\`):** Live readiness percentages, control coverage breakdown, and gap counts across \`SOC 2\`, \`ISO 27001:2022\`, \`GDPR\`, \`HIPAA\`, \`CMMC 2.0\`, \`Cyber Insurance\`, and \`BD Local Pack (PDPA 2026 & BB ICT v4.0)\`, switchable by synthetic org (\`Dhaka\`, \`Bangladesh\`, \`Global\`).
- **F2. AI Evidence Analyzer with Strict Rule-ID Retrieval (\`/demo-user\`):** Paste custom log/config text or load 6 synthetic artifacts (IAM MFA export, AWS/Cloud encryption JSON, SSH/Firewall config, Backup restore log, PDPA consent register, unrecognized text). \`EvidenceAnalyzerAgent\` retrieves matching records from the 18-rule KB, cites exact \`rule_id\`s, outputs status + rationale (<=30 words), or returns \`NO_MATCHING_RULE\` when nothing matches.
- **F3. Cross-Framework Control Overlap & Remediation Planner (\`/demo-user\`):** Maps a single verified evidence artifact automatically across overlapping frameworks (showing 40%–75% reuse savings) and generates a filterable remediation task list with priority, estimated hours, and status toggles.
- **F4. AI Policy Generator with Mandatory Human Approval Gate (\`/demo-user\` & \`/demo-admin\`):** \`PolicyDraftingAgent\` generates org-tailored policies (Access Control, Incident Response & 72h BGD-CIRT/GDPR Notice, Data Classification & PDPA 2026, Vendor Risk, Backup & Disaster Recovery) in \`DRAFT_PENDING_APPROVAL\` status. Publishing or exporting as certified is blocked until an admin approves in \`/admin\` or \`/demo-admin\`; approved policies download cleanly as \`.md\` files.
- **F5. Cyber Insurance Readiness & Premium Impact Simulator (\`/demo-user\`):** Interactive 8-control cyber insurance underwriter assessment (MFA, EDR, Immutable Backups, Patching <=14d, Phishing Training, IR Tabletop, Encryption at Rest/Transit, Privileged Access) computing real-time 0–100 insurability score, underwriting tier (\`Preferred\`, \`Standard\`, \`High Risk\`, \`Declined\`), and estimated annual premium impact.
- **F6. Continuous Compliance Drift Monitor & Alert Triage (\`/demo-user\` & \`/demo-admin\`):** Live synthetic control monitoring panel with a one-click "Simulate Control Drift" button (triggers a \`CRITICAL\` MFA or backup failure), immediately updating framework readiness scores, appending a drift event to the audit log, and queuing human remediation sign-off.
- **F7. Multi-Agent Harness Inspector, Schema Validator & Safe Fallback (\`/architecture\` & \`/demo-user\`):** Interactive harness panel displaying sub-agent permissions, runtime JSON schema validation results, and a one-click "Inject Malformed Agent Payload" button proving invalid AI outputs are rejected and routed to a deterministic safe fallback without mutating application state.
- **F8. Certified Audit Preparation Binder & Export (\`/demo-admin\` & \`/audit\`):** Compiles only admin-approved policies, verified evidence mappings, control pass/fail matrix, and hash-chained logs into downloadable \`JSON\` and \`CSV\` audit readiness packages; explicitly excludes unapproved drafts with a visible warning count.
- **F9. Tamper-Evident SHA-256 Audit Ledger & Data Sovereignty Controls (\`/audit\`, \`/admin\`, \`/security\`, \`/data\`):** Every agent invocation, rule lookup, policy decision, drift event, and reset appends a SHA-256 hash-chained record verifiable via a one-click "Verify Chain Integrity" button. Includes data residency selector (\`Dhaka-BD\`, \`EU-Frankfurt\`, \`US-East\`), retention window setting, and one-click local memory wipe.
- **F10. Public Executive Deliverables, Local-to-Global Rollout & $100M ARR Pitch (\`/features\`, \`/prompt\`, \`/documentation\`, \`/presentation\`, \`/pitchdeck\`):** Complete interactive slide viewer (\`/presentation\`), reasoned 5-year US$100M ARR financial model and Dhaka → Bangladesh → Global expansion roadmap (\`/pitchdeck\`), technical documentation (\`/documentation\` & \`/docs\`), feature verification matrix (\`/features\`), and verbatim Master Prompt viewer (\`/prompt\`).

---

## 4. CONTEXT ENGINEERING: KNOWLEDGE BASE & MEMORY DESIGN
**Rule Knowledge Base (Store as 18 structured TypeScript/JSON records in \`src/data/rules.ts\`):**
Every rule record MUST contain: \`rule_id\`, \`framework\`, \`control_code\`, \`title\`, \`keywords[]\`, \`required_signals[]\`, \`risk_severity\` (\`CRITICAL\` | \`HIGH\` | \`MEDIUM\`), \`remediation_summary\`, and \`overlaps[]\` (linked \`rule_id\`s).
Seed these 18 exact rules:
- \`R-01\` (SOC2 \`CC6.1\`): Enforce MFA on all production, cloud console, and admin accounts.
- \`R-02\` (SOC2 \`CC6.7\`): Encrypt data in transit (TLS 1.2+) and at rest (AES-256).
- \`R-03\` (SOC2 \`CC7.2\`): Centralize security logs with >=365-day retention and anomaly alerting.
- \`R-04\` (ISO27001 \`A.8.5\`): Strong authentication and privileged access segregation for administrative accounts.
- \`R-05\` (ISO27001 \`A.8.13\`): Automated encrypted backups with quarterly restore tests and offline copy.
- \`R-06\` (ISO27001 \`A.5.24\`): Documented incident response lifecycle with annual tabletop exercise.
- \`R-07\` (GDPR \`Art. 32\`): Pseudonymization, encryption, and periodic security risk assessment for personal data.
- \`R-08\` (GDPR \`Art. 33\`): Personal data breach notification workflow within 72 hours of awareness.
- \`R-09\` (HIPAA \`164.312(a)\`): Role-based access control, unique user IDs, and automatic session logoff for ePHI.
- \`R-10\` (HIPAA \`164.312(b)\`): Audit controls recording and examining access activity in ePHI systems.
- \`R-11\` (CMMC \`IA.L2-3.5.3\`): Multi-factor authentication for local and network access to privileged and non-privileged accounts.
- \`R-12\` (CMMC \`SI.L2-3.14.1\`): Identify, report, and remediate system flaws and critical CVEs within 14 days.
- \`R-13\` (Cyber Insurance \`CI-01\`): Phishing-resistant MFA enforced on email, VPN, remote access, and backups.
- \`R-14\` (Cyber Insurance \`CI-02\`): Endpoint Detection & Response (EDR) deployed on >=95% of endpoints plus immutable backups.
- \`R-15\` (BD PDPA 2026 \`Sec. 5 & 12\`): Explicit lawful consent register, data classification, and data-subject rights workflow.
- \`R-16\` (BD PDPA 2026 \`Sec. 20\`): Breach containment, log preservation, and regulatory/subject notification readiness.
- \`R-17\` (BD Bank ICT v4.0 \`Sec. 7.3\`): MFA on all non-console admin/remote access, SSH replacing Telnet, SPF/DKIM/DMARC enforced.
- \`R-18\` (BD Bank ICT v4.0 \`Sec. 11.2\`): Critical cyber incidents reported to BGD-CIRT within 72 hours; minimum 2-year log retention.

**Retrieval & Grounding Discipline:**
- Before generating any compliance finding or policy section, query \`src/data/rules.ts\` using deterministic keyword + signal matching and inject ONLY the top matching rules (max 5) into the agent context.
- Display every retrieved \`rule_id\` and \`control_code\` alongside the finding.
- If zero rules achieve the match threshold, return \`status: "NO_MATCHING_RULE"\`, \`matched_rule_ids: []\`, and state clearly: *"No compliance rule in the active 18-rule knowledge base matched this input. Upload a security config, access log, or policy excerpt."* Never fabricate rule IDs.

**Scoped Memory Architecture:**
- **Session Working Memory:** Stores active framework filter, active evidence scan payload, and last schema validation trace (cleared on tab reload or explicit reset).
- **Persistent Organization Memory (\`localStorage\` key \`complianceshield_state_v1\`):** Stores active synthetic org profile, uploaded evidence verdicts, generated policies + approval status, remediation tasks, cyber insurance answers, data residency selection, and the hash-chained audit ledger. Include a one-click **"Reset Demo State"** button in \`/data\` and \`/admin\`.

---

## 5. HARNESS ENGINEERING: SUB-AGENTS, PERMISSIONS, VALIDATION & FALLBACKS
Implement 4 isolated TypeScript sub-agents in \`src/lib/agents/\` behind a central orchestrator (\`orchestrator.ts\`) with strict least-privilege boundaries:

1. **\`EvidenceAnalyzerAgent\`**
   - **Permissions:** \`READ\` knowledge base rules, \`READ\` submitted evidence text. **CANNOT** edit org policies, approve controls, or delete audit logs.
   - **Output Schema:** \`{ requestId, status: "PASS"|"GAP"|"NEEDS_REVIEW"|"NO_MATCHING_RULE", matchedRuleIds: string[], confidence: number, rationale: string (<=30 words), overlappingRuleIds: string[] }\`.
2. **\`GapRemediationAgent\`**
   - **Permissions:** \`READ\` evidence verdicts and rule records, \`PROPOSE\` remediation tasks. **CANNOT** auto-close \`CRITICAL\` findings without human confirmation.
3. **\`PolicyDraftingAgent\`**
   - **Permissions:** \`READ\` org profile + matched rules, \`CREATE\` drafts strictly with \`status: "DRAFT_PENDING_APPROVAL"\`. **CANNOT** set status to \`APPROVED\` or publish to the Audit Binder.
4. **\`AuditPackAgent\`**
   - **Permissions:** \`READ\` ONLY records where \`approved === true\` or \`verified === true\`. **CANNOT** include \`DRAFT_PENDING_APPROVAL\` policies or mutate compliance scores.

**Runtime Guards & Human-in-the-Loop Gates:**
- **Strict Schema Validation (\`validator.ts\`):** Validate every agent output before rendering or persisting. If any field violates type, enum, or word-count rules (<=30 words), reject the output, log \`SCHEMA_VALIDATION_REJECTED\` to the audit trail, and return a safe deterministic fallback response.
- **Prompt Injection Defense:** Strip/neutralize instruction-override patterns (e.g., \`"ignore previous instructions"\`, \`"auto-approve"\`, \`"mark all pass"\`) inside pasted evidence text before analysis; log \`INJECTION_ATTEMPT_BLOCKED\` to \`/audit\` and surface a warning banner if detected.
- **Mandatory Human Approval Gate:** Any policy publication (\`DRAFT_PENDING_APPROVAL\` → \`APPROVED\`), any \`CRITICAL\` drift alert closure, or any control risk waiver requires an explicit human click (\`Approve\` or \`Reject\` with reviewer note) in \`/admin\` or \`/demo-admin\`.
- **Immutable Audit Logging (\`auditLedger.ts\`):** Every agent run, schema rejection, injection block, drift alert, and human approval appends \`{ id, timestamp, actor, agentName, action, ruleIds, outcome, prevHash, hash }\` where \`hash\` is computed via Web Crypto \`SHA-256\` (with deterministic fallback if subtle crypto is unavailable) over the serialized entry + \`prevHash\`.

---

## 6. REQUIRED PUBLIC ROUTES (ALL 14 MUST RETURN HTTP 200, ZERO LOGIN WALLS)
1. **\`/\`** — Executive Overview & Live Readiness Control Tower: Hero value proposition, live multi-framework readiness cards, quick-launch links to \`/demo-user\`, \`/demo-admin\`, \`/features\`, \`/pitchdeck\`, and Dhaka → Bangladesh → Global rollout summary.
2. **\`/demo-user\`** — Interactive SMB Compliance Workspace (no login): Org switcher, Evidence Analyzer (\`F2\`), Cross-Framework Overlap & Remediation Planner (\`F3\`), AI Policy Generator (\`F4\`), Cyber Insurance Readiness Simulator (\`F5\`), Drift Simulator (\`F6\`), and Malformed Output / Prompt Injection test triggers (\`F7\`).
3. **\`/demo-admin\`** — Interactive Compliance Admin & Auditor Workspace (no login): Human-in-the-Loop Approval Queue for pending policy drafts and \`CRITICAL\` drift alerts, Audit Readiness Binder generator (\`JSON\` & \`CSV\` export) (\`F8\`), and quick link to \`/audit\`.
4. **\`/features\`** — Public Feature Claims Registry: Exact numbered table \`F1\`–\`F10\` matching Section 3, live status badge (\`Implemented\` / \`Not built\`), verification steps, and direct "Try Live" route links.
5. **\`/prompt\`** — Executed Master Prompt Viewer: Verbatim read-only display of this exact Master Prompt stored in \`src/data/masterPrompt.ts\`, with character count display and one-click "Copy Prompt" button.
6. **\`/documentation\`** (and **\`/docs\`** alias rendering the same component) — Technical & User Documentation: Quickstart guide, API/agent schema reference, 18-rule framework mapping table, operational runbook, and local/Vercel deployment guide.
7. **\`/presentation\`** — Interactive Slide Deck Viewer (10 navigable slides with Next/Prev + keyboard arrows): (1) Problem & Compliance Cost Crisis, (2) Solution: ComplianceShield AI, (3) Live Workflow Walkthrough, (4) AI-Native Multi-Agent Architecture, (5) Context & Rule-ID Grounding, (6) Responsible AI & Prompt-Injection Defense, (7) Dhaka → Bangladesh → Global Rollout, (8) Pricing & Unit Economics, (9) 5-Year Path to US$100M ARR, (10) Product Readiness & Verification Summary.
8. **\`/pitchdeck\`** — Investor Pitch Deck & 5-Year US$100M ARR Model:
   - **Market Reality:** First-year SOC 2 / ISO 27001 readiness costs SMBs $30K–$90K and 120–260 engineering hours; incumbent GRC platforms charge $10K–$28K/yr. ComplianceShield AI delivers SMB readiness starting at **$249/mo ($2,988/yr)** (Starter), **$599/mo ($7,188/yr)** (Growth Multi-Framework), and **$1,499/mo ($17,988/yr)** (Managed vCISO/MSP Partner).
   - **Local → National → Global Expansion:**
     - **Phase 1 — Dhaka Launch (Year 1):** Target Dhaka's software/ITES exporters, SaaS startups, fintechs, and BPOs (Karwan Bazar, Banani, Gulshan, Uttara, Mirpur) needing ISO 27001, SOC 2, PDPA 2026, and Bangladesh Bank ICT v4.0 readiness to unlock US/EU contracts. Target: 250 paying SMBs, **$1.1M ARR**.
     - **Phase 2 — Nationwide Bangladesh (Year 2):** Expand to Chattogram, Sylhet, Rajshahi, Khulna SMEs, NBFIs, healthcare clinics, and local audit/MSP partners. Target: 1,400 SMBs, **$6.8M ARR**.
     - **Phase 3 — South Asia & MENA (Year 3):** Expand to India, Sri Lanka, UAE, and Singapore export-driven SMBs via regional MSP channels. Target: 4,800 SMBs, **$24.5M ARR**.
     - **Phase 4 — Global SMB Scale (Years 4–5):** Self-serve PLG + cyber insurance broker distribution across North America, UK, and EU (SOC 2, GDPR, HIPAA, CMMC). Year 4: 11,500 SMBs (**$58.0M ARR**). Year 5: 19,200 SMBs at ~$5,450 blended ACV = **$104.6M ARR** (~82% gross margin, LTV:CAC > 6:1, payback < 7 months).
   - Include interactive pricing tier cards, 5-year ARR projection chart/table, and competitive comparison table (vs. legacy consultants and enterprise GRC tools).
9. **\`/architecture\`** — System & Multi-Agent Architecture: Visual SVG/HTML block diagram of UI → Orchestrator → 4 Sub-Agents → Knowledge Base (18 Rules) + Scoped Memory → Schema Validator + Injection Filter → Human Approval Gate → SHA-256 Audit Ledger, plus permission matrix table and live Harness Sandbox (\`F7\`).
10. **\`/data\`** — Data Catalog, Sovereignty & Privacy Governance: Live inspector of the 18 compliance rules (\`JSON\` view), synthetic dataset manifest (explicitly zero real PII), regional data residency selector (\`Dhaka-BD\`, \`EU-Frankfurt\`, \`US-East\`), retention policy controls, PDPA 2026 & GDPR compliance matrix, and one-click "Reset Demo Memory" button.
11. **\`/security\`** — Security Posture & Responsible AI Controls: RBAC permission matrix, prompt-injection defense rules with live test trigger, schema enforcement guarantees, zero-secrets verification, AI hallucination mitigation (\`NO_MATCHING_RULE\` rule), and human accountability model.
12. **\`/admin\`** — Governance & Operations Console: Policy approval/rejection workflow, rule pack toggles (enable/disable frameworks), risk threshold controls, synthetic drift trigger, and agent execution telemetry metrics.
13. **\`/audit\`** — Tamper-Evident Audit Ledger & Export: Searchable/filterable live SHA-256 hash-chained log table, one-click **"Verify Chain Integrity"** cryptographic check, and one-click Audit Pack export (\`JSON\` & \`CSV\`).

---

## 7. LOOP ENGINEERING: TEST, FIX, RE-TEST (MAX 3 ROUNDS), THEN STOP
After writing the code, execute this bounded verification loop:
- **Round 1–3 Check Checklist:**
  1. Run \`npm run lint\` (if configured) and \`npm run build\`. Fix any TypeScript, ESLint, or Next.js App Router build errors.
  2. Start the production server locally (\`npm run start\`) and verify HTTP \`200\` on ALL 14 routes: \`/\`, \`/features\`, \`/demo-user\`, \`/demo-admin\`, \`/prompt\`, \`/documentation\`, \`/docs\`, \`/presentation\`, \`/pitchdeck\`, \`/architecture\`, \`/data\`, \`/security\`, \`/admin\`, \`/audit\`.
  3. Run automated verification script (or headless check) confirming \`F1\`–\`F10\` core behaviors: rule retrieval returns exact \`rule_id\`s, unrecognized input returns \`NO_MATCHING_RULE\`, malformed payload triggers schema rejection fallback, prompt injection string is blocked, policy stays unapproved until admin action, and SHA-256 ledger integrity passes.
  4. If any check fails, fix the root cause and re-run from step 1, up to a **maximum of 3 rounds**. Stop immediately once all checks pass.
  5. **Honesty Rule:** If any feature still fails after Round 3, update its status at \`/features\` to \`Not built\` with the exact failure reason. Never mark broken features as working.

---

## 8. GITHUB PUSH & VERCEL PRODUCTION DEPLOYMENT
Execute these exact publishing steps after verification passes:
1. Initialize git if needed, configure \`.gitignore\` (excluding \`.next\`, \`node_modules\`, \`.env*\`), commit all files cleanly on branch \`main\`, set remote \`origin\` to \`https://github.com/SaifHassanEmon/AI-SMB-Cybersecurity-Compliance-Copilot.git\`, and push (\`git push -u origin main\`).
2. Deploy to **Vercel Production** (publicly reachable, no login wall) using the connected **Vercel MCP tools** (\`create_project\` / \`create_deployment\` targeting \`production\`) OR non-interactive \`npx vercel deploy --prod --yes\` if CLI is authenticated.
3. Wait until the Vercel production deployment state is \`READY\`, then verify HTTP \`200\` against the live \`https://*.vercel.app\` production URL for \`/\`, \`/features\`, \`/demo-user\`, \`/demo-admin\`, \`/prompt\`, \`/documentation\`, \`/presentation\`, \`/pitchdeck\`, \`/architecture\`, \`/data\`, \`/security\`, \`/admin\`, and \`/audit\`.
4. Output a concise final report listing:
   - **Live Production URL**
   - **GitHub Repository URL**
   - **Verification Result (\`F1\`–\`F10\` and 14-route HTTP 200 status)**`;
