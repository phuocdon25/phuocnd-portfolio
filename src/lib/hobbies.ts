import { readdir } from "node:fs/promises";
import path from "node:path";

const photoExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function getHobbyPhotos(
  directory = path.join(process.cwd(), "public/assets/hobbies"),
): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  return entries
    .filter((entry) => entry.isFile() && !entry.name.startsWith(".") && photoExtensions.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((name) => `/assets/hobbies/${encodeURIComponent(name)}`);
}
