# MaiSecurity

[![CI](https://github.com/samuelclyve/maisecurity/actions/workflows/ci.yml/badge.svg)](https://github.com/samuelclyve/maisecurity/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Live module planner](https://samuelclyve.github.io/maisecurity/) · [Portable Agent Skill](skills/maisecurity-review/SKILL.md) · [Português (Brasil)](docs/README.pt-BR.md) · [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**Evidence-first security review methodology for applications, AI agents and Model Context Protocol (MCP) systems.**

MaiSecurity is an open-source, modular **audit methodology and machine-readable control catalog**. It helps maintainers plan, document and evaluate security reviews without pretending that a static checklist proves a system is secure.

> **Current maturity: methodology preview.** This repository is **not** an autonomous vulnerability scanner, penetration-testing service, certification, or substitute for independent assessment. No external scanner is executed automatically.

## What's included

- 21 canonical security controls (`C01–C21`) and 8 threat scenarios (`A1–A8`).
- 18 context-sensitive modules for web, API, authentication, databases/RLS, supply chain, AI agents, MCP, and more.
- Structured JSON Schema for evidence-oriented audit reports.
- A **read-only by default** workflow (`AUDIT_ONLY`); intrusive testing and remediation require explicit authorization.
- Local CLI utilities to list modules, plan a review, create **unassessed audit report templates**, and validate basic report structure **without network access**.
- A portable [Agent Skill](skills/maisecurity-review/SKILL.md) for evidence-first, human-supervised security reviews.
- An interactive [static module planner](site/index.html) that runs locally in your browser without source uploads.
- Example fictional audit report and automated consistency tests.

## Quick start

Requires Node.js 20 or newer. No install script and no external runtime dependencies.

```bash
git clone https://github.com/samuelclyve/maisecurity.git
cd maisecurity
npm test
node bin/maisecurity.mjs modules
node bin/maisecurity.mjs plan --stack web,api,ai,mcp
node bin/maisecurity.mjs validate examples/audit-example.json
node bin/maisecurity.mjs init --project demo --stack web,api,ai,mcp --out reports/demo.json
```

This repository is an independent community edition maintained by Clyve.

## How an audit works

1. Define the target, owner authorization, environment, technology stack and exclusions.
2. Select applicable modules based on verified stack signals. `CORE` is always included; dependencies are resolved.
3. Review real source code and observable behavior. Run third-party scanners separately only with an approved scope and authorization.
4. Record each control/attack outcome as `PASS`, `FAIL`, `RUNTIME_REQUIRED`, `MANUAL_REVIEW` or `NOT_APPLICABLE`.
5. Require evidence for `PASS`; require an explanation for `NOT_APPLICABLE`. A regex hit is a *lead*, not a confirmed vulnerability.
6. Record findings with redacted evidence, severity, remediation proposal and reproducible verification.
7. Separate the audit from remediation; reassess after changes and make a release decision based on known evidence and limitations.

See [Methodology](docs/METHODOLOGY.md), [Agent Skill instructions](docs/AGENT_SKILL.md), [Roadmap](docs/ROADMAP.md), [Control catalog](methodology/controls.json), [Threat map](methodology/attacks.json), [AI/MCP guidance](methodology/IA-MCP-SECURITY.md), [Security policy](SECURITY.md) and [Standards & attribution](docs/STANDARDS.md).

## Boundaries and safety

- No credential access, network probing, autonomous scanning, automatic software installations, exploit execution, or automatic fixes.
- **Never** include tokens, passwords, private URLs, user data or raw secrets in an issue, PR or report.
- Source inspection and tests are not equivalent to dynamic security validation.
- Audits on systems you do not own require authorization; production testing requires separate permission and a safe test plan.
- This is **not an official OWASP, NIST, MITRE, OpenSSF, or MCP project**, and does not imply their endorsement.

## Attribution, licensing and contributions

MaiSecurity adapts a pre-existing internal security-review methodology into a standalone community project. The maintainer is responsible for ensuring that only original and properly licensed material is published. External standards and projects are **referenced by links**, not repackaged as official content. See [NOTICE](NOTICE), [Standards & references](docs/STANDARDS.md), [Contributing](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).

Licensed under the MIT License; see [LICENSE](LICENSE). Copyright 2026 MaiSecurity contributors.

## Project status

This is a small, new public-facing initiative. No claims of external contributors, package downloads, OpenSSF criticality score or confirmed ecosystem adoption are made. Those metrics must be measured independently if they become available.

**Maintainer:** Clyve. **Status:** initial community preview; scope and limitations documented above.
