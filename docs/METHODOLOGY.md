# MaiSecurity audit methodology

## 1. Scope and authorization

Record who owns the target, which repository/environment is authorized, which actions are allowed, and which are excluded. Always begin in **AUDIT_ONLY**. No dynamic or destructive testing is implied by selecting a module.

## 2. Stack-driven module selection

Use the CLI to generate a non-executing review plan:

```sh
node bin/maisecurity.mjs plan --stack web,api,auth,ai,mcp
```

The plan is **advisory**, not an automatic technology detector. Use `node bin/maisecurity.mjs init --project demo --stack web,api,ai,mcp --out reports/demo.json` to create an unassessed report template without overwriting an existing file. `CORE` and `SUPPLY_CHAIN` establish default baseline; further modules must be justified by actual technology and risk. Dependencies are resolved without duplicate modules. `RED_TEAM` and `INCIDENT_RESPONSE` are never auto-selected; both require express authorization.

## 3. Evidence and status

Apply controls `C01-C21` and threats `A1-A8` contextually. `PASS` requires reliable, specific evidence; `FAIL` requires a reproducible observed gap and does not automatically imply exploitation. `NOT_APPLICABLE` requires a rationale. Use `RUNTIME_REQUIRED` and `MANUAL_REVIEW` when observation is insufficient. Report limitations openly.

Avoid storing credentials and personal data in reports. Prefer synthetic identifiers, redacted snippets, and references to non-sensitive code locations.

## 4. Findings

Normalize one underlying cause as one finding, linked to relevant controls, attacks and CWE when supported. Separate suspicious heuristics from confirmed issues. Define severity, affected surface, steps to verify safely, remediation and retest. Use the JSON contract in `schemas/audit-result.schema.json`.

## 5. Release decision

P0 blockers, verified unmitigated P1 risks and valid exposed credentials normally block release. An unexecuted scan is not a PASS. Document unresolved tests and the release owner’s decision.

## 6. Change controls

Remediation occurs only after authorization and checkpoint. Verify one finding at a time, rerun relevant tests, then review again. Production, infrastructure, permissions, authentication, RLS and secrets need specific approval.

## 7. AI and MCP

In AI systems, verify authorization **outside the language model**: untrusted prompts, documents, RAG results, tool metadata and tool responses must not override privileged policy. Test tenant boundaries, least privilege, OAuth scope, token audience, tool revocation and logging using synthetic or explicitly authorized data.

For details: [AI/MCP control guide](../methodology/IA-MCP-SECURITY.md).

## Limitations

MaiSecurity is a method and data catalog. The included CLI makes review plans and validates report structure; it does **not** scan your application, verify runtime protections, perform penetration testing or certify security.
