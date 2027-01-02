import { randomBytes, randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Pool } from 'pg';
import { expect, it, vi } from 'vitest';
import { startWorker } from '../../apps/worker/src/worker';
import { registerConnectionJobs } from '../../apps/worker/src/connections';
import { Envelope } from '../../packages/db/src/encryption';
import { FeedbackStore } from '../../packages/db/src/feedback';
import { LifecycleStore } from '../../packages/db/src/lifecycle';
import { LifecycleArtifacts } from '../../packages/runtime/src/lifecycle-artifacts';
import { deletePhoto } from '../../packages/runtime/src/media-storage';
import { monitoredJob } from '../../packages/runtime/src/monitoring';
import { backupDatabase, restoreDatabase } from '../../scripts/database-backup';
import { syntheticProfile } from '../fixtures/accounts';
import { connectionFixture } from '../fixtures/connections-db';
import { privateFields, scanPrivateFields } from '../fixtures/privacy-scan';
import { waitForDatabaseDisconnect } from '../fixtures/restore-cleanup';

type Fixture = ReturnType<typeof connectionFixture>;
type Secrets = {
  memberA: string;
  memberB: string;
  memberEmail: string;
  token: string;
  caseId: string;
  venue: string;
};

// Observe the spans emitted by pg-boss's existing OpenTelemetry peer in memory.
// No SDK, trace exporter, network destination or global provider registration.
async function tracedWorker(url: string, spans: unknown[]) {
  const worker = createRequire(resolve('apps/worker/package.json'));
  const { trace } = createRequire(worker.resolve('pg-boss'))('@opentelemetry/api') as {
    trace: { getTracerProvider(): { getTracer(scope: string, version?: string): unknown } };
  };
  const provider = trace.getTracerProvider();
  const original = provider.getTracer.bind(provider);
  const spy = vi.spyOn(provider, 'getTracer').mockImplementation((scope, version) =>
    scope !== 'pg-boss'
      ? original(scope, version)
      : {
          startSpan(name: string, options: unknown) {
            const events: unknown[] = [];
            const record = (...args: unknown[]) => events.push(args);
            return {
              setAttribute: record,
              setStatus: record,
              addLinks: record,
              recordException(error: Error) {
                record({
                  ...error,
                  message: error.message,
                  stack: error.stack,
                  cause: error.cause,
                });
              },
              end() {
                spans.push({ name, options, events });
              },
            };
          },
        },
  );
  const connection = new URL(url);
  connection.searchParams.set('options', '-c role=meetwell_worker');
  try {
    return await startWorker(connection.toString());
  } finally {
    spy.mockRestore();
  }
}

async function scanWorker(f: Fixture, secrets: Secrets) {
  const spans: unknown[] = [];
  const boss = await tracedWorker(f.url, spans);
  try {
    await registerConnectionJobs(boss, f.connections);
    await boss.createQueue('privacy.failure');
    await boss.work('privacy.failure', () =>
      monitoredJob(async () => {
        throw Error(JSON.stringify({ ...privateFields, ...secrets }));
      }),
    );
    const sent = await boss.send('connections.deliver', {});
    const failed = await boss.send('privacy.failure', {}, { retryLimit: 0 });
    await expect
      .poll(
        async () =>
          (
            await f.admin.query(
              "SELECT 1 FROM queue.job WHERE (id=$1 AND state='completed') OR (id=$2 AND state='failed')",
              [sent, failed],
            )
          ).rowCount,
        { timeout: 15000 },
      )
      .toBe(2);
    const jobs = (await f.admin.query('SELECT * FROM queue.job')).rows;
    scanPrivateFields('durable jobs', jobs, secrets);
    expect(jobs.find((j) => j.id === failed)?.output).toMatchObject({
      message: 'JOB_FAILED',
      stack: 'Error: JOB_FAILED',
    });
    for (const id of [failed, sent]) expect(jobs.find((j) => j.id === id)?.data).toEqual({});
    const schedules = (await f.admin.query('SELECT * FROM queue.schedule')).rows;
    expect(schedules.length).toBeGreaterThan(0);
    scanPrivateFields('durable schedules', schedules, secrets);
  } finally {
    await boss.stop({ graceful: true });
  }
  scanPrivateFields('worker spans', spans, secrets);
  const trace = JSON.stringify(spans);
  expect(trace.includes('process connections.deliver')).toBe(true);
  expect(trace.includes('process privacy.failure')).toBe(true);
  expect(trace.includes('Error: JOB_FAILED')).toBe(true);
}

const exportFields = {
  selectionExposures:
    'opportunity_id low_id high_id policy policy_version feature_version feature_snapshot retrieval_source feasible_set_id feasible_size seed step q branch delivered_at',
  selectionDecisions: 'opportunity_id member_id decision decided_at',
  experience: 'encounter_id member_id event met again chips observed_at',
  logistics: 'id encounter_id low_id high_id event provenance attended occurred_at',
};

async function scanExport(f: Fixture, directory: string, secrets: Secrets) {
  const key = randomBytes(32).toString('base64');
  const artifacts = new LifecycleArtifacts(
    join(directory, 'journal'),
    join(directory, 'exports'),
    key,
  );
  await artifacts.initialize();
  const store = new LifecycleStore(f.worker, f.accounts, artifacts, deletePhoto);
  const { id, file } = await store.exportLearning();
  const bytes = await readFile(join(artifacts.exports, file), 'utf8');
  scanPrivateFields('encrypted learning export', bytes, { ...secrets, key });
  type Snapshot = { data: Record<keyof typeof exportFields, Record<string, unknown>[]> };
  const snapshot = new Envelope(key).open<Snapshot>(bytes, `snapshot:${id}`);
  // M5 requires opaque deletion joins. They are sensitive, never anonymous.
  const { memberEmail, token, caseId, venue } = secrets;
  scanPrivateFields('learning projection', snapshot, { memberEmail, token, caseId, venue });
  expect(Object.keys(snapshot).sort()).toEqual(['createdAt', 'data']);
  expect(Object.keys(snapshot.data).sort()).toEqual(Object.keys(exportFields).sort());
  for (const name of Object.keys(exportFields) as (keyof typeof exportFields)[]) {
    const rows = snapshot.data[name];
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows)
      expect(Object.keys(row).sort()).toEqual(exportFields[name].split(' ').sort());
  }
}

async function scanBackup(f: Fixture, directory: string, secrets: Secrets) {
  const key = randomBytes(32).toString('base64');
  const archive = join(directory, 'privacy.mwbackup');
  await backupDatabase(f.url, archive, key);
  scanPrivateFields('encrypted backup', await readFile(archive), { ...secrets, key });
  const target = new URL(f.url);
  const name = await restoreDatabase(f.url, archive, key);
  target.pathname = '/' + name;
  const restored = new Pool({ connectionString: target.toString() });
  try {
    await expect(restored.query('SELECT app.assert_serving_ready()')).rejects.toThrow(
      'RESTORE_QUARANTINED',
    );
    // A ciphertext scan alone cannot detect plaintext inside a compressed dump.
    // Scan all rows as stored, including new columns, while the restore is offline.
    const tables = await restored.query<{ table_name: string; label: string }>(
      `SELECT format('%I.%I', schemaname, tablename) AS table_name, schemaname || '.' || tablename AS label FROM pg_tables
       WHERE schemaname IN ('identity','app','safety','learning','ops','queue')`,
    );
    const populated = new Set<string>();
    for (const { table_name, label } of tables.rows) {
      const rows = (await restored.query(`SELECT to_jsonb(t) FROM ${table_name} AS t`)).rows;
      if (!rows.length) continue;
      populated.add(label);
      scanPrivateFields('restored ' + label, rows, {
        memberEmail: secrets.memberEmail,
        token: secrets.token,
        key,
      });
    }
    for (const table of [
      'identity.users',
      'identity.magic_links',
      'app.profiles',
      'app.messages',
      'safety.report',
      'learning.experience',
      'ops.audit',
      'queue.job',
    ])
      expect(populated.has(table), table).toBe(true);
  } finally {
    await restored.end();
    expect(name).toMatch(/^meetwell_restore_[a-f0-9]{32}$/);
    await waitForDatabaseDisconnect(f.admin, name);
    await f.admin.query(`DROP DATABASE "${name}"`);
  }
}

it('I-01 I-12 I-17 I-18 Spec P21/P22 scan real logs, spans, queues, exports and quarantined backup rows', async () => {
  const f = connectionFixture();
  const directory = await mkdtemp(join(tmpdir(), 'meetwell-privacy-scan-'));
  const stdout = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
  const stderr = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
  try {
    await f.start();
    const p = await f.pair();
    const profileWithFix = {
      ...syntheticProfile,
      latitude: Number(privateFields.latitude),
      longitude: Number(privateFields.longitude),
    };
    await expect(
      f.accounts.saveProfile(p.a.memberId, randomUUID(), 1, profileWithFix),
    ).rejects.toThrow();
    const saved = await f.accounts.profile(p.a.memberId);
    expect(saved?.version).toBe(1);
    expect(saved?.data.areaId === privateFields.area).toBe(true);
    const identity = (
      await f.identity.query('SELECT birth_cipher, email_cipher FROM identity.users WHERE id=$1', [
        p.a.memberId,
      ])
    ).rows[0];
    expect(
      f.accounts.identityCipher.open(identity.birth_cipher, `birth:${p.a.memberId}`) ===
        privateFields.birthDate,
    ).toBe(true);
    const message = await f.connections.send(p.a, p.id, randomUUID(), { text: privateFields.chat });
    const report = await f.safetyStore.report(
      p.a,
      randomUUID(),
      {
        subjectId: p.b.memberId,
        detail: privateFields.report,
        context: { surface: 'chat' },
      },
      randomUUID(),
    );
    const reviewed = await f.safetyStore.view(p.staff, report.id, 'report', randomUUID());
    expect(reviewed.detail === privateFields.report).toBe(true);
    const magic = await f.accounts.requestMagicLink(privateFields.email, privateFields.browser);
    const { payload_cipher } = (
      await f.identity.query('SELECT payload_cipher FROM identity.magic_links WHERE id=$1', [magic])
    ).rows[0];
    const payload = f.accounts.identityCipher.open<{ email: string; token: string }>(
      payload_cipher,
      `magic:${magic}`,
    );
    expect(payload.email === privateFields.email).toBe(true);
    const secrets = {
      memberA: p.a.memberId,
      memberB: p.b.memberId,
      memberEmail: f.accounts.identityCipher.open<string>(
        identity.email_cipher,
        `email:${p.a.memberId}`,
      ),
      token: payload.token,
      caseId: report.id,
      venue: p.venue.id,
    };
    for (const table of [
      'identity.magic_links',
      'app.introduction_mail',
      'app.introduction_outbox',
      'app.messages',
      'safety.case_access_audit',
      'ops.audit',
    ]) {
      const rows = (await f.admin.query(`SELECT * FROM ${table}`)).rows;
      expect(rows.length).toBeGreaterThan(0);
      scanPrivateFields(table, rows, { memberEmail: secrets.memberEmail, token: secrets.token });
    }
    await scanWorker(f, secrets);
    expect(
      (await f.app.query('SELECT state FROM app.messages WHERE id=$1', [message.id])).rows[0].state,
    ).toBe('DELIVERED');
    const plan = await f.proposed(p);
    for (const member of [p.a, p.b])
      await f.connections.plan(member, p.id, randomUUID(), {
        action: 'CONFIRM',
        planId: plan.id,
        revision: 1,
      });
    const encounter = (
      await f.admin.query(
        "UPDATE app.encounters SET start_at=clock_timestamp()-interval '2 days' WHERE plan_id=$1 RETURNING id",
        [plan.id],
      )
    ).rows[0].id;
    const feedback = new FeedbackStore(f.accounts);
    await feedback.maintain();
    await feedback.answer(p.a, encounter, randomUUID(), {
      met: 'YES',
      again: 'NOT_SURE',
      chips: [],
    });
    await scanExport(f, directory, secrets);
    await scanBackup(f, directory, secrets);
    const logs = [...stdout.mock.calls, ...stderr.mock.calls].map(([line]) => line).join('');
    scanPrivateFields('operational logs', logs, secrets);
    expect(logs.includes('worker.job.failed')).toBe(true);
  } finally {
    vi.restoreAllMocks();
    try {
      await f.stop();
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  }
}, 90000);
