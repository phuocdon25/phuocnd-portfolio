---
title: "React 19: Actions, Form State, and Optimistic UI"
excerpt: "A practical overview of React 19 APIs for forms, mutations, and responsive user interfaces."
date: "2024-09-26"
updated: "2026-12-07"
category: "React"
---

> A technical overview compiled from the references linked in this article.

This overview covers APIs introduced in React 19, which has a stable release. It is not a changelog for every later React version. Start with the [React 19 announcement](https://react.dev/blog/2024/12/05/react-19).

## Match the API to the problem

| Problem | API to explore |
| --- | --- |
| Form results and pending state | `useActionState` |
| Temporary feedback before a server response | `useOptimistic` |
| A submit button that reads its parent form status | `useFormStatus` from `react-dom` |

Actions help organize asynchronous updates. They do not create a backend or replace application validation and authorization.

## Design the form states first

For a profile form, define idle, pending, validation-error, and success states. `useActionState` accepts an action and initial state, returning the current state, a dispatcher, and pending status. The dispatcher can be passed to a form’s `action` prop. See the [API reference](https://react.dev/reference/react/useActionState).

## Give optimistic updates a recovery path

Immediate feedback should have a rollback or reconciliation plan when saving fails. A pending message is not proof that a write succeeded. Before polishing animations, exercise repeated submission, slow connections, and server errors.

## References

- [React Team — React 19 stable](https://react.dev/blog/2024/12/05/react-19)
- [React — useActionState](https://react.dev/reference/react/useActionState)
