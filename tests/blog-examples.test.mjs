import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";

function javascriptExample(locale, slug, index = 0) {
  const markdown = fs.readFileSync(new URL(`../content/blog/${locale}/${slug}.md`, import.meta.url), "utf8");
  const match = [...markdown.matchAll(/```js\n([\s\S]*?)```/g)][index];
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

  test(`${locale}: deduplication keeps the first record and distinguishes ID types`, () => {
    const unique = vm.runInNewContext(`${javascriptExample(locale, "phong-van-thuat-toan-frontend", 2)}\nuniqueById;`);
    const first = { id: "a", title: "First" };
    const numeric = { id: 1, title: "Number" };
    const string = { id: "1", title: "String" };
    const input = [first, { id: "a", title: "Later" }, numeric, string];
    assert.deepEqual(Array.from(unique(input)), [first, numeric, string]);
    assert.deepEqual(Array.from(unique([])), []);
    assert.equal(input.length, 4);
    assert.equal(input[1].title, "Later");
  });

  test(`${locale}: reducer updates only the requested task without mutating input`, () => {
    const reduce = vm.runInNewContext(`${javascriptExample(locale, "quan-ly-global-state-trong-react")}\ntasksReducer;`);
    const initial = Object.freeze([
      Object.freeze({ id: "a", title: "First", status: "todo" }),
      Object.freeze({ id: "b", title: "Second", status: "done" }),
    ]);
    const changed = reduce(initial, { type: "statusChanged", id: "a", status: "done" });
    assert.deepEqual(JSON.parse(JSON.stringify(changed)), [
      { id: "a", title: "First", status: "done" },
      { id: "b", title: "Second", status: "done" },
    ]);
    assert.equal(initial[0].status, "todo");
    assert.equal(changed[1], initial[1]);
    assert.deepEqual(Array.from(reduce(initial, { type: "removed", id: "missing" })), Array.from(initial));
    assert.deepEqual(Array.from(reduce(initial, { type: "removed", id: "a" })), [initial[1]]);
    assert.equal(reduce(initial, { type: "added", task: { id: "a", status: "done" } }), initial);
    assert.deepEqual(Array.from(reduce([], { type: "added", task: initial[0] })), [initial[0]]);
    assert.throws(() => reduce(initial, { type: "unknown" }), /Unknown action/);
  });

  test(`${locale}: locale switch preserves the complete article path and rejects unsupported input`, () => {
    const localize = vm.runInNewContext(`${javascriptExample(locale, "da-ngon-ngu-trong-nextjs-i18n")}\nlocalizedPath;`);
    assert.equal(localize("/vi/blog/react-19-tong-quan", "en"), "/en/blog/react-19-tong-quan");
    assert.equal(localize("/en/blog/react-19-tong-quan", "vi"), "/vi/blog/react-19-tong-quan");
    assert.equal(localize("/vi", "en"), "/en");
    assert.throws(() => localize("/vi/blog", "fr"), /Unsupported locale/);
    assert.throws(() => localize("/blog", "en"), /Expected locale prefix/);
  });

  test(`${locale}: error rate uses all requests and distinguishes no data from zero errors`, () => {
    const summarize = vm.runInNewContext(`${javascriptExample(locale, "observability-logs-metrics-traces")}\nsummarizeRequests;`);
    const normalize = input => JSON.parse(JSON.stringify(summarize(input)));
    assert.deepEqual(normalize([]), { total: 0, errors: 0, errorRate: null });
    assert.deepEqual(normalize([{ status: 200 }, { status: 404 }]), { total: 2, errors: 0, errorRate: 0 });
    assert.deepEqual(normalize([{ status: 200 }, { status: 500 }, { status: 503 }]), { total: 3, errors: 2, errorRate: 2 / 3 });
  });
}
