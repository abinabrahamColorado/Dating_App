# M7 accessibility and mobile review

2027-01-01, America/Chicago · Spec P4, P21, P23 · REQ-025 · DEC-065

**Human verification pending.** This is a review of the synthetic preview
against [WCAG 2.2](https://www.w3.org/TR/WCAG22/) at levels A and AA.
The scope includes the complete public, account, introduction, plan, feedback,
deletion and staff flows. Third-party mail clients, OS prompts and external
support pages are outside the application. No conformance claim is made.

## Evidence

- [Route audit](../../tests/e2e/accessibility.spec.ts) exercises all 29 page
  patterns at 320 CSS pixels with touch and reduced motion. It checks horizontal
  overflow, 44 by 44 targets including clickable labels, keyboard traversal,
  focus outlines and obstruction, heading and document title, text spacing
  and the axe A/AA rules through 2.2. Axe's incomplete results are recorded
  for review by screen and rule. Geometry checks do not establish legibility.
- [Accounts](../../tests/e2e/accounts.spec.ts) checks step focus, invalid
  dates, interest counts, reversed ages, time ranges, Back and user entry
  preservation. [Plans](../../tests/e2e/connections.spec.ts) checks precise
  titles across transitions, manual messages, keyboard hiding and restoring
  the message list, and loading after a block.
- Also run the [safety](../../tests/e2e/safety.spec.ts),
  [Explore](../../tests/e2e/explore.spec.ts) and
  [lifecycle](../../tests/e2e/lifecycle.spec.ts) workflows. Use the local
  test databases and synthetic fixtures only.

## Criterion review

The groups below cover all 55 current A/AA criteria. “Review” means the
listed work remains a release check for a person. Inapplicable features
must be reassessed if introduced.

| Criteria                    | Observations and follow-up                                                                                                                                                                                                                           |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1.1                       | Profile images have positional alternatives. Review useful recognition with blind participants while avoiding inferred attributes. Decorative marks must remain silent.                                                                              |
| 1.2.1–1.2.5, 1.4.2          | No prerecorded audio, video, synchronized media, broadcasts or autoplay audio.                                                                                                                                                                       |
| 1.3.1–1.3.5                 | Headings, landmarks, groups, explicit labels, birth date and name input purposes, ordered steps and responsive layout. Review reading order and autofill on physical devices in both orientations.                                                   |
| 1.4.1, 1.4.3, 1.4.5, 1.4.11 | Text conveys state independently of color. Axe checks contrast and the dark section has a light focus outline. No instructions baked into artwork. Review forced colors, control boundaries and text over imagery.                                   |
| 1.4.4, 1.4.10, 1.4.12       | Reflow and spacing tests cover long forms and staff IDs. No zoom lock. Check 200% text, 400% browser zoom, native date controls, clipping and long translations on devices.                                                                          |
| 1.4.13                      | No required instructions depend on hover or focus popovers. Review any future popover for escape, persistence and pointer access.                                                                                                                    |
| 2.1.1, 2.1.2, 2.1.4         | Keyboard traverses main to footer. No single-character shortcuts. Review OS passkeys, file selection, calendar download and sharing with keyboard alone.                                                                                             |
| 2.2.1, 2.2.2                | Messages can be hidden while safety checks continue. Polls no longer clear action errors. Review expiry warnings, interrupted drafts, reauthentication and time-limit exceptions before release.                                                     |
| 2.3.1                       | No flashing or autoplay animation. Reduced motion checked in the browser.                                                                                                                                                                            |
| 2.4.1–2.4.7, 2.4.11         | Skip link targets a focusable main landmark. Distinct fixed titles avoid personal content. Header, footer and contextual links support navigation. Review repeated operator actions, wayfinding, reading order and announcements after navigation.   |
| 2.5.1–2.5.4, 2.5.7, 2.5.8   | Ordinary clicks and native controls, no motion commands, custom pointer gestures or drag-only operations. Verify cancellation and visible-label voice activation on touch hardware. Pilot target exceeds the WCAG minimum.                           |
| 3.1.1, 3.1.2                | Document language is English. Review mixed-language user text and localized help before supporting additional locales.                                                                                                                               |
| 3.2.1–3.2.4, 3.2.6          | Shared navigation and consistent help language. No submission on focus. Review context changes under assistive technology and position of help on every sensitive screen.                                                                            |
| 3.3.1–3.3.4                 | Wizard errors identify invalid controls, preserve edits and focus the relevant group. Deletion has explicit acknowledgment and recent authentication. Review correction and confirmation for all consequential actions, especially operator actions. |
| 3.3.7, 3.3.8                | Saved data prepopulates editing. Sign-in links and optional passkeys avoid puzzles and transcription. Verify same-browser email handoff, recovery and interrupted onboarding with assistive technology.                                              |
| 4.1.2, 4.1.3                | Native controls, programmatic group names, alerts and status regions. Review actual spoken updates for results, loading, polling, validation, appeal and receipt flows. Avoid reading private content into notifications.                            |

## Lighthouse mobile

Production build, pinned Playwright Chromium, Lighthouse 13.9.1 mobile
simulation on loopback, no sign-in, telemetry disabled. First pass found a
missing site icon. After supplying it, one run per page gave the following
lab measurements. Absolute timings and scores vary with hardware and load.

| Page     | Performance | Accessibility | Best practices | SEO |   LCP | Blocking time | CLS |
| -------- | ----------: | ------------: | -------------: | --: | ----: | ------------: | --: |
| Home     |         100 |           100 |            100 |  60 | 0.8 s |         70 ms |   0 |
| Apply    |         100 |           100 |            100 |  60 | 0.8 s |         80 ms |   0 |
| Get help |         100 |           100 |            100 |  60 | 0.8 s |         70 ms |   0 |

The preview intentionally opts out of indexing. Keep that protection and
private no-store responses. Revisit script weight and rendering on real
networks. Repeat on the final host before launch with separate authorization.

To reproduce, build locally with `corepack pnpm build`, start the production
build on loopback using `corepack pnpm exec tsx scripts/web.ts start --hostname 127.0.0.1 --port 3187`
with local mode and matching origin, then set `CHROME_PATH` to the installed
Playwright Chromium executable. Run the following for each public path with
a distinct local output name. Keep raw reports in ignored local storage.

```powershell
corepack pnpm dlx lighthouse@13.9.1 http://localhost:3187/ --form-factor=mobile --disable-full-page-screenshot --no-enable-error-reporting --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=.local/lighthouse-home.json "--chrome-flags=--headless --disable-extensions --disable-background-networking --disable-sync"
```

## Before sign-off

Assign an accessibility reviewer and compensate consenting participants for
safe synthetic walkthroughs. Test NVDA with Firefox and Chrome, VoiceOver
with Safari on iOS and TalkBack with Chrome on Android. Include keyboard-only,
speech input, magnification, low vision and cognitive load. Record browser,
device, assistive technology version, criterion, step, expected and actual
result, severity, owner and retest date without personal data. Resolve any
barrier to reporting, revocation, consent or deletion before opening access.
