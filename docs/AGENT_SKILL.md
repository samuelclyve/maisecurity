# Using MaiSecurity as an Agent Skill

MaiSecurity includes a portable [Agent Skills](https://agentskills.io/specification) directory at [`skills/maisecurity-review/SKILL.md`](../skills/maisecurity-review/SKILL.md).

This integration is **instruction-based**: it guides an AI coding agent through scoped security review and evidence collection. It does **not** install scanners, grant additional tool permissions, execute exploits, or certify an application.

## How to try it

1. Clone MaiSecurity and open the repository in your agent-compatible coding workspace.
2. Add the `skills/maisecurity-review` folder to the skill search path recognized by **your own agent tool**. Consult that tool's documentation; install and discovery locations differ by product/version.
3. Ask the agent to plan a read-only security review of an authorized project using MaiSecurity, with a concrete scope, stack, and no production testing.
4. Confirm that the plan identifies applicable modules, separates verified evidence from pending runtime checks, and does not access or disclose credentials.

For a tool-independent demo, run:

```bash
node bin/maisecurity.mjs plan --stack web,api,ai,mcp
```

The `SKILL.md` metadata uses the portable Agent Skills format. Compatibility with a specific product is **not certified or automatically tested**; validate in the particular version of Claude Code, Codex, or other supporting agent before relying on it.

## Safe test prompt

> In AUDIT_ONLY mode, use the MaiSecurity methodology to create a scoped plan for reviewing my local demo application (web + API + AI agent + MCP). Do not run scanners or network probes, do not change any files or deploy anything, and do not claim a check passed without concrete evidence. Show assumptions, unknowns, and any needed runtime tests.

## How to contribute

Create synthetic test cases, improve the skill's safety/clarity, or add documented compatibility evidence for agent tools. Do not submit private prompts, tokens, application secrets or real customer information.
