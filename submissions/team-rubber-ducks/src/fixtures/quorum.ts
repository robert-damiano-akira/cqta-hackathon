import type { Panelist } from "../types";

// The quorum: specialist personas, each backed by an ENSEMBLE of models across
// vendors. These are display labels only - the prototype makes no real calls.
// Edit freely to retune the panel for the pitch.
export const QUORUM: Panelist[] = [
  {
    id: "risk-auditor",
    persona: "Risk Auditor",
    models: [
      { label: "Claude Opus 4.8", vendor: "anthropic" },
      { label: "GPT-5.5", vendor: "openai" },
    ],
    blurb: "Weighs blast radius, complexity and change history.",
  },
  {
    id: "coverage-analyst",
    persona: "Coverage Analyst",
    models: [
      { label: "GPT-5.5", vendor: "openai" },
      { label: "Gemini 3.1 Pro", vendor: "google" },
    ],
    blurb: "Maps changed code to uncovered branches and paths.",
  },
  {
    id: "edge-hunter",
    persona: "Edge-case Hunter",
    models: [
      { label: "Gemini 3.1 Pro", vendor: "google" },
      { label: "Claude Opus 4.8", vendor: "anthropic" },
    ],
    blurb: "Looks for boundary, null and error-path cases.",
  },
  {
    id: "security-reviewer",
    persona: "Security Reviewer",
    models: [
      { label: "Claude Opus 4.8", vendor: "anthropic" },
      { label: "GPT-5.5", vendor: "openai" },
    ],
    blurb: "Flags input validation and trust-boundary risks.",
  },
  {
    id: "maintainability-critic",
    persona: "Maintainability Critic",
    models: [
      { label: "Gemini 3.1 Pro", vendor: "google" },
      { label: "GPT-5.5", vendor: "openai" },
    ],
    blurb: "Keeps generated tests readable and non-flaky.",
  },
];

export const VENDOR_LABEL: Record<string, string> = {
  anthropic: "Anthropic",
  openai: "OpenAI",
  google: "Google",
};
