import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

test('uses an isolated in-memory database during production builds', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bfo-build-db-'));
  const databasePath = path.join(tempDir, 'runtime.sqlite');
  const dbModulePath = path.join(process.cwd(), 'src/lib/db.ts');
  const script = `
    const { db } = await import(${JSON.stringify(dbModulePath)});
    if (!db.prepare("SELECT name FROM sqlite_master WHERE name = 'audit_logs'").get()) {
      throw new Error('Database schema was not initialized');
    }
    db.close();
  `;

  try {
    const result = spawnSync(
      process.execPath,
      ['--import', 'tsx', '--input-type=module', '-e', script],
      {
        cwd: process.cwd(),
        encoding: 'utf8',
        env: {
          ...process.env,
          DATABASE_PATH: databasePath,
          NEXT_PHASE: 'phase-production-build',
          NODE_ENV: 'production',
        },
      },
    );

    assert.equal(result.status, 0, result.stderr || result.error?.message);
    assert.equal(fs.existsSync(databasePath), false);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
