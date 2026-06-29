import type { Scenario } from "../types";

// A believable sample TypeScript repo with intentional coverage holes.
// All data is static fixtures - nothing here calls a model.
export const SCENARIO: Scenario = {
  repo: "acme-org/cart-service",
  branch: "main",
  language: "TypeScript",
  findings: [
    {
      id: "f-discount",
      file: "src/pricing.ts",
      symbol: "applyDiscount()",
      level: "high",
      reason:
        "No bounds checking on the percentage; a value over 100 yields a negative price. Touched by 3 recent PRs.",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "High blast radius - feeds every checkout total." },
        { panelistId: "coverage-analyst", endorses: true, note: "Branch for pct > 100 is never executed in tests." },
        { panelistId: "edge-hunter", endorses: true, note: "Negative and >100 inputs are unhandled." },
        { panelistId: "security-reviewer", endorses: false, note: "Not a trust-boundary issue on its own." },
        { panelistId: "maintainability-critic", endorses: true, note: "Pure function, easy to cover well." },
      ],
    },
    {
      id: "f-token",
      file: "src/auth.ts",
      symbol: "validateToken()",
      level: "high",
      reason:
        "Expiry comparison uses <= against Date.now() but skips the signature check when the token is malformed.",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "Auth path - failure is severe." },
        { panelistId: "coverage-analyst", endorses: true, note: "Malformed-token branch uncovered." },
        { panelistId: "edge-hunter", endorses: true, note: "Empty string and null not tested." },
        { panelistId: "security-reviewer", endorses: true, note: "Trust boundary - must cover the skip path." },
        { panelistId: "maintainability-critic", endorses: false, note: "Test could get brittle around clock mocking." },
      ],
    },
    {
      id: "f-reserve",
      file: "src/inventory.ts",
      symbol: "reserveStock()",
      level: "medium",
      reason: "Concurrent reserve can oversell when quantity equals remaining stock exactly.",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "Medium - bounded to inventory edge." },
        { panelistId: "coverage-analyst", endorses: true, note: "Equality boundary uncovered." },
        { panelistId: "edge-hunter", endorses: true, note: "qty === remaining is the classic off-by-one." },
        { panelistId: "security-reviewer", endorses: false, note: "Not security relevant." },
        { panelistId: "maintainability-critic", endorses: false, note: "Needs a fake clock/lock - lower value." },
      ],
    },
  ],
  coverage: [
    { file: "src/pricing.ts", covered: 6, total: 11, uncoveredBranches: ["pct > 100", "pct < 0"] },
    { file: "src/auth.ts", covered: 9, total: 17, uncoveredBranches: ["malformed token", "empty token"] },
    { file: "src/inventory.ts", covered: 12, total: 15, uncoveredBranches: ["qty === remaining"] },
  ],
  tests: [
    {
      id: "t-discount-bounds",
      title: "applyDiscount clamps out-of-range percentages",
      addresses: "f-discount",
      framework: "Vitest",
      path: "src/pricing.test.ts",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "Directly covers the high-risk branch." },
        { panelistId: "coverage-analyst", endorses: true, note: "Closes both uncovered branches." },
        { panelistId: "edge-hunter", endorses: true, note: "Hits >100 and negative inputs." },
        { panelistId: "security-reviewer", endorses: true, note: "Fine, no objections." },
        { panelistId: "maintainability-critic", endorses: true, note: "Pure, readable, no flake risk." },
      ],
      code: `import { describe, it, expect } from "vitest";
import { applyDiscount } from "./pricing";

describe("applyDiscount", () => {
  it("never returns a negative price for pct > 100", () => {
    expect(applyDiscount(50, 120)).toBe(0);
  });

  it("ignores negative percentages", () => {
    expect(applyDiscount(50, -10)).toBe(50);
  });

  it("applies a valid percentage", () => {
    expect(applyDiscount(50, 20)).toBe(40);
  });
});
`,
      revisions: [
        {
          prompt: "Add a property-based test for random percentages",
          note: "Added a fast-check property asserting price stays within [0, base].",
          code: `import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { applyDiscount } from "./pricing";

describe("applyDiscount", () => {
  it("never returns a negative price for pct > 100", () => {
    expect(applyDiscount(50, 120)).toBe(0);
  });

  it("ignores negative percentages", () => {
    expect(applyDiscount(50, -10)).toBe(50);
  });

  it("keeps price within [0, base] for any percentage", () => {
    fc.assert(
      fc.property(fc.float(), fc.float(), (base, pct) => {
        const out = applyDiscount(Math.abs(base), pct);
        return out >= 0 && out <= Math.abs(base);
      }),
    );
  });
});
`,
        },
      ],
    },
    {
      id: "t-token-malformed",
      title: "validateToken rejects malformed and empty tokens",
      addresses: "f-token",
      framework: "Vitest",
      path: "src/auth.test.ts",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "Covers the severe auth skip path." },
        { panelistId: "coverage-analyst", endorses: true, note: "Closes the malformed-token branch." },
        { panelistId: "edge-hunter", endorses: true, note: "Empty + malformed both covered." },
        { panelistId: "security-reviewer", endorses: true, note: "Exactly the trust-boundary case." },
        { panelistId: "maintainability-critic", endorses: false, note: "Clock mocking could be brittle." },
      ],
      code: `import { describe, it, expect, vi } from "vitest";
import { validateToken } from "./auth";

describe("validateToken", () => {
  it("rejects an empty token", () => {
    expect(validateToken("")).toBe(false);
  });

  it("rejects a malformed token without checking expiry", () => {
    expect(validateToken("not.a.jwt")).toBe(false);
  });

  it("rejects an expired token", () => {
    vi.setSystemTime(new Date("2030-01-01"));
    expect(validateToken(expiredToken)).toBe(false);
    vi.useRealTimers();
  });
});
`,
      revisions: [
        {
          prompt: "Make the clock mocking less brittle",
          note: "Switched to vi.useFakeTimers with an explicit setup/teardown so the suite is deterministic.",
          code: `import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { validateToken } from "./auth";

describe("validateToken", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("rejects an empty token", () => {
    expect(validateToken("")).toBe(false);
  });

  it("rejects a malformed token without checking expiry", () => {
    expect(validateToken("not.a.jwt")).toBe(false);
  });

  it("rejects an expired token", () => {
    vi.setSystemTime(new Date("2030-01-01"));
    expect(validateToken(expiredToken)).toBe(false);
  });
});
`,
        },
      ],
    },
    {
      id: "t-token-valid",
      title: "validateToken accepts a fresh signed token",
      addresses: "f-token",
      framework: "Vitest",
      path: "src/auth.test.ts",
      votes: [
        { panelistId: "risk-auditor", endorses: false, note: "Nice to have, not the risky path." },
        { panelistId: "coverage-analyst", endorses: true, note: "Adds the positive branch." },
        { panelistId: "edge-hunter", endorses: false, note: "Lower priority than edge cases." },
        { panelistId: "security-reviewer", endorses: true, note: "Good to assert valid acceptance." },
        { panelistId: "maintainability-critic", endorses: false, note: "Depends on a sign() helper." },
      ],
      code: `import { describe, it, expect, vi } from "vitest";
import { validateToken, sign } from "./auth";

describe("validateToken (happy path)", () => {
  it("accepts a freshly signed token", () => {
    vi.setSystemTime(new Date("2026-01-01"));
    const token = sign({ sub: "u_1" }, { ttlMs: 60_000 });
    expect(validateToken(token)).toBe(true);
    vi.useRealTimers();
  });
});
`,
      revisions: [],
    },
    {
      id: "t-reserve-boundary",
      title: "reserveStock blocks overselling at the exact boundary",
      addresses: "f-reserve",
      framework: "Vitest",
      path: "src/inventory.test.ts",
      votes: [
        { panelistId: "risk-auditor", endorses: true, note: "Covers the oversell boundary." },
        { panelistId: "coverage-analyst", endorses: true, note: "Closes the qty === remaining branch." },
        { panelistId: "edge-hunter", endorses: true, note: "Classic off-by-one, worth it." },
        { panelistId: "security-reviewer", endorses: false, note: "Not security relevant." },
        { panelistId: "maintainability-critic", endorses: false, note: "Single-threaded test misses the race." },
      ],
      code: `import { describe, it, expect } from "vitest";
import { reserveStock } from "./inventory";

describe("reserveStock", () => {
  it("allows reserving the exact remaining quantity once", () => {
    const sku = { id: "abc", remaining: 5 };
    expect(reserveStock(sku, 5)).toBe(true);
    expect(sku.remaining).toBe(0);
  });

  it("rejects a second reserve when stock is exhausted", () => {
    const sku = { id: "abc", remaining: 5 };
    reserveStock(sku, 5);
    expect(reserveStock(sku, 1)).toBe(false);
  });
});
`,
      revisions: [],
    },
  ],
};
