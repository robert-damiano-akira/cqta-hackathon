import { PAST_PRS } from "../fixtures/audit";
import type { PastPR } from "../types";

interface Props {
  title?: string;
  /** a just-opened PR to show at the top of the list */
  lead?: PastPR;
}

export function PastPRs({ title = "Previous Quackcheck pull requests", lead }: Props) {
  const prs = lead ? [lead, ...PAST_PRS] : PAST_PRS;
  return (
    <div className="card">
      <p className="card-title">{title} · audit trail</p>
      <div className="pr-list">
        {prs.map((pr) => (
          <a
            key={pr.number}
            className={`pr-item ${lead && pr.number === lead.number ? "fresh" : ""}`}
            href={pr.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="num">#{pr.number}</span>
            <span className="ttl">{pr.title}</span>
            {lead && pr.number === lead.number && <span className="fresh-tag">new</span>}
            <span className="meta">{pr.tests} tests · {pr.when}</span>
            <span className={`st st-${pr.status}`}>{pr.status}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
