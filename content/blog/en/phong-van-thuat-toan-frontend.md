---
title: "JavaScript Algorithm Practice: Map, Set, and Result Checks"
excerpt: "Practice grouping data, handling duplicates, and choosing useful test cases for frontend interviews."
date: "2024-07-10"
updated: "2026-12-07"
category: "JavaScript"
---

Grouping and deduplication appear in everyday interfaces: task columns, status summaries, and merged API pages. The useful skill is defining the expected result before choosing Map or Set.

Run these plain JavaScript examples in a browser console or modern Node. This is a practice exercise, not a personal interview account.

## 1. Define grouping behavior

Assume valid id and status fields. Return a Map from status to IDs, retaining first-seen group order and input order within each group. Repeated IDs remain in this operation; deduplication is separate.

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
```js
const tasks = [
  { id: 'a', status: 'todo' },
  { id: 'b', status: 'done' },
  { id: 'c', status: 'todo' },
];
console.log([...groupByStatus(tasks)]);
// [['todo', ['a', 'c']], ['done', ['b']]]
```

Task a creates todo, b creates done, and c appends to the existing todo bucket. The new bucket arrays are modified, but the input array and task objects are not.

That distinction is more useful than banning push regardless of which object it changes.

## 2. Explain the work performed

The loop visits each task once and uses Map lookups and writes. Extra storage grows with the output IDs and groups. It avoids rescanning the whole input for every possible status.

[MDN Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) documents insertion order and average sublinear access requirements; this is not an absolute constant-time promise for every engine operation.

## 3. Deduplicate by an explicit key

Two separately created objects with id a remain two Set entries because they have distinct references. To deduplicate by id, compare the ID itself. This version keeps the first occurrence:

```js
function uniqueById(tasks) {
  const seen = new Set();
  return tasks.filter(task => {
    if (seen.has(task.id)) return false;
    seen.add(task.id);
    return true;
  });
}
// uniqueById([{id: 'a', title: 'First'}, {id: 'a', title: 'Later'}])
// -> [{id: 'a', title: 'First'}]
```

If the latest record should win, this function has the wrong contract. Change the algorithm and specify output ordering deliberately rather than assuming all deduplication requirements are equivalent.

## 4. Assert values and boundaries

For empty input, expect no groups. For a/todo, b/done, c/todo, assert exactly todo → a,c and done → b. For duplicate a records with different titles, assert the first title remains. Numeric 1 and string '1' are distinct unless an earlier normalization step says otherwise.

Missing status requires a product decision: reject it or place it in a defined group. These functions assume valid records and do not implement API input parsing.

Check order and unchanged input as well as length. A result with two groups can still put every ID in the wrong place.

## 5. Reuse the reasoning process

Write a hand-worked example, specify duplicate and missing-value policies, choose a structure, and then test boundaries. Being able to explain why each record belongs in the result matters more than producing the shortest expression.

## References

- [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN — Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
