import { randomUUID } from 'node:crypto';
import { expect, test, type Page, type APIResponse } from '@playwright/test';
import { features, pilot } from '../../packages/config/src/pilot';
import { hashToken } from '../../packages/db/src/encryption';
import { syntheticPreferences } from '../fixtures/accounts';
import { lifecycleBrowser } from '../fixtures/lifecycle-browser';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Read the actual route manifests without loading Next's server runtime.
function manifest(file: string, expected: number) {
  const source = ts.createSourceFile(
    file,
    readFileSync('apps/web/server/' + file + '-api.ts', 'utf8'),
    ts.ScriptTarget.Latest,
  );
  const keys: string[] = [];
  function visit(node: ts.Node) {
    if (
      ts.isPropertyAssignment(node) &&
      ts.isStringLiteral(node.name) &&
      /^(GET|POST) /.test(node.name.text)
    )
      keys.push(node.name.text);
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (keys.length !== expected) throw Error('Review budgets for ' + file);
  return Object.fromEntries(keys.map((k) => [k, true]));
}
const exploreRoutes = manifest('explore', 9),
  connectionRoutes = manifest('connections', 8),
  lifecycleRoutes = manifest('lifecycle', 15),
  safetyRoutes = manifest('safety', 24);

const f = lifecycleBrowser();
test.afterAll(f.close);
const origin = 'http://localhost:3100';
function post(page: Page, path: string, data: unknown) {
  return page.request.post('/api/v1/' + path, {
    headers: { Origin: origin, 'Idempotency-Key': randomUUID() },
    data,
  });
}
async function denied(response: APIResponse, status: number) {
  expect(response.status()).toBe(status);
  expect(response.headers()['cache-control']).toContain('no-store');
  const body = await response.json();
  expect(body).toEqual({ error: expect.any(String), requestId: expect.any(String) });
  return body.error as string;
}
test('I-04 I-17 I-19 P21 filters, other accounts and stale device requests cannot recover a blocked profile', async ({
  page,
  browser,
}) => {
  const other = await browser.newPage(),
    outsider = await browser.newPage(),
    second = await browser.newPage();
  try {
    const a = await f.member(page),
      b = await f.member(other);
    await f.member(outsider);
    const token = randomUUID();
    await f.admin.query(
      "INSERT INTO identity.sessions(id,member_id,token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",
      [randomUUID(), a.memberId, hashToken(token)],
    );
    await second
      .context()
      .addCookies([
        { url: origin, name: 'meetwell_session', value: token, httpOnly: true, sameSite: 'Strict' },
      ]);
    const read = (device: Page, target = b.memberId) =>
      device.request.get('/api/v1/members/' + target, {
        headers: {
          'If-None-Match': '"previous"',
          'If-Modified-Since': 'Mon, 01 Jan 2035 00:00:00 GMT',
        },
      });
    const missing = await denied(await read(outsider, randomUUID()), 404);
    for (const [i, max] of [28, 30, 27].entries()) {
      const res = await post(outsider, 'preferences', {
        version: i + 1,
        data: { ...syntheticPreferences, age: { setting: 'HARD', min: 18, max } },
      });
      expect(res.status()).toBe(200);
      expect(await denied(await read(outsider), 404)).toBe(missing);
      expect((await (await outsider.request.get('/api/v1/explore')).json()).opportunities).toEqual(
        [],
      );
    }
    await f.admin.query(
      "INSERT INTO app.profile_access(viewer_id,subject_id,expires_at) VALUES($1,$2,now()+interval '1 day'),($2,$1,now()+interval '1 day')",
      [a.memberId, b.memberId],
    );
    for (const device of [page, second]) {
      const res = await read(device);
      expect(res.status()).toBe(200);
      expect(res.headers()['cache-control']).toMatch(/no-store/);
      expect(res.headers().etag).toBeUndefined();
      expect(Object.keys(await res.json()).sort()).toEqual([
        'age',
        'displayName',
        'id',
        'intention',
        'interests',
        'photos',
        'prompt',
      ]);
    }
    expect((await read(other, a.memberId)).status()).toBe(200);
    expect((await post(other, 'safety/block', { subjectId: a.memberId })).status()).toBe(200);
    for (const device of [page, second])
      expect(await denied(await read(device), 404)).toBe(missing);
    expect(await denied(await read(other, a.memberId), 404)).toBe(missing);
    expect((await post(page, 'account/sessions/revoke-others', {})).status()).toBe(200);
    await denied(await read(second), 401);
    expect(await denied(await read(page), 404)).toBe(missing);
  } finally {
    await Promise.all([second.close(), other.close(), outsider.close()]);
  }
});

test('I-13 I-14 I-17 P21 P31 no safety coverage, event or push surface permits live Go or repeated start/stop probes', async ({
  page,
}) => {
  expect(features).toMatchObject({
    GO_ENABLED: false,
    NEW_PERSON_GO_ENABLED: false,
    EVENTS_ENABLED: false,
  });
  const a = await f.member(page);
  const initial = await f.accounts.policy(a.memberId);
  expect(initial.nearby).toBe('GHOST');
  for (const action of ['GO', 'STOP', 'GO', 'GHOST']) {
    await denied(await post(page, 'account/policy', { action, version: initial.version }), 400);
    await denied(await post(page, 'go/' + action.toLowerCase(), {}), 404);
  }
  for (const path of ['events', 'presence', 'nearby', 'push/subscribe'])
    await denied(await post(page, path, {}), 404);
  expect(await f.accounts.policy(a.memberId)).toEqual(initial);
  await page.goto('/app');
  await expect(page.getByText('YOUR PROFILE PREVIEW')).toBeVisible();
  expect(
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length),
  ).toBe(0);
});

test('I-17 I-19 P21 all discovery, decision and messaging handlers enforce actor rate and query budgets before object lookup', async ({
  page,
  browser,
}) => {
  const a = await f.member(page),
    other = await browser.newPage();
  try {
    await f.member(other);
    const routes = {
      explore: [
        ...Object.keys(exploreRoutes),
        ...Object.keys(safetyRoutes).filter((r) => r.startsWith('GET members/')),
      ],
      connections: Object.keys(connectionRoutes),
      lifecycle: Object.keys(lifecycleRoutes).filter((r) => r.includes(' feedback')),
      write: ['POST profile', 'POST preferences'],
    };
    for (const [group, paths] of Object.entries(routes)) {
      expect(paths.length).toBeGreaterThan(0);
      for (const [requests, queries] of [
        [1000, 0],
        [1, pilot.QUERIES_PER_HOUR[group as keyof typeof routes]],
      ]) {
        await f.admin.query(
          `INSERT INTO identity.rate_limits(bucket,window_start,requests,query_window_start,queries)
     VALUES($1,now(),$2,now(),$3) ON CONFLICT(bucket) DO UPDATE SET window_start=now(),requests=$2,query_window_start=now(),queries=$3`,
          [group + ':' + a.memberId, requests, queries],
        );
        for (const route of paths) {
          const path = route.split(' ')[1]!.replace(/:id|:photo/g, () => randomUUID());
          const response = route.startsWith('GET ')
            ? await page.request.get('/api/v1/' + path)
            : await post(page, path, {});
          expect(response.status(), route).toBe(429);
        }
      }
    }
    const original = await f.accounts.preferenceHistory(a.memberId);
    await denied(await post(page, 'preferences', { version: 1, data: syntheticPreferences }), 429);
    expect(await f.accounts.preferenceHistory(a.memberId)).toEqual(original);
    expect((await other.request.get('/api/v1/explore')).status()).toBe(200);
    await denied(await other.request.get('/api/v1/explore?area=unknown'), 400);
    await denied(
      await other.request.get('/api/v1/connections/' + randomUUID() + '?before=x&before=y'),
      400,
    );
    expect((await page.request.get('/api/v1/safety/cases')).status()).toBe(200);
    expect((await page.request.get('/safety/help')).status()).toBe(200);
  } finally {
    await other.close();
  }
});
