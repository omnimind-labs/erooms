// Publishes the built site (dist/) to the gh-pages branch, which GitHub Pages serves.
// Run through `npm run deploy`, which builds first.
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html is missing. Run `npm run deploy`, which builds first.');
  process.exit(1);
}

const remote = git(root, 'remote', 'get-url', 'origin');
const source = git(root, 'rev-parse', '--short', 'HEAD');
const dirty = git(root, 'status', '--porcelain') !== '';

// Serve the files as they are, without GitHub's Jekyll step.
writeFileSync(join(dist, '.nojekyll'), '');

// The branch holds only the latest build, so it is rebuilt from scratch each time.
const tmpGit = join(dist, '.git');
rmSync(tmpGit, { recursive: true, force: true });
try {
  git(dist, 'init', '-q', '-b', 'gh-pages');
  git(dist, 'config', 'user.name', git(root, 'config', 'user.name'));
  git(dist, 'config', 'user.email', git(root, 'config', 'user.email'));
  git(dist, 'add', '-A');
  git(dist, 'commit', '-q', '-m', `Deploy site build from ${source}${dirty ? ' (with uncommitted changes)' : ''}`);
  git(dist, 'push', '-q', '-f', remote, 'gh-pages');
} finally {
  rmSync(tmpGit, { recursive: true, force: true });
}

console.log(`Published build from ${source}${dirty ? ' plus uncommitted changes' : ''} to gh-pages.`);
console.log('GitHub Pages takes about a minute to show it.');
