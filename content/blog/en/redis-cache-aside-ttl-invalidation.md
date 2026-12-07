---
title: "Redis: Cache-Aside, TTL, and Cache Invalidation"
excerpt: "Understand cache hits and misses and define how the application handles stale data."
date: "2026-12-07"
category: "Database · Redis"
---

> A technical overview compiled from the references linked in this article.

Cache helps when expensive reads repeat. First define acceptable staleness and the authoritative database.

## Follow the cache-aside flow

The application checks Redis, reads the database on a miss, and caches the result for later requests. [Redis’s guide](https://redis.io/docs/latest/develop/use-cases/cache-aside/) describes the pattern and consistency trade-offs.

These demo commands store a value for 90 seconds:

```text
SET demo:task:42 '{"id":42,"status":"open"}' EX 90
GET demo:task:42
TTL demo:task:42
DEL demo:task:42
```

The `EX` option on [SET](https://redis.io/docs/latest/commands/set/) attaches expiration when the value is written. Use a disposable demo key, not production records.

## TTL is not immediate consistency

Database changes can leave cached values stale. Define invalidation after successful writes, retry behavior, and concurrency handling. A TTL alone does not synchronize both systems instantly.

Measure hit rate, latency, and database fallback. Test empty cache, expiration, Redis outages, and simultaneous misses. Correct behavior must not depend on a warm cache.

## References

- [Redis — Cache-Aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
- [Redis — SET](https://redis.io/docs/latest/commands/set/)
