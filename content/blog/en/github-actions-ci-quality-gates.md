---
title: "GitHub Actions: Quality Gates Before Deployment"
excerpt: "Organize lint, type checks, tests, and builds while separating pull-request checks from deployment authority."
date: "2026-12-07"
category: "DevOps · CI/CD"
updated: "2026-12-07"
---

A pull request can look correct while depending on a local file or a dependency missing from its lockfile. CI repeats checks in a fresh environment so those differences become visible before merge.

This example matches a Next.js portfolio using npm, TypeScript, and explicit Node test files. It is a workflow template, not an assertion that Actions or deployment has already been enabled for a reader's repository.

## 1. Give each gate a purpose

Lint enforces configured rules. Type checking checks relationships known to TypeScript. Tests compare concrete behavior with expectations. Build verifies production compilation. None replaces the others: a successful build cannot prove that search returns the right records.

Run the commands locally first. Adapt test paths to the actual repository instead of assuming an npm test script exists.

## 2. Add an inspectable job

Save this as `.github/workflows/quality.yml`. Action majors were checked against the [GitHub Node.js guide](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs) when this article was revised.

```yaml
name: Node quality checks
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  quality:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: '24'
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: node tests/blog.test.mjs
      - run: node tests/blog-examples.test.mjs
      - run: node tests/hobbies.test.mjs
      - run: npm run build
```

Separate steps expose the failing stage. npm ci relies on a committed lockfile consistent with package.json. The npm cache reuses downloaded data; it neither installs dependencies by itself nor proves tests ran.

Node 24 matches this example's TypeScript-backed test files. Choose the runtime required by your own project, and check action runner requirements before upgrading a self-hosted runner setup.

## 3. Prove that a gate can fail

On a disposable branch, introduce a small type mismatch and observe typecheck fail. Fix it, then temporarily break an assertion and observe the test step fail. Revert the trial changes and require the full pipeline to pass. Do not merge the intentionally broken examples.

This is more useful than a green workflow that never exercised a meaningful test.

## 4. Interpret failures by layer

An npm ci failure suggests the lockfile or runtime. CI-only test failures may expose timezone assumptions, case-sensitive paths, or machine-dependent fixtures. A font-download build failure may be an environment network problem; investigate rather than disabling the build step.

A green job does not itself prevent merging. Configure the repository's branch rules to require the intended status check when that is the team's policy.

## 5. Keep deployment authority separate

The example needs source-read access, not production secrets. Add deployment through a separately controlled job/environment. Do not use pull_request_target to run untrusted code merely to obtain secrets.

Major tags are readable but mutable. Repositories with stricter supply-chain requirements should use reviewed commit SHAs and an update process. Keep useful logs without dumping credentials, then smoke-test the deployed environment because runtime configuration differs from CI.

## References

- [GitHub — Building and testing Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
- [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)
