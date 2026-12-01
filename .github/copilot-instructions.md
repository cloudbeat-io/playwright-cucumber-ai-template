# GitHub Copilot instructions

Project rules for all agents live in `AGENTS.md` in the repo root. Read it and follow it for layout, page
object rules, conventions, the agent skills (workflows) and connecting to CloudBeat. Edit `AGENTS.md`, not
this file, for anything that isn't specific to GitHub Copilot.

## GitHub Copilot specifics

- Copilot's skills are in `.github/skills/`: `test-record`, `test-run-manual`, `playwright-cli`,
  `cloudbeat-setup` and `cloudbeat-results`. They can be invoked as `/test-record`, `/test-run-manual`, etc.
  Use them for the matching tasks in the "Agent skills" table of `AGENTS.md`.
- `.claude/skills/` holds the Claude Code copies of the same skills (Claude Code tool names and slash
  commands). Some Copilot surfaces discover them too — when a skill exists in both places, use the
  `.github/skills/` copy.
- When any instructions (including CloudBeat's wizard files in `.claude/`) tell the user to type
  `! <command>` (a Claude Code feature), ask them to run `<command>` in their own terminal instead. Never ask
  for an API key or token in the chat.
- Never read, print or edit `~/.cloudbeat/config.json` — it contains the CloudBeat API key.
- When you change a skill, apply the same change to its `.claude/skills/` and `.kiro/skills/` copies (see
  "Keeping skills in sync" in `AGENTS.md`).
