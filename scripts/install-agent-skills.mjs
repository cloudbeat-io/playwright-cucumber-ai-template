#!/usr/bin/env node
// Installs CloudBeat's agent skills (cb-design, cb-generate, cb-run-manual, cb-run-auto) and the CloudBeat setup
// wizard from the locally installed CloudBeat CLI, for Claude Code, GitHub Copilot and Kiro:
//   npx cloudbeat-cli init --agent claude,copilot,kiro
// They come from the CLI in node_modules, so they always match the CLI version this project uses and nothing is
// downloaded. Runs after `npm install` (postinstall) and on its own as `npm run setup:agents [-- --force]`.
// Files you changed are left alone unless --force is given.
//
// After `npm install` it never fails the install: it skips on CloudBeat agents and CI (CB_AGENT, CI), and only
// warns when the CLI is missing (e.g. dev dependencies omitted) or too old.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AGENTS = 'claude,copilot,kiro';
const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fromInstall = process.env.npm_lifecycle_event === 'postinstall';
const force = process.argv.includes('--force');
const isSet = v => !!v && !['0', 'false', 'no'].includes(String(v).toLowerCase());

const done = (code, message) => {
    if (message) {
        console[code ? 'warn' : 'log'](`[agent skills] ${message}`);
    }
    process.exit(fromInstall ? 0 : code);
};

if (fromInstall && (isSet(process.env.CB_AGENT) || isSet(process.env.CI))) {
    done(0); // test runs need no agent skills
}

let cli;
try {
    const require = createRequire(path.join(projectDir, 'package.json'));
    const pkgPath = require.resolve('@cloudbeat/cli/package.json');
    const pkg = require(pkgPath);
    const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.['cloudbeat-cli'];
    cli = path.join(path.dirname(pkgPath), bin);
}
catch {
    done(1, '@cloudbeat/cli is not installed, so the CloudBeat agent skills were not installed. Run `npm install`, then `npm run setup:agents`.');
}

const args = [cli, 'init', projectDir, '--agent', AGENTS];
if (force) {
    args.push('--force');
}
const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
if (result.status !== 0) {
    done(1, `\`cloudbeat-cli init --agent ${AGENTS}\` failed. This template needs a CloudBeat CLI that ships the cb-* skills: update @cloudbeat/cli, then run \`npm run setup:agents\`.`);
}
done(0);
