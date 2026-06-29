import { QUORUM } from "../fixtures/quorum";

export type PanelPhase = "idle" | "thinking" | "done";

export function QuorumPanel({ phase }: { phase: Record<string, PanelPhase> }) {
  return (
    <div className="card">
      <p className="card-title">The quorum · 5 specialists · model ensemble across 3 vendors</p>
      <div className="quorum-grid">
        {QUORUM.map((p) => {
          const ph = phase[p.id] ?? "idle";
          return (
            <div key={p.id} className={`panelist ${ph}`}>
              <div className="persona">{p.persona}</div>
              <div className="models">
                {p.models.map((m) => (
                  <span key={m.label} className="model-chip">
                    <span className={`vendor-dot v-${m.vendor}`} /> {m.label}
                  </span>
                ))}
              </div>
              <div className="blurb">{p.blurb}</div>
              <div className="status">
                {ph === "thinking" && (
                  <>
                    <span className="spin">⟳</span>
                    <span className="muted">
                      deliberating<span className="dots" />
                    </span>
                  </>
                )}
                {ph === "done" && <span style={{ color: "var(--low)" }}>✓ voted</span>}
                {ph === "idle" && <span style={{ color: "var(--text-faint)" }}>standing by</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
