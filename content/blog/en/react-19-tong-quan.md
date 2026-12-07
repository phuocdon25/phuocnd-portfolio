---
title: "React 19: Actions, Form State, and Optimistic UI"
excerpt: "A practical overview of React 19 APIs for forms, mutations, and responsive user interfaces."
date: "2024-09-26"
updated: "2026-12-07"
category: "React"
---

A profile form needs to collect input, indicate progress, report errors, and confirm success. Managing those transitions with unrelated booleans can produce contradictory UI states.

This walkthrough covers form Actions introduced in React 19 rather than every later React change. Run it in a React 19 client app. In Next.js App Router, add a use client directive to the component file.

## 1. Understand the action signature

useActionState returns the result state, a dispatcher, and pending status. Passing the dispatcher to a form action connects it to form submission. The action receives previous state first and FormData second; confusing those arguments is a common integration error. See the [API reference](https://react.dev/reference/react/useActionState).

## 2. Start with a deliberately local demo

```tsx
import { useActionState } from 'react';

type Result = { ok: boolean; message: string };

async function saveName(_previous: Result, form: FormData): Promise<Result> {
  const name = String(form.get('name') ?? '').trim();
  if (name.length < 2) return { ok: false, message: 'Use at least 2 characters.' };
  await new Promise(resolve => setTimeout(resolve, 700));
  if (name === 'error') return { ok: false, message: 'Demo save failed. Try again.' };
  return { ok: true, message: `Demo accepted: ${name}` };
}

export default function ProfileForm() {
  const [result, submit, pending] = useActionState(saveName, {
    ok: false, message: '',
  });
  return (
    <form action={submit}>
      <label htmlFor="name">Display name</label>
      <input id="name" name="name" required />
      <button disabled={pending}>
        {pending ? 'Saving…' : 'Save'}
      </button>
      <p role="status">{result.message}</p>
    </form>
  );
}
```

Render this component in your app. Enter Phuoc and submit: the button shows Saving… while disabled, then the result reports acceptance. Enter exactly error to simulate a rejected save.

The delay does not contact a server or persist anything after reload. Uncontrolled form inputs may reset after a completed action; decide how a real form should preserve editable input after a rejected submission.

## 3. Handle expected and unexpected failures

An invalid name is an expected, recoverable result. When replacing the delay with fetch, check response.ok and map backend field errors to the form. Catch network errors to give useful feedback while retaining appropriate diagnostic logging.

Browser validation does not replace server validation or authorization. This client function is not automatically a Next.js Server Action and has no database privileges.

## 4. Add other APIs only for a defined need

A deeply nested submit button can use useFormStatus from react-dom to read its parent form status. The consuming component must be inside the relevant form; a hook in the component that creates the form does not automatically observe that form.

useOptimistic can temporarily show a task as done before confirmation. Define reconciliation and failure feedback first. A temporary screen update is not proof that persistence succeeded.

## 5. Exercise the state transitions

Try a valid name, a single character, whitespace, error, and repeated clicks while pending. After integrating an API, test slow and offline connections. Check accessible status feedback and the ability to correct input and resubmit.

The hook organizes interaction, while the API contract and recovery policy still determine whether the form works well under real conditions.

## References

- [React Team — React 19 stable](https://react.dev/blog/2024/12/05/react-19)
- [React — useActionState](https://react.dev/reference/react/useActionState)
