const { execFileSync } = require('node:child_process');
const { existsSync } = require('node:fs');

if (existsSync('.git')) {
  execFileSync('git', ['config', 'core.hooksPath', '.githooks'], {
    stdio: 'inherit'
  });
  console.log('Configured Git hooks from .githooks');
} else {
  console.log('No .git directory found; skipped Git hook configuration');
}
