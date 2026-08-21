import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(fullPath);
    return /\.(ts|tsx)$/.test(entry.name) ? [fullPath] : [];
  });
}

describe("safe logging", () => {
  it("TEST 7: application source never logs conversation content", () => {
    const files = ["app", "components", "lib"].flatMap((directory) => sourceFiles(path.resolve(directory)));
    for (const file of files) {
      const source = fs.readFileSync(file, "utf8");
      expect(source, file).not.toMatch(/console\.(?:log|error|warn|info|debug)\s*\(/);
    }
  });
});
