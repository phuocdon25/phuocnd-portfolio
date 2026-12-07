import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { getHobbyPhotos } from "../src/lib/hobbies.ts";

test("gallery lists supported photos in numeric order and encodes filenames", async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-hobbies-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const name of ["10.jpg", "2.PNG", "3.webp", "4.avif", "5.jpeg", "ảnh riêng #1.jpg", ".hidden.jpg", "note.txt", "unsafe.svg"]) {
    await writeFile(path.join(directory, name), "fixture");
  }
  await mkdir(path.join(directory, "nested.jpg"));
  assert.deepEqual(await getHobbyPhotos(directory), [
    "/assets/hobbies/2.PNG", "/assets/hobbies/3.webp", "/assets/hobbies/4.avif",
    "/assets/hobbies/5.jpeg", "/assets/hobbies/10.jpg",
    `/assets/hobbies/${encodeURIComponent("ảnh riêng #1.jpg")}`,
  ]);
});

test("gallery handles an empty or missing folder", async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-hobbies-empty-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  assert.deepEqual(await getHobbyPhotos(directory), []);
  assert.deepEqual(await getHobbyPhotos(path.join(directory, "missing")), []);
});

test("gallery surfaces filesystem errors instead of hiding them", async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-hobbies-error-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const file = path.join(directory, "file");
  await writeFile(file, "fixture");
  await assert.rejects(getHobbyPhotos(file), { code: "ENOTDIR" });
});
