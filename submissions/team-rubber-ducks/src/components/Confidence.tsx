import type { Vote } from "../types";
import { QUORUM } from "../fixtures/quorum";
import { tally, confidenceTone } from "../lib/consensus";

const persona = (id: string) => QUORUM.find((p) => p.id === id)?.persona ?? id;

export function Confidence({ votes }: { votes: Vote[] }) {
  const c = tally(votes);
  const tone = confidenceTone(c.confidence);
  return (
    <>
      <div className="conf">
        <div className="conf-track">
          <div className={`conf-fill ${tone}`} style={{ width: `${c.confidence}%` }} />
        </div>
        <span className="conf-label">
          <b>{c.confidence}%</b> consensus · {c.endorsing} of {c.total} agree
        </span>
      </div>
      <div className="votes">
        {votes.map((v) => (
          <span key={v.panelistId} className={`vote-chip ${v.endorses ? "yes" : "no"}`} title={v.note}>
            {v.endorses ? "✓" : "—"} {persona(v.panelistId)}
          </span>
        ))}
      </div>
    </>
  );
}
