export type Vendor = "anthropic" | "openai" | "google";

export type RiskLevel = "low" | "medium" | "high";

export interface ModelRef {
  /** Display label for the backing model */
  label: string;
  vendor: Vendor;
}

export interface Panelist {
  id: string;
  /** Specialist persona, e.g. "Risk Auditor" */
  persona: string;
  /** Each persona is backed by an ensemble of models across vendors */
  models: ModelRef[];
  blurb: string;
}

export interface PastPR {
  number: number;
  title: string;
  url: string;
  status: "merged" | "open";
  tests: number;
  when: string;
}

export type JiraType = "Story" | "Bug" | "Task";

export interface JiraTicket {
  key: string;
  url: string;
  summary: string;
  type: JiraType;
  status: string;
  story: string;
  /** the scaffold the quorum generates for this ticket */
  scaffold: string;
  /** branch + PR used in the "create branch & open PR" step */
  branch: string;
  pr: number;
}

/** A file shown in a diff, with per-line context vs added markers. */
export interface DiffLine {
  text: string;
  kind: "ctx" | "add";
}
export interface ContextFile {
  path: string;
  lines: DiffLine[];
}

/** One panelist's vote on a single item (a risk finding or a proposed test). */
export interface Vote {
  panelistId: string;
  /** true = panelist endorses this item / risk level */
  endorses: boolean;
  /** short rationale shown in the deliberation log */
  note: string;
}

export interface RiskFinding {
  id: string;
  file: string;
  symbol: string;
  level: RiskLevel;
  reason: string;
  votes: Vote[];
}

export interface CoverageGap {
  file: string;
  covered: number;
  total: number;
  uncoveredBranches: string[];
}

export interface ProposedTest {
  id: string;
  title: string;
  /** which risk finding this test addresses */
  addresses: string;
  framework: string;
  /** target file path the test would be written to */
  path: string;
  code: string;
  votes: Vote[];
  /** canned "ask the agent to revise" responses, keyed by intent */
  revisions: Revision[];
}

export interface Revision {
  prompt: string;
  code: string;
  note: string;
}

export interface Scenario {
  repo: string;
  branch: string;
  language: string;
  findings: RiskFinding[];
  coverage: CoverageGap[];
  tests: ProposedTest[];
}
