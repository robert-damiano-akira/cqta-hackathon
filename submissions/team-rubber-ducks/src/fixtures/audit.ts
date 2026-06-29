import type { PastPR } from "../types";

// Previous Quackcheck-opened PRs, shown for auditing. Links are illustrative.
export const PAST_PRS: PastPR[] = [
  {
    number: 184,
    title: "test: backfill quorum-approved coverage",
    url: "https://github.com/acme-org/cart-service/pull/184",
    status: "merged",
    tests: 6,
    when: "2 days ago",
  },
  {
    number: 178,
    title: "test: cover refund edge cases from THVC-2190",
    url: "https://github.com/acme-org/cart-service/pull/178",
    status: "merged",
    tests: 4,
    when: "6 days ago",
  },
  {
    number: 165,
    title: "test: harden auth token validation paths",
    url: "https://github.com/acme-org/cart-service/pull/165",
    status: "open",
    tests: 3,
    when: "2 weeks ago",
  },
];
