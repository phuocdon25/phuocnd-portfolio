---
title: "GitHub Actions: Quality Gates Before Deployment"
excerpt: "Organize lint, type checks, tests, and builds while separating pull-request checks from deployment authority."
date: "2026-12-07"
category: "DevOps · CI/CD"
---

> A technical overview compiled from the references linked in this article.

CI makes important checks reproducible in a clean environment. GitHub’s [Node.js tutorial](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs) covers checkout, runtime setup, dependency installation, and build/test steps.

## Match gates to the repository

These shell steps assume the project defines all corresponding scripts:

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Do not copy them blindly into a repository without `test` or `typecheck`. Establish real commands and meaningful assertions first.

## Separate checking from deploying

Untrusted pull requests should not receive production deployment privileges. Minimize `GITHUB_TOKEN` permissions and consider commit-SHA pinning for third-party actions with an update process. Follow the [secure-use reference](https://docs.github.com/en/actions/reference/security/secure-use).

Retain useful failure logs and artifacts without leaking secrets. After the gates pass, smoke-test the deployed environment: runtime configuration, databases, and networking can differ from CI.

## References

- [GitHub — Building and testing Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
- [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)
