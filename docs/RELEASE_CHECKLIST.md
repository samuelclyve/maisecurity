# Public release checklist

This checklist is for maintainers. The first public release must not be represented as widely adopted, audited or independently verified.

- [ ] Review `git status`, `git diff --cached` and **all** staged files.
- [ ] Confirm the public repository contains no source from internal deployments, private registries, infrastructure, customer data, credentials or local machine paths.
- [ ] Run `npm test`, `npm run check` and `node scripts/publication-check.mjs`.
- [ ] Review the entire commit history for secrets (initial commit is preferable to copying private history).
- [ ] Confirm rights to publish every included document and code file; retain attribution.
- [ ] Confirm `NOTICE`, `LICENSE`, `SECURITY.md` and `CONTRIBUTING.md` are present.
- [ ] Verify linked standards against official sources; do not claim certification or current upstream versions without checking.
- [ ] Enable GitHub private vulnerability reporting and automated security features where available.
- [ ] Configure branch protection and least-privilege CI permissions if the repository grows.
- [ ] Publish only **tested** features, document limitations and avoid invented impact metrics.
- [ ] For Anthropic applications, report personal project involvement and external adoption truthfully; a new repository does not inherit another project's downloads, dependencies, commits or OpenSSF criticality.
