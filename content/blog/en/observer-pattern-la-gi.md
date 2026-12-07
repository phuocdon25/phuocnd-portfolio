---
title: "Observer Pattern: Subscription, Notification, and Cleanup"
excerpt: "Explore subscriptions and notifications with EventTarget, including reliable listener cleanup."
date: "2024-12-13"
updated: "2026-12-07"
category: "Design Patterns"
---

After a task is saved, a list, counter, and notification may all react. Calling each one directly makes the save operation know about every consumer. Observer-style notification lets interested consumers subscribe instead.

This example uses JavaScript EventTarget within one runtime. It is not a cross-server message broker.

## 1. Identify the roles

The subject emits an event, observers handle it, and a subscription connects an event type to a callback. Here taskEvents is the subject and onTaskChanged is an observer.

A name such as task-changed describes something that already happened. Do not emit it as a successful-save signal when persistence failed.

## 2. Run the lifecycle in a browser console

```js
const taskEvents = new EventTarget();
const onTaskChanged = (event) => {
  console.log("Updated task:", event.detail.id);
};

taskEvents.addEventListener("task-changed", onTaskChanged);
taskEvents.dispatchEvent(new CustomEvent("task-changed", {
  detail: { id: "task-42" },
}));
taskEvents.removeEventListener("task-changed", onTaskChanged);
```

Expect exactly one `Updated task: task-42` log. Registration alone does not invoke the callback; dispatch supplies the detail payload; removal ends the subscription.

Dispatch another task-changed event afterwards. The removed callback should produce no further log. This checks cleanup behavior rather than merely the presence of a removal call in source.

## 3. Keep the same callback identity

Two identical-looking arrow expressions create distinct functions. Registering one and removing a newly created one leaves the original subscribed. Preserve the callback reference and matching capture setting described by [removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener).

A common symptom is duplicate notifications after repeatedly opening a screen. Repeat mount/unmount cycles, emit one event, and count responses to investigate it.

## 4. Connect subscriptions to ownership

In React, subscribing to an external object is a legitimate effect: register and return cleanup for the same listener. Keep the shared EventTarget identity stable so producers and consumers do not accidentally use different objects.

For a local parent-child interaction, a direct callback may remain easier to trace. A global bus is unnecessary merely for a button notifying its enclosing form.

## 5. Understand delivery limits

Events emitted before subscription are not stored for later replay. Reload loses in-memory subscriptions. EventTarget is neither durable storage nor a retry queue. Reliable post-transaction email delivery needs an appropriate queue/outbox design, not a browser event.

## 6. Document and test the event contract

Define event names, detail shape, publishers, and cleanup ownership. Consider emitting an ID instead of duplicating large data. Exercise one listener, multiple listeners, none, and an unsubscribed listener. The goal is reduced coupling with a flow that remains explainable.

## References

- [MDN — EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)
- [MDN — removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
