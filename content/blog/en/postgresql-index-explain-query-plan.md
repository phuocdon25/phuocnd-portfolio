---
title: "PostgreSQL: Indexes and Reading Query Plans with EXPLAIN"
excerpt: "Use measurements to optimize queries and distinguish planner estimates from actual execution."
date: "2026-12-07"
category: "Database · PostgreSQL"
---

> A technical overview compiled from the references linked in this article.

When an API slows down, first identify the query, filters, ordering, and actual data volume rather than indexing every column.

## Inspect the plan

This example assumes a `tasks` table with the referenced columns:

```sql
EXPLAIN
SELECT id, title
FROM tasks
WHERE status = 'open'
ORDER BY id DESC
LIMIT 20;
```

Look at scans, estimated row counts, and sorting. Planner cost is not elapsed time in milliseconds. `EXPLAIN ANALYZE` executes the statement, so choose an appropriate environment and query. Read [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).

## Account for index costs

Indexes can accelerate lookups but consume storage and require maintenance during writes. A sequential scan may still be the right plan for a small table or a query returning many rows. See the [index introduction](https://www.postgresql.org/docs/current/indexes-intro.html).

Capture a baseline, test on representative data, compare plans, and measure again. Also examine insert/update impact before production changes. The goal is a better workload, not an index scan for every query.

## References

- [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL — Introduction to Indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
