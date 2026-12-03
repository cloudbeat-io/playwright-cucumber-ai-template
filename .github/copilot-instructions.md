# GitHub Copilot instructions

Project rules for all agents live in `AGENTS.md` in the repo root. Read it and follow it for layout, page
object rules, conventions, the agent skills (workflows) and connecting to CloudBeat. Edit `AGENTS.md`, not
this file, for anything that isn't specific to GitHub Copilot.

## GitHub Copilot specifics

- The workflows in "What the agent can do in this project" of `AGENTS.md` are skills in `.github/skills/`:
  `cb-design`, `cb-run-manual`, `cb-generate`, `cb-run-auto`, `cloudbeat-setup` (CloudBeat wizard and
  fixing broken tests) and `playwright-cli`. Invoke them as `/cb-design`, `/cb-generate`, … or use them whenever a
  request matches. If `.github/skills/cb-*` is missing, run `npm run setup:agents` (installs them from the
  CloudBeat CLI), then read the skill's `SKILL.md` and follow it.
- In the Copilot cloud agent, `.github/workflows/copilot-setup-steps.yml` installs them before the agent starts.
- `.claude/skills/` holds the Claude Code copies of the same skills (Claude Code tool names and slash
  commands). Some Copilot surfaces discover them too — when a skill exists in both places, use the
  `.github/skills/` copy.
- When any instructions (including CloudBeat's wizard files in `.claude/`) tell the user to type
  `! <command>` (a Claude Code feature), ask them to run `<command>` in their own terminal instead. Never ask
  for an API key or token in the chat.
- Never read, print or edit `~/.cloudbeat/config.json` — it contains the CloudBeat API key.
- The `cb-*` skills and the CloudBeat wizard are installed from the CloudBeat CLI and gitignored (see "Where
  the skills are" in `AGENTS.md`); don't edit them.
