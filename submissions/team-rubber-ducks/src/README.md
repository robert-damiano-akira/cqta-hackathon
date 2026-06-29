# Quackcheck (prototype UI)

A high-fidelity, front-end-only prototype of Quackcheck: an AI quorum quality
engineering assistant. There is **no backend and no model calls** here. The
deliberation, votes, risk ratings and generated tests are scripted fixtures so
the demo is fast, offline, and reliable on stage. The production platform would
run the real multi-vendor model quorum behind the same flow.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

Requires Node 18+.

## What to demo

Three stages map to the change lifecycle (tabs at the top):

1. **Onboard a repo** (the magic moment). Click `Scan repo` → the quorum
   deliberates → risk findings with majority-vote confidence, coverage gaps, and
   backfill tests. Select / edit / "ask the quorum to revise" each test, then
   `Assemble suite & open PR` to see the draft pull request and diff.
2. **New ticket.** Paste a user story + acceptance criteria → generates a test
   scaffold (`it.todo` per criterion) before code is written.
3. **Pull request.** Shows the Quackcheck GitHub Action picking up the scaffold
   and polishing it into real assertions, packaged into the PR.

## The quorum

Five specialist personas, each backed by a different vendor's model, vote on
every risk finding and proposed test. Consensus is a simple majority with a
confidence percentage. Edit `fixtures/quorum.ts` to retune the panel and
`fixtures/scenario.ts` to change the sample repo, findings and tests.

## Structure

```
src/
  App.tsx              tab shell (3 lifecycle stages)
  types.ts             shared types
  lib/consensus.ts     majority-vote tally + confidence
  fixtures/            quorum panel + sample-repo scenario (all mock data)
  components/          OnboardFlow, QuorumPanel, TestCard, PRPreview, ...
```
