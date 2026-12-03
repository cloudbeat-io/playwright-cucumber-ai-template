# Playwright + Cucumber AI Template

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Playwright](https://img.shields.io/badge/Playwright-1.57-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/CucumberJS-12-23D96C?logo=cucumber&logoColor=white)](https://github.com/cucumber/cucumber-js)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Runs on CloudBeat](https://img.shields.io/badge/runs%20on-CloudBeat-1B6AA4)](https://cloudbeat.io)

A ready-to-use boilerplate for BDD UI test automation with
[CucumberJS](https://github.com/cucumber/cucumber-js) + [Playwright](https://playwright.dev/) in
TypeScript, set up for AI coding agents ([Claude Code](https://claude.com/claude-code),
[GitHub Copilot](https://github.com/features/copilot), [Kiro](https://kiro.dev) and others that read `AGENTS.md`) and for running on [CloudBeat](https://cloudbeat.io).

The sample suite tests [Brewline Coffee](https://brewline.cloudbeat.io), CloudBeat's demo coffee shop —
browsing the roasts, the cart, signing in and checkout, including the error cases — so you can see every piece
working before pointing it at your own application. Sign in there with any email and the password `demo-pass`;
no payment is taken.

Created by the [CloudBeat](https://cloudbeat.io) team (CBNR Cloud Solutions LTD) and published for public use
under the [Apache License 2.0](LICENSE) — use it, fork it, and adapt it to your own projects.

## Why Gherkin + code, for AI agents

A test written only in code tells an agent *how* it clicks, but not *what* it is meant to prove.
Here every test has two layers:

```gherkin
Scenario: Place an order
  Given I am signed in
  And I add 2 bags of "cloud-forest" to the cart
  When I check out with name "Jane Doe", address "1 Harbor Road, Portland" and the test card
  Then the order is confirmed with an order number
  And the cart badge shows 0
```

- **The feature file** states the intent in plain language — the part people review and the agent
  must keep true.
- **Page objects and thin step definitions** hold the *how* — locators and actions, in one place
  per page.

An agent that records a new flow, fixes a broken locator or runs a manual test case can read the
intent, reuse existing steps, and change only the code that has to change. The conventions it
follows are written down in [`AGENTS.md`](AGENTS.md).

## Best practices it shows

Use it as a reference even if you don't use an AI agent. Each practice is in the code, and the rules are written
down in [`AGENTS.md`](AGENTS.md) so people and agents keep following them.

**Playwright + Cucumber**

| Practice | Where |
|---|---|
| Intent in Gherkin, mechanics in code: features say *what*, thin steps glue, page objects say *how* | `features/`, `steps/`, `pages/` |
| One page object per page; every locator and method has a short description of what it is on the page; navigation methods return the next page | `pages/*Page.ts`, shared parts in `pages/components/` |
| No raw locators and no browser handling in steps; no `expect` in page objects | `steps/*.steps.ts` |
| User-facing locators (`getByRole`, `getByLabel`, `getByText`), the app's test attribute as fallback | `pages/` |
| No fixed sleeps and no `networkidle`: auto-waiting and web-first `expect` | `pages/`, `steps/` |
| Reusable, parameterised steps; `Scenario Outline` + `Examples` for data, including the error cases | `features/brewline/*.feature` |
| Every page opened through one helper that checks the HTTP answer, so an outage fails as "The application answered HTTP 503", not as a confusing assertion | `support/navigation.ts` |
| A fresh browser context per scenario; values passed between steps on the World | `support/world.ts` (`this.remembered`) |
| Fail fast: actions give up after 10 s, steps after 30 s | `support/world.ts` |
| Environment and secrets from environment variables, never hardcoded | `support/config.ts` (`BASE_URL`, `APP_PASSWORD`) |
| Debugging without code changes: headed by default, `HEADLESS`, `SLOWMO`, `KEEP_OPEN`, `PWDEBUG` | `support/world.ts`, [Debugging](#debugging) |

**CloudBeat integration**

| Practice | Where |
|---|---|
| One switch: the CloudBeat agent sets `CB_AGENT=true`; everything CloudBeat-specific depends on it, so the same code runs locally | `support/world.ts`, `cucumber.js` |
| Results through the `@cloudbeat/cucumber` formatter, the only one writing to the console on the agent (the readable log goes to `reports/cucumber-pretty.txt`) | `cucumber.js` |
| The remote browser CloudBeat provides (`PW_TEST_CONNECT_WS_ENDPOINT`), a local browser otherwise | `support/world.ts` |
| Evidence on failure: a screenshot of every failed step, a trace and a video (every tab) of every failed scenario | `support/world.ts` |
| No `paths` or `tags` in the config: CloudBeat chooses what to run | `cucumber.js` |
| A scenario tagged `@xray=<KEY>` reports its result to that Xray test | `AGENTS.md` › Connecting to Xray |
| Passwords and other secrets as CloudBeat environment variables, not in the repository | `support/config.ts` |

## What you get

- **Gherkin features + page objects + thin step definitions**, with documented conventions
  (`AGENTS.md`) that both humans and AI agents follow.
- **`/cb-design`** — an agent skill that designs manual test cases from a Jira story or acceptance criteria,
  checks them against the app in a browser, and creates them in Xray linked to the story.
- **`/cb-generate`** — an agent skill that turns a recorded or described user flow, or an Xray test case,
  into a Cucumber scenario, page objects and step definitions, and runs it.
- **`/cb-run-manual`** — an agent skill that runs a *manual* test case (from Xray, a file, Jira, or chat) in
  a live browser, asks the tester for missing data or help finding elements, shows progress, and
  writes an HTML/Markdown/JUnit report.
- **CloudBeat integration** — video, trace and screenshot attachments on failures when running on
  CloudBeat; remote browser support.
- **`/cloudbeat`** and **`/cb-run-auto`** — connect the project to CloudBeat and upload it straight from your
  agent, run tests locally or on CloudBeat, and ask about run results and failures.
- **`/cloudbeat-fix`** — fixes a test that CloudBeat Test Health flagged as broken or flaky, from the failure
  context CloudBeat collected.
- The `cb-*` skills and the CloudBeat wizard come from the CloudBeat CLI: `npm install` installs them from the
  CLI version in `package.json` (nothing else is downloaded, so it works on closed networks), and
  `npx cloudbeat-cli init --agent claude,copilot,kiro` installs them into any other test project.
- Debug helpers: headed by default, `SLOWMO`, `KEEP_OPEN`, `PWDEBUG`.

## Quick start

Requires Node.js 18+ and npm.

```bash
git clone https://github.com/cloudbeat-io/playwright-cucumber-ai-template.git
cd playwright-cucumber-ai-template
npm install                       # install dependencies and the CloudBeat agent skills
npx playwright install chromium   # install the Chromium browser
npm test                          # run the sample suite in a visible browser
```

Then open the folder in Claude Code, GitHub Copilot or Kiro and try `/cb-generate` with a flow of your own.
If the agent doesn't list the `cb-*` skills (for example because npm ran with `--ignore-scripts`), run
`npm run setup:agents` and start a new agent session.

## Running Tests

```bash
npm test                  # run the full suite
npm run test:brewline     # run only features/brewline
npm run test:smoke        # run only @smoke scenarios
HEADLESS=1 npm test       # without a visible browser (CI)
```

Run a single feature file or scenario directly:

```bash
npx cucumber-js features/brewline/checkout.feature
npx cucumber-js features/brewline/checkout.feature --name "^Place an order$"
```

Tests run in a headed Chromium window by default so you can watch the browser as the scenario
executes. An HTML report is written to `reports/cucumber-report.html` after each run.

### Configuration

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | `https://brewline.cloudbeat.io` | Root URL of the application under test |
| `APP_USER` | `jane@example.test` | Email for the `I am signed in` step |
| `APP_PASSWORD` | `demo-pass` | Password for the `I am signed in` step |
| `HEADLESS` | off | `1` hides the browser |
| `SLOWMO` | `0` | Delay in ms before every browser action |
| `KEEP_OPEN` | off | `1` keeps the browser open after a failing scenario |

Defaults live in `support/config.ts`. Keep real credentials out of the repo — set them in the
environment or in CloudBeat.

## Debugging

### Slow the browser down — `SLOWMO`

`SLOWMO` adds a delay (in milliseconds) before every browser action — clicks, typing,
navigation — so you can watch each step happen.

```bash
SLOWMO=1000 npm run test:brewline
```

### Keep the browser open when a test fails — `KEEP_OPEN`

By default the browser closes at the end of every scenario. Set `KEEP_OPEN=1` to leave the window
on screen after a **failing** scenario so you can inspect the page (passing scenarios still close
normally). The test process will not exit while a window is open — close it or press `Ctrl+C`.

```bash
SLOWMO=1000 KEEP_OPEN=1 npm run test:brewline
```

> Tip: for a full step-by-step debugger, prefix any command with `PWDEBUG=1`
> (e.g. `PWDEBUG=1 npx cucumber-js features/brewline/sign-in.feature`). This opens the Playwright
> Inspector, pauses before each action, and keeps the browser open.

## Working with an AI agent

`npm install` installs CloudBeat's skills for Claude Code (`.claude/skills/`), GitHub Copilot (`.github/skills/`)
and Kiro (`.kiro/skills/`) from the CloudBeat CLI; the repo holds the project rules in `AGENTS.md`, which also
tells the agent which workflow to use for which request. Claude Code reads it through `CLAUDE.md`, GitHub
Copilot directly and through `.github/copilot-instructions.md`, Kiro through `.kiro/steering/project.md`,
and other agents (Codex, Cursor, Gemini CLI, …) read it directly; agents without skill support follow the
`SKILL.md` files as plain instructions.

GitHub Copilot picks up the skills in VS Code agent mode, Copilot CLI and the Copilot cloud agent; invoke
them as `/cb-generate`, `/cb-run-manual`, … or just describe the task. For the cloud agent,
`.github/workflows/copilot-setup-steps.yml` installs the dependencies and the skills before it starts.

The skills are gitignored rather than committed, so they always match the CLI version in `package.json`. To get
newer ones, update `@cloudbeat/cli` and run `npm install` (or `npm run setup:agents`; add `-- --force` to replace
files you changed). Put your own rules in `AGENTS.md`, not in the skill files.

| Skill | What it does |
|---|---|
| `cb-design` | Story or acceptance criteria → manual test cases, checked in the app, created in Xray and linked to the story |
| `cb-generate` | Recording / chat description / Xray test case → `.feature` + page objects + step definitions, then runs the new scenario |
| `cb-run-manual` | Executes a manual test case step by step in a visible browser and writes a test report |
| `playwright-cli` | Low-level browser control used by the skills above |
| `cloudbeat-setup` | CloudBeat's own setup wizard (`/cloudbeat`, `/cloudbeat-sync`, `/cloudbeat-kit` in Claude Code): create the CloudBeat project, upload or Git-sync the code |
| `cb-run-auto` | Runs the tests locally or on CloudBeat and answers questions about runs, results and failures |
| `/cloudbeat-fix` | Fixes a test that CloudBeat Test Health flagged as broken or flaky (a Claude Code command; other agents follow `.claude/commands/cloudbeat-fix.md`) |

### Record a new scenario

**Option A — record your own clicks (Playwright codegen)**

```bash
npm run record -- https://brewline.cloudbeat.io
```

A browser and the Playwright Inspector open. Click through the flow; every action is written to
`recordings/codegen.js` (gitignored). Use the Inspector's assertion tools to capture expected results
too. Close the window when done, then ask the agent:

```
/cb-generate convert recordings/codegen.js into a scenario in features/brewline/checkout.feature
```

**Option B — describe the flow in chat**

```
/cb-generate Sign in, add a bag of Midnight Oil to the cart, open the cart, keep shopping, add a bag
of Ember Decaf, and check that the cart total is $33. Open the browser headed so I can watch.
```

The agent opens a browser session, performs the steps, harvests locators, writes the Gherkin, page
objects and any missing step definitions (reusing existing steps), and runs the new scenario.

### Run a manual test case

```
/cb-run-manual
```

The agent asks where the test case is (file — txt, docx, pdf, xlsx… —, Jira issue, or pasted text),
lists the steps and asks for any missing test data, then runs them in a visible browser and shows
progress after each step:

```
[████████░░░░░░░░░░░░] 40%  4/10 steps  ✅ 4  ❌ 0  ⛔ 0  ⏭️ 0
Next: step 5 — Click "Checkout"
```

If it can't find an element, it asks you to mark it on the screen, click it in the browser, or
describe it. At the end it writes `report.md`, `report.html` and `junit.xml` (with screenshots) to
`test-results/<test-case>-<timestamp>/`. The JUnit file can be imported into other tools; the CloudBeat
CLI currently has no command for uploading results of tests run outside CloudBeat.

For Jira, either connect a Jira/Atlassian MCP server to your agent, or set `JIRA_BASE_URL`,
`JIRA_EMAIL` and `JIRA_API_TOKEN` in the environment.

### Using playwright-cli by hand

```bash
npx playwright-cli -s=rec open https://brewline.cloudbeat.io/login --headed
npx playwright-cli -s=rec snapshot           # element refs (e.g. e11)
npx playwright-cli -s=rec fill e11 "jane@example.test"   # prints the equivalent Playwright code
npx playwright-cli -s=rec recording-start    # ...interact... then:
npx playwright-cli -s=rec recording-stop     # prints all recorded actions
npx playwright-cli -s=rec close
npx playwright-cli show                      # dashboard of all running sessions
```

CLI output (snapshots, logs) goes to `.playwright-cli/` (gitignored — it may contain credentials).

## Running on CloudBeat

The suite runs on CloudBeat as a CucumberJs project as-is. When the CloudBeat agent runs it
(`CB_AGENT=true`), `support/world.ts`:

- connects to the remote browser provided by CloudBeat (`PW_TEST_CONNECT_WS_ENDPOINT`),
- reports results through the `@cloudbeat/cucumber` formatter,
- attaches a screenshot to every failed step, and a trace and video to every failed scenario.

Don't hardcode `paths` or `tags` in `cucumber.js` — CloudBeat passes them itself.

### From your AI agent

The CloudBeat CLI does the work; the agent drives it. `npm i` installs it with the project (`npx cloudbeat-cli`),
so it works on closed networks without downloading anything else.

The first time, the agent asks whether to use CloudBeat cloud (`https://api.cloudbeat.io`, the default) or your
own CloudBeat installation, saves the URL in `~/.cloudbeat/config.json`, and asks you to log in. The API key is
typed into the CLI, never into the chat. To do the same by hand:

```bash
npm run cloudbeat:set-url -- https://cloudbeat.company.local   # your installation's API URL; or: default
npx cloudbeat-cli login                                          # asks for the API key only
npx cloudbeat-cli whoami                                         # check the connection
```

Behind a company certificate authority, set `NODE_EXTRA_CA_CERTS=/path/to/company-ca.pem` first.

| Ask | In Claude Code | What happens |
|---|---|---|
| Connect this project to CloudBeat | `/cloudbeat` | Checks the CloudBeat Kit (already set up in this template), creates the CloudBeat project (type `CucumberJs`), and delivers the code by Git integration or upload. Asks before creating anything. |
| Upload the latest code | `/cloudbeat-sync` | Git sync, or packs and uploads the folder (`.gitignore` is honored; `node_modules`, `.env*`, `.claude/` are never uploaded). |
| Run the smoke suite on CloudBeat | `/cb-run-auto run suite "Smoke" on CloudBeat` | Starts the suite, waits, saves a JUnit report to `test-results/cloudbeat/`, summarises failures and maps them to `features/`. |
| What failed in run 12345? | `/cb-run-auto what failed in run 12345?` | Fetches the result of that run and explains the failures. |

In GitHub Copilot, Kiro and other agents, just ask in plain words — the `cloudbeat-setup` and `cb-run-auto` skills
are listed in `AGENTS.md`. The project and delivery method are remembered in `.cloudbeat/setup.md` (no
secrets; safe to commit).

The CLI can't list past runs yet, so for questions about an earlier run give the agent its run id (it's
in the URL of the result page in CloudBeat).

## Project Structure

```
.
├── features/brewline/            # Gherkin feature files
│   ├── browse.feature
│   ├── cart.feature
│   ├── sign-in.feature
│   └── checkout.feature
├── steps/                        # Thin step glue: page objects + assertions
│   ├── browse.steps.ts
│   ├── cart.steps.ts
│   ├── sign-in.steps.ts
│   └── checkout.steps.ts
├── pages/                        # One class per page; all locators live here
│   ├── components/HeaderComponent.ts
│   ├── HomePage.ts
│   ├── ShopPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   ├── SignInPage.ts
│   ├── CheckoutPage.ts
│   └── OrderConfirmationPage.ts
├── support/
│   ├── config.ts                 # BASE_URL, credentials, test data
│   ├── navigation.ts             # Opens pages and checks the HTTP answer
│   └── world.ts                  # Browser per scenario, CloudBeat hooks, debug options
├── scripts/cloudbeat-set-url.mjs # Saves the CloudBeat URL for the CLI (custom / self-hosted CloudBeat)
├── scripts/install-agent-skills.mjs # npm install / npm run setup:agents: CloudBeat skills from the CLI
├── .claude/skills/               # Claude Code skills: playwright-cli; cb-design, cb-generate, cb-run-manual,
│                                 #   cb-run-auto, cloudbeat-setup (installed from the CloudBeat CLI, gitignored)
├── .claude/commands/             # /cloudbeat, /cloudbeat-sync, /cloudbeat-kit, /cloudbeat-fix (installed, gitignored)
├── .claude/settings.json         # Blocks agents from reading ~/.cloudbeat (API key)
├── .github/skills/               # GitHub Copilot copies of the same skills (+ a cloudbeat-setup pointer)
├── .github/copilot-instructions.md # Points GitHub Copilot to AGENTS.md + Copilot specifics
├── .github/workflows/copilot-setup-steps.yml # Prepares the Copilot cloud agent (npm ci + skills)
├── .kiro/skills/                 # Kiro copies of the same skills (+ a cloudbeat-setup pointer)
├── .kiro/steering/project.md     # Points Kiro to AGENTS.md
├── AGENTS.md                     # Project rules for all AI agents (and humans)
├── CLAUDE.md                     # Imports AGENTS.md + Claude Code specifics
├── LICENSE                       # Apache 2.0
├── NOTICE                        # Copyright and attribution
├── cucumber.js                   # Cucumber configuration
├── tsconfig.json
└── package.json
```

Generated, gitignored: `reports/` (Cucumber HTML report, CloudBeat attachments), `test-results/`
(manual test runs, CloudBeat run reports), `recordings/` (codegen output), `.playwright-cli/`.

### How the pieces fit together

- **Feature files** describe *what* to test, in Gherkin (`Given / When / Then`).
- **Step definitions** map each Gherkin line to code. They stay thin: create a page object, call it,
  assert with `expect`.
- **Page objects** know *how* to find and use elements on one page. Every locator and method has a
  short description of what it is on the page.
- **Support** (`support/world.ts`) launches a browser and page before each scenario and cleans up
  afterwards.

## Adapting the template to your application

1. Set `BASE_URL` (or change the default in `support/config.ts`) to your application.
2. Replace `features/brewline/`, the Brewline page objects and step definitions with your own —
   the fastest way is `/cb-generate` with a description of your first flow.
3. Update `AGENTS.md` (intro, commands, locator fallback attribute) and the `package.json`
   name/scripts.
4. Put rules specific to your app in `AGENTS.md`: the `cb-generate` skill studies the project (and reads
   `AGENTS.md`) before writing code. Don't edit the `cb-*` skills themselves; updating `@cloudbeat/cli` and running `npm install` updates them.

## Adding a Step Definition by hand

```ts
import { When } from '@cucumber/cucumber';
import { CbWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';

When('I sort products by {string}', async function (this: CbWorld, option: string) {
    await new InventoryPage(this.page).sortBy(option);
});
```

- `{string}`, `{int}` and `{float}` capture values from the Gherkin step and pass them as arguments.
- `this.page` is the Playwright page created by `support/world.ts`.
- Keep the step text identical between the `.feature` file and the step definition — Cucumber
  matches them by that text. If a step has no definition, Cucumber prints a suggested snippet.

## License

Licensed under the [Apache License, Version 2.0](LICENSE). Copyright 2026 CBNR Cloud Solutions LTD.
Created by the [CloudBeat](https://cloudbeat.io) team for public use; see [NOTICE](NOTICE).

"CloudBeat" and the CloudBeat logo are trademarks of CBNR Cloud Solutions LTD. The license does not
grant permission to use them, other than to describe where this template comes from.
