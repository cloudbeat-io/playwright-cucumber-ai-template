# CLAUDE.md

Project rules for all agents live in `AGENTS.md` — edit that file, not this one, for anything that isn't
specific to Claude Code. Ignore project context from parent directories that describes other projects.

@AGENTS.md

## Claude Code specifics

- The workflows in "What the agent can do in this project" are slash commands here:
  - `/cb-design` — test cases from a Jira story or acceptance criteria, created in Xray and linked to the story;
  - `/cb-run-manual` — run a manual test case with the user in a visible browser and write a report;
  - `/cb-generate` — automate an Xray test case, a manual test case, a recording or a described flow;
  - `/cb-run-auto` — run the automated tests locally or on CloudBeat, explain runs and failures;
  - `/cloudbeat-fix` — fix a test CloudBeat Test Health flagged as broken or flaky;
  - `/cloudbeat`, `/cloudbeat-sync`, `/cloudbeat-kit` — connect the project to CloudBeat, upload the code,
    change kit options;
  - `/playwright-cli` — drive a browser from the terminal (used by the skills above).

  Use them whenever a request matches, even when the user doesn't type the command.
- If `.claude/skills/cb-*` or `.claude/commands/` is missing, run `npm run setup:agents` (it installs them from
  the CloudBeat CLI), then read the skill's `SKILL.md` and follow it; the slash commands appear in the next
  session.
- Before any CloudBeat command, including inside `/cloudbeat`, `/cloudbeat-sync`, `/cloudbeat-kit` and
  `/cloudbeat-fix`, use "Connecting to CloudBeat" from `AGENTS.md` instead of their own CLI-finding and login
  steps: it uses the locally installed CLI (`npx cloudbeat-cli`) and asks for a custom CloudBeat URL. The login
  command the user types in the prompt is `! npx cloudbeat-cli login`.
- The CloudBeat skills and commands are installed from the CloudBeat CLI and gitignored; don't edit them.
