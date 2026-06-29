import type { JiraTicket } from "../types";

// The signed-in Jira user whose in-progress board we show.
export const JIRA_USER = "Robert Damiano";

// In-progress tickets assigned to the user. Selecting one loads its description
// and lets the quorum generate the matching test scaffold. All data is mock.
export const JIRA_TICKETS: JiraTicket[] = [
  {
    key: "THVC-2207",
    url: "https://acme-org.atlassian.net/browse/THVC-2207",
    summary: "Apply saved promo code at checkout",
    type: "Story",
    status: "In Progress",
    branch: "thvc-2207-promo-tests",
    pr: 188,
    story: `As a returning customer
I want to apply a saved promo code at checkout
So that my discount is reflected in the order total

Acceptance criteria:
- A valid, unexpired code reduces the total by its percentage
- An expired code is rejected with a clear message
- A code over 100% never produces a negative total
- Applying two codes keeps only the larger discount`,
    scaffold: `import { describe, it, expect } from "vitest";
// Generated from THVC-2207 by the Quackcheck quorum (4 of 5 agreed on shape)

describe("promo code at checkout", () => {
  it.todo("applies a valid unexpired code as a percentage off the total");

  it.todo("rejects an expired code with a clear message");

  it.todo("never produces a negative total for a code over 100%");

  it.todo("keeps only the larger discount when two codes are applied");
});
`,
  },
  {
    key: "THVC-2213",
    url: "https://acme-org.atlassian.net/browse/THVC-2213",
    summary: "Refund rounds to the wrong cent on partial returns",
    type: "Bug",
    status: "In Progress",
    branch: "thvc-2213-refund-rounding-tests",
    pr: 189,
    story: `When a customer returns part of an order, the refunded amount is rounded
down inconsistently, sometimes shorting the customer by a cent.

Acceptance criteria:
- A partial refund rounds to the nearest cent, not down
- Splitting a refund across two items never loses a cent in total
- A full refund equals the original captured amount exactly`,
    scaffold: `import { describe, it, expect } from "vitest";
// Generated from THVC-2213 by the Quackcheck quorum (5 of 5 agreed on shape)

describe("partial refund rounding", () => {
  it.todo("rounds a partial refund to the nearest cent");

  it.todo("never loses a cent when a refund is split across two items");

  it.todo("makes a full refund equal the original captured amount");
});
`,
  },
  {
    key: "THVC-2230",
    url: "https://acme-org.atlassian.net/browse/THVC-2230",
    summary: "Rate-limit login attempts per account",
    type: "Story",
    status: "In Progress",
    branch: "thvc-2230-login-ratelimit-tests",
    pr: 190,
    story: `As a security engineer
I want repeated failed logins to be rate-limited per account
So that credential-stuffing attacks are slowed down

Acceptance criteria:
- After 5 failed attempts the account is locked for 15 minutes
- A successful login resets the failure counter
- The limit is tracked per account, not per IP`,
    scaffold: `import { describe, it, expect, vi } from "vitest";
// Generated from THVC-2230 by the Quackcheck quorum (4 of 5 agreed on shape)

describe("login rate limiting", () => {
  it.todo("locks the account for 15 minutes after 5 failed attempts");

  it.todo("resets the failure counter on a successful login");

  it.todo("tracks the limit per account rather than per IP");
});
`,
  },
  {
    key: "THVC-2241",
    url: "https://acme-org.atlassian.net/browse/THVC-2241",
    summary: "Validate webhook signatures on inbound events",
    type: "Task",
    status: "In Progress",
    branch: "thvc-2241-webhook-signature-tests",
    pr: 191,
    story: `As a platform owner
I want inbound webhook events to be signature-verified
So that we reject forged or replayed payloads

Acceptance criteria:
- A request with a valid HMAC signature is accepted
- A request with a tampered body is rejected
- A request older than 5 minutes is rejected as a replay`,
    scaffold: `import { describe, it, expect } from "vitest";
// Generated from THVC-2241 by the Quackcheck quorum (5 of 5 agreed on shape)

describe("webhook signature verification", () => {
  it.todo("accepts a request with a valid HMAC signature");

  it.todo("rejects a request whose body has been tampered with");

  it.todo("rejects a request older than 5 minutes as a replay");
});
`,
  },
];
