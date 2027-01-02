import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';
import { Pool } from 'pg';
import { migrate } from '../packages/db/src/migrate';
import { deletePhoto, mediaVersions } from '../packages/runtime/src/media-storage';

// Spec P21. The matrix exercises real sign-ins, immutable cohorts and readiness
// writes. Never point it at the long-lived database or another run's fixtures.
const source = new URL(process.env.TEST_DATABASE_URL ?? '');
const local = (url: URL) => ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
if (
  !local(source) ||
  !source.pathname.endsWith('_test') ||
  !local(new URL(process.env.MINIO_ENDPOINT ?? 'http://127.0.0.1:9000'))
)
  throw Error('Browser checks require isolated local services');
const name = 'meetwell_browser_' + randomUUID().replaceAll('-', '') + '_test';
process.env.MEDIA_BUCKET = 'meetwell-private-test';
const env = { ...process.env };
for (const prefix of ['', 'IDENTITY_', 'APP_', 'SAFETY_', 'OPS_']) {
  const key = 'TEST_' + prefix + 'DATABASE_URL';
  const url = new URL(env[key] ?? '');
  if (url.host !== source.host || url.pathname !== source.pathname)
    throw Error('Test roles must share the isolated local database');
  url.pathname = '/' + name;
  env[key] = url.href;
}
const cluster = new Pool({ connectionString: source.href });
const require = createRequire(import.meta.url);
async function run() {
  const child = spawn(
    process.execPath,
    [require.resolve('@playwright/test/cli'), 'test', ...process.argv.slice(2)],
    { env, stdio: 'inherit', windowsHide: true },
  );
  return await new Promise<number>((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code) => resolve(code ?? 1));
  });
}
async function cleanupMedia() {
  const db = new Pool({ connectionString: env.TEST_DATABASE_URL! });
  try {
    const ids = new Set(
      (await db.query<{ id: string }>('SELECT id FROM app.media')).rows.map((row) => row.id),
    );
    const present = new Set((await mediaVersions()).map((item) => item.key));
    for (const id of ids) if (present.has(id)) await deletePhoto(id);
  } finally {
    await db.end();
  }
}
async function dropFixture() {
  // Observe server shutdown before dropping this run's database. Never
  // terminate other sessions or use DROP ... FORCE.
  const deadline = Date.now() + 10000;
  while (
    (
      await cluster.query(
        "SELECT 1 FROM pg_stat_activity WHERE datname=$1 AND backend_type='client backend'",
        [name],
      )
    ).rowCount
  ) {
    if (Date.now() >= deadline) throw Error('Browser fixture is still in use');
    await wait(50);
  }
  await cluster.query(`DROP DATABASE "${name}"`);
}
try {
  if (!/^meetwell_browser_[a-f0-9]{32}_test$/.test(name)) throw Error('Invalid fixture name');
  await cluster.query(`CREATE DATABASE "${name}"`);
  try {
    await migrate(env.TEST_DATABASE_URL!);
    try {
      process.exitCode = await run();
    } finally {
      await cleanupMedia();
    }
  } finally {
    await dropFixture();
  }
} finally {
  await cluster.end();
}
