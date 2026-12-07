---
title: "React State Management: Local State, Reducers, and Context"
excerpt: "Choose the right state scope and organize reducers, context, and derived values without unnecessary duplication."
date: "2024-08-02"
updated: "2026-12-07"
category: "React"
---

Search text, a dialog draft, API data, and the application theme are all state, but they do not share the same scope or lifetime. This walkthrough organizes a small task board before choosing a global-store library.

## 1. Classify by ownership

Keep dialog drafts local. Put shareable filters in URL search parameters when reload and bookmarking matter. Scope editable task state to the screen. Give server data a defined cache/refetch owner. A global theme can use an application provider.

The requirement determines the location: a local-only filter does not satisfy a shareable-URL requirement.

## 2. Remove redundant copies

Store selectedId alongside tasks and derive selectedTask with find during render. Editing a task then updates the selected view through the same source instead of leaving a stale object copy.

Derive counts in the same way. Add memoization only for a measured need, rather than effects that synchronize values which could be calculated. See [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure).

## 3. Centralize transitions in a reducer

```js
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      if (tasks.some(task => task.id === action.task.id)) return tasks;
      return [...tasks, action.task];
    case 'statusChanged':
      return tasks.map(task => task.id === action.id
        ? { ...task, status: action.status }
        : task);
    case 'removed':
      return tasks.filter(task => task.id !== action.id);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
```

This contract ignores duplicate IDs on add and throws for unknown actions. Change those expectations deliberately if the product needs merging instead.

The reducer creates a new array and replaces only the changed task object. It does not call APIs or generate random IDs: handlers/services do those jobs and dispatch determined data.

## 4. Share through a screen-scoped provider

Add the documented Task[] and Action parameter types to the reducer before combining these TypeScript fragments:

```tsx
import { createContext, useContext, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';

type Task = { id: string; title: string; status: string };
type Action =
  | { type: 'added'; task: Task }
  | { type: 'statusChanged'; id: string; status: string }
  | { type: 'removed'; id: string };
// Give tasksReducer the parameters (tasks: Task[], action: Action).
const TasksContext = createContext<Task[] | null>(null);
const DispatchContext = createContext<Dispatch<Action> | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <TasksContext.Provider value={tasks}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const tasks = useContext(TasksContext);
  if (tasks === null) throw new Error('Wrap this screen in TasksProvider');
  return tasks;
}
```

Readers call useTasks. Writers can use an equivalent null-checked hook for DispatchContext and dispatch statusChanged. Wrap the task screen rather than the whole application when that is the actual ownership boundary.

Context distributes a value; the reducer defines transitions. Separate contexts let dispatch-only consumers avoid depending directly on tasks, but are not a blanket guarantee against every render in the subtree.

## 5. Test transitions and synchronization

Start with a/todo and b/done. Change a to done and verify b and the original input remain unchanged. Remove a missing ID and ensure no unrelated item disappears. Add a duplicate ID and confirm the chosen no-duplicate contract.

When integrating API data, choose the authoritative source and reconciliation policy. A query cache and a second global copy without synchronization rules can disagree even when each component looks correct.

## References

- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [React — Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
