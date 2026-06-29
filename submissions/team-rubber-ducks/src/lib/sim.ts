// Tiny helpers to make the prototype feel like real, async deliberation
// without any backend. Pure timing - no network, no model calls.
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function useReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
