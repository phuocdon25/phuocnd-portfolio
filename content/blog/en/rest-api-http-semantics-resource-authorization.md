---
title: "REST APIs: HTTP Semantics and Resource Authorization"
excerpt: "Design usable responses, understand idempotency, and authorize access to individual resources."
date: "2026-12-07"
category: "Backend · API Design"
updated: "2026-12-07"
---

A useful API contract tells a client what succeeded, what to correct, and whether a request can safely be repeated. Resource-shaped URLs alone do not answer those questions.

This framework-independent example models tasks inside workspaces.

## 1. Name resources and define partial updates

```text
GET    /api/workspaces/7/tasks?status=open
POST   /api/workspaces/7/tasks
GET    /api/workspaces/7/tasks/42
PATCH  /api/workspaces/7/tasks/42
DELETE /api/workspaces/7/tasks/42
```

GET reads, POST creates in a collection, PATCH changes permitted fields, and DELETE removes the resource. Specify allowed fields, statuses, and timestamp formats.

A PATCH containing only `{"status":"done"}` should not silently reset title or assignee. If the product needs complete replacement through PUT, document that distinct contract.

## 2. Make responses actionable

In this example, creation returns 201 with the task and its Location. A bodyless successful delete returns 204. Missing valid credentials yields 401 with an appropriate challenge; insufficient permission yields 403 or a deliberate 404 concealment policy. Invalid field values return 422 with field errors.

[RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) defines HTTP semantics. Application error codes and their wording still need a consistent product contract.

## 3. Authorize the object, not just the session

For task 42 under workspace 7, verify both the caller's access and the task's membership in that workspace. Test changing the ID in the URL.

[OWASP BOLA](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/) describes this missing-object-check failure. Switching to UUIDs does not remove the authorization requirement.

## 4. Use a predictable error representation

```json
{
  "error": {
    "code": "TASK_TITLE_REQUIRED",
    "message": "A task title is required.",
    "fields": {"title": ["Enter a title."]},
    "requestId": "demo-request-42"
  }
}
```

This envelope is a proposed application format, not Laravel's default response. Keep an existing errors.title convention or introduce a deliberate adapter. Clients should use stable codes and fields rather than parsing translated prose.

A request ID helps correlate logs without exposing stack traces, SQL, or credentials to the client.

## 5. Reason about retries by their effects

A POST may commit successfully before its response is lost. Repeating it can create a duplicate task. An idempotency-key design needs key scope, expiry, and transactionally appropriate result storage; adding a header alone is insufficient.

Idempotence concerns the intended effect, not identical responses. A repeated DELETE can return 204 and then 404 while leaving the resource deleted.

## 6. Exercise the contract

Create users in two isolated workspaces. Have user A create a task, then have user B attempt GET, PATCH, and DELETE against it. Assert rejection and unchanged data. PATCH one field and verify other fields remain intact. Ensure the client does not parse JSON unconditionally after a 204 response.

## References

- [IETF — RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [OWASP — Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
