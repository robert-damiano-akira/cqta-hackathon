import { useState } from "react";
import type { ProposedTest } from "../types";
import { CONTEXT_FILES } from "../fixtures/repoFiles";
import { PastPRs } from "./PastPRs";

interface Props {
  repo: string;
  tests: ProposedTest[];
  onBack: () => void;
}

export function PRPreview({ repo, tests, onBack }: Props) {
  const [opened, setOpened] = useState(false);

  const byPath = tests.reduce<Record<string, ProposedTest[]>>((acc, t) => {
    (acc[t.path] ??= []).push(t);
    return acc;
  }, {});
  const testFiles = Object.keys(byPath);
  const totalFiles = testFiles.length + CONTEXT_FILES.length;
  const addLines =
    tests.reduce((n, t) => n + t.code.split("\n").length, 0) +
    CONTEXT_FILES.reduce((n, f) => n + f.lines.filter((l) => l.kind === "add").length, 0);

  if (opened) {
    const freshPR = {
      number: 192,
      title: "test: backfill quorum-approved coverage",
      url: "https://github.com/acme-org/cart-service/pull/192",
      status: "open" as const,
      tests: tests.length,
      when: "just now",
    };
    return (
      <div className="fade-in">
        <div className="center-empty">
          <div style={{ fontSize: 48, marginBottom: 12 }}>🐤</div>
          <h1>Pull request opened</h1>
          <p className="muted">
            quackcheck/backfill-tests → {repo} · {tests.length} tests across {totalFiles} files
          </p>
          <div style={{ marginTop: 20 }}>
            <button className="btn btn-ghost" onClick={onBack}>
              ← Back to review
            </button>
          </div>
        </div>
        <PastPRs lead={freshPR} />
      </div>
    );
  }

  return (
    <div className="fade-in">
      <button className="btn btn-ghost btn-sm" onClick={onBack}>
        ← Back to review
      </button>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="pr-head">
          <span className="badge b-low">DRAFT PR</span>
          <span className="pr-title">test: backfill quorum-approved coverage</span>
        </div>
        <div className="pr-meta">
          quackcheck/backfill-tests → {repo}:main · +{addLines} lines · {totalFiles} files
        </div>
        <p className="muted" style={{ fontSize: 13, margin: 0 }}>
          Adds {tests.length} tests covering the high and medium risk findings the
          quorum agreed on. Each test reached majority consensus across the 5-member,
          3-vendor panel.
        </p>
      </div>

      <div className="card">
        <p className="card-title">Files changed · {totalFiles}</p>
        <div className="diff">
          {CONTEXT_FILES.map((f) => (
            <div key={f.path}>
              <span className="file">
                {f.path} <span className="tag">modified</span>
              </span>
              {f.lines.map((ln, i) =>
                ln.kind === "add" ? (
                  <span className="add" key={i}>+ {ln.text}</span>
                ) : (
                  <span className="ctx" key={i}>&nbsp;&nbsp;{ln.text}</span>
                ),
              )}
            </div>
          ))}
          {testFiles.map((path) => (
            <div key={path}>
              <span className="file">
                {path} <span className="tag">new file</span>
              </span>
              {byPath[path]
                .map((t) => t.code)
                .join("\n")
                .split("\n")
                .map((ln, i) => (
                  <span className="add" key={i}>+ {ln}</span>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div className="toolbar">
        <span className="spacer" />
        <button className="btn btn-primary" onClick={() => setOpened(true)}>
          Open pull request
        </button>
      </div>
    </div>
  );
}
