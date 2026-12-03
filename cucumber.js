// ──────────────────────────────────────────────────────────────────────────────
// A starting-point config for running tests via CloudBeat.
//
// ⚠️  Do NOT set '--paths' or '--tags' when running via the CloudBeat agent.
//     Hardcoding them here will interfere with CB execution.
//
//     Only set 'paths' and 'tags' for local runs (non-CB).
// ──────────────────────────────────────────────────────────────────────────────

const common = [
  '--require-module tsx/cjs',
  '--require support/**/*.ts',
  '--require steps/**/*.ts',
  // Only one formatter may write to the console (Cucumber keeps the last one). On a CloudBeat agent that must be
  // the CloudBeat formatter (it writes the results CloudBeat reads); the readable log then goes to a file.
  process.env.CB_AGENT === 'true' ? '--format @cloudbeat/cucumber --format pretty:reports/cucumber-pretty.txt' : '--format pretty',
  '--format html:reports/cucumber-report.html',
  '--parallel 1',
].join(' ');

module.exports = {
  default: common,
};
