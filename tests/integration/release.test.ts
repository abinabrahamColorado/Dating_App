import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { connectionFixture } from '../fixtures/connections-db';
import { syntheticProfile } from '../fixtures/accounts';
import { syntheticVenue } from '../fixtures/venues';
import { pilot } from '../../packages/config/src/pilot';

const f = connectionFixture();
beforeAll(f.start);
afterAll(f.stop);
beforeEach(async () => {
  await f.admin.query("UPDATE app.members SET state='PAUSED' WHERE state='ACTIVE'");
  await f.admin.query('UPDATE app.explore_venues SET approved=false WHERE approved');
});

it('I-02 I-06 I-15 I-16 P31 rules allocate without a model and a full ledger prevents a second proposal', async () => {
  const a = await f.member(),
    b = await f.member(),
    staff = await f.member(true);
  await f.venues.save(staff, randomUUID(), syntheticVenue(), randomUUID());
  // Use the ordinary scheduled allocator. Explicitly curated batches have
  // unknown propensities and cannot establish the algorithm's fallback.
  const weekly = await f.explore.generateScheduled();
  const review = await f.explore.review(staff, weekly.id, randomUUID());
  expect(review.pairs).toHaveLength(1);
  await f.explore.edit(
    staff,
    weekly.id,
    randomUUID(),
    { action: 'APPROVE', version: 0 },
    randomUUID(),
  );
  const p = { a, staff, id: review.pairs[0]!.id };
  expect(await f.explore.deliverOne(p.id)).toEqual({ delivered: true });
  expect((await f.explore.card(a, p.id)).profile.id).toBe(b.memberId);
  const next = await f.member();
  const evidence = await f.learning.query(
    'SELECT policy,q,feasible_size FROM learning.introduction_exposure WHERE opportunity_id=$1',
    [p.id],
  );
  expect(evidence.rows).toEqual([{ policy: 'algorithm', q: 1, feasible_size: 1 }]);
  expect((await f.explore.own(p.a)).capacity.held).toBe(1);
  await f.admin.query('UPDATE app.capacity_ledger SET cap_limit=held WHERE member_id=$1', [
    p.a.memberId,
  ]);
  const batch = await f.explore.generate(
    p.staff,
    randomUUID(),
    { seed: randomUUID(), members: [p.a.memberId, next.memberId] },
    randomUUID(),
  );
  expect((await f.explore.review(p.staff, batch.id, randomUUID())).pairs).toEqual([]);
  expect((await f.explore.own(next)).opportunities).toEqual([]);
  expect((await f.explore.own(p.a)).capacity.held).toBe(1);
});

it('I-09 I-17 P21 P31 movement cannot redraw a venue list and invalid review prevents plan creation', async () => {
  const p = await f.pair(),
    second = syntheticVenue(),
    time = f.time();
  await f.venues.save(p.staff, randomUUID(), second, randomUUID());
  const choices = await f.connections.options(p.a, p.id, randomUUID(), time);
  expect(choices.venues).toHaveLength(2);
  for (const [index, areaId] of (['greenwich-village', 'chelsea'] as const).entries()) {
    await f.accounts.saveProfile(p.a.memberId, randomUUID(), index + 1, {
      ...syntheticProfile,
      areaId,
    });
    const other = await f.connections.options(p.b, p.id, randomUUID(), time);
    expect(other.venues).toEqual(choices.venues);
    expect(JSON.stringify(other.venues)).not.toMatch(
      /latitude|longitude|centroid|travelMinutes|areaId|distance|presence/i,
    );
  }
  await f.admin.query(
    "UPDATE app.explore_venues SET review_expires_at=now()-interval '1 second' WHERE approved",
  );
  await expect(
    f.connections.plan(p.a, p.id, randomUUID(), {
      action: 'PROPOSE',
      optionsId: choices.id,
      venueId: p.venue.id,
    }),
  ).rejects.toThrow('PLAN_UNAVAILABLE');
  expect(
    (await f.admin.query('SELECT 1 FROM app.plans WHERE connection_id=$1', [p.id])).rowCount,
  ).toBe(0);
});

it('I-14 I-19 P31 loss of the authorization store denies a previously valid session before reading or writing', async () => {
  const p = await f.pair();
  const read = () => f.accounts.withSession(p.a, () => f.connections.view(p.a, p.id));
  expect((await read()).status).toBe('OPEN');
  // Only in this fixture database. Keep application data available throughout.
  await f.admin.query('REVOKE SELECT ON identity.sessions FROM meetwell_identity');
  try {
    await expect(read()).rejects.toMatchObject({ code: '42501' });
    await expect(
      f.connections.send(p.a, p.id, randomUUID(), { text: 'Synthetic outage' }),
    ).rejects.toMatchObject({ code: '42501' });
    expect(
      (await f.app.query('SELECT 1 FROM app.messages WHERE connection_id=$1', [p.id])).rowCount,
    ).toBe(0);
  } finally {
    await f.admin.query('GRANT SELECT ON identity.sessions TO meetwell_identity');
  }
  expect((await read()).status).toBe('OPEN');
});

it('I-17 I-19 P21 query windows charge concurrent misses atomically and expire independently of the minute rate', async () => {
  const a = await f.member(),
    bucket = 'explore:' + a.memberId;
  const limit = pilot.QUERIES_PER_HOUR.explore;
  const charge = () =>
    f.accounts.rateLimit(bucket, pilot.EXPLORE_REQUESTS_PER_MINUTE, 60, undefined, limit);
  expect(await charge()).toBe(true);
  await f.identity.query(
    "UPDATE identity.rate_limits SET queries=$2,window_start=now()-interval '2 minutes' WHERE bucket=$1",
    [bucket, limit - 1],
  );
  expect((await Promise.all([charge(), charge(), charge()])).filter(Boolean)).toHaveLength(1);
  await f.identity.query(
    "UPDATE identity.rate_limits SET query_window_start=now()-interval '1 hour', requests=$2 WHERE bucket=$1",
    [bucket, pilot.EXPLORE_REQUESTS_PER_MINUTE],
  );
  expect(await charge()).toBe(false);
  await f.identity.query(
    "UPDATE identity.rate_limits SET window_start=now()-interval '1 minute' WHERE bucket=$1",
    [bucket],
  );
  expect(await charge()).toBe(true);
  expect(
    (
      await f.identity.query('SELECT requests,queries FROM identity.rate_limits WHERE bucket=$1', [
        bucket,
      ])
    ).rows,
  ).toEqual([{ requests: 1, queries: 2 }]);
});

it('I-07 I-17 P21 both email jobs become due together and neither movement nor reading schedules another', async () => {
  const p = await f.pair();
  const mail = async () =>
    (
      await f.admin.query<{ id: string; kind: string; next_attempt_at: Date }>(
        'SELECT id,kind,next_attempt_at FROM app.introduction_mail WHERE opportunity_id=$1 ORDER BY id',
        [p.id],
      )
    ).rows;
  const before = await mail();
  expect(before.map((r) => r.kind)).toEqual(['INTRODUCTION', 'INTRODUCTION']);
  expect(before[0]!.next_attempt_at).toEqual(before[1]!.next_attempt_at);
  await f.accounts.saveProfile(p.b.memberId, randomUUID(), 1, {
    ...syntheticProfile,
    areaId: 'greenwich-village',
  });
  await f.connections.view(p.a, p.id);
  await f.explore.own(p.b);
  expect(await mail()).toEqual(before);
});
