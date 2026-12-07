import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";

function javascriptExample(locale, slug) {
  const markdown = fs.readFileSync(new URL(`../content/blog/${locale}/${slug}.md`, import.meta.url), "utf8");
  const match = markdown.match(/```js\n([\s\S]*?)```/);
  assert.ok(match, `${locale}/${slug} should include its JavaScript example`);
  return match[1];
}

for (const locale of ["vi", "en"]) {
  test(`${locale}: grouping example returns the expected IDs without changing input`, () => {
    const group = vm.runInNewContext(`${javascriptExample(locale, "phong-van-thuat-toan-frontend")}\ngroupByStatus;`);
    const tasks = [{ id: "a", status: "todo" }, { id: "b", status: "done" }, { id: "c", status: "todo" }];
    const result = Array.from(group(tasks), ([status, ids]) => [status, Array.from(ids)]);
    assert.deepEqual(result, [["todo", ["a", "c"]], ["done", ["b"]]]);
    assert.deepEqual(Array.from(group([])), []);
    assert.deepEqual(tasks, [{ id: "a", status: "todo" }, { id: "b", status: "done" }, { id: "c", status: "todo" }]);
  });

  test(`${locale}: observer example notifies once and unsubscribes`, () => {
    const messages = [];
    const code = javascriptExample(locale, "observer-pattern-la-gi");
    vm.runInNewContext(`${code}\ntaskEvents.dispatchEvent(new CustomEvent("task-changed", { detail: { id: "later" } }));`, {
      EventTarget, CustomEvent, console: { log: (...args) => messages.push(args) },
    });
    assert.deepEqual(messages, [["Updated task:", "task-42"]]);
  });
}
