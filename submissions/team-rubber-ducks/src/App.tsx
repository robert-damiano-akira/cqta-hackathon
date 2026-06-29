import { useState } from "react";
import { OnboardFlow } from "./components/OnboardFlow";
import { TicketFlow } from "./components/TicketFlow";
import { PRFlow } from "./components/PRFlow";

type Stage = "onboard" | "ticket" | "pr";

const TABS: { id: Stage; label: string; step: string }[] = [
  { id: "onboard", label: "Onboard a repo", step: "Stage 1" },
  { id: "ticket", label: "New ticket", step: "Stage 2" },
  { id: "pr", label: "Pull request", step: "Stage 3" },
];

export function App() {
  const [stage, setStage] = useState<Stage>("onboard");

  return (
    <div className="app">
      <header className="topbar">
        <span className="logo">🐤</span>
        <div>
          <div className="brand">
            <span className="q">Quack</span>check
          </div>
          <div className="tagline">Quality engineering, as a platform</div>
        </div>
        <span className="prototype-pill">PROTOTYPE</span>
      </header>

      <div className="note-banner">
        High-fidelity prototype. The deliberation, votes and tests shown here are
        scripted fixtures. The production platform runs a real multi-vendor model
        quorum behind the same flow.
      </div>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab ${stage === t.id ? "active" : ""}`}
            onClick={() => setStage(t.id)}
          >
            <span className="step">{t.step}</span>
            {t.label}
          </button>
        ))}
      </nav>

      {stage === "onboard" && <OnboardFlow />}
      {stage === "ticket" && <TicketFlow />}
      {stage === "pr" && <PRFlow />}
    </div>
  );
}
