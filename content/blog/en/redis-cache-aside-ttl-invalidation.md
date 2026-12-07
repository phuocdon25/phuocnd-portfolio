---
title: "Redis: Cache-Aside, TTL, and Cache Invalidation"
excerpt: "Understand cache hits and misses and define how the application handles stale data."
date: "2026-12-07"
category: "Database · Redis"
updated: "2026-12-07"
---

A frequently read task page is a useful cache example because reads may repeat between updates. The database remains authoritative; Redis stores a disposable copy. First decide how much staleness the screen can tolerate. Do not reuse the same policy blindly for balances or permission decisions.

## 1. Observe a small key lifecycle

Run these commands in a disposable Redis instance using redis-cli:

```text
SET demo:task:42 '{"id":42,"status":"open"}' EX 90
GET demo:task:42
TTL demo:task:42
DEL demo:task:42
GET demo:task:42
```

The first GET returns JSON. TTL returns the remaining seconds, not necessarily exactly 90. After DEL, GET returns nil. A hit has a cached value; a miss requires another source.

[SET](https://redis.io/docs/latest/commands/set/) supports attaching expiration to the write with EX. Separate SET and EXPIRE operations can leave an unbounded key if the process fails between them.

## 2. Follow the read and write paths

This is SDK-independent pseudocode:

```text
readTask(id):
  key = "task:v1:" + workspaceId + ":" + id
  try cached = cache.get(key)
  if cached exists: return decode(cached)
  task = database.findAuthorizedTask(workspaceId, id)
  if task exists:
    try cache.set(key, encode(task), ttl=90 seconds)
  return task

updateTask(id, input):
  updated = database.transaction(updateAuthorizedTask)
  try cache.delete(keyFor(updated))
  return updated
```

Include workspace scope in the key and enforce authorization before returning a cached value. Possession of a key is not an access-control check. A schema version makes later payload changes easier to isolate.

Here, cache-read failures fall back to the database, and failed cache population does not discard a successful database read. Bound cache timeouts and measure fallback volume so an outage does not silently overwhelm the primary.

## 3. Understand the invalidation race

Request A reads an old database value. Request B commits a new value and deletes the key. A then populates the cache with its old result. The stale entry is back even though B's deletion succeeded.

TTL and delete-after-write do not provide strong consistency. Choose a tolerable stale window, avoid caching correctness-critical data where appropriate, or design a version/event strategy for the actual workload. This walkthrough does not implement a race-free cache protocol.

## 4. Verify a complete lifecycle

Read with an empty key and compare the database result. Read again and compare the payload. Update the status, then check the agreed invalidation behavior. Let the key expire and confirm a subsequent read still succeeds. Interrupt the disposable Redis instance and verify bounded fallback rather than an indefinite hang.

Concurrent misses on a hot key can cause a stampede against the database. Monitor hit rate, latency, and query volume before choosing request coalescing or concurrency controls. Extending TTL merely shifts when expiration occurs; it does not eliminate the underlying concurrency problem.

## References

- [Redis — Cache-Aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
- [Redis — SET](https://redis.io/docs/latest/commands/set/)
