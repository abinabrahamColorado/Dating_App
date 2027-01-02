import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import fc from 'fast-check';
import { afterEach, expect, it, vi } from 'vitest';
import { handle } from '../../apps/web/server/api';
import { onRequestError } from '../../apps/web/instrumentation';
import { batchSchema } from '../../packages/core/src/explore';
import { privateFields, scanPrivateFields } from '../fixtures/privacy-scan';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

it('I-12 I-17 P21 browser failures cannot publish traces or rendered pages as CI artifacts', () => {
  const browser = readFileSync('playwright.config.ts', 'utf8');
  for (const option of ['trace', 'screenshot', 'video'])
    expect(browser).toContain(option + ": 'off'");
  expect(browser).toContain("preserveOutput: 'never'");
  const workflow = readFileSync('.github/workflows/ci.yml', 'utf8');
  const artifacts = workflow.split('uses: actions/upload-artifact@').slice(1);
  expect(artifacts).toHaveLength(1);
  expect(artifacts[0]?.match(/^\s*path:\s*(.+)$/m)?.[1]?.trim()).toBe(
    'test-results/.last-run.json',
  );
});

it('I-12 I-17 Spec P21 detects injected private data in nested records, encoded URLs and binary artifacts without printing matches', () => {
  for (const [field, text] of Object.entries(privateFields))
    for (const output of [
      { extra: [{ payload: text }] },
      '/?q=' + encodeURIComponent(text),
      Buffer.from([0xff, ...Buffer.from(text), 0]),
      Buffer.from(text).toString('base64'),
    ])
      expect(() => scanPrivateFields('probe', output)).toThrow(
        new Error(`Private ${field} in probe`),
      );
  expect(() => scanPrivateFields('probe', Buffer.alloc(0))).toThrow('Empty probe scan');
});

it('I-12 I-15 I-17 Spec P13 operator seed accepts the UI UUID and rejects arbitrary text before exposure logging', () => {
  const seed = randomUUID();
  expect(batchSchema.parse({ seed }).seed).toBe(seed);
  fc.assert(fc.property(fc.uuid(), (seed) => batchSchema.parse({ seed }).seed === seed));
  for (const seed of Object.values(privateFields))
    expect(batchSchema.safeParse({ seed }).success).toBe(false);
});

it('I-12 I-17 Spec P21 API and crash logs omit private URL, cookie, body, exception and request context', async () => {
  vi.stubEnv('NEXT_RUNTIME', 'nodejs');
  vi.stubEnv('APP_MODE', 'production');
  vi.stubEnv('APP_ORIGIN', 'https://synthetic.invalid');
  const request = new Request(
    `https://synthetic.invalid/api/v1/safety/reports?email=${encodeURIComponent(privateFields.email)}`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        cookie: `meetwell_session=${privateFields.browser}`,
      },
      body: JSON.stringify(privateFields),
    },
  );
  const stdout = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
  const stderr = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
  // Closed enrollment exercises the API's generic failure path without network access.
  const response = await handle(request, ['safety', 'reports']);
  await Reflect.apply(onRequestError, undefined, [
    new Error(JSON.stringify(privateFields)),
    request,
    { routePath: privateFields.report },
  ]);
  const body = await response.text();
  expect(response.status).toBe(503);
  scanPrivateFields('API response', body);
  const apiLog = stderr.mock.calls.map(([line]) => line).join('');
  const crashLog = stdout.mock.calls.map(([line]) => line).join('');
  scanPrivateFields('API error log', apiLog);
  scanPrivateFields('request error trace', crashLog);
  expect(JSON.parse(apiLog)).toEqual({
    event: 'api.unavailable',
    requestId: JSON.parse(body).requestId,
  });
  expect(JSON.parse(crashLog)).toEqual({
    event: 'web.request.failed',
    requestId: expect.any(String),
    timestamp: expect.any(String),
  });
});
