---
title: "PostgreSQL: Indexes and Reading Query Plans with EXPLAIN"
excerpt: "Use measurements to optimize queries and distinguish planner estimates from actual execution."
date: "2026-12-07"
category: "Database · PostgreSQL"
updated: "2026-12-07"
---

An index is useful only in relation to a query. This experiment retrieves the newest 20 tasks in workspace 42 and compares the plan before and after adding a matching composite index.

Use a scratch PostgreSQL session. The temporary table exists only in that connection and does not modify application tables.

## 1. Prepare a predictable dataset

```sql
CREATE TEMP TABLE demo_tasks (
  id bigint PRIMARY KEY,
  workspace_id integer NOT NULL,
  title text NOT NULL
);
INSERT INTO demo_tasks
SELECT n, n % 1000, 'Task ' || n
FROM generate_series(1, 100000) AS n;
ANALYZE demo_tasks;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title FROM demo_tasks
WHERE workspace_id = 42 ORDER BY id DESC LIMIT 20;

CREATE INDEX demo_tasks_workspace_id_idx
ON demo_tasks (workspace_id, id DESC);
ANALYZE demo_tasks;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title FROM demo_tasks
WHERE workspace_id = 42 ORDER BY id DESC LIMIT 20;
```

Run everything in one connection. The remainder expression gives each workspace 100 tasks. For workspace 42, the first IDs should be 99042, 98042, and 97042, with 20 rows returned. Verify that result before interpreting performance.

The uniform distribution is deliberate teaching data. Real tenant sizes may be heavily skewed, so do not extrapolate a timing from this sample.

## 2. Read the plan as evidence

Find the scan, filtering, and any separate Sort node. Before the new index, the planner may use the primary key and filter, or scan and sort. Afterwards, inspect whether Index Cond includes workspace_id and whether the ordering helps stop after 20 rows.

No particular node name is guaranteed across machines and versions. [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) distinguishes planner cost from elapsed milliseconds and explains that EXPLAIN ANALYZE executes the statement.

## 3. Connect column order to the query

The example first narrows to one workspace, then needs descending IDs. `(workspace_id, id DESC)` is designed around that access pattern. It is not automatically the best index for title search or a global list ordered only by id.

Add `AND id < 80042` to explore a later keyset page. Verify every returned row matches that condition rather than treating the appearance of Index Scan as proof of correctness.

## 4. Compare your own measurements

Record actual rows, loops, buffer activity, and execution time before and after. Repeat the query to observe warm-cache effects. Investigate statistics when row estimates differ greatly from actual results.

This article intentionally supplies no invented timing or guaranteed speedup. Hardware, distribution, configuration, and cache state all affect the result.

## 5. Account for index costs

Small tables or queries returning most rows can reasonably use sequential scans. Indexes also consume storage and add write work. Evaluate query frequency and deployment constraints before creating a production index.

Closing the session removes the temporary table. Do not try EXPLAIN ANALYZE on a production UPDATE or DELETE merely to inspect its plan: it executes the write.

## References

- [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL — Introduction to Indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
