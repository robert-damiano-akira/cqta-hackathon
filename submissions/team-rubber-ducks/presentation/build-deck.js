const pptxgen = require("pptxgenjs");

const p = new pptxgen();
p.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
p.layout = "WIDE";

// palette (matches the Quackcheck app)
const BG = "0F1419";
const CARD = "1B232E";
const CARD2 = "232E3B";
const YELLOW = "F5C518";
const TEXT = "E8EDF4";
const DIM = "9BA8BA";
const FAINT = "66748A";
const GREEN = "5DCAA5";
const ANT = "D97757";
const OAI = "10A37F";
const GOOG = "4285F4";
const JIRA = "4C8DF0";

const SANS = "Calibri";
const HEAD = "Century Schoolbook";

const W = 13.333;
const round = { rectRadius: 0.12 };

function bg(slide, color = BG) {
  slide.background = { color };
}
function card(slide, x, y, w, h, fill = CARD) {
  slide.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, ...round });
}
function dot(slide, x, y, color, d = 0.13) {
  slide.addShape(p.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { type: "none" } });
}
function circle(slide, x, y, d, fill, letter, lc = "0F1419") {
  slide.addShape(p.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
  slide.addText(letter, { x, y, w: d, h: d, align: "center", valign: "middle", fontFace: HEAD, bold: true, fontSize: 16, color: lc });
}
function kicker(slide, text) {
  slide.addText(text.toUpperCase(), { x: 0.7, y: 0.55, w: 11, h: 0.3, fontFace: SANS, bold: true, fontSize: 12, color: YELLOW, charSpacing: 2 });
}
function title(slide, text, y = 0.9) {
  slide.addText(text, { x: 0.7, y, w: 12, h: 0.9, fontFace: HEAD, bold: true, fontSize: 34, color: TEXT });
}

// ---------- Slide 1: Title ----------
let s = p.addSlide();
bg(s);
circle(s, 0.7, 0.7, 0.62, YELLOW, "Q");
s.addText("Quackcheck", { x: 1.45, y: 0.72, w: 8, h: 0.6, fontFace: HEAD, bold: true, fontSize: 26, color: TEXT });
s.addText(
  [
    { text: "Quality engineering,", options: { color: TEXT } },
    { text: " as a platform", options: { color: YELLOW } },
  ],
  { x: 0.7, y: 2.5, w: 12, h: 1.1, fontFace: HEAD, bold: true, fontSize: 52 }
);
s.addText(
  "An AI quorum that escorts every change from ticket to merge: risk analysis, test authoring, and review, delivered as a self-serve platform.",
  { x: 0.72, y: 3.8, w: 9.2, h: 1, fontFace: SANS, fontSize: 18, color: DIM, lineSpacingMultiple: 1.2 }
);
// footer band
s.addText(
  [
    { text: "Team Rubber Ducks", options: { bold: true, color: TEXT } },
    { text: "   Robert Damiano  ·  Lovet Nguatem", options: { color: DIM } },
  ],
  { x: 0.7, y: 6.35, w: 9, h: 0.4, fontFace: SANS, fontSize: 15 }
);
s.addText("CQTA Quality Engineering Hackathon · June 2026", { x: 0.7, y: 6.75, w: 9, h: 0.3, fontFace: SANS, fontSize: 12, color: FAINT });

// ---------- Slide 2: Problem ----------
s = p.addSlide();
bg(s, "11181F");
kicker(s, "The problem");
title(s, "Quality engineering does not scale");
const pains = [
  ["1", "Expertise is trapped", "QE judgment lives in a few specialists' heads and cannot reach every team."],
  ["2", "Tests arrive too late", "Coverage is written after the risky code already shipped, if at all."],
  ["3", "One model is not trustworthy", "A single AI gating your quality hallucinates, and nobody can see why."],
];
pains.forEach((row, i) => {
  const y = 2.1 + i * 1.5;
  card(s, 0.7, y, 11.9, 1.25, CARD);
  circle(s, 1.0, y + 0.34, 0.58, YELLOW, row[0]);
  s.addText(row[1], { x: 1.85, y: y + 0.2, w: 10.4, h: 0.45, fontFace: SANS, bold: true, fontSize: 19, color: TEXT });
  s.addText(row[2], { x: 1.85, y: y + 0.66, w: 10.4, h: 0.45, fontFace: SANS, fontSize: 15, color: DIM });
});

// ---------- Slide 3: Solution / lifecycle ----------
s = p.addSlide();
bg(s);
kicker(s, "The idea");
title(s, "One platform, the whole change lifecycle");
const stages = [
  ["Onboard a repo", "Risk rating, coverage gaps, and backfilled tests."],
  ["New ticket", "Acceptance criteria become a test scaffold, automatically."],
  ["Pull request", "Scaffolds are polished and packaged into the PR."],
];
const cw = 3.75, gap = 0.33, x0 = 0.7;
stages.forEach((st, i) => {
  const x = x0 + i * (cw + gap);
  card(s, x, 2.2, cw, 2.3, CARD);
  s.addText(`STAGE ${i + 1}`, { x: x + 0.3, y: 2.45, w: cw - 0.6, h: 0.3, fontFace: SANS, bold: true, fontSize: 12, color: YELLOW, charSpacing: 1 });
  s.addText(st[0], { x: x + 0.3, y: 2.8, w: cw - 0.6, h: 0.5, fontFace: HEAD, bold: true, fontSize: 20, color: TEXT });
  s.addText(st[1], { x: x + 0.3, y: 3.35, w: cw - 0.6, h: 1, fontFace: SANS, fontSize: 14.5, color: DIM, lineSpacingMultiple: 1.15 });
  if (i < 2) s.addText("›", { x: x + cw - 0.02, y: 2.2, w: gap, h: 2.3, align: "center", valign: "middle", fontFace: SANS, bold: true, fontSize: 28, color: FAINT });
});
// engine bar
card(s, 0.7, 4.95, 11.9, 1.15, CARD2);
dot(s, 1.0, 5.42, GREEN, 0.16);
s.addText("Powered by one AI quorum", { x: 1.3, y: 5.12, w: 7, h: 0.45, fontFace: SANS, bold: true, fontSize: 18, color: TEXT });
s.addText("Five specialist reviewers, an ensemble of models across three vendors, deciding by majority vote with a confidence score.", { x: 1.3, y: 5.55, w: 11, h: 0.45, fontFace: SANS, fontSize: 14, color: DIM });
s.addText("A single, self-serve window into all of it.", { x: 0.72, y: 6.35, w: 11, h: 0.4, fontFace: SANS, italic: true, fontSize: 15, color: YELLOW });

// ---------- Slide 4: The quorum ----------
s = p.addSlide();
bg(s, "11181F");
kicker(s, "The differentiator");
title(s, "We don't trust one model. We run a quorum.");
const panel = [
  ["Risk Auditor", [["Claude Opus 4.8", ANT], ["GPT-5.5", OAI]]],
  ["Coverage Analyst", [["GPT-5.5", OAI], ["Gemini 3.1 Pro", GOOG]]],
  ["Edge-case Hunter", [["Gemini 3.1 Pro", GOOG], ["Claude Opus 4.8", ANT]]],
  ["Security Reviewer", [["Claude Opus 4.8", ANT], ["GPT-5.5", OAI]]],
  ["Maintainability Critic", [["Gemini 3.1 Pro", GOOG], ["GPT-5.5", OAI]]],
];
const pcw = 3.75, pgap = 0.3;
panel.forEach((pl, i) => {
  const col = i % 3, rowi = Math.floor(i / 3);
  const x = 0.7 + col * (pcw + pgap);
  const y = 2.15 + rowi * 1.55;
  card(s, x, y, pcw, 1.35, CARD);
  s.addText(pl[0], { x: x + 0.25, y: y + 0.18, w: pcw - 0.5, h: 0.4, fontFace: SANS, bold: true, fontSize: 15.5, color: TEXT });
  pl[1].forEach((m, j) => {
    const my = y + 0.65 + j * 0.32;
    dot(s, x + 0.27, my + 0.03, m[1], 0.12);
    s.addText(m[0], { x: x + 0.46, y: my - 0.06, w: pcw - 0.7, h: 0.3, fontFace: "Consolas", fontSize: 12, color: DIM });
  });
});
// callout card in the 6th slot
const cx = 0.7 + 2 * (pcw + pgap), cy = 2.15 + 1.55;
card(s, cx, cy, pcw, 1.35, CARD2);
s.addText("Majority vote + confidence", { x: cx + 0.25, y: cy + 0.2, w: pcw - 0.5, h: 0.4, fontFace: SANS, bold: true, fontSize: 15.5, color: YELLOW });
s.addText("Every risk and test shows how many reviewers agreed. Dissent is surfaced, not hidden.", { x: cx + 0.25, y: cy + 0.6, w: pcw - 0.5, h: 0.7, fontFace: SANS, fontSize: 13, color: DIM, lineSpacingMultiple: 1.1 });
card(s, 0.7, 5.55, 11.9, 1.15, CARD2);
s.addText([
  { text: "Multiple AI providers, by design.  ", options: { bold: true, color: YELLOW } },
  { text: "Models from Anthropic, OpenAI and Google hallucinate in different ways. Requiring agreement across vendors cancels out any single model's mistakes, so only well-supported risks and tests pass the panel.", options: { color: DIM } },
], { x: 1.0, y: 5.72, w: 11.3, h: 0.85, fontFace: SANS, fontSize: 14.5, valign: "middle", lineSpacingMultiple: 1.2 });

// ---------- Slide 5: Integrations (the architecture) ----------
s = p.addSlide();
bg(s);
kicker(s, "How it plugs in");
title(s, "Three integrations, one platform");
const integ = [
  ["G", GOOG === 0 ? "" : "FFFFFF", "GitHub / GitLab App", "Repo analysis", "Install the app on any repo. It reads the code and coverage, scores risk, and backfills tests.", "1F6FEB"],
  ["J", "FFFFFF", "Jira webhook", "Ticket to scaffold", "A webhook fires when a ticket enters In Progress, and the quorum drafts a test scaffold automatically.", JIRA],
  ["A", "FFFFFF", "GitHub Action", "PR polish", "On pull_request, the workflow polishes the scaffold into real tests and packages them into the PR.", GREEN],
];
const iw = 3.75, ig = 0.33;
integ.forEach((it, i) => {
  const x = 0.7 + i * (iw + ig);
  card(s, x, 2.15, iw, 2.95, CARD);
  circle(s, x + 0.3, 2.45, 0.62, it[5], it[0], "FFFFFF");
  s.addText(it[2], { x: x + 0.3, y: 3.25, w: iw - 0.6, h: 0.4, fontFace: SANS, bold: true, fontSize: 17, color: TEXT });
  s.addText(it[3].toUpperCase(), { x: x + 0.3, y: 3.66, w: iw - 0.6, h: 0.3, fontFace: SANS, bold: true, fontSize: 11.5, color: YELLOW, charSpacing: 1 });
  s.addText(it[4], { x: x + 0.3, y: 4.0, w: iw - 0.6, h: 1.0, fontFace: SANS, fontSize: 13.5, color: DIM, lineSpacingMultiple: 1.15 });
});
// platform bar receiving all
card(s, 0.7, 5.5, 11.9, 1.05, CARD2);
circle(s, 1.0, 5.72, 0.6, YELLOW, "Q");
s.addText([
  { text: "Quackcheck platform", options: { bold: true, color: TEXT, fontSize: 17 } },
  { text: "   the quorum, the audit trail, and one view across every integration", options: { color: DIM, fontSize: 13.5 } },
], { x: 1.75, y: 5.62, w: 10.6, h: 0.8, fontFace: SANS, valign: "middle", lineSpacingMultiple: 1.1 });

// ---------- Slide 6: Single window ----------
s = p.addSlide();
bg(s, "11181F");
kicker(s, "Why a platform");
title(s, "One pane of glass");
s.addText("The integrations do the work where developers already are: their repo, their tickets, their PRs. Quackcheck unifies them into a single self-serve view, so a team gets the whole paved road by installing an app, not by wiring glue code.", { x: 0.7, y: 2.0, w: 7.0, h: 2.2, fontFace: SANS, fontSize: 17, color: DIM, lineSpacingMultiple: 1.3 });
const benefits = [
  ["Self-serve onboarding", "Install the app, point at a repo, done."],
  ["No glue code", "Webhooks and Actions are managed for you."],
  ["Consistent quorum everywhere", "Same reviewers across repo, ticket and PR."],
  ["Full visibility", "Risk, tests and history in one dashboard."],
];
benefits.forEach((b, i) => {
  const col = i % 1; // single column right
  const y = 2.0 + i * 1.18;
  const x = 8.05;
  card(s, x, y, 4.55, 1.0, CARD);
  dot(s, x + 0.28, y + 0.43, YELLOW, 0.14);
  s.addText(b[0], { x: x + 0.55, y: y + 0.14, w: 3.9, h: 0.35, fontFace: SANS, bold: true, fontSize: 15, color: TEXT });
  s.addText(b[1], { x: x + 0.55, y: y + 0.5, w: 3.9, h: 0.4, fontFace: SANS, fontSize: 12.5, color: DIM });
});

// ---------- Slide 7: Trust & audit ----------
s = p.addSlide();
bg(s);
kicker(s, "Trust");
title(s, "Built to be reviewed, not blindly trusted");
const trust = [
  ["Confidence on everything", "Each finding and test shows the percentage of the panel that agreed."],
  ["Dissent surfaced", "When reviewers disagree, you see it (for example, 2 of 5 flagged a flaky test)."],
  ["Human in the loop", "Select, edit, or ask the quorum to revise any test before it lands."],
  ["Every change is a PR", "Nothing is silently committed. A reviewable, linkable PR is the audit trail."],
];
trust.forEach((t, i) => {
  const col = i % 2, rowi = Math.floor(i / 2);
  const x = 0.7 + col * 6.05;
  const y = 2.2 + rowi * 1.85;
  card(s, x, y, 5.85, 1.6, CARD);
  s.addText(t[0], { x: x + 0.3, y: y + 0.22, w: 5.25, h: 0.4, fontFace: SANS, bold: true, fontSize: 17, color: YELLOW });
  s.addText(t[1], { x: x + 0.3, y: y + 0.68, w: 5.25, h: 0.8, fontFace: SANS, fontSize: 14.5, color: DIM, lineSpacingMultiple: 1.2 });
});

// ---------- Slide 8: Who it is for ----------
s = p.addSlide();
bg(s, "11181F");
kicker(s, "Who it is for");
title(s, "Scales one QE team across many");
const users = [
  ["Developers", "Inline quality feedback without becoming testing experts."],
  ["QE / SDET engineers", "Encode their judgment once, apply it across every team."],
  ["Platform teams", "Offer QE as a paved road, self-serve internal service."],
];
users.forEach((u, i) => {
  const x = 0.7 + i * (3.75 + 0.33);
  card(s, x, 2.3, 3.75, 2.4, CARD);
  circle(s, x + 0.3, 2.6, 0.55, YELLOW, String(i + 1));
  s.addText(u[0], { x: x + 0.3, y: 3.35, w: 3.15, h: 0.5, fontFace: HEAD, bold: true, fontSize: 19, color: TEXT });
  s.addText(u[1], { x: x + 0.3, y: 3.9, w: 3.2, h: 0.9, fontFace: SANS, fontSize: 14.5, color: DIM, lineSpacingMultiple: 1.2 });
});
s.addText("Quality stops being a bottleneck and becomes infrastructure.", { x: 0.72, y: 5.2, w: 11.8, h: 0.5, fontFace: SANS, italic: true, fontSize: 17, color: YELLOW });

// ---------- Slide 9: Closing ----------
s = p.addSlide();
bg(s);
circle(s, 5.95, 1.7, 1.4, YELLOW, "Q");
s.addText([
  { text: "Quack", options: { color: TEXT } },
  { text: "check", options: { color: YELLOW } },
], { x: 0.7, y: 3.4, w: 12, h: 1, align: "center", fontFace: HEAD, bold: true, fontSize: 54 });
s.addText("Quality engineering, delivered as a platform.", { x: 0.7, y: 4.5, w: 12, h: 0.5, align: "center", fontFace: SANS, fontSize: 19, color: DIM });
s.addText("Live demo ready  ·  github.com/cqta-dev/cqta-hackathon", { x: 0.7, y: 5.3, w: 12, h: 0.4, align: "center", fontFace: SANS, fontSize: 14, color: FAINT });
s.addText("Team Rubber Ducks · Robert Damiano · Lovet Nguatem", { x: 0.7, y: 6.7, w: 12, h: 0.4, align: "center", fontFace: SANS, bold: true, fontSize: 14, color: TEXT });

p.writeFile({ fileName: "quackcheck-pitch.pptx" }).then((f) => console.log("wrote", f));
