---
title: "Eloquent: Avoiding N+1 Queries and Choosing Pagination"
excerpt: "Recognize relationship loading in loops and choose deliberate eager loading and pagination strategies."
date: "2026-12-07"
category: "Backend · Laravel"
---

> A technical overview compiled from the references linked in this article.

A task-list API may issue additional queries when its serializer reads each task’s assignee. The response can look correct while query count grows with the result set.

## Load relationships deliberately

Laravel 12 supports eager loading through `with()`. This fragment assumes an imported `Task` model with an `assignee` relationship:

```php
$tasks = Task::query()
    ->with('assignee')
    ->orderByDesc('id')
    ->paginate(20);
```

Nested relationships, accessors, and serialization can still trigger queries. Measure the endpoint instead of assuming an exact count. See [Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships).

## Choose the pagination contract

`paginate()` fits numbered pages and total counts. Cursor pagination targets next/previous navigation, requires a unique ordering column or unique combination, and does not support null ordering values. Read [Pagination](https://laravel.com/docs/12.x/pagination).

Exercise empty results, the last page, missing assignees, and larger datasets. Track query count, latency, and response size: eagerly loading everything can still produce an unnecessarily large payload.

## References

- [Laravel 12 — Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships)
- [Laravel 12 — Pagination](https://laravel.com/docs/12.x/pagination)
