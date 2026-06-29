import { useState } from "react";
import { SCENARIO } from "../fixtures/scenario";
import { QUORUM } from "../fixtures/quorum";
import { tally } from "../lib/consensus";
import { sleep } from "../lib/sim";
import { QuorumPanel, type PanelPhase } from "./QuorumPanel";
import { Confidence } from "./Confidence";
import { TestCard } from "./TestCard";
import { PRPreview } from "./PRPreview";

type Phase = "input" | "deliberating" | "results" | "pr";

interface TestState {
  selected: boolean;
  code: string;
  reviseNote: string | null;
}

const initialTestState = (): Record<string, TestState> =>
  Object.fromEntries(
    SCENARIO.tests.map((t) => [
      t.id,
      { selected: tally(t.votes).confidence >= 60, code: t.code, reviseNote: null },
    ]),
  );

export function OnboardFlow() {
  const [phase, setPhase] = useState<Phase>("input");
  const [repo, setRepo] = useState(SCENARIO.repo);
  const [panel, setPanel] = useState<Record<string, PanelPhase>>({});
  const [tests, setTests] = useState<Record<string, TestState>>(initialTestState);

  const runScan = async () => {
    setPhase("deliberating");
    setPanel(Object.fromEntries(QUORUM.map((p) => [p.id, "idle" as PanelPhase])));
    for (const p of QUORUM) {
      setPanel((prev) => ({ ...prev, [p.id]: "thinking" }));
      await sleep(520);
    }
    await sleep(400);
    setPanel(Object.fromEntries(QUORUM.map((p) => [p.id, "done" as PanelPhase])));
    await sleep(550);
    setPhase("results");
  };

  const toggle = (id: string) =>
    setTests((s) => ({ ...s, [id]: { ...s[id], selected: !s[id].selected } }));

  const setCode = (id: string, code: string) =>
    setTests((s) => ({ ...s, [id]: { ...s[id], code } }));

  const revise = (id: string, prompt: string) => {
    const t = SCENARIO.tests.find((x) => x.id === id)!;
    const match =
      t.revisions.find((r) => r.prompt.toLowerCase() === prompt.toLowerCase()) ?? t.revisions[0];
    if (match) {
      setTests((s) => ({ ...s, [id]: { ...s[id], code: match.code, reviseNote: match.note } }));
    } else {
      setTests((s) => ({
        ...s,
        [id]: {
          ...s[id],
          reviseNote: "Tightened assertions and added a descriptive failure message.",
        },
      }));
    }
  };

  const selectedTests = SCENARIO.tests.filter((t) => tests[t.id].selected);

  if (phase === "pr") {
    return (
      <PRPreview
        repo={repo}
        tests={selectedTests.map((t) => ({ ...t, code: tests[t.id].code }))}
        onBack={() => setPhase("results")}
      />
    );
  }

  return (
    <div className="fade-in">
      <h1>Onboard a repository</h1>
      <p className="lede">
        Point Quackcheck at a repo. The quorum scores risk, finds coverage gaps, and
        drafts the missing tests for you to review.
      </p>

      <div className="card">
        <p className="card-title">Repository</p>
        <div className="repo-row">
          <input
            className="input"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            disabled={phase !== "input"}
          />
          <button
            className="btn btn-primary"
            onClick={runScan}
            disabled={phase === "deliberating"}
          >
            {phase === "input" ? "🐤 Scan repo" : phase === "deliberating" ? "Scanning…" : "Re-scan"}
          </button>
        </div>
      </div>

      {(phase === "deliberating" || phase === "results") && (
        <div style={{ marginTop: 16 }}>
          <QuorumPanel phase={panel} />
        </div>
      )}

      {phase === "results" && (
        <div className="fade-in">
          <div className="card" style={{ marginTop: 16 }}>
            <p className="card-title">Risk findings · majority vote</p>
            {SCENARIO.findings.map((f) => (
              <div className="finding" key={f.id}>
                <span className={`badge b-${f.level}`}>{f.level} risk</span>
                <div style={{ flex: 1 }}>
                  <div className="where">
                    {f.file} · {f.symbol}
                  </div>
                  <div className="why">{f.reason}</div>
                  <Confidence votes={f.votes} />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <p className="card-title">Coverage gaps</p>
            {SCENARIO.coverage.map((c) => {
              const pct = Math.round((c.covered / c.total) * 100);
              return (
                <div className="cov-row" key={c.file}>
                  <span className="cov-file">{c.file}</span>
                  <div className="cov-track">
                    <div className="cov-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="cov-pct">{pct}%</span>
                  <span className="cov-branches">{c.uncoveredBranches.join(", ")}</span>
                </div>
              );
            })}
          </div>

          <div className="toolbar">
            <strong>Backfill tests</strong>
            <span className="count">
              {selectedTests.length} of {SCENARIO.tests.length} selected
            </span>
            <span className="spacer" />
            <button
              className="btn btn-primary"
              disabled={selectedTests.length === 0}
              onClick={() => setPhase("pr")}
            >
              Assemble suite & open PR →
            </button>
          </div>

          {SCENARIO.tests.map((t) => (
            <TestCard
              key={t.id}
              test={t}
              selected={tests[t.id].selected}
              code={tests[t.id].code}
              reviseNote={tests[t.id].reviseNote}
              onToggle={() => toggle(t.id)}
              onCodeChange={(code) => setCode(t.id, code)}
              onRevise={(prompt) => revise(t.id, prompt)}
            />
          ))}

          <div className="toolbar">
            <span className="count">
              {selectedTests.length} of {SCENARIO.tests.length} selected
            </span>
            <span className="spacer" />
            <button
              className="btn btn-primary"
              disabled={selectedTests.length === 0}
              onClick={() => setPhase("pr")}
            >
              Assemble suite & open PR →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
