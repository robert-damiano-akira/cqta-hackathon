import { useState } from "react";
import { sleep } from "../lib/sim";
import { JIRA_TICKETS, JIRA_USER } from "../fixtures/jira";
import type { JiraTicket } from "../types";

type Shipped = "idle" | "shipping" | "done";

export function TicketFlow() {
  const [selected, setSelected] = useState<JiraTicket | null>(null);
  const [story, setStory] = useState("");
  const [busy, setBusy] = useState(false);
  const [scaffold, setScaffold] = useState<string | null>(null);
  const [shipped, setShipped] = useState<Shipped>("idle");

  const pick = (t: JiraTicket) => {
    setSelected(t);
    setStory(t.story);
    setScaffold(null);
    setShipped("idle");
  };

  const generate = async () => {
    if (!selected) return;
    setBusy(true);
    setScaffold(null);
    setShipped("idle");
    await sleep(1100);
    setScaffold(selected.scaffold);
    setBusy(false);
  };

  const ship = async () => {
    setShipped("shipping");
    await sleep(1400);
    setShipped("done");
  };

  return (
    <div className="fade-in">
      <h1>Shape tests from a ticket</h1>
      <p className="lede">
        Pick one of your in-progress Jira tickets. The quorum turns each
        acceptance criterion into a test stub before a line of code is written, so
        tests become the spec.
      </p>

      <div className="card">
        <p className="card-title">In-progress tickets · assigned to {JIRA_USER}</p>
        <div className="jira-list">
          {JIRA_TICKETS.map((t) => (
            <button
              key={t.key}
              className={`jira-row ${selected?.key === t.key ? "active" : ""}`}
              onClick={() => pick(t)}
            >
              <span className="jira-mark">J</span>
              <span className="key">{t.key}</span>
              <span className="sum">{t.summary}</span>
              <span className={`jtype jtype-${t.type}`}>{t.type}</span>
              <span className="jstatus">{t.status}</span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="card fade-in">
          <p className="card-title">
            {selected.key} · description{" "}
            <a className="jira-key" href={selected.url} target="_blank" rel="noreferrer">
              open in Jira ↗
            </a>
          </p>
          <textarea
            className="input"
            value={story}
            onChange={(e) => setStory(e.target.value)}
            rows={11}
          />
          <div style={{ marginTop: 14 }}>
            <button className="btn btn-primary" onClick={generate} disabled={busy || !story.trim()}>
              {busy ? "Quorum drafting…" : "🐤 Generate test scaffold"}
            </button>
          </div>
        </div>
      )}

      {scaffold && selected && (
        <div className="card fade-in">
          <p className="card-title">Generated scaffold · src/{selected.key.toLowerCase()}.test.ts</p>
          <pre className="code" style={{ borderRadius: 8, border: "1px solid var(--line)" }}>
            {scaffold}
          </pre>

          <div className="confirm" style={{ marginTop: 14, marginBottom: 0 }}>
            <span>✓</span>
            <span>
              Scaffold written back to{" "}
              <a className="jira-key" href={selected.url} target="_blank" rel="noreferrer">
                {selected.key}
              </a>{" "}
              as an attachment, and the ticket moved to <b>Ready for dev</b>. Each{" "}
              <code>it.todo</code> maps to one acceptance criterion.
            </span>
          </div>

          <div className="toolbar" style={{ marginTop: 16 }}>
            <span className="spacer" />
            {shipped === "done" ? (
              <span className="muted">
                ✓ Branch <code>{selected.branch}</code> pushed ·{" "}
                <a
                  href={`https://github.com/acme-org/cart-service/pull/${selected.pr}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  PR #{selected.pr} opened
                </a>
              </span>
            ) : (
              <button className="btn btn-primary" onClick={ship} disabled={shipped === "shipping"}>
                {shipped === "shipping"
                  ? "Creating branch & PR…"
                  : "Create branch, commit scaffold & open PR"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
