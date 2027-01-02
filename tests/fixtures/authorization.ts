import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';
import { expect } from '@playwright/test';
import type { StaffRole } from '../../packages/core/src/accounts';
import { accountConfig } from '../../packages/config/src/accounts';
import { pilot } from '../../packages/config/src/pilot';
import { AccountStore, type Authority } from '../../packages/db/src/accounts';
import { ExploreStore } from '../../packages/db/src/explore';
import { ConnectionStore } from '../../packages/db/src/connections';
import { SafetyStore } from '../../packages/db/src/safety';
import { VenueStore } from '../../packages/db/src/venues';
import { hashToken } from '../../packages/db/src/encryption';
import { syntheticPreferences, syntheticProfile } from './accounts';
import { syntheticVenue } from './venues';

// Spec P20/P22, I-19. Each staff fixture holds exactly one role. A staff session
// must pass ordinary ownership checks when used outside the operator console.
export const actors = [
  'anonymous',
  'revoked',
  'unregistered',
  'member',
  'operator',
  'admin',
  'safety_reviewer',
] as const;
export type Actor = (typeof actors)[number];
type Access = 'public' | 'session' | 'member' | 'operator-or-admin' | StaffRole;
type Operation = `${'GET' | 'POST'} ${string}`;
type Person = Authority & { token: string };
type Input = {
  ids?: string[];
  body?: unknown;
  query?: string;
  browser?: string;
  receipt?: string;
  expectedLogin?: { memberId: string } | { email: string };
};
export const registration = {
  birthDate: `${new Date().getUTCFullYear() - 24}-01-15`,
  termsVersion: accountConfig.TERMS_VERSION,
  privacyVersion: accountConfig.PRIVACY_VERSION,
  accepted: true,
};

function pool(name: string) {
  const url = new URL(process.env[name] ?? '');
  if (
    !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ||
    !url.pathname.endsWith('_test') ||
    url.pathname !== new URL(process.env.TEST_DATABASE_URL!).pathname
  )
    throw Error('A local isolated browser test database is required');
  return new Pool({ connectionString: url.href });
}

export function fields(value: unknown, allowlist: string) {
  if (allowlist.startsWith('[]')) {
    expect(Array.isArray(value)).toBe(true);
    for (const row of value as unknown[]) fields(row, allowlist.slice(2));
    return;
  }
  expect(Object.keys(value as object).sort()).toEqual(allowlist.split(' ').sort());
}

// Playwright uses a single worker and no background worker. Compare row counts
// and creating transaction IDs across denials, including inserts, deletes,
// updates and command receipts, without loading any private columns. Rate
// charges are expected. Mail delivery and chat delivery finish after responses,
// so compare just the protected columns for those two tables.
const tables = [
  'identity.users',
  'identity.consents',
  'identity.sessions',
  'identity.challenges',
  'identity.passkeys',
  'app.members',
  'app.profiles',
  'app.preference_versions',
  'app.media',
  'app.command_receipts',
  'app.blocks',
  'app.profile_access',
  'app.capacity_ledger',
  'app.exposure_week',
  'app.introduction_mail',
  'app.allocation_sets',
  'app.opportunity_closures',
  'app.pair_history',
  'app.explore_venues',
  'app.explore_batches',
  'app.opportunities',
  'app.introduction_decisions',
  'app.connections',
  'app.introduction_outbox',
  'app.planning_preferences',
  'app.plan_options',
  'app.plans',
  'app.plan_versions',
  'app.plan_confirmations',
  'app.encounters',
  'app.feedback_prompts',
  'app.matching_feedback',
  'app.second_meeting_reports',
  'app.success_exits',
  'app.outcome_followups',
  'app.attention_consent',
  'app.attention_minutes',
  'ops.staff',
  'ops.moderation_receipts',
  'ops.venue_private',
  'ops.venue_receipts',
  'ops.metric_cohorts',
  'ops.metric_members',
  'ops.metric_snapshots',
  'ops.readiness_reviews',
  'ops.deletion_jobs',
  'safety.report',
  'safety.integrity_signal',
  'safety.safety_signal',
  'safety.enforcement',
  'safety.appeal',
  'safety.kill_switch',
  'safety.legal_holds',
  'safety.command_receipts',
  'learning.introduction_exposure',
  'learning.introduction_decision',
  'learning.experience',
  'learning.logistics',
];
const mutations =
  [
    ...tables.map(
      (t) => `SELECT '${t}' AS relation,count(*) AS n,sum(xmin::text::bigint) AS version FROM ${t}`,
    ),
    "SELECT 'app.messages',count(*),sum(hashtextextended((id,connection_id,sender_id,body_cipher)::text,0)) FROM app.messages",
    "SELECT 'identity.magic_links',count(*),count(consumed_at) FROM identity.magic_links",
  ].join(' UNION ALL ') + ' ORDER BY relation';

export function authorization(role: Actor) {
  const db = pool('TEST_DATABASE_URL'),
    app = pool('TEST_APP_DATABASE_URL'),
    identity = pool('TEST_IDENTITY_DATABASE_URL'),
    ops = pool('TEST_OPS_DATABASE_URL'),
    safety = pool('TEST_SAFETY_DATABASE_URL');
  const accounts = new AccountStore({
      app,
      identity,
      ops,
      identityKey: process.env.IDENTITY_ENCRYPTION_KEY!,
      appKey: process.env.APP_ENCRYPTION_KEY!,
      lookupKey: process.env.LOOKUP_KEY!,
    }),
    explore = new ExploreStore(accounts),
    connections = new ConnectionStore(accounts),
    cases = new SafetyStore(accounts, safety, process.env.SAFETY_ENCRYPTION_KEY!);
  const members: string[] = [],
    venues: string[] = [];
  const signed = role !== 'anonymous' && role !== 'revoked';
  const registered = signed && role !== 'unregistered';
  function permits(access: Access) {
    if (access === 'public') return true;
    if (access === 'session') return signed;
    if (access === 'member') return registered;
    return access === 'operator-or-admin'
      ? role === 'operator' || role === 'admin'
      : role === access;
  }
  async function session(memberId: string) {
    const token = randomUUID(),
      sessionId = randomUUID();
    await identity.query(
      "INSERT INTO identity.sessions(id,member_id,token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",
      [sessionId, memberId, hashToken(token)],
    );
    return { token, sessionId };
  }
  async function person(kind: Actor = 'member'): Promise<Person> {
    const memberId = randomUUID(),
      email = memberId + '@synthetic.invalid';
    members.push(memberId);
    await identity.query(
      'INSERT INTO identity.users(id,email_lookup,email_cipher) VALUES($1,$2,$3)',
      [memberId, accounts.lookup(email), accounts.identityCipher.seal(email, 'email:' + memberId)],
    );
    await accounts.ensureMember(memberId);
    const user = {
      memberId,
      ...(await session(memberId)),
      authenticatedAt: new Date(),
      registered: kind !== 'unregistered',
      age: kind === 'unregistered' ? null : 24,
    };
    if (user.registered) await accounts.register(memberId, registration);
    if (kind === 'admin' || kind === 'operator' || kind === 'safety_reviewer')
      await db.query('INSERT INTO ops.staff(member_id,role) VALUES($1,$2)', [memberId, kind]);
    if (kind === 'revoked')
      await identity.query('UPDATE identity.sessions SET revoked_at=now() WHERE id=$1', [
        user.sessionId,
      ]);
    return user;
  }
  async function ready(user: Person) {
    await accounts.saveProfile(user.memberId, randomUUID(), 0, syntheticProfile);
    await accounts.savePreferences(user.memberId, randomUUID(), 0, syntheticPreferences);
    for (let i = 0; i < pilot.PROFILE_MIN_PHOTOS; i++)
      await db.query("INSERT INTO app.media(id,member_id,status) VALUES($1,$2,'APPROVED')", [
        randomUUID(),
        user.memberId,
      ]);
    await db.query("UPDATE app.members SET state='ACTIVE' WHERE id=$1", [user.memberId]);
    return user;
  }
  function venue() {
    const v = syntheticVenue();
    venues.push(v.id);
    return v;
  }
  async function batch(a: Person, b: Person, staff: Person) {
    const v = venue();
    await new VenueStore(accounts).save(staff, randomUUID(), v, randomUUID());
    const { id } = await explore.generate(
      staff,
      randomUUID(),
      { seed: randomUUID(), members: [a.memberId, b.memberId] },
      randomUUID(),
    );
    const pair = (await explore.review(staff, id, randomUUID())).pairs[0]!;
    return { batchId: id, connection: pair.id };
  }
  async function pair(owner: Person, mutual = true) {
    const a = await ready(owner),
      b = await ready(await person()),
      staff = await person('operator');
    const { batchId, connection } = await batch(a, b, staff);
    await explore.edit(
      staff,
      batchId,
      randomUUID(),
      { action: 'APPROVE', version: 0 },
      randomUUID(),
    );
    await explore.deliverOne(connection);
    if (mutual)
      for (const u of [a, b])
        await explore.decide(u, connection, randomUUID(), { decision: 'ACCEPT', version: 0 });
    return { a, b, connection };
  }
  let actor: Person;
  const token = () => (role === 'anonymous' ? '' : actor.token);
  async function start() {
    actor = await person(role);
    return actor;
  }
  async function send(
    op: Operation,
    input: Input,
    session: string,
    status: number,
    allowlist?: string,
  ) {
    const [method, pattern] = op.split(' ') as [string, string];
    const ids = [...(input.ids ?? [])];
    const path = pattern.replace(/:(id|photo)/g, () => {
      const id = ids.shift();
      if (!id) throw Error('Missing object for ' + op);
      return id;
    });
    expect(ids).toHaveLength(0);
    const origin = 'http://localhost:3100',
      bytes = Buffer.isBuffer(input.body);
    const cookies = [
      session && 'meetwell_session=' + session,
      input.browser && 'meetwell_browser=' + input.browser,
      input.receipt && 'meetwell_deletion_receipt=' + input.receipt,
    ]
      .filter(Boolean)
      .join('; ');
    const before = status !== 200 && method === 'POST' ? (await db.query(mutations)).rows : null;
    // Node fetch avoids retaining browser traces or cookie jars with credentials.
    const r = await fetch(origin + '/api/v1/' + path + (input.query ? '?' + input.query : ''), {
      method,
      redirect: 'manual',
      headers: {
        Origin: origin,
        Cookie: cookies,
        'Idempotency-Key': randomUUID(),
        'Content-Type': bytes ? 'image/png' : 'application/json',
      },
      ...(method === 'POST'
        ? { body: bytes ? new Uint8Array(input.body as Buffer) : JSON.stringify(input.body ?? {}) }
        : {}),
    });
    expect(r.status, role + ' ' + op).toBe(status);
    expect(r.headers.get('cache-control')).toContain('no-store');
    if (before)
      expect((await db.query(mutations)).rows, op + ' changed protected rows').toEqual(before);
    if (status !== 200) {
      fields(await r.json(), 'error requestId');
      expect(r.headers.has('set-cookie')).toBe(false);
      return null;
    }
    if (allowlist === 'jpeg') {
      expect(r.headers.get('content-type')).toBe('image/jpeg');
      const bytes = new Uint8Array(await r.arrayBuffer());
      expect(bytes[0] === 255 && bytes[1] === 216).toBe(true);
      return null;
    }
    const value: unknown = await r.json();
    if (!allowlist) throw Error('Missing response contract for ' + op);
    fields(value, allowlist);
    if (
      op === 'POST auth/consume' ||
      (op === 'POST auth/passkey/verify' &&
        (input.body as { kind: string }).kind === 'authenticate')
    ) {
      const sessionCookie = r.headers.getSetCookie().find((h) => h.startsWith('meetwell_session='));
      expect(
        !!sessionCookie &&
          /HttpOnly/i.test(sessionCookie) &&
          /SameSite=strict/i.test(sessionCookie),
      ).toBe(true);
      // Resolve the issued session rather than trusting a success flag. Avoid
      // including the cookie or address in assertion diagnostics.
      const issued = await accounts.authority(
        sessionCookie!.split(';')[0]!.slice('meetwell_session='.length),
      );
      const expected = input.expectedLogin;
      if (!issued || !expected) throw Error('Unverified login owner');
      if ('email' in expected) {
        const owner = await identity.query(
          'SELECT 1 FROM identity.users WHERE id=$1 AND email_lookup=$2',
          [issued.memberId, accounts.lookup(expected.email)],
        );
        expect(owner.rowCount).toBe(1);
      } else expect(issued.memberId === expected.memberId).toBe(true);
    }
    return value;
  }
  async function check<T = Record<string, unknown>>(
    op: Operation,
    access: Access,
    allowlist: string,
    input: Input = {},
    success = 200,
  ) {
    const status = permits(access) ? success : signed ? 403 : 401;
    return (await send(op, input, token(), status, allowlist)) as T | null;
  }
  async function deny(op: Operation, status: number, input: Input = {}, user = token()) {
    await send(op, input, user, status);
  }
  async function allow<T = Record<string, unknown>>(
    op: Operation,
    allowlist: string,
    input: Input,
    user = token(),
  ) {
    return (await send(op, input, user, 200, allowlist)) as T;
  }
  async function close() {
    try {
      await db.query(
        "UPDATE app.members SET state='PAUSED' WHERE id=ANY($1::uuid[]) AND state='ACTIVE'",
        [members],
      );
      await db.query(
        "UPDATE app.media SET status='REJECTED' WHERE member_id=ANY($1::uuid[]) AND status='PENDING'",
        [members],
      );
      await db.query(
        "UPDATE safety.report SET status='CLOSED',closed_at=now(),reviewed_at=now() WHERE reporter_id=ANY($1::uuid[])",
        [members],
      );
      await db.query(
        "UPDATE safety.integrity_signal SET status='CLOSED' WHERE reporter_id=ANY($1::uuid[])",
        [members],
      );
      await db.query(
        "UPDATE safety.appeal SET status='UPHELD' WHERE member_id=ANY($1::uuid[]) AND status='OPEN'",
        [members],
      );
      await db.query('UPDATE app.explore_venues SET approved=false WHERE id=ANY($1::uuid[])', [
        venues,
      ]);
    } finally {
      await Promise.all([app, identity, safety, ops, db].map((p) => p.end()));
    }
  }
  return {
    role,
    registered,
    signed,
    permits,
    db,
    accounts,
    connections,
    cases,
    explore,
    person,
    session,
    ready,
    venue,
    batch,
    pair,
    check,
    deny,
    allow,
    start,
    close,
  };
}
