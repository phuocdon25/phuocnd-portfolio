---
title: "JavaScript Algorithm Practice: Map, Set, and Result Checks"
excerpt: "Practice grouping data, handling duplicates, and choosing useful test cases for frontend interviews."
date: "2024-07-10"
updated: "2026-12-07"
category: "JavaScript"
---

> A technical overview compiled from the references linked in this article.

This is a technical practice guide, not a personal interview account. Start by explaining inputs, expected outputs, and edge cases.

## Group data with Map

A `Map` stores key-value pairs and preserves key insertion order. It works well for lookup tables and grouping. See the [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map).

```js
function groupByStatus(tasks) {
  const groups = new Map();
  for (const task of tasks) {
    const bucket = groups.get(task.status) ?? [];
    bucket.push(task.id);
    groups.set(task.status, bucket);
  }
  return groups;
}
```

The function creates new buckets without changing task objects. Decide how missing statuses should behave before using it in a product.

## Set does not deduplicate object contents

Different object references remain distinct even if their properties match. For deduplication by `id`, choose that comparison key explicitly rather than relying on `new Set(tasks)`. Read [MDN’s Set documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set).

Test empty input, repeated statuses, different statuses, and duplicate IDs. Assert the actual IDs in each returned group, not just its size. Discuss traversals and extra memory without assuming every implementation guarantees identical complexity.

## References

- [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN — Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
