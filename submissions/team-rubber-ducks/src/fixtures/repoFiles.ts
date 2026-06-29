import type { ContextFile } from "../types";

// Existing source files shown as context in the diff so the PR reads like a
// real change set, not just net-new files. "ctx" lines are unchanged context,
// "add" lines are introduced by the change.
export const CONTEXT_FILES: ContextFile[] = [
  {
    path: "src/pricing.ts",
    lines: [
      { text: "export function applyDiscount(price: number, pct: number): number {", kind: "ctx" },
      { text: "  const clamped = Math.min(Math.max(pct, 0), 100);", kind: "add" },
      { text: "  return price - (price * clamped) / 100;", kind: "ctx" },
      { text: "}", kind: "ctx" },
    ],
  },
  {
    path: "vitest.config.ts",
    lines: [
      { text: "import { defineConfig } from \"vitest/config\";", kind: "ctx" },
      { text: "export default defineConfig({", kind: "ctx" },
      { text: "  test: { include: [\"src/**/*.test.ts\"], coverage: { reporter: [\"text\"] } },", kind: "add" },
      { text: "});", kind: "ctx" },
    ],
  },
];
