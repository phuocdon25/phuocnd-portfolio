---
title: "React State Management: Local State, Reducers, and Context"
excerpt: "Choose the right state scope and organize reducers, context, and derived values without unnecessary duplication."
date: "2024-08-02"
updated: "2026-12-07"
category: "React"
---

> A technical overview compiled from the references linked in this article.

Before adding a global store, identify which components actually need a value. A dialog used by one screen usually does not need application-wide state.

## Start with the state structure

Avoid redundant or contradictory values. If the application already holds `items` and `selectedId`, derive the selected item during rendering instead of keeping a second copy. This reduces synchronization work. See [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure).

```tsx
const [selectedId, setSelectedId] = useState<string | null>(null);
const selectedItem = items.find(item => item.id === selectedId) ?? null;
```

## Reducer and Context have different jobs

A reducer centralizes update rules for operations such as adding, editing, and deleting tasks. Context distributes values through a component tree. They can work together without being interchangeable. The [React guide](https://react.dev/learn/scaling-up-with-reducer-and-context) demonstrates this combination.

Before introducing a store, keep state close to its consumers, maintain one authoritative value, and calculate inexpensive derived values during rendering. For API data, decide who owns the cache and refresh policy before creating local copies.

## References

- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [React — Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
