---
inclusion: always
---

# Project rules

The project rules are shared by all AI agents and live in `AGENTS.md` in the repo root. Follow them for
layout, page object rules, conventions, and how to record scenarios or run manual test cases:

#[[file:AGENTS.md]]

Kiro skills are in `.kiro/skills/` (`cb-generate`, `cb-run-manual`, `cb-run-auto`, `playwright-cli`,
`cloudbeat-setup`). The `cb-*` and CloudBeat skills are installed by `npx cloudbeat-cli init` (see "Where the
skills come from" in `AGENTS.md`); don't edit them by hand.

When any instructions tell the user to type `! <command>` (a Claude Code feature), ask them to run
`<command>` in their own terminal instead.
