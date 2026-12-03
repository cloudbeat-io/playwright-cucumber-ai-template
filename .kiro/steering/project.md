---
inclusion: always
---

# Project rules

The project rules are shared by all AI agents and live in `AGENTS.md` in the repo root. Follow them for
layout, page object rules, conventions, and the testing workflows the agent runs:

#[[file:AGENTS.md]]

Kiro skills are in `.kiro/skills/`: `cb-design`, `cb-run-manual`, `cb-generate`, `cb-run-auto`,
`cloudbeat-setup` (CloudBeat wizard and fixing broken tests) and `playwright-cli` — see "What the agent can do in
this project" in `AGENTS.md` and use them whenever a request matches. The `cb-*` skills and the CloudBeat wizard
are installed from the CloudBeat CLI by `npm install` and gitignored; if they are missing, run
`npm run setup:agents`. Don't edit them.

When any instructions tell the user to type `! <command>` (a Claude Code feature), ask them to run
`<command>` in their own terminal instead.
