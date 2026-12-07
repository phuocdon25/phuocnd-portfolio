import assert from "node:assert/strict";
import test from "node:test";
import { comparePostsByDate, formatDate, getPostDate } from "../src/lib/blog.ts";

const post = (slug, date, updated) => ({ slug, date, updated, title: slug, excerpt: "", content: "" });

test("recent posts prioritize revisions and preserve original publication dates", () => {
  const revised = post("revised", "2024-01-01", "2026-12-07");
  const fresh = post("fresh", "2026-12-06");
  const older = post("older", "2025-03-01");
  assert.deepEqual([older, fresh, revised].sort(comparePostsByDate).map(p => p.slug), ["revised", "fresh", "older"]);
  assert.equal(revised.date, "2024-01-01");
  assert.equal(getPostDate(revised), "2026-12-07");
  assert.equal(getPostDate(fresh), "2026-12-06");
});

test("equal revision dates use publication date then slug for a stable order", () => {
  const a = post("a", "2024-05-01", "2026-12-07");
  const b = post("b", "2024-05-01", "2026-12-07");
  const c = post("c", "2024-06-01", "2026-12-07");
  assert.deepEqual([b, c, a].sort(comparePostsByDate).map(p => p.slug), ["c", "a", "b"]);
  assert.equal(comparePostsByDate(a, a), 0);
});

test("calendar dates are localized without shifting the day", () => {
  assert.equal(formatDate("2026-12-07", "en"), "December 7, 2026");
  assert.match(formatDate("2026-12-07", "vi"), /7.*12.*2026/);
  assert.equal(formatDate("", "vi"), "");
});
