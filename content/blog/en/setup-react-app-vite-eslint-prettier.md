---
title: "React + Vite: Setting Up TypeScript, ESLint, and Prettier"
excerpt: "Bootstrap a React application and separate linting, formatting, type checking, and production builds."
date: "2024-07-28"
updated: "2026-12-07"
category: "Developer Tooling"
---

A new React project needs more than a working localhost page. Contributors should know how to install, validate, and build it without relying on one developer's machine.

This guide scaffolds a new Vite react-ts client app, retains the template's ESLint setup, and adds explicit formatting and type-check commands. It does not propose migrating an existing Next.js application.

## 1. Check the runtime and scaffold

Inspect node --version and npm --version. Follow the requirements in [Vite Getting Started](https://vite.dev/guide/) and resolve engine warnings before forcing an install.

```bash
npm create vite@latest portfolio-demo -- --template react-ts
cd portfolio-demo
npm install
npm install --save-dev --save-exact prettier
npm run dev -- --port 5178 --strictPort
```

Choose a free port; 5178 is illustrative. strictPort fails clearly on a conflict instead of occupying another project's port. Open the printed URL and edit App.tsx to confirm the browser updates.

Because scaffolding uses latest, inspect the generated package.json and ESLint configuration rather than assuming every template revision is identical. Commit the lockfile.

## 2. Give each tool a clear job

ESLint applies static rules, TypeScript checks types, Prettier formats, and the build generates deployment output. Run the template's lint command before replacing configuration. Avoid overwriting a flat config with an unrelated legacy .eslintrc.

Investigate formatter-rule conflicts against the integration guidance for the actual tools installed.

## 3. Extend, rather than replace, scripts

Merge these entries into the existing scripts object, retaining dev, build, lint, and preview:

```json
{
  "format": "prettier --write src",
  "format:check": "prettier --check src",
  "typecheck": "tsc -b --pretty false"
}
```

Create .prettierrc.json containing `{"singleQuote":true,"semi":true}`. If formatting beyond src, exclude generated directories through .prettierignore. Follow [Prettier's local installation guide](https://prettier.io/docs/install).

format modifies files; format:check reports differences without rewriting them. CI should expose those differences so intentional formatting changes can be committed.

## 4. Confirm the gates actually work

Temporarily add `const age: number = 'twenty';` in a checked source file and verify typecheck fails. Correct it before continuing:

```bash
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run preview -- --port 4178 --strictPort
```

## 5. Inspect the built app

Open preview, reload, inspect Console/Network, and exercise mobile layout, links, and assets. A dev-server success does not establish correct deployment asset paths.

Frontend environment values can be exposed in bundles. Never place database credentials or private API keys in VITE_ variables; keep privileged calls on a backend.

## 6. Make setup reproducible

Commit source, configuration, and the lockfile, excluding node_modules and dist. Document the runtime and commands. Try npm ci in a clean checkout: undisclosed manual steps mean the setup is not yet reproducible.

## References

- [Vite — Getting Started](https://vite.dev/guide/)
- [Prettier — Install](https://prettier.io/docs/install)
