---
title: "Eloquent: Avoiding N+1 Queries and Choosing Pagination"
excerpt: "Recognize relationship loading in loops and choose deliberate eager loading and pagination strategies."
date: "2026-12-07"
category: "Backend · Laravel"
updated: "2026-12-07"
---

A list can return correct JSON while issuing a separate user lookup for every task. This Laravel 12 walkthrough follows a Task → assignee relationship and explains where that hidden work comes from.

## 1. Count a small request first

Imagine three tasks without eager loading. One query retrieves the list, and reading assignee on each task may add three queries: 1 + N. This is an explanatory count, not a benchmark. paginate also performs a total-count query, and policies or accessors may issue additional SQL.

Inspect the whole request rather than assuming a fixed query count from one controller line.

## 2. Load the fields the response needs

```php
// Task model: user_id may be nullable.
public function assignee(): BelongsTo
{
    return $this->belongsTo(User::class, 'user_id');
}

// List query, scoped to an already-authorized workspace.
$tasks = $workspace->tasks()
    ->select(['id', 'workspace_id', 'user_id', 'title'])
    ->with('assignee:id,name')
    ->orderByDesc('id')
    ->paginate(20);

return $tasks->through(fn ($task) => [
    'id' => $task->id,
    'title' => $task->title,
    'assignee' => $task->assignee?->name,
]);
```

Import BelongsTo and User in the model. The example assumes an existing, authorized Workspace and a nullable user_id foreign key. Keep user_id in the task selection and id in the user selection so the relationship can be matched correctly.

Eager loading retrieves related assignees in a batch before serialization. The null-safe access leaves unassigned tasks valid, returning null for the UI to label appropriately.

## 3. Compare the same request

Use local SQL tooling or DB::listen to capture the query sequence before and after the change. Look for repeated user lookups becoming a grouped relationship query. Confirm the title and assignee values still match the seeded records.

A development policy using Model::preventLazyLoading() can reveal accidental relationship access earlier. Avoid publishing query logs that contain personal information.

## 4. Let navigation requirements choose pagination

Use paginate when the UI needs totals and numbered pages. simplePaginate removes the total-count requirement for previous/next navigation. cursorPaginate suits ordered traversal but changes the client contract to opaque cursors.

To try it here, replace paginate(20) with cursorPaginate(20), retaining the unique id ordering. Follow the links supplied by the paginator; do not invent page numbers. Reset the cursor whenever the workspace or other filters change.

## 5. Verify relationships and boundaries

Test an empty workspace, unassigned tasks, the last page, and several tasks assigned to the same person. If the response later reads assignee.department, measure that access too. Loading every relationship is not a universal fix: it can increase memory use and response size.

Consult [Laravel Pagination](https://laravel.com/docs/12.x/pagination) for restrictions around cursor ordering, including nullable columns. Compare several realistic page sizes before calling the endpoint optimized.

## References

- [Laravel 12 — Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships)
- [Laravel 12 — Pagination](https://laravel.com/docs/12.x/pagination)
