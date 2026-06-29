import type { Vote } from "../types";

export interface Consensus {
  endorsing: number;
  total: number;
  /** 0..100 */
  confidence: number;
  /** majority verdict */
  accepted: boolean;
}

// Majority vote with a confidence percentage, computed from the panel's votes.
// This is real aggregation over fixture votes - no model call involved.
export function tally(votes: Vote[]): Consensus {
  const total = votes.length;
  const endorsing = votes.filter((v) => v.endorses).length;
  const confidence = total === 0 ? 0 : Math.round((endorsing / total) * 100);
  return { endorsing, total, confidence, accepted: endorsing * 2 > total };
}

export function confidenceTone(confidence: number): "high" | "medium" | "low" {
  if (confidence >= 80) return "high";
  if (confidence >= 50) return "medium";
  return "low";
}
