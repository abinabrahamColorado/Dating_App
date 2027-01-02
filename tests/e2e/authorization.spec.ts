import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { actors, authorization, fields, registration } from '../fixtures/authorization';
import { syntheticPreferences, syntheticProfile } from '../fixtures/accounts';
import { syntheticVenue } from '../fixtures/venues';
import { PrivacyStore } from '../../packages/db/src/lifecycle';
import { FeedbackStore } from '../../packages/db/src/feedback';
import {
  localMeetingInstant,
  zonedParts,
  defaultPlanningPreferences,
} from '../../packages/core/src/connections';

// Spec P20, P21, P22. Every check runs for all seven identity states. Only
// setup and additional assertions vary by role. No network client carries
// cookies into the next row, even after a successful login or signout.
type Fixture = ReturnType<typeof authorization>;
type User = Awaited<ReturnType<Fixture['start']>>;
function matrix(name: string, run: (f: Fixture, actor: User) => Promise<void>) {
  for (const role of actors)
    test('I-19 ' + name + ' / ' + role, async () => {
      const f = authorization(role);
      try {
        await run(f, await f.start());
      } finally {
        await f.close();
      }
    });
}
const policy = 'state intent nearby version epoch pauseChat planReminders deletionRequested';
const profile = 'id displayName age intention interests prompt photos';
const venue =
  'id name version reviewExpiresAt alcoholPrimary ' +
  Object.keys(syntheticVenue().details).join(' ');
const picture = () =>
  sharp({ create: { width: 240, height: 300, channels: 3, background: '#849482' } })
    .png()
    .toBuffer();

matrix('liveness, browser-bound sign-in and deletion receipt', async (f) => {
  await f.check('GET health', 'public', 'status service');
  const email = randomUUID() + '@synthetic.invalid',
    browser = randomUUID();
  await f.check('POST auth/request', 'public', 'status message', {
    browser,
    body: { email, purpose: 'signin' },
  });
  const { id, payload_cipher } = (
    await f.db.query('SELECT id,payload_cipher FROM identity.magic_links WHERE email_lookup=$1', [
      f.accounts.lookup(email),
    ])
  ).rows[0];
  const body = f.accounts.identityCipher.open<{ token: string }>(payload_cipher, 'magic:' + id);
  const link = { token: body.token };
  await f.deny('POST auth/consume', 400, { browser: randomUUID(), body: link });
  await f.check('POST auth/consume', 'public', 'signedIn', {
    browser,
    body: link,
    expectedLogin: { email },
  });
  await f.deny('POST auth/consume', 400, { browser, body: link });
  const owner = await f.person();
  const { token: receipt } = await new PrivacyStore(f.accounts).request(owner, randomUUID(), 0);
  await f.deny('GET account/deletion-receipt', 404, { query: 'memberId=' + owner.memberId });
  await f.check(
    'GET account/deletion-receipt',
    'public',
    'requestedAt deadline completedAt status',
    { receipt },
  );
});

matrix('registration is single-use and belongs to the current session', async (f, actor) => {
  const other = await f.person('unregistered');
  await f.check(
    'POST account/register',
    'session',
    'registered',
    { body: registration, query: 'memberId=' + other.memberId },
    f.registered ? 409 : 200,
  );
  expect((await f.accounts.authority(other.token))?.registered).toBe(false);
  if (f.signed) expect((await f.accounts.authority(actor.token))?.registered).toBe(true);
});

matrix('private account, sessions, policy and revocation', async (f, actor) => {
  const other = await f.ready(await f.person()),
    extra = await f.session(actor.memberId),
    query = 'memberId=' + other.memberId;
  const me = await f.check(
    'GET me',
    'session',
    'registered age cohortEligible policy profile preferences photos roles',
    { query },
  );
  const sessions = await f.check<{ id: string; current: boolean }[]>(
    'GET account/sessions',
    'session',
    '[]id current createdAt expiresAt',
    { query },
  );
  if (me && sessions) {
    expect(me.roles).toEqual(f.role === 'member' || !f.registered ? [] : [f.role]);
    expect(me.registered).toBe(f.registered);
    expect(
      me.profile === null &&
        Array.isArray(me.photos) &&
        me.photos.length === 0 &&
        Array.isArray(me.preferences) &&
        me.preferences.length === 0,
    ).toBe(true);
    fields(me.policy, policy);
    expect(
      sessions.length === 2 &&
        sessions.some((s) => s.id === actor.sessionId && s.current) &&
        sessions.some((s) => s.id === extra.sessionId && !s.current),
    ).toBe(true);
    await f.deny('POST account/policy', 400, {
      body: { action: 'PAUSE', version: 0, memberId: other.memberId },
    });
  }
  await f.check('POST account/policy', 'session', policy, {
    query,
    body: { action: 'PAUSE', version: 0 },
  });
  await f.check('POST account/sessions/revoke-others', 'session', 'revoked', { query });
  if (f.signed) {
    expect((await f.accounts.policy(actor.memberId)).state).toBe('PAUSED');
    expect((await f.accounts.authority(extra.token)) === null).toBe(true);
    await f.deny('GET me', 401, {}, extra.token);
  }
  await f.check('POST auth/signout', 'session', 'signedOut', { query });
  expect((await f.accounts.policy(other.memberId)).state).toBe('ACTIVE');
  expect((await f.accounts.authority(other.token)) !== null).toBe(true);
  if (f.signed) await f.deny('GET me', 401);
});

matrix('registered profile, preference history and media ownership', async (f, actor) => {
  const other = await f.person(),
    query = 'memberId=' + other.memberId;
  const photo = await picture();
  const owned = await f.allow<{ id: string }>('POST photos', 'id', { body: photo }, other.token);
  if (f.registered) {
    await f.deny('POST profile', 400, { query, body: { version: 0, data: syntheticProfile } });
    await f.deny('POST preferences', 400, {
      query,
      body: { version: 0, data: syntheticPreferences },
    });
  }
  await f.check('POST profile', 'member', 'version', {
    body: { version: 0, data: syntheticProfile },
  });
  await f.check('POST preferences', 'member', 'version', {
    body: { version: 0, data: syntheticPreferences },
  });
  const mine = await f.check<{ id: string }>('POST photos', 'member', 'id', { query, body: photo });
  if (f.registered) {
    expect((await f.accounts.profile(actor.memberId))?.version).toBe(1);
    expect((await f.accounts.preferenceHistory(actor.memberId)).length).toBe(1);
    expect((await f.accounts.profile(other.memberId)) === null).toBe(true);
    expect((await f.accounts.preferenceHistory(other.memberId)).length).toBe(0);
    for (const [op, data] of [
      ['POST profile', syntheticProfile],
      ['POST preferences', syntheticPreferences],
    ] as const)
      await f.deny(op, 400, { body: { version: 1, data, memberId: other.memberId } });
    await f.deny('GET photos/:id', 404, { ids: [owned.id] });
    await f.deny('POST photos/:id/remove', 404, { ids: [owned.id] });
  }
  const ids = [mine?.id ?? owned.id];
  await f.check('GET photos/:id', 'member', 'jpeg', { ids });
  await f.check('POST photos/:id/remove', 'member', 'removed', { ids });
  await f.allow('GET photos/:id', 'jpeg', { ids: [owned.id] }, other.token);
});

matrix('profile grants and moderated photo boundaries', async (f, actor) => {
  const viewer = f.registered ? actor : await f.person(),
    subject = await f.ready(await f.person()),
    reviewer = await f.person('operator');
  await f.ready(viewer);
  const { id } = await f.allow<{ id: string }>(
    'POST photos',
    'id',
    { body: await picture() },
    subject.token,
  );
  const ids = [subject.memberId],
    photo = [...ids, id];
  await f.db.query(
    "INSERT INTO app.profile_access(viewer_id,subject_id,expires_at) VALUES($1,$2,now()+interval '1 hour')",
    [viewer.memberId, subject.memberId],
  );
  const data = await f.check<{ photos: { id: string }[] }>('GET members/:id', 'member', profile, {
    ids,
  });
  if (data) {
    expect(data.photos.some((p) => p.id === id)).toBe(false);
    fields(data.photos, '[]id');
    await f.deny('GET members/:id/photos/:photo', 404, { ids: photo });
    await f.deny('GET members/:id', 404, { ids: [viewer.memberId] });
    const unrelated = await f.ready(await f.person());
    await f.deny('GET members/:id', 404, { ids: [unrelated.memberId] });
    const foreign = (await f.accounts.photos(unrelated.memberId))[0]!;
    await f.deny('GET members/:id/photos/:photo', 404, { ids: [subject.memberId, foreign.id] });
  }
  await f.accounts.moderate(reviewer.memberId, randomUUID(), id, 0, true, randomUUID());
  await f.check('GET members/:id/photos/:photo', 'member', 'jpeg', { ids: photo });
  if (f.registered) {
    await f.db.query(
      "UPDATE app.profile_access SET expires_at=now()-interval '1 second' WHERE viewer_id=$1 AND subject_id=$2",
      [viewer.memberId, subject.memberId],
    );
    await f.deny('GET members/:id', 404, { ids });
    await f.deny('GET members/:id/photos/:photo', 404, { ids: photo });
  }
});

matrix('pending media review, self-review denial and administrative audit', async (f, actor) => {
  const other = await f.person(),
    image = { body: await picture() };
  const { id } = await f.allow<{ id: string }>('POST photos', 'id', image, other.token);
  const ids = [id],
    body = { approve: true, version: 0 };
  await f.check('GET ops/photos', 'operator-or-admin', '[]id status version');
  await f.check('GET ops/photos/:id', 'operator-or-admin', 'jpeg', { ids });
  await f.check('POST ops/photos/:id', 'operator-or-admin', 'id status version', { ids, body });
  if (f.permits('operator-or-admin')) {
    await f.deny('GET ops/photos/:id', 404, { ids });
    const own = await f.allow<{ id: string }>('POST photos', 'id', image);
    await f.deny('POST ops/photos/:id', 403, { ids: [own.id], body });
    const fresh = await f.allow<{ id: string }>('POST photos', 'id', image, other.token);
    await f.db.query(
      "UPDATE identity.sessions SET authenticated_at=now()-interval '1 day' WHERE id=$1",
      [actor.sessionId],
    );
    await f.deny('POST ops/photos/:id', 403, { ids: [fresh.id], body });
  }
  await f.check('GET ops/audit', 'admin', '[]id actor_id action subject_id created_at');
});

// Use the browser's built-in WebAuthn JSON conversion with a disposable
// authenticator. Verify actual signed responses, including the browser and
// originating registration session checks, then prove single use.
for (const role of actors)
  test('I-19 passkey registration and sign-in / ' + role, async ({ page, context }) => {
    const f = authorization(role);
    try {
      const actor = await f.start(),
        owner = f.registered ? actor : await f.person();
      const cdp = await context.newCDPSession(page);
      await cdp.send('WebAuthn.enable');
      await cdp.send('WebAuthn.addVirtualAuthenticator', {
        options: {
          protocol: 'ctap2',
          transport: 'internal',
          hasResidentKey: true,
          hasUserVerification: true,
          isUserVerified: true,
          automaticPresenceSimulation: true,
        },
      });
      await page.goto('/signin');
      const browser = randomUUID(),
        reg = { body: { kind: 'register' }, browser };
      type Challenge = { id: string; options: PublicKeyCredentialCreationOptionsJSON };
      const creation =
        (await f.check<Challenge>('POST auth/passkey/options', 'member', 'id options', reg)) ??
        (await f.allow<Challenge>('POST auth/passkey/options', 'id options', reg, owner.token));
      const credential = await page.evaluate(async (opts) => {
        const value = await navigator.credentials.create({
          publicKey: PublicKeyCredential.parseCreationOptionsFromJSON(opts),
        });
        return (value as PublicKeyCredential).toJSON();
      }, creation.options);
      const body = { kind: 'register', id: creation.id, response: credential };
      await f.deny('POST auth/passkey/verify', 400, { body, browser: randomUUID() }, owner.token);
      await f.deny(
        'POST auth/passkey/verify',
        400,
        { body, browser },
        (await f.session(owner.memberId)).token,
      );
      await f.check('POST auth/passkey/verify', 'member', 'verified', { browser, body });
      if (!f.registered)
        await f.allow('POST auth/passkey/verify', 'verified', { browser, body }, owner.token);
      await f.deny('POST auth/passkey/verify', 400, { body, browser }, owner.token);
      const challenge = (await f.check<{
        id: string;
        options: PublicKeyCredentialRequestOptionsJSON;
      }>('POST auth/passkey/options', 'public', 'id options', {
        browser,
        body: { kind: 'authenticate' },
      }))!;
      const response = await page.evaluate(async (opts) => {
        const value = await navigator.credentials.get({
          publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(opts),
        });
        return (value as PublicKeyCredential).toJSON();
      }, challenge.options);
      const login = { kind: 'authenticate', id: challenge.id, response };
      await f.deny('POST auth/passkey/verify', 400, { browser: randomUUID(), body: login });
      await f.check('POST auth/passkey/verify', 'public', 'verified', {
        browser,
        body: login,
        expectedLogin: { memberId: owner.memberId },
      });
      await f.deny('POST auth/passkey/verify', 400, { browser, body: login });
    } finally {
      await f.close();
    }
  });

matrix('bilateral introductions and personal capacity', async (f, actor) => {
  const { a, b, connection } = await f.pair(f.registered ? actor : await f.person(), false);
  const ids = [connection],
    body = { decision: 'ACCEPT', version: 0 };
  const query = 'memberId=' + b.memberId;
  if (f.registered) await f.deny('GET explore', 400, { query });
  const own = await f.check<{ opportunities: { id: string }[]; capacity: { version: number } }>(
    'GET explore',
    'member',
    'opportunities capacity',
  );
  const card = await f.check(
    'GET explore/:id',
    'member',
    'id subjectId status decision version expiresAt profile',
    { ids },
  );
  if (card && own) {
    fields(card.profile, profile);
    fields(own.opportunities, '[]id subjectId status decision version expiresAt');
    expect(
      own.opportunities.length === 1 &&
        own.opportunities[0]?.id === connection &&
        card.subjectId === b.memberId,
    ).toBe(true);
    const stranger = await f.person(f.role);
    await f.deny('GET explore/:id', 404, { ids }, stranger.token);
    await f.deny('POST explore/:id/decide', 404, { ids, body }, stranger.token);
    await f.deny('POST explore/:id/close', 404, { ids }, stranger.token);
  }
  const capacity = await f.explore.own(a);
  if (f.registered)
    await f.deny('POST explore/capacity', 400, {
      query,
      body: { version: capacity.capacity.version, limit: capacity.capacity.limit, reminders: true },
    });
  await f.check('POST explore/capacity', 'member', 'version', {
    body: { version: capacity.capacity.version, limit: capacity.capacity.limit, reminders: true },
  });
  await f.check('POST explore/:id/decide', 'member', 'status', { ids, body });
  if (f.registered) {
    expect((await f.explore.own(b)).capacity.reminders).toBe(false);
    const blind = await f.allow(
      'GET explore/:id',
      'id subjectId status decision version expiresAt profile',
      { ids },
      b.token,
    );
    expect(blind.decision).toBe('UNDECIDED');
    await f.explore.decide(b, connection, randomUUID(), body);
  } else for (const user of [a, b]) await f.explore.decide(user, connection, randomUUID(), body);
  await f.check('POST explore/:id/close', 'member', 'closed', { ids });
});

matrix('operator batch review and independent allocation', async (f, actor) => {
  const a = await f.ready(await f.person()),
    b = await f.ready(await f.person()),
    staff = await f.person('operator');
  const input = { seed: randomUUID(), members: [a.memberId, b.memberId] };
  const other = await f.batch(
    await f.ready(await f.person()),
    await f.ready(await f.person()),
    staff,
  );
  const generated = await f.check<{ id: string }>('POST ops/explore', 'operator-or-admin', 'id', {
    body: input,
  });
  const ids = [generated?.id ?? other.batchId],
    body = { version: 0, action: 'APPROVE' };
  await f.check('GET ops/explore', 'operator-or-admin', '[]id status version created_at');
  await f.check(
    'GET ops/explore/:id',
    'operator-or-admin',
    'id version status policy pairs unserved mail',
    { ids },
  );
  if (generated) {
    await f.deny('POST ops/explore/:id', 404, {
      ids,
      body: { action: 'REMOVE', version: 0, opportunityId: other.connection },
    });
    const self = await f.batch(await f.ready(actor), await f.ready(await f.person()), staff);
    await f.deny('GET ops/explore/:id', 403, { ids: [self.batchId] });
    await f.deny('POST ops/explore/:id', 403, { ids: [self.batchId], body });
  }
  await f.check('POST ops/explore/:id', 'operator-or-admin', 'id version', { ids, body });
});

function meetingTime() {
  const d = zonedParts(new Date(), 'America/New_York');
  const date = new Date(Date.UTC(d.year, d.month - 1, d.day + 2)).toISOString().slice(0, 10);
  return { start: localMeetingInstant(date + 'T11:00')!, minutes: 30 };
}
async function plan(f: Fixture, pair: Awaited<ReturnType<Fixture['pair']>>) {
  const { a, b, connection } = pair;
  const opts = await f.connections.options(a, connection, randomUUID(), meetingTime());
  const cmd = { action: 'PROPOSE', optionsId: opts.id, venueId: opts.venues[0]!.id };
  const { id } = await f.connections.plan(a, connection, randomUUID(), cmd);
  const confirm = { action: 'CONFIRM', planId: id, revision: 1 };
  for (const user of [a, b]) await f.connections.plan(user, connection, randomUUID(), confirm);
  return { id, cmd, confirm };
}

matrix('connection messages, planning preferences, options and calendars', async (f, actor) => {
  const p = await f.pair(f.registered ? actor : await f.person());
  const ids = [p.connection],
    msg = { text: 'Synthetic meeting fixture' },
    prefs = { version: 0, data: defaultPlanningPreferences },
    time = meetingTime();
  const view = await f.check<{ preferences: { memberId: string }; profile: unknown }>(
    'GET connections/:id',
    'member',
    'status subjectId profile firstName archiveSuggested focusOffer availability preferences messages earlier plans',
    { ids },
  );
  if (view) {
    expect(view.preferences.memberId === actor.memberId).toBe(true);
    fields(view.profile, profile);
    fields(view.preferences, 'memberId version data');
  }
  const sent = await f.check<{ id: string }>('POST connections/:id/messages', 'member', 'id', {
    ids,
    body: msg,
  });
  await f.check('POST connections/:id/preferences', 'member', 'version', { ids, body: prefs });
  const options =
    (await f.check<{ venues: { id: string }[]; id: string }>(
      'POST connections/:id/options',
      'member',
      'id time venues',
      { ids, body: time },
    )) ?? (await f.connections.options(p.a, p.connection, randomUUID(), time));
  fields(options.venues, '[]' + venue);
  const proposal = { action: 'PROPOSE', optionsId: options.id, venueId: options.venues[0]!.id };
  const proposed =
    (await f.check<{ id: string }>('POST connections/:id/plans', 'member', 'id revision', {
      ids,
      body: proposal,
    })) ?? (await f.connections.plan(p.a, p.connection, randomUUID(), proposal));
  for (const user of [p.a, p.b])
    await f.connections.plan(user, p.connection, randomUUID(), {
      action: 'CONFIRM',
      planId: proposed.id,
      revision: 1,
    });
  const calendar = [...ids, proposed.id];
  await f.check('GET connections/:id/plans/:id/calendar', 'member', 'ics', { ids: calendar });
  if (f.registered) {
    const other = await f.pair(await f.person(f.role)),
      foreign = await plan(f, other),
      stranger = other.a.token;
    const current = await f.allow<{ plans: { venue: unknown }[]; messages: unknown[] }>(
      'GET connections/:id',
      'status subjectId profile firstName archiveSuggested focusOffer availability preferences messages earlier plans',
      { ids, query: 'plan=' + proposed.id },
    );
    fields(current.messages, '[]id own text createdAt');
    fields(current.plans, '[]id state version revision time venue confirmedByYou');
    fields(current.plans[0]!.venue, venue);
    await f.deny('GET connections/:id', 404, { ids }, stranger);
    await f.deny('POST connections/:id/messages', 404, { ids, body: msg }, stranger);
    await f.deny(
      'POST connections/:id/preferences',
      404,
      { ids, body: { ...prefs, version: 1 } },
      stranger,
    );
    await f.deny('POST connections/:id/options', 404, { ids, body: time }, stranger);
    await f.deny('POST connections/:id/plans', 404, { ids, body: proposal }, stranger);
    await f.deny('GET connections/:id/plans/:id/calendar', 404, { ids: calendar }, stranger);
    await f.deny('GET connections/:id', 404, { ids, query: 'plan=' + foreign.id });
    await f.deny(
      'GET connections/:id',
      404,
      { ids: [other.connection], query: 'before=' + sent!.id },
      stranger,
    );
    await f.deny('POST connections/:id/plans', 404, { ids, body: foreign.cmd });
    await f.deny('POST connections/:id/plans', 404, { ids, body: foreign.confirm });
    await f.deny('GET connections/:id/plans/:id/calendar', 409, {
      ids: [p.connection, foreign.id],
    });
  }
});

matrix('venue review and operational contacts', async (f) => {
  const body = f.venue();
  await f.check('POST ops/venues', 'operator-or-admin', 'id version', { body });
  await f.check(
    'GET ops/venues',
    'operator-or-admin',
    '[]id name version latitude longitude approved alcoholPrimary reviewExpiresAt details disabled partnered partnerContact trainingStatus complaintHistory',
  );
});

matrix('private feedback, invitations and second meeting reports', async (f, actor) => {
  const p = await f.pair(f.registered ? actor : await f.person());
  const scheduled = await plan(f, p);
  const id = (
    await f.db.query<{ id: string }>(
      "UPDATE app.encounters SET start_at=clock_timestamp()-interval '2 days' WHERE plan_id=$1 RETURNING id",
      [scheduled.id],
    )
  ).rows[0]!.id;
  const feedback = new FeedbackStore(f.accounts);
  await feedback.maintain();
  await feedback.answer(p.b, id, randomUUID(), { met: 'YES', again: 'NO', chips: ['No spark'] });
  const prompt = { ids: [id], body: { dismiss: false } },
    answer = { ids: [id], body: { met: 'YES', again: 'YES', chips: ['Easy conversation'] } };
  const invite = { ids: [p.connection] },
    second = { ...invite, body: { metAgain: true } };
  if (f.registered) await f.deny('GET feedback', 400, { query: 'memberId=' + p.b.memberId });
  const visible = await f.check<{ id: string; answer: unknown }[]>(
    'GET feedback',
    'member',
    '[]id connectionId subjectId plannedAt dueAt presented dismissed answer',
  );
  if (visible) {
    expect(visible.length === 1 && visible[0]?.id === id && visible[0].answer === null).toBe(true);
    const stranger = await f.person(f.role);
    await f.deny('POST feedback/:id/present', 404, prompt, stranger.token);
    await f.deny('POST feedback/:id/answer', 404, answer, stranger.token);
    await f.deny('POST feedback/:id/invite', 404, invite, stranger.token);
    await f.deny('POST feedback/:id/second-meeting', 404, second, stranger.token);
    await f.deny('POST feedback/:id/answer', 404, { ...answer, ids: [p.connection] });
    await f.deny('POST feedback/:id/invite', 404, { ids: [id] });
  }
  await f.check('POST feedback/:id/present', 'member', 'saved', prompt);
  await f.check('POST feedback/:id/answer', 'member', 'saved', answer);
  await f.check('POST feedback/:id/invite', 'member', 'id', invite);
  await f.check('POST feedback/:id/second-meeting', 'member', 'saved', second);
  expect((await feedback.list(p.b))[0]?.answer?.again).toBe('NO');
});

matrix('personal consent, success exit and opted-in follow-ups', async (f, actor) => {
  const other = await f.person(),
    feedback = new FeedbackStore(f.accounts);
  const query = 'memberId=' + other.memberId;
  await feedback.attention(other, randomUUID(), { action: 'CONSENT', enabled: true });
  const before = await f.check('GET outcomes/attention', 'member', 'enabled', { query });
  if (before) expect(before.enabled).toBe(false);
  await f.check('POST outcomes/attention', 'member', 'saved', {
    query,
    body: { action: 'CONSENT', enabled: true },
  });
  if (f.registered) expect((await feedback.attentionConsent(actor)).enabled).toBe(true);
  const body = { version: 0, meaningfulConnection: true, followup30: true, followup90: true };
  await feedback.exit(other, randomUUID(), body);
  await f.check('POST outcomes/exit', 'member', policy, { query, body });
  await f.db.query(
    "UPDATE app.outcome_followups SET due_at=clock_timestamp()-interval '1 day' WHERE member_id=ANY($1::uuid[])",
    [[actor.memberId, other.memberId]],
  );
  const reply = { query, body: { action: 'ANSWER', answer: 'CONTINUING' } };
  await f.check('POST outcomes/followups/30', 'member', 'saved', reply);
  await f.check('POST outcomes/followups/90', 'member', 'saved', reply);
  const own = await f.check<{ answer: string }[]>(
    'GET outcomes/followups',
    'member',
    '[]day dueAt revoked presented answer',
    { query },
  );
  if (own) expect(own.length === 2 && own.every((r) => r.answer === 'CONTINUING')).toBe(true);
  expect((await feedback.followups(other)).every((r) => r.answer === 'UNKNOWN')).toBe(true);
});

const concern = (subjectId: string) => ({
  subjectId,
  detail: 'Synthetic review only',
  context: { surface: 'settings' },
});
matrix('reporter-only case status, block and appeal', async (f, actor) => {
  const target = await f.person(),
    query = 'memberId=' + target.memberId,
    body = concern(target.memberId);
  const report = await f.check<{ id: string }>(
    'POST safety/reports',
    'member',
    'id status kind message',
    { body },
  );
  await f.check('POST safety/integrity', 'member', 'id status kind message', { body });
  const foreign = await f.cases.report(target, randomUUID(), concern(actor.memberId), randomUUID());
  const own = await f.check<{ id: string }[]>(
    'GET safety/cases',
    'member',
    '[]id status created_at kind',
    { query },
  );
  await f.check('GET safety/cases/:id', 'member', 'id status created_at kind', {
    ids: [report?.id ?? foreign.id],
  });
  if (own) {
    expect(own.length === 2 && own.every((r) => r.id !== foreign.id)).toBe(true);
    await f.deny('GET safety/cases/:id', 404, { ids: [foreign.id] });
    await f.deny('POST safety/reports', 400, { body: concern(actor.memberId) });
    await f.deny('POST safety/integrity', 400, { body: concern(actor.memberId) });
    await f.deny('POST safety/block', 400, { body: { subjectId: actor.memberId } });
  }
  await f.check('POST safety/block', 'member', 'blocked', { body: { subjectId: target.memberId } });
  if (f.registered) {
    const owners = await f.db.query(
      'SELECT blocker_id FROM app.blocks WHERE low_id=least($1::uuid,$2::uuid) AND high_id=greatest($1::uuid,$2::uuid)',
      [actor.memberId, target.memberId],
    );
    expect(owners.rowCount === 1 && owners.rows[0].blocker_id === actor.memberId).toBe(true);
  }
  const reviewer = await f.person('safety_reviewer');
  await f.cases.enforce(
    reviewer,
    randomUUID(),
    { subjectId: actor.memberId, caseId: foreign.id, restricted: true, version: 0 },
    randomUUID(),
  );
  const status = await f.check(
    'GET safety/enforcement',
    'member',
    'restricted version notice appeals',
    { query },
  );
  if (status) expect(status.restricted).toBe(true);
  await f.check('POST safety/appeal', 'member', 'id received', {
    query,
    body: { version: 1, detail: 'Synthetic review' },
  });
  expect((await f.cases.ownEnforcement(target)).appeals).toHaveLength(0);
});

matrix('safety and integrity queues, case kinds, retention and audit', async (f) => {
  const reporter = await f.person(),
    subject = await f.person(),
    input = concern(subject.memberId);
  const report = await f.cases.report(reporter, randomUUID(), input, randomUUID());
  const integrity = await f.cases.report(reporter, randomUUID(), input, randomUUID(), true);
  const queue = '[]id severity status version created_at',
    view = 'id subjectId detail context severity status version createdAt enforcement';
  const body = { version: 0, status: 'IN_REVIEW', severity: 'STANDARD' };
  const hold = { action: 'REVIEW', kind: 'report', recordId: report.id, version: 0 };
  await f.check('GET ops/safety/reports', 'safety_reviewer', queue);
  await f.check('GET ops/safety/integrity', 'safety_reviewer', queue);
  await f.check('GET ops/safety/reports/:id', 'safety_reviewer', view, { ids: [report.id] });
  await f.check('GET ops/safety/integrity/:id', 'safety_reviewer', view, { ids: [integrity.id] });
  if (f.role === 'safety_reviewer') {
    await f.deny('GET ops/safety/reports/:id', 404, { ids: [integrity.id] });
    await f.deny('GET ops/safety/integrity/:id', 404, { ids: [report.id] });
    await f.deny('POST ops/safety/reports/:id', 409, { ids: [integrity.id], body });
    await f.deny('POST ops/safety/integrity/:id', 409, { ids: [report.id], body });
    await f.deny('POST ops/safety/retention', 404, { body: { ...hold, recordId: integrity.id } });
  }
  await f.check('POST ops/safety/reports/:id', 'safety_reviewer', 'version', {
    ids: [report.id],
    body,
  });
  await f.check('POST ops/safety/integrity/:id', 'safety_reviewer', 'version', {
    ids: [integrity.id],
    body,
  });
  await f.db.query("UPDATE safety.report SET created_at=now()-interval '2 years' WHERE id=$1", [
    report.id,
  ]);
  const review = await f.check<{ id: string }[]>(
    'GET ops/safety/retention',
    'safety_reviewer',
    '[]id kind closed_at reviewed_at created_at hold_version until_at review_at released_at reason',
  );
  if (review) expect(review.some((r) => r.id === report.id)).toBe(true);
  await f.check('POST ops/safety/retention', 'safety_reviewer', 'saved', { body: hold });
  await f.check(
    'GET ops/safety/audit',
    'safety_reviewer',
    '[]id actor_id record_id action created_at',
  );
});

matrix('independent safety enforcement, appeals and shutdown controls', async (f, actor) => {
  const subject = await f.person(),
    reporter = await f.person(),
    issuer = await f.person('safety_reviewer');
  const report = await f.cases.report(
    reporter,
    randomUUID(),
    concern(subject.memberId),
    randomUUID(),
  );
  const body = { subjectId: subject.memberId, caseId: report.id, restricted: true, version: 0 };
  if (f.role === 'safety_reviewer') {
    await f.deny('POST ops/safety/enforcement', 403, {
      body: { ...body, caseId: null, subjectId: actor.memberId },
    });
    await f.deny('POST ops/safety/enforcement', 404, {
      body: { ...body, subjectId: reporter.memberId },
    });
  }
  await f.check('POST ops/safety/enforcement', 'safety_reviewer', 'restricted version', { body });
  await f.check('GET ops/safety/enforcement/:id', 'safety_reviewer', 'restricted version', {
    ids: [subject.memberId],
  });
  await f.cases.enforce(
    issuer,
    randomUUID(),
    { ...body, caseId: null, subjectId: reporter.memberId },
    randomUUID(),
  );
  const appeal = await f.cases.appeal(
    reporter,
    randomUUID(),
    { version: 1, detail: 'Synthetic independent review' },
    randomUUID(),
  );
  const decision = { ids: [appeal.id], body: { version: 0, decision: 'LIFTED' } };
  await f.check(
    'GET ops/safety/appeals',
    'safety_reviewer',
    '[]id memberId version createdAt detail',
  );
  await f.deny('POST ops/safety/appeals/:id', 403, decision, issuer.token);
  await f.check('POST ops/safety/appeals/:id', 'safety_reviewer', 'status version', decision);
  await f.check('GET ops/safety/switches', 'safety_reviewer', 'config overrides');
  const control = { scope: 'CLIENT_VERSION', target: randomUUID(), disabled: true, version: 0 };
  await f.check('POST ops/safety/switches', 'safety_reviewer', 'version', { body: control });
});

matrix('operator-only aggregates and admin-only review evidence', async (f) => {
  const gate = 'EXPERIENCE',
    version =
      (await f.db.query('SELECT version FROM ops.readiness_reviews WHERE gate=$1', [gate])).rows[0]
        ?.version ?? 0;
  const body = {
    gate,
    version,
    passed: false,
    evidence: 'Synthetic fixture. No release approval.',
  };
  await f.check('POST ops/metrics/readiness', 'admin', 'saved', { body });
  await f.check('GET ops/metrics/readiness', 'admin', '[]gate version passed expires_at evidence');
  await f.check('POST ops/metrics', 'operator', 'id', { body: { action: 'FREEZE' } });
  await f.check('GET ops/metrics', 'operator', '[]id started_at policy_version body updated_at');
});
