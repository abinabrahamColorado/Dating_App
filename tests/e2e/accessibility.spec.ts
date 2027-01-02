import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import sharp from 'sharp';
import { deletePhoto, putPhoto } from '../../apps/web/server/media';
import { lifecycleBrowser } from '../fixtures/lifecycle-browser';

// REQ-025 / P4. The pilot requires 44px targets even where WCAG permits smaller ones.
// Keep diagnoses to screen names, rule IDs and geometry. Never export the rendered DOM.
test.use({ viewport: { width: 320, height: 800 }, hasTouch: true, reducedMotion: 'reduce' });
const f = lifecycleBrowser();
const photos: string[] = [];
const previousBucket = process.env.MEDIA_BUCKET;
test.beforeAll(() => {
  process.env.MEDIA_BUCKET = 'meetwell-private-test';
});
test.afterAll(async () => {
  try {
    await Promise.all(photos.map(deletePhoto));
  } finally {
    if (previousBucket === undefined) delete process.env.MEDIA_BUCKET;
    else process.env.MEDIA_BUCKET = previousBucket;
    await f.close();
  }
});

// lifecycleBrowser creates approved metadata. Supply only this test's synthetic objects.
async function member(page: Page) {
  const account = await f.member(page);
  const jpeg = await sharp({
    create: { width: 80, height: 80, channels: 3, background: '#668977' },
  })
    .jpeg()
    .toBuffer();
  for (const photo of await f.accounts.photos(account.memberId)) {
    await putPhoto(photo.id, jpeg);
    photos.push(photo.id);
  }
  return account;
}

async function open(page: Page, path: string, api?: string) {
  const [response, navigation] = await Promise.all([
    api
      ? page.waitForResponse(
          (r) => new URL(r.url()).pathname === '/api/v1/' + api && r.request().method() === 'GET',
        )
      : undefined,
    page.goto(path),
  ]);
  expect(navigation?.status()).toBe(200);
  if (api) expect(response?.status()).toBe(200);
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
}

async function keyboard(page: Page, screen: string, targets: number, hasMainControl: boolean) {
  const skip = page.getByRole('link', { name: 'Skip to content' });
  // Expanded forms may have focus far down the page. Return by keyboard to the skip link.
  if (await page.evaluate(() => document.activeElement !== document.body || scrollY !== 0)) {
    await page.getByRole('link', { name: 'Meetwell home' }).focus();
    await page.keyboard.press('Shift+Tab');
  } else {
    await page.keyboard.press('Tab');
  }
  await expect(skip).toBeFocused();
  const problems: string[] = [];
  // Allow multiple native stops (e.g. date and time fields), but fail on a trap.
  for (let index = 0; index <= targets * 5; index++) {
    const focus = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const rect = el.getBoundingClientRect();
      const x = (Math.max(rect.left, 0) + Math.min(rect.right, innerWidth)) / 2;
      const y = (Math.max(rect.top, 0) + Math.min(rect.bottom, innerHeight)) / 2;
      const style = getComputedStyle(el);
      return {
        tag: el instanceof HTMLInputElement ? el.type : el.tagName,
        visible:
          // Test the actual indicator, including Chromium's internal picker button.
          el.matches(
            ':focus-visible, input:is([type=date],[type=time],[type=datetime-local]):focus-within',
          ) &&
          style.outlineStyle !== 'none' &&
          parseFloat(style.outlineWidth) > 0 &&
          style.outlineColor !== 'rgba(0, 0, 0, 0)',
        exposed: el.contains(document.elementFromPoint(x, y)),
        footer: !!el.closest('footer'),
        main: !!el.closest('main'),
      };
    });
    if (!focus) break;
    const item = 'stop ' + index + ' ' + focus.tag;
    if (!focus.visible) problems.push(item + ' lacks a visible outline');
    if (!focus.exposed) problems.push(item + ' obscured or offscreen');
    if (focus.footer) {
      if (index === 1 && hasMainControl) problems.push('skipped the main controls');
      expect.soft(problems, screen + ' keyboard focus').toEqual([]);
      return;
    }
    if (index > 0 && !focus.main) problems.push(item + ' outside main after skip');
    if (index === 0) await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
  }
  expect.soft([...problems, 'footer unreachable'], screen + ' keyboard traversal').toEqual([]);
}

async function audit(page: Page, screen: string) {
  await test.step(screen, async () => {
    // Next can commit the body before the route head (DEC-060).
    await expect(page).toHaveTitle(/\S/);
    const result = await page.evaluate(async () => {
      await document.fonts.ready;
      const root = document.documentElement;
      const controls = Array.from(
        document.querySelectorAll<HTMLElement>(
          'a[href],button,input:not([type="hidden"]),textarea,select,summary,[role="button"]',
        ),
      ).filter((el) => el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
      const problems: string[] = [];
      for (const [index, el] of controls.entries()) {
        const rect = el.getBoundingClientRect();
        const item = el.tagName + ' ' + index;
        if (rect.left < -0.5 || rect.right > root.clientWidth + 0.5)
          problems.push(item + ' outside viewport width');
        // A native checkbox or radio and its associated label share a click target.
        const labels =
          el instanceof HTMLInputElement && ['checkbox', 'radio'].includes(el.type)
            ? Array.from(el.labels ?? [])
            : [];
        if (
          ![el, ...labels].some((target) => {
            const { width, height } = target.getBoundingClientRect();
            return width >= 44 && height >= 44;
          })
        )
          problems.push(item + ' target ' + Math.round(rect.width) + 'x' + Math.round(rect.height));
      }
      const motion = Array.from(document.querySelectorAll('*')).some((el) =>
        [null, '::before', '::after'].some((pseudo) => {
          const style = getComputedStyle(el, pseudo);
          return (
            style.scrollBehavior === 'smooth' ||
            (style.animationName !== '' && style.animationName !== 'none') ||
            style.transitionDuration.split(',').some((duration) => parseFloat(duration) > 0)
          );
        }),
      );
      return {
        width: root.clientWidth,
        scrollWidth: root.scrollWidth,
        targets: controls.length,
        hasMainControl: controls.some(
          (el) => el.closest('main') && !el.matches(':disabled') && el.tabIndex >= 0,
        ),
        problems,
        reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
        motion: motion || document.getAnimations().some((a) => a.playState === 'running'),
      };
    });
    expect.soft(result.width, screen + ' CSS viewport').toBe(320);
    expect.soft(result.scrollWidth, screen + ' reflow').toBe(result.width);
    expect.soft(result.problems, screen + ' 44px targets').toEqual([]);
    expect.soft(result.reduced, screen + ' reduced motion preference').toBe(true);
    expect.soft(result.motion, screen + ' motion suppressed').toBe(false);
    const { violations, incomplete } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();
    for (const rule of incomplete) {
      test.info().annotations.push({
        type: 'Manual accessibility review',
        description: screen + ' ' + rule.id,
      });
    }
    expect
      .soft(
        violations.map(({ id, nodes }) => ({ id, count: nodes.length })),
        screen + ' axe A/AA',
      )
      .toEqual([]);
    await keyboard(page, screen, result.targets, result.hasMainControl);
    // WCAG 1.4.12. Apply all four text-spacing overrides together without
    // changing the app's CSP. Restore the original styles before interacting.
    const spaced = await page.evaluate(() => {
      const content = Array.from(document.querySelectorAll<HTMLElement>('body,body *'));
      const previous = content.map((el) => el.style.cssText);
      try {
        for (const el of content) {
          el.style.lineHeight = '1.5';
          el.style.letterSpacing = '0.12em';
          el.style.wordSpacing = '0.16em';
          if (el.tagName === 'P') el.style.marginBottom = '2em';
        }
        return document.documentElement.scrollWidth <= innerWidth;
      } finally {
        content.forEach((el, i) => {
          el.style.cssText = previous[i]!;
        });
      }
    });
    expect.soft(spaced, screen + ' text spacing reflow').toBe(true);
  });
}

for (const path of [
  '/',
  '/how-it-works',
  '/safety',
  '/safety/help',
  '/safety/concern',
  '/privacy',
  '/terms',
  '/apply',
  '/signin',
  '/verify',
]) {
  test('REQ-025 public ' + path, async ({ page }) => {
    await open(page, path === '/verify' ? '/verify#synthetic-only' : path);
    if (path === '/verify')
      await expect(page.getByRole('button', { name: 'Continue securely' })).toBeEnabled();
    await audit(page, path);
  });
}

test('REQ-025 profile, onboarding, preferences and optional follow-up', async ({ page }) => {
  const account = await member(page);
  await open(page, '/app');
  await expect(page.getByRole('link', { name: 'Edit profile and preferences' })).toBeVisible();
  await audit(page, 'Profile');
  await open(page, '/onboarding');
  await expect(page.getByRole('link', { name: 'View my profile' })).toBeVisible();
  await audit(page, 'Onboarding photos');

  await open(page, '/settings');
  await page.getByLabel('Exit reason (optional)').selectOption('met-someone-here');
  await page.getByLabel('Ask me once after 30 days').check();
  for (const summary of [
    'Edit profile, preferences & availability',
    'Photos & review status',
    'Preference history',
  ]) {
    await page.getByText(summary, { exact: true }).press('Enter');
  }
  await page.getByRole('button', { name: 'Add a weekly window' }).click();
  await audit(page, 'Expanded profile, preferences, availability and exit choices');
  await page.getByRole('button', { name: 'Exit the service' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'Your account choice is saved' }),
  ).toBeVisible();
  await f.admin.query(
    "UPDATE app.outcome_followups SET due_at=clock_timestamp()-interval '1 day' WHERE member_id=$1",
    [account.memberId],
  );
  await open(page, '/outcomes');
  await expect(page.getByText('Is the meaningful connection')).toBeVisible();
  await audit(page, 'Follow-up after exit');
});

test('REQ-025 deletion receipt after sign-out', async ({ page }) => {
  await member(page);
  await open(page, '/settings');
  await page.getByLabel('I want to disable my account and request deletion.').check();
  await page.getByRole('button', { name: 'Request deletion', exact: true }).click();
  await expect(page.getByText('Pending — deletion work is queued.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your deletion receipt' })).toBeFocused();
  await audit(page, 'Deletion receipt');
});

test('REQ-025 introductions, member, chat, plan and private feedback', async ({
  page,
  browser,
}) => {
  const other = await browser.newPage(),
    operator = await browser.newPage();
  try {
    const a = await member(page),
      b = await member(other),
      staff = await f.member(operator, true);
    const meeting = await f.encounter(a, b, staff);
    await open(page, '/explore');
    await expect(page.getByRole('link', { name: 'Open connection 1' })).toBeVisible();
    await audit(page, 'Introductions');
    await open(page, '/explore/' + meeting.connection);
    await expect(page.getByRole('heading', { name: 'A mutual connection.' })).toBeVisible();
    await audit(page, 'Mutual introduction');
    await open(page, '/members/' + b.memberId);
    await expect(page.getByRole('heading', { level: 1, name: /Synthetic Finch/ })).toBeVisible();
    await audit(page, 'Member profile');

    await open(page, '/connections/' + meeting.connection);
    await expect(page.getByLabel('Your message')).toBeVisible();
    const plan = await page.getByRole('link', { name: 'Open plan page' }).getAttribute('href');
    await audit(page, 'Conversation and planning');
    await open(page, plan!);
    await expect(page.getByRole('heading', { name: 'Plan details' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to calendar' })).toBeVisible();
    await audit(page, 'Confirmed meeting plan');

    await open(page, '/feedback');
    for (const name of ['Did you meet?', 'Would you like to see them again?']) {
      await page.getByRole('group', { name }).getByLabel('Yes', { exact: true }).check();
    }
    await expect(page.getByLabel('Easy conversation')).toBeVisible();
    await audit(page, 'Expanded post-meeting questions');
  } finally {
    await other.close();
    await operator.close();
  }
});

test('REQ-025 concern, independent block option and report status', async ({ page, browser }) => {
  const reporter = await f.member(page),
    other = await browser.newPage();
  try {
    const subject = await f.member(other);
    await open(page, '/safety/concern?surface=profile&subject=' + subject.memberId);
    await expect(page.getByRole('button', { name: 'Block this person' })).toBeVisible();
    await audit(page, 'Concern about a member');
    await page.getByRole('button', { name: 'Send report', exact: true }).click();
    const status = page.getByRole('link', { name: 'View case status' });
    await expect(status).toBeVisible();
    await open(page, '/safety/cases');
    const detail = await status.getAttribute('href');
    await audit(page, 'My reports');
    await open(page, detail!);
    await expect(page.getByRole('heading', { name: 'Report received' })).toBeVisible();
    await audit(page, 'Case status');
  } finally {
    await other.close();
    await f.admin.query("UPDATE safety.report SET status='CLOSED' WHERE reporter_id=$1", [
      reporter.memberId,
    ]);
  }
});

test('REQ-025 staff review and administration without changing shared settings', async ({
  page,
}) => {
  const staff = await f.member(page, true);
  await f.admin.query("INSERT INTO ops.staff(member_id,role) VALUES($1,'admin')", [staff.memberId]);
  await open(page, '/ops', 'ops/photos');
  await expect(page.getByRole('button', { name: 'Refresh review queue' })).toBeVisible();
  await audit(page, 'Photo review');
  await open(page, '/ops/explore', 'ops/explore');
  await expect(page.getByRole('button', { name: 'Prepare review batch' })).toBeVisible();
  await audit(page, 'Introduction review');
  await open(page, '/ops/venues', 'ops/venues');
  await page.getByRole('button', { name: 'Add a public meeting place' }).click();
  await expect(page.getByRole('button', { name: 'Save venue review' })).toBeVisible();
  await audit(page, 'Venue review form');
  await open(page, '/ops/metrics', 'ops/metrics');
  await page.getByText('Record readiness evidence (administrator)', { exact: true }).press('Enter');
  await expect(page.getByLabel('Evidence and review record')).toBeVisible();
  await audit(page, 'Metrics and evidence');
  await open(page, '/ops/safety', 'ops/safety/switches');
  await expect(page.getByRole('heading', { name: 'Safety switches' })).toBeVisible();
  await audit(page, 'Safety review');
  await open(page, '/ops/safety/retention', 'ops/safety/retention');
  await expect(page.getByRole('button', { name: 'Record hold' })).toBeVisible();
  await audit(page, 'Retention review');
});
