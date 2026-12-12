import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { postUpdatedDate } from '../src/lib/postUpdatedDate.ts';

function runGit(cwd: string, args: string[], env?: Record<string, string>): string {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    env: env ? { ...process.env, ...env } : process.env,
  }).trim();
}

test('falls back to fallback date when filePath is undefined', () => {
  assert.equal(postUpdatedDate(undefined, new Date('2026-11-15T00:00:00.000Z')), '2026-11-15');
});

test('uses git commit date for clean committed files and preserves newer fallback', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'post-updated-clean-'));
  try {
    runGit(dir, ['init']);
    runGit(dir, ['config', 'user.email', 'test@example.com']);
    runGit(dir, ['config', 'user.name', 'Test User']);

    mkdirSync(path.join(dir, 'content'), { recursive: true });
    const relPath = 'content/post.md';
    writeFileSync(path.join(dir, relPath), '# Hello\n', 'utf8');
    runGit(dir, ['add', relPath]);
    runGit(dir, ['commit', '-m', 'Initial commit'], {
      GIT_AUTHOR_DATE: '2026-10-15T12:00:00+08:00',
      GIT_COMMITTER_DATE: '2026-10-15T12:00:00+08:00',
    });

    assert.equal(
      postUpdatedDate(relPath, new Date('2026-10-01T00:00:00.000Z'), { cwd: dir }),
      '2026-10-15',
    );
    assert.equal(
      postUpdatedDate(relPath, new Date('2026-11-01T00:00:00.000Z'), { cwd: dir }),
      '2026-11-01',
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('uses mtime for untracked files and dirty tracked files', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'post-updated-dirty-'));
  try {
    runGit(dir, ['init']);
    runGit(dir, ['config', 'user.email', 'test@example.com']);
    runGit(dir, ['config', 'user.name', 'Test User']);

    mkdirSync(path.join(dir, 'content'), { recursive: true });
    const trackedPath = 'content/tracked.md';
    const trackedAbs = path.join(dir, trackedPath);
    writeFileSync(trackedAbs, '# Tracked\n', 'utf8');
    runGit(dir, ['add', trackedPath]);
    runGit(dir, ['commit', '-m', 'Initial commit'], {
      GIT_AUTHOR_DATE: '2026-10-15T12:00:00+08:00',
      GIT_COMMITTER_DATE: '2026-10-15T12:00:00+08:00',
    });

    // Uncommitted local edit with newer mtime
    writeFileSync(trackedAbs, '# Tracked updated\n', 'utf8');
    const editTime = new Date('2026-12-12T10:00:00+08:00');
    utimesSync(trackedAbs, editTime, editTime);
    assert.equal(
      postUpdatedDate(trackedPath, new Date('2026-10-01T00:00:00.000Z'), { cwd: dir }),
      '2026-12-12',
    );

    // Untracked new file
    const untrackedPath = 'content/untracked.md';
    const untrackedAbs = path.join(dir, untrackedPath);
    writeFileSync(untrackedAbs, '# Untracked\n', 'utf8');
    const createTime = new Date('2026-12-11T18:00:00+08:00');
    utimesSync(untrackedAbs, createTime, createTime);
    assert.equal(
      postUpdatedDate(untrackedPath, new Date('2026-12-01T00:00:00.000Z'), { cwd: dir }),
      '2026-12-11',
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
