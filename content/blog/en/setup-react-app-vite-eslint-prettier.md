---
title: "React + Vite: Setting Up TypeScript, ESLint, and Prettier"
excerpt: "Bootstrap a React application and separate linting, formatting, type checking, and production builds."
date: "2024-07-28"
updated: "2026-12-07"
category: "Developer Tooling"
---

> A technical overview compiled from the references linked in this article.

A maintainable setup has explicit verification commands. Vite’s React TypeScript template is a useful starting point for a client-side application. Check the current Node.js requirements in [Getting Started](https://vite.dev/guide/) first.

## Create the project

```bash
npm create vite@latest portfolio-demo -- --template react-ts
cd portfolio-demo
npm install
npm run dev
```

Templates change. Read the generated `package.json` instead of assuming every project has identical scripts or ESLint configuration.

## Separate formatting from linting

ESLint checks project rules; Prettier standardizes formatting. Install Prettier with an exact version and configure its scope using the [installation guide](https://prettier.io/docs/install).

```bash
npm install --save-dev --save-exact prettier
```

These are suggested scripts to add, not scripts guaranteed by the template:

```json
{
  "format": "prettier --write src",
  "format:check": "prettier --check src",
  "typecheck": "tsc -b --pretty false"
}
```

Run the project’s lint, formatting, type-check, and build commands before review. Then exercise the browser flow and inspect its console: compilation alone does not verify interaction.

## References

- [Vite — Getting Started](https://vite.dev/guide/)
- [Prettier — Install](https://prettier.io/docs/install)
