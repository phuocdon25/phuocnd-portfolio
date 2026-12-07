---
title: "Observer Pattern: Subscription, Notification, and Cleanup"
excerpt: "Explore subscriptions and notifications with EventTarget, including reliable listener cleanup."
date: "2024-12-13"
updated: "2026-12-07"
category: "Design Patterns"
---

> A technical overview compiled from the references linked in this article.

The Observer Pattern lets a changing source notify interested consumers. In browsers, [EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget) offers an event mechanism that can illustrate this relationship.

## A small browser example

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

This example demonstrates notifications; it is not a production state-store implementation.

## Give subscriptions a lifecycle

Remove listeners when the screen or component no longer needs them. Removal must match the event type, callback reference, and capture value. A newly created arrow function is not the original registered callback. See [MDN’s matching rules](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener).

For a simple parent-child interaction, a direct callback can be easier to follow. If introducing an event bus, document the publisher, subscribers, and cleanup owner so the data flow remains traceable.

## References

- [MDN — EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)
- [MDN — removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
