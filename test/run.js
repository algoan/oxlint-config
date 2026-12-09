/**
 * Lints the fixtures with the shared configuration and checks the reported rules.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const oxlint = path.join(root, 'node_modules', '.bin', 'oxlint');

const lint = (file) => {
  const result = spawnSync(oxlint, ['-c', 'test/oxlint.config.ts', '--format', 'json', file], {
    cwd: root,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });
  assert.ok(result.stdout, `oxlint produced no output:\n${result.stderr}`);

  return JSON.parse(result.stdout).diagnostics.map((d) => d.code);
};

assert.deepEqual(lint('test/valid.ts'), [], 'valid.ts should not report anything');

assert.deepEqual(lint('test/invalid.ts').sort(), [
  'eslint(eqeqeq)',
  'eslint(no-console)',
  'eslint(no-magic-numbers)',
  'eslint(no-magic-numbers)',
  'eslint(no-var)',
  'typescript(explicit-member-accessibility)',
  'typescript(no-explicit-any)',
  // Type-aware rule: checks that oxlint-tsgolint runs.
  'typescript(no-floating-promises)',
]);

console.log('OK: the shared configuration reports the expected rules.');
