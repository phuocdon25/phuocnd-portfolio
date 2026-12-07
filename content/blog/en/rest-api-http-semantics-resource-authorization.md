---
title: "REST APIs: HTTP Semantics and Resource Authorization"
excerpt: "Design usable responses, understand idempotency, and authorize access to individual resources."
date: "2026-12-07"
category: "Backend · API Design"
---

> A technical overview compiled from the references linked in this article.

API contracts should describe resources and observable behavior, helping clients distinguish successful results, input problems, and access failures.

## Respect HTTP semantics

[RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) defines idempotency by the intended server-side effect of repeating a request, not by identical responses. PUT, DELETE, and safe methods are idempotent under those semantics.

| Outcome | Common status |
| --- | --- |
| Successful result | 200 |
| New resource created | 201 |
| Success without response content | 204 |
| Valid authentication credentials are missing | 401 |
| Operation refused | 403 |

Do not attach a JSON body to a 204 response. Define retry behavior for mutations rather than assuming repeated POST requests are automatically safe.

## Authorize the specific resource

Authentication alone does not grant access to `/tasks/42`. The server must check permission for that task. OWASP documents this risk as [Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/).

Test both an allowed and a forbidden resource using the same account, asserting that protected data remains inaccessible rather than checking only the happy-path status.

## References

- [IETF — RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [OWASP — Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
