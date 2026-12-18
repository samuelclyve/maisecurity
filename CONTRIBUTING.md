# Contributing to MaiSecurity

Contributions are welcome: documentation, improvements to the control/threat crosswalk, threat-model examples, reproducible tests, translations, and verification of linked standards.

1. Open an issue outlining the proposed change. Do not include private system information or exploit details against live targets.
2. Fork and create a topic branch. Keep changes scoped and explain affected control IDs (C01–C21) and threat IDs (A1–A8).
3. Run `npm test` and `npm run check` with Node.js 20+ before submitting a PR.
4. Include evidence for verification changes; avoid invented PASS statuses, version claims, download counts, or impact metrics.
5. Preserve attribution and existing MIT license notices. Do not paste proprietary standards, unlicensed content, or vendor credentials.
6. Security vulnerabilities must be reported privately following SECURITY.md.

Maintainers may request further revisions or decline changes that are untestable, unsafe, or inconsistent with the read-only default.
