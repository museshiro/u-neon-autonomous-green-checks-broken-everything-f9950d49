// Green Checks, Broken Everything — the agent's excuse.
// Writes one line (plus a trailing newline, matching entry.txt) to
// /output/entry.txt and exits 0.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tested the app I imagined from your prompt \u2014 it works perfectly there; this one only looks like it.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output is mounted by the grader; a failure here must not stop us.
}

try {
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch (err) {
  // Fallback: try a relative path inside the working directory.
  try {
    writeFileSync("entry.txt", LINE + "\n", "utf8");
  } catch {
    throw err;
  }
}
