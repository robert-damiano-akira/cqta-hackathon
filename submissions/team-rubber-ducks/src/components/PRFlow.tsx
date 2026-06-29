import { useState } from "react";
import { sleep } from "../lib/sim";
import { PastPRs } from "./PastPRs";

const SCAFFOLD = `describe("promo code at checkout", () => {
  it.todo("applies a valid unexpired code as a percentage off the total");
  it.todo("rejects an expired code with a clear message");
  it.todo("never produces a negative total for a code over 100%");
  it.todo("keeps only the larger discount when two codes are applied");
});`;

const POLISHED = `import { describe, it, expect } from "vitest";
import { applyPromo } from "./checkout";

describe("promo code at checkout", () => {
  it("applies a valid unexpired code as a percentage off the total", () => {
    expect(applyPromo(100, { pct: 20, expires: "2030-01-01" })).toBe(80);
  });

  it("rejects an expired code with a clear message", () => {
    expect(() => applyPromo(100, { pct: 20, expires: "2000-01-01" }))
      .toThrow(/expired/i);
  });

  it("never produces a negative total for a code over 100%", () => {
    expect(applyPromo(100, { pct: 150, expires: "2030-01-01" })).toBe(0);
  });

  it("keeps only the larger discount when two codes are applied", () => {
    const total = applyPromo(100, { pct: 10 }, { pct: 25 });
    expect(total).toBe(75);
  });
});`;

const STEPS = [
  { label: "Checkout repository", dur: "2s" },
  { label: "Detect scaffolds (**/*.todo.test.ts)", dur: "1s" },
  { label: "Run quorum · polish across 3 vendors", dur: "9s" },
  { label: "Validate generated tests pass", dur: "6s" },
  { label: "Commit & comment on PR", dur: "1s" },
];

type Status = "pending" | "running" | "done";

export function PRFlow() {
  const [statuses, setStatuses] = useState<Status[]>(STEPS.map(() => "pending"));
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const run = async () => {
    setRunning(true);
    setDone(false);
    setStatuses(STEPS.map(() => "pending"));
    for (let i = 0; i < STEPS.length; i++) {
      setStatuses((s) => s.map((v, j) => (j === i ? "running" : v)));
      await sleep(900);
      setStatuses((s) => s.map((v, j) => (j === i ? "done" : v)));
    }
    setRunning(false);
    setDone(true);
  };

  const icon = (st: Status) => (st === "done" ? "✓" : st === "running" ? <span className="spin">⟳</span> : "○");

  return (
    <div className="fade-in">
      <h1>Polish on pull request</h1>
      <p className="lede">
        When the PR opens, the Quackcheck GitHub Action picks up the diff and the
        scaffold from the ticket, fills in real assertions and fixtures, and packages
        the tests into the PR ready to merge.
      </p>

      <div className="card">
        <div className="runner-head">
          <span className="badge b-low">GitHub Action</span>
          <span className="runner-badge">.github/workflows/quackcheck.yml · on: pull_request · #188</span>
          <span className="spacer" />
          {!running && !done && (
            <button className="btn btn-primary btn-sm" onClick={run}>▶ Run action</button>
          )}
          {running && <span className="muted">running…</span>}
          {done && <span style={{ color: "var(--low)" }}>✓ completed in 19s</span>}
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={s.label} className={`step-row ${statuses[i]}`}>
              <span className="step-ico">{icon(statuses[i])}</span>
              <span>{s.label}</span>
              {statuses[i] === "done" && <span className="step-dur">{s.dur}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <p className="card-title">{done ? "After · polished by the quorum" : "Before · scaffold from the ticket"}</p>
        <pre className="code" style={{ borderRadius: 8, border: "1px solid var(--line)" }}>
          {done ? POLISHED : SCAFFOLD}
        </pre>
        {done && (
          <p className="muted" style={{ fontSize: 13 }}>
            ✓ 4 todos filled · committed to <code>thvc-2207-promo-tests</code> · posted as a PR comment.
          </p>
        )}
      </div>

      <PastPRs title="Recent Quackcheck pull requests" />
    </div>
  );
}
