# 🐤 Team Rubber Ducks

## Project Title
Quackcheck - an AI quorum quality engineering assistant

## Participant(s)
- Robert Damiano
- Lovet Nguatem

## Problem Statement
Quality engineering expertise lives in a few specialists' heads and does not
scale across teams. Tests get written late, coverage gaps go unnoticed, and a
single AI model cannot be trusted to gate quality on its own.

## Solution Summary
Quackcheck reframes quality engineering as a self-serve platform that escorts a
change through its whole lifecycle: onboard a repo (risk rating, coverage gap
analysis, backfilled tests), shape tests from a ticket's user story and
acceptance criteria, and polish them on the pull request via a GitHub Action.
The key innovation is an **AI quorum**: five specialist personas, each backed by
a different vendor's model (Anthropic, OpenAI, Google), vote on every risk and
proposed test. Consensus is a majority vote with a confidence percentage, and
dissent is shown, so the developer can trust and review what the AI proposes.

## Target Users
- Developers who want inline quality feedback without being testing experts
- QE / SDET engineers who want to scale their judgment across many teams
- Platform teams offering QE as a paved road, self-serve service

## Tech Stack
- TypeScript, React, Vite (front-end prototype)
- Conceptual platform: multi-vendor model quorum + GitHub Action

## Architecture Overview
One shared "quorum" engine powers three surfaces across the change lifecycle:
repo onboarding (batch), ticket-to-scaffold, and a PR GitHub Action. See
`docs/` for the lifecycle diagram and the sample workflow.

## Repository Structure
- src/: front-end prototype (Vite + React + TS). See src/README.md to run it.
- presentation/: pitch slides and visuals
- docs/: lifecycle diagram, sample GitHub Action workflow

## Setup Instructions
1. `cd src`
2. `npm install`
3. Requires Node 18+

## Run Instructions
1. `npm run dev` then open http://localhost:5173
2. `npm run build` to type-check and produce a production build

## Demo Instructions
Open the app and stay on **Stage 1, Onboard a repo**. Click `Scan repo`, watch
the quorum deliberate, review the risk findings and coverage gaps, then select,
edit, or ask the quorum to revise the backfill tests. Click `Assemble suite &
open PR` to see the draft pull request. Stages 2 and 3 show the ticket and PR
touchpoints.

> Note: this is a front-end prototype. The deliberation, votes and tests are
> scripted fixtures; no model is called during the demo.

## Presentation
- Slides: presentation/
- Video (optional): <link>

## Known Limitations
- Front-end only: the model quorum is mocked, not wired to live providers.
- Single bundled sample repo scenario; not yet a real repo scanner.
- The GitHub Action is illustrated, not executed live.

## License
MIT (see LICENSE if added).
