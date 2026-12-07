---
title: "Laravel: Form Requests, Validation, and Authorization"
excerpt: "Separate input rules from controllers and distinguish validation from resource authorization."
date: "2026-12-07"
category: "Backend · Laravel"
---

> A technical overview compiled from the references linked in this article.

A task-creation endpoint must check both input shape and permission to act within the workspace. Validation and authorization answer different questions.

## Put input rules in a Form Request

In Laravel 12, a Form Request encapsulates request validation and authorization. Controllers can access validated input with `validated()`. See [Validation](https://laravel.com/docs/12.x/validation).

Example `rules()` method:

```php
public function rules(): array
{
    return [
        'title' => ['required', 'string', 'max:160'],
        'priority' => ['required', 'in:low,normal,high'],
    ];
}
```

Accept specific input fields rather than treating the entire payload as writable. Keep server-controlled values under server control.

## Use authorization for resource access

An `exists` rule does not prove that the caller may use the referenced record. Policies and Gates provide authorization mechanisms; consult [Laravel Authorization](https://laravel.com/docs/12.x/authorization).

Test malformed payloads, authenticated callers outside the workspace, authorized success, and error responses the frontend can display. These are design suggestions for this example, not universal product rules.

## References

- [Laravel 12 — Validation](https://laravel.com/docs/12.x/validation)
- [Laravel 12 — Authorization](https://laravel.com/docs/12.x/authorization)
