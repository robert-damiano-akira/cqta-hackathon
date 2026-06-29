import { useState } from "react";
import type { ProposedTest } from "../types";
import { Confidence } from "./Confidence";

interface Props {
  test: ProposedTest;
  selected: boolean;
  code: string;
  reviseNote: string | null;
  onToggle: () => void;
  onCodeChange: (code: string) => void;
  onRevise: (prompt: string) => void;
}

export function TestCard({ test, selected, code, reviseNote, onToggle, onCodeChange, onRevise }: Props) {
  const [editing, setEditing] = useState(false);
  const [reviseOpen, setReviseOpen] = useState(false);
  const [prompt, setPrompt] = useState(test.revisions[0]?.prompt ?? "");

  const submitRevise = () => {
    if (!prompt.trim()) return;
    onRevise(prompt);
    setReviseOpen(false);
    setEditing(false);
  };

  return (
    <div className={`test-card ${selected ? "selected" : ""}`}>
      <div className="test-head">
        <input className="chk" type="checkbox" checked={selected} onChange={onToggle} />
        <span className="test-title">{test.title}</span>
        <span className="badge b-low">{test.framework}</span>
      </div>

      <div style={{ padding: "12px 16px 0" }}>
        <Confidence votes={test.votes} />
      </div>

      <div className="test-path">→ {test.path}</div>

      {editing ? (
        <textarea
          className="code-edit"
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          spellCheck={false}
        />
      ) : (
        <pre className="code">{code}</pre>
      )}

      {reviseNote && (
        <div className="revise-note">
          <span>🐤</span>
          <span>{reviseNote}</span>
        </div>
      )}

      <div className="test-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setEditing((v) => !v)}>
          {editing ? "✓ Done editing" : "✎ Edit"}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setReviseOpen((v) => !v)}>
          ↻ Ask the quorum to revise
        </button>
        {reviseOpen && (
          <div className="revise-row">
            <input
              className="input"
              value={prompt}
              placeholder="e.g. add a property-based test"
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitRevise()}
            />
            <button className="btn btn-primary btn-sm" onClick={submitRevise}>
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
