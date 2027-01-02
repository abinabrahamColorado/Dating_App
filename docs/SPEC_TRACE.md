# Specification trace and milestone evidence

## Reliability verification (DEC-060)

- P17 / I-10 / I-19 — `packages/runtime/src/accounts.ts` separates web session
  locks from independent identity work. `tests/integration/lifecycle.test.ts`
  occupies all session slots and verifies the rate charge survives rollback.
  `tests/e2e/lifecycle.spec.ts` checks reloaded answers and failed reads.
- P22 / I-12 / I-18 — `tests/integration/backup-restore.test.ts` and
  `lifecycle.test.ts` verify client disconnects before removing temporary databases.
- I-09 / I-11 / REQ-025 — `tests/e2e/connections.spec.ts` checks both confirmations,
  plan content, navigation, the title and axe. `tests/e2e/accounts.spec.ts`
  scans each public route in a fresh browser context.

## M5 implementation and verification map

2026-11-16, DEC-055–058. New forward migrations 0014–0016; earlier migrations
are unchanged. Test outcomes and the M5 merge are recorded in PROJECT_STATUS.
`lifecycle-artifacts.test.ts` also proves authenticated journal failure behavior
and backup expiry after a filesystem copy; the PostgreSQL suite exercises real
versioned storage, unrelated-message retry preservation and global abuse budgets.

| Scope               | Implementation                                                                                                                          | Executable evidence                                                                                                                                                                                                      |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P17 / I-10          | `core/feedback`, `db/feedback`, `/feedback`, `/outcomes`, settings success exit                                                         | `tests/unit/lifecycle.test.ts`, `tests/integration/lifecycle.test.ts`, `tests/e2e/lifecycle.spec.ts`: private optional answers, one prompt, missing/disputed provenance, separate invitation, consent/revoke/idempotence |
| P17/P20 / I-11/I-12 | Post-meeting independent integrity/safety links; learning experience/logistics schemas and explicit export projection                   | Database role denials and forbidden-column assertions in lifecycle integration tests; post-meeting links/axe in lifecycle E2E                                                                                            |
| P26/P23             | `core/metrics`, `db/metrics`, fixed cohorts, suppressed snapshots, `/ops/metrics`, audited expiring readiness evidence                  | Fixture cohort definitions, distinct-member counting, incomplete outcomes and suppression unit/property tests; disjoint/fixed cohort and revoked-staff PostgreSQL tests                                                  |
| P22 / I-18          | `db/lifecycle`, independent encrypted journal, version-aware media purge, worker maintenance, `replay-deletions`, readiness attestation | Real PostgreSQL erasure, pending export/erasure race, storage-failure receipt, old-backup restore/quarantine/replay, D5/D8/D11/D12/D13 expiry tests                                                                      |
| P22 / I-12/I-20     | D9 closure clocks, finite encrypted case holds, `/ops/safety/retention`, narrow maintenance functions                                   | Hold/release/expiry, per-row audited view, denied app/learning/worker narrative access and revoked-staff tests                                                                                                           |
| I-04/I-19           | Guarded explicit invitation; self-scoped history/receipt; shared/exclusive privacy barrier                                              | `lifecycle-architecture.test.ts`, reviewed M2 route/job inventory and existing M3/M4 block races; M5 block before invitation delivery                                                                                    |

No M6 events/Go, model training, research build card, public deployment or real
enrollment is included. Existing M2/M3/M4 race tests remain required. No new
member-to-member path bypasses the central deny policy; own historical answers
do not disclose current profiles or another member's response.

2026-11-16 I-04 verification update (DEC-054):
`tests/integration/safety.test.ts` gates the real block after it owns the member
locks and proves the profile read waits behind that exact transaction. Denial is
asserted for both the queued read and a read after block completion. Runtime
authorization is unchanged; fresh CI results are recorded on PR #11.

Source: `docs/architecture-v0.2.txt` (all 32 parts read) and `AGENTS.md`. `P<n>` below means **Spec P<n>**. This is an implementation plan, not a claim that these features are complete. Every product row is **PLANNED** until its milestone supplies the named executable test. M0 implements only the infrastructure checks listed at the end. Module names are planned paths beneath `packages/` or `apps/`; learning is a restricted DB/export module, not a model service.

## M1 implementation and executable evidence

Development controls are tracked separately in `docs/DEVELOPMENT_SETUP.md`
(DEC-049): toolchain preflight, frozen install, sequential quality gates and
GitHub/project-setting evidence. They do not mark any product requirement complete
or replace the launch gates. M4 evidence is in merged PR #8.
DEC-052 corrects the archived official Windows PostGIS URL while retaining its
version and checksum. The clean Windows CI setup checks the downloaded artifact
and runs the existing real PostgreSQL and browser suites; no product invariant
or milestone completion changes.

The founder-designated PDF is authoritative; its extracted text is the reading
aid. The complete 193-row plan below is retained. Except for the bounded evidence
in this table, requirements remain planned. Test files are
`tests/unit/accounts.test.ts`, `tests/integration/accounts.test.ts` and
`tests/e2e/accounts.spec.ts`. Modules are `packages/core/src/accounts.ts`,
`packages/db/src/accounts.ts`, `apps/web/server` and the corresponding UI pages.

| Requirements                | Executable evidence and limits                                                                                                                                                                      |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-001 / I-01              | Unit date/leap/timezone checks; DB adult registration, versioned consent and birth-date isolation; browser underage rejection and own DTO checks. Self-assertion, not vendor identity verification. |
| REQ-002 / I-02              | Bilateral preference symmetry property test and all hard gates including unknown values. M1 function only; M3 adds safety, capacity and feasibility.                                                |
| REQ-003 / I-03              | DB concurrent edits, replay, prior versions, USER source and denied UPDATE. UI exposes all three exact labels and history.                                                                          |
| REQ-013 / I-13; REQ-029–032 | Unit precedence/readiness; DB activation, stale updates, Focus/Pause/resume, restrictions and deletion disable. No future chat/plan behavior claimed; Exit return workflow remains deferred.        |
| REQ-017 / I-17              | Strict schemas reject location/birth fields; unit EXIF removal; browser rejects coordinates. Queue/export/telemetry audits expand in M6/M7.                                                         |
| REQ-019 / I-19              | DB ownership/role tests; browser anonymous/cross-origin/field/object matrix, passkeys and fresh-auth deletion. Extend this matrix with every new route.                                             |
| REQ-020 / I-20              | DB audited media access/review, immutable audit, role isolation, self-review and restricted-staff denial; browser admin audit. Case access is M2.                                                   |
| REQ-021/022/026             | Real Mailpit-to-onboarding browser flow under configured three-minute target; explicit fields and optional availability. Script timing is not human usability research.                             |
| REQ-023/024/027             | Browser minimized own DTO and photo-gated activation; DB upload retry/cap/removal; unit metadata stripping. Introduction cards arrive in M3.                                                        |
| `REQ-025`                   | Axe on every new page, keyboard skip link, reduced-motion/mobile overflow checks and visual review. Manual screen-reader audit is M7.                                                               |
| `REQ-028`                   | Public page browser coverage and copy review; no fabricated counts, testimonials, scores or success claims.                                                                                         |

REQ-033 reporting/appeals belongs to M2 despite its original M1 assignment.
REQ-018/I-18 remains M5: M1 records deletion and disables authority only.
This table supersedes the original blanket PLANNED status only for the stated
implemented portions; it does not mark future behavior complete.

## Required invariants

| Requirement | Invariant | Spec          | Requirement                                                                                                       | Milestone      | Module                                      | Planned test name                                         |
| ----------- | --------- | ------------- | ----------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------- | --------------------------------------------------------- |
| REQ-001     | I-01      | P4, P22       | Adult eligibility; birth date remains in identity and never in profile responses.                                 | M1             | `core/identity; db/identity; web/auth`      | `I-01 adult gate and birth-date field isolation`          |
| REQ-002     | I-02      | P11, P12      | Bilateral who-to-meet, age, intention and exclusions gate every introduction; no learned override.                | M1, M3         | `core/eligibility`                          | `I-02 bilateral hard-boundary property`                   |
| REQ-003     | I-03      | P11, P12      | Three-way preference setting preserves user statements and USER-sourced history.                                  | M1             | `core/preferences; db/preferences`          | `I-03 preference history cannot be overwritten`           |
| REQ-004     | I-04      | P5, P20       | Immediate bilateral blocks are rechecked at retrieval, reserve, delivery, accept and confirmation.                | M2, M3, M4, M6 | `core/policy; db/authorization`             | `I-04 block racing every consequential transition`        |
| REQ-005     | I-05      | P5, P10       | Closure-based exclusion; system cancellation and undelivered expiry may retry after all gates pass.               | M3, M6         | `core/explore; db/opportunities`            | `I-05 permanent pair exclusion across modes`              |
| REQ-006     | I-06      | P5, P6, P16   | Atomically reserve both capacity ledgers in ID order; release once; last held slot remains acceptable.            | M3, M4         | `core/capacity; db/reservations`            | `I-06 concurrent reserve and exactly-once release`        |
| REQ-007     | I-07      | P4, P6        | Decisions remain blind until both accept; never reveal a unilateral choice or like count.                         | M3             | `core/opportunities; web/introductions`     | `I-07 two-client private decision disclosure`             |
| REQ-008     | I-08      | P6, P13       | Timeout is distinct from pass and archive from rejection in storage and outcomes.                                 | M3, M5         | `core/opportunities; learning/selection`    | `I-08 expiry remains unknown`                             |
| REQ-009     | I-09      | P5, P18       | Consequential transitions use version CAS and idempotency; both approve the current venue/time version.           | M3, M4, M6     | `core/plans; db/transactions`               | `I-09 stale confirm cancel closure and retry races`       |
| REQ-010     | I-10      | P17           | Private optional feedback gates nothing; mutual Yes never automatically reveals or invites.                       | M5             | `core/feedback; web/reflections`            | `I-10 feedback privacy and separate invitation`           |
| REQ-011     | I-11      | P17, P20      | Independent block/report/help access on all listed surfaces and after account deletion or unmatch.                | M2, M4, M5     | `web/safety; db/cases`                      | `I-11 report reachability and independence`               |
| REQ-012     | I-12      | P13, P20, P22 | Safety, integrity, reliability and matching outcomes are isolated; narratives cannot enter learning.              | M2, M5, M7     | `db/safety; db/learning; worker/exports`    | `I-12 role isolation and prohibited-field exports`        |
| REQ-013     | I-13      | P5            | Independent account, discovery and nearby axes enforce server-side precedence; capacity is derived.               | M1, M3, M6     | `core/policy; db/policy`                    | `I-13 precedence property across state axes`              |
| REQ-014     | I-14      | P8            | Nearby off advances epoch, revokes tokens, releases unaccepted holds and cancels queued notices; fail closed.     | M6             | `core/nearby; db/revocation; worker/outbox` | `I-14 stop accept delivery restart and stale epoch races` |
| REQ-015     | I-15      | P13           | Each exposure records exact conditional q, feasible set, seed, step and versions; operator propensity is unknown. | M3, M5         | `core/allocator; db/exposures`              | `I-15 normalized step probabilities and operator policy`  |
| REQ-016     | I-16      | P4, P6        | Truthful empty slate; no introduction can be padded with an ineligible edge.                                      | M3             | `core/allocator; web/empty`                 | `I-16 empty supply remains empty`                         |
| REQ-017     | I-17      | P9, P22       | No member coordinates, inferred origins or location history; choose curated areas only.                           | M1, M6, M7     | `core/contracts; db/fields; web/area`       | `I-17 member-location rejection and leak scan`            |
| REQ-018     | I-18      | P22           | Delete across stores and exports on schedule; apply tombstones before restored service admits traffic.            | M5, M7         | `worker/deletion; db/tombstones`            | `I-18 interrupted deletion and restore replay`            |
| REQ-019     | I-19      | P22           | Every endpoint checks role, object ownership and permitted fields; random IDs do not grant access.                | M1–M7          | `web/api/v1; core/authorization`            | `I-19 endpoint role object field matrix`                  |
| REQ-020     | I-20      | P20, P21      | Staff access to private data and cases is append-only, attributable and reviewable.                               | M1, M2, M7     | `db/audit; web/ops`                         | `I-20 audited access and rejected audit mutation`         |

## Additional testable requirements

| Requirement | Spec          | Requirement                                                                                                                                    | Milestone  | Module                                               | Planned test name                                                                                        |
| ----------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| REQ-021     | P4            | Basic onboarding targets three minutes of scripted interaction; required review latency is explained separately.                               | M1         | `web/onboarding; core/profile`                       | `REQ-021 Basic onboarding targets three minutes of scripted interaction; required`                       |
| REQ-022     | P4            | Mandatory eligibility and media checks are disclosed before investment; optional fields can be skipped.                                        | M1         | `web/onboarding; core/profile`                       | `REQ-022 Mandatory eligibility and media checks are disclosed before investment;`                        |
| REQ-023     | P4            | Profile displays chosen name, truthful adult age, intention, interests, prompt and approved recognizable photos before any decision.           | M1         | `web/onboarding; core/profile`                       | `REQ-023 Profile displays chosen name, truthful adult age, intention, interests,`                        |
| REQ-024     | P4            | Profile excludes birth date, employer address, home, inferred preferences, report history and internal scores.                                 | M1         | `web/onboarding; core/profile`                       | `REQ-024 Profile excludes birth date, employer address, home, inferred preferences,`                     |
| REQ-025     | P4            | All new pages pass keyboard, screen-reader, reduced-motion and 44px target checks and axe scans.                                               | M1         | `web/onboarding; core/profile`                       | `REQ-025 All new pages pass keyboard, screen-reader, reduced-motion and 44px`                            |
| REQ-026     | P4            | Onboarding collects explicit intention and relationship structure, broad area, transport and maximum travel time.                              | M1         | `web/onboarding; core/profile`                       | `REQ-026 Onboarding collects explicit intention and relationship structure, broad area,`                 |
| REQ-027     | P4            | Profile media is private until moderation; EXIF and location metadata are stripped before storage.                                             | M1         | `web/onboarding; core/profile`                       | `REQ-027 Profile media is private until moderation; EXIF and location`                                   |
| REQ-028     | P4            | No fabricated testimonials, member totals, success rates or guaranteed outcomes appear on public pages.                                        | M1         | `web/onboarding; core/profile`                       | `REQ-028 No fabricated testimonials, member totals, success rates or guaranteed`                         |
| REQ-029     | P5            | Onboarding admits no introductions; activation requires complete checks and approved media.                                                    | M1         | `core/policy; web/account`                           | `REQ-029 Onboarding admits no introductions; activation requires complete checks and`                    |
| REQ-030     | P5            | Focus is explicit, pauses new romantic introductions and revokes Go, while retaining existing connections.                                     | M1         | `core/policy; web/account`                           | `REQ-030 Focus is explicit, pauses new romantic introductions and revokes`                               |
| REQ-031     | P5            | Paused accounts require fresh eligibility checks to resume; nearby always resumes off.                                                         | M1         | `core/policy; web/account`                           | `REQ-031 Paused accounts require fresh eligibility checks to resume; nearby`                             |
| REQ-032     | P5            | Exit stops discovery and marketing; returning requires fresh eligibility and cannot erase blocks.                                              | M1         | `core/policy; web/account`                           | `REQ-032 Exit stops discovery and marketing; returning requires fresh eligibility`                       |
| REQ-033     | P5            | Restricted accounts retain reporting and appeal; restoration requires authorized fresh review.                                                 | M1         | `core/policy; web/account`                           | `REQ-033 Restricted accounts retain reporting and appeal; restoration requires authorized`               |
| REQ-034     | P5            | Account deletion requests immediately disable new discovery before orchestration completes.                                                    | M1         | `core/policy; web/account`                           | `REQ-034 Account deletion requests immediately disable new discovery before orchestration`               |
| REQ-035     | P5            | Existing messaging while paused is a member-controlled choice; retained plan reminders are explicit.                                           | M1         | `core/policy; web/account`                           | `REQ-035 Existing messaging while paused is a member-controlled choice; retained`                        |
| REQ-036     | P5            | Policy epoch and mode version are persisted and rechecked on all consequential serving paths.                                                  | M1         | `core/policy; web/account`                           | `REQ-036 Policy epoch and mode version are persisted and rechecked`                                      |
| REQ-037     | P6            | Member may set a personal capacity below the configured platform maximum.                                                                      | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-037 Member may set a personal capacity below the configured`                                        |
| REQ-038     | P6            | Delivered introductions consume a separate weekly exposure budget; closing does not refund exposure.                                           | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-038 Delivered introductions consume a separate weekly exposure budget; closing`                     |
| REQ-039     | P6            | An outstanding bilateral proposal holds one slot per participant; mutual connection and plan inherit it.                                       | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-039 An outstanding bilateral proposal holds one slot per participant;`                              |
| REQ-040     | P6            | Offers are delivered privately one full-page card at a time without swipe stacks or comparison grids.                                          | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-040 Offers are delivered privately one full-page card at a`                                         |
| REQ-041     | P6            | Empty copy includes the actual next batch day; broadening a hard boundary requires explicit approval.                                          | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-041 Empty copy includes the actual next batch day; broadening`                                      |
| REQ-042     | P6            | Availability accepts overlapping future windows, two flexible members, or one flexible and one concrete window.                                | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-042 Availability accepts overlapping future windows, two flexible members, or`                      |
| REQ-043     | P6            | No mandatory two-hour meeting window is imposed.                                                                                               | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-043 No mandatory two-hour meeting window is imposed`                                                |
| REQ-044     | P6            | Only opted-in quiet reminders are emitted and genuine expiry never uses a manufactured countdown.                                              | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-044 Only opted-in quiet reminders are emitted and genuine expiry`                                   |
| REQ-045     | P6            | Requesting response-time accommodation never silently resets exposure or reintroduces a closed pair.                                           | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-045 Requesting response-time accommodation never silently resets exposure or reintroduces`          |
| REQ-046     | P6            | Archive suggestion occurs only after configured no-progress duration; it does not force a message or close.                                    | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-046 Archive suggestion occurs only after configured no-progress duration; it`                       |
| REQ-047     | P6            | Profile and intention changes invalidate incompatible undelivered opportunities.                                                               | M3         | `core/opportunities; core/allocator; worker/batches` | `REQ-047 Profile and intention changes invalidate incompatible undelivered opportunities`                |
| REQ-048     | P7            | Event Go is off by default; existing mutual connections precede any new-person experiment.                                                     | M6         | `core/nearby; web/go; worker/go`                     | `REQ-048 Event Go is off by default; existing mutual connections`                                        |
| REQ-049     | P7            | Activation needs explicit versioned consent, current adult/account verification, public event context and valid capacity.                      | M6         | `core/nearby; web/go; worker/go`                     | `REQ-049 Activation needs explicit versioned consent, current adult/account verification, public`        |
| REQ-050     | P7            | Existing mutual connections reuse their held capacity; a new-person Go offer needs new bilateral slots.                                        | M6         | `core/nearby; web/go; worker/go`                     | `REQ-050 Existing mutual connections reuse their held capacity; a new-person`                            |
| REQ-051     | P7            | Go exposes one fresh offer at a time and obeys session, offer lease, renewal and exposure budgets.                                             | M6         | `core/nearby; web/go; worker/go`                     | `REQ-051 Go exposes one fresh offer at a time and`                                                       |
| REQ-052     | P7            | Go budget cannot be reset by rapid off/on cycles or token renewal.                                                                             | M6         | `core/nearby; web/go; worker/go`                     | `REQ-052 Go budget cannot be reset by rapid off/on cycles`                                               |
| REQ-053     | P7            | Both see normal identity context and may chat before traveling.                                                                                | M6         | `core/nearby; web/go; worker/go`                     | `REQ-053 Both see normal identity context and may chat before`                                           |
| REQ-054     | P7            | Navigation hands only the mutually agreed public venue to the chosen map app.                                                                  | M6         | `core/nearby; web/go; worker/go`                     | `REQ-054 Navigation hands only the mutually agreed public venue to`                                      |
| REQ-055     | P7            | Arrival is an optional message, never GPS attendance proof or a safety guarantee.                                                              | M6         | `core/nearby; web/go; worker/go`                     | `REQ-055 Arrival is an optional message, never GPS attendance proof`                                     |
| REQ-056     | P7            | No offer ends gracefully without mystery, nearby-count, nearest-first or movement-unlock cues.                                                 | M6         | `core/nearby; web/go; worker/go`                     | `REQ-056 No offer ends gracefully without mystery, nearby-count, nearest-first or`                       |
| REQ-057     | P7            | Go requires staffed support and closes immediately when authority, context or freshness expires.                                               | M6         | `core/nearby; web/go; worker/go`                     | `REQ-057 Go requires staffed support and closes immediately when authority,`                             |
| REQ-058     | P8            | Primary control label is Nearby off; Explore and existing chat remain independent.                                                             | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-058 Primary control label is Nearby off; Explore and existing`                                      |
| REQ-059     | P8            | Revocation acknowledgment follows the authority transaction, never only a cache update.                                                        | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-059 Revocation acknowledgment follows the authority transaction, never only a`                      |
| REQ-060     | P8            | Client stops subscriptions/retries and clears cards and any buffered nearby payload on Stop.                                                   | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-060 Client stops subscriptions/retries and clears cards and any buffered`                           |
| REQ-061     | P8            | Offline Stop clears locally and visibly remains pending until server acknowledgment.                                                           | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-061 Offline Stop clears locally and visibly remains pending until`                                  |
| REQ-062     | P8            | Expired event authority lease denies discovery even when the longer session duration remains.                                                  | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-062 Expired event authority lease denies discovery even when the`                                   |
| REQ-063     | P8            | Stop nearby and cancel this plan is a separate action; ordinary Stop preserves confirmed plans.                                                | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-063 Stop nearby and cancel this plan is a separate`                                                 |
| REQ-064     | P8            | Counterparty sees no disclosure that someone stopped or entered Ghost.                                                                         | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-064 Counterparty sees no disclosure that someone stopped or entered`                                |
| REQ-065     | P8            | App reopen, permission return or leaving a venue never automatically restarts Go.                                                              | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-065 App reopen, permission return or leaving a venue never`                                         |
| REQ-066     | P8            | Push and email bodies contain no participant identities, context IDs or location clues.                                                        | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-066 Push and email bodies contain no participant identities, context`                               |
| REQ-067     | P8            | Revocation latency, stale attempts and invalidation are measured using minimized counters.                                                     | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-067 Revocation latency, stale attempts and invalidation are measured using`                         |
| REQ-068     | P8            | Worker restart, stale tokens, clock skew, offline retry and restoration cannot revive authority.                                               | M6         | `core/nearby; db/revocation; web/nearby`             | `REQ-068 Worker restart, stale tokens, clock skew, offline retry and`                                    |
| REQ-069     | P9            | Approved rotating host check-in is the only event-presence mechanism; no GPS API is requested.                                                 | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-069 Approved rotating host check-in is the only event-presence mechanism;`                          |
| REQ-070     | P9            | Host code is not asserted to prove physical presence and has a staffed assistance fallback.                                                    | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-070 Host code is not asserted to prove physical presence`                                           |
| REQ-071     | P9            | No raw-member coordinate, location history, visited-area trace or IP-derived nearby ranking is stored.                                         | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-071 No raw-member coordinate, location history, visited-area trace or IP-derived`                   |
| REQ-072     | P9            | Public venue choices are stable at the event/zone level rather than changing with member movement.                                             | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-072 Public venue choices are stable at the event/zone level`                                        |
| REQ-073     | P9            | No API accepts arbitrary target, arbitrary search origin or unbounded filter probes.                                                           | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-073 No API accepts arbitrary target, arbitrary search origin or`                                    |
| REQ-074     | P9            | External navigation, identity and other vendors require documented contracts, error handling and deletion responsibilities before integration. | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-074 External navigation, identity and other vendors require documented contracts,`                  |
| REQ-075     | P9            | Launch privacy/legal assessment and incident staffing are release gates, not claims that consent makes the service compliant.                  | M6, M7     | `core/event-presence; web/privacy`                   | `REQ-075 Launch privacy/legal assessment and incident staffing are release gates,`                       |
| REQ-076     | P10           | Pools overlap and expire by context; members never acquire permanent identity/beauty/wealth tiers.                                             | M3         | `core/retrieval; db/pools`                           | `REQ-076 Pools overlap and expire by context; members never acquire`                                     |
| REQ-077     | P10           | Retrieval uses declared area and permitted transport/time; no soft-interest requirement excludes otherwise eligible edges.                     | M3         | `core/retrieval; db/pools`                           | `REQ-077 Retrieval uses declared area and permitted transport/time; no soft-interest`                    |
| REQ-078     | P10           | Within-boundary adjacent-area exploration checks retrieval blind spots and deduplicates all pool sources.                                      | M3         | `core/retrieval; db/pools`                           | `REQ-078 Within-boundary adjacent-area exploration checks retrieval blind spots and deduplicates`        |
| REQ-079     | P10           | Outside-boundary expansion is never automatic; empty feasible sets remain empty.                                                               | M3         | `core/retrieval; db/pools`                           | `REQ-079 Outside-boundary expansion is never automatic; empty feasible sets remain`                      |
| REQ-080     | P10           | Retrieval completeness is audited against exhaustive feasible edges at pilot scale.                                                            | M3         | `core/retrieval; db/pools`                           | `REQ-080 Retrieval completeness is audited against exhaustive feasible edges at`                         |
| REQ-081     | P10           | Internal candidate counts and sensitive subgroup population sizes are never returned to members.                                               | M3         | `core/retrieval; db/pools`                           | `REQ-081 Internal candidate counts and sensitive subgroup population sizes are`                          |
| REQ-082     | P11, P12      | Preference history records timestamp, USER source, prior version and consent/disclosure scope.                                                 | M1, M3     | `core/preferences; db/preferences`                   | `REQ-082 Preference history records timestamp, USER source, prior version and`                           |
| REQ-083     | P11, P12      | Unknown values cannot be treated as satisfying a required exclusion without explicit compatible policy.                                        | M1, M3     | `core/preferences; db/preferences`                   | `REQ-083 Unknown values cannot be treated as satisfying a required`                                      |
| REQ-084     | P11, P12      | Legacy ambiguous dealbreakers migrate as hard until their owner reviews them.                                                                  | M1, M3     | `core/preferences; db/preferences`                   | `REQ-084 Legacy ambiguous dealbreakers migrate as hard until their owner`                                |
| REQ-085     | P11, P12      | Behavioral contradiction never rewrites the original statement or creates a hidden one-pair exception.                                         | M1, M3     | `core/preferences; db/preferences`                   | `REQ-085 Behavioral contradiction never rewrites the original statement or creates`                      |
| REQ-086     | P11, P12      | Strong-but-flexible values affect priority only within hard eligibility.                                                                       | M1, M3     | `core/preferences; db/preferences`                   | `REQ-086 Strong-but-flexible values affect priority only within hard eligibility`                        |
| REQ-087     | P11, P12      | Settings-review copy is neutral and never claims that other people rejected the member.                                                        | M1, M3     | `core/preferences; db/preferences`                   | `REQ-087 Settings-review copy is neutral and never claims that other`                                    |
| REQ-088     | P11, P12      | No inference of orientation, religion, ethnicity, caste, personality or morality from name, face or behavior.                                  | M1, M3     | `core/preferences; db/preferences`                   | `REQ-088 No inference of orientation, religion, ethnicity, caste, personality or`                        |
| REQ-089     | P13           | Selection, experience, logistics and integrity/safety have distinct event schemas and access paths.                                            | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-089 Selection, experience, logistics and integrity/safety have distinct event schemas`              |
| REQ-090     | P13           | View is observation opportunity, never a positive attraction label; dwell is excluded from MVP targets.                                        | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-090 View is observation opportunity, never a positive attraction label;`                            |
| REQ-091     | P13           | Accept means willingness to connect, not chemistry; mutual is not double-counted as extra decisions.                                           | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-091 Accept means willingness to connect, not chemistry; mutual is`                                  |
| REQ-092     | P13           | Message length, reply speed and chat content do not become matching, morality or success targets.                                              | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-092 Message length, reply speed and chat content do not`                                            |
| REQ-093     | P13           | Unsure is categorical and missing stays unknown; neither maps to 0.5 or a negative.                                                            | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-093 Unsure is categorical and missing stays unknown; neither maps`                                  |
| REQ-094     | P13           | All feature snapshots are pre-decision, timestamped and versioned to prevent temporal leakage.                                                 | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-094 All feature snapshots are pre-decision, timestamped and versioned to`                           |
| REQ-095     | P13           | Exposure includes policy version, feature version, retrieval source, branch, step, seed, capacity and experiment assignment.                   | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-095 Exposure includes policy version, feature version, retrieval source, branch,`                   |
| REQ-096     | P13           | Conditional q is not labeled marginal inclusion probability; deterministic exclusions have zero support.                                       | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-096 Conditional q is not labeled marginal inclusion probability; deterministic`                     |
| REQ-097     | P13           | Operator modifications are a separate unknown-propensity policy excluded from causal replay.                                                   | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-097 Operator modifications are a separate unknown-propensity policy excluded from`                  |
| REQ-098     | P13           | No learned model, embedding, training pipeline or feature store is implemented in M0–M7.                                                       | M3, M5     | `db/exposures; learning/contracts`                   | `REQ-098 No learned model, embedding, training pipeline or feature store`                                |
| REQ-099     | P15, P16      | statedFitHeuristic is directional satisfied preference share multiplied bilaterally; unknown attributes are omitted from both denominators.    | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-099 statedFitHeuristic is directional satisfied preference share multiplied bilaterally; unknown`   |
| REQ-100     | P15, P16      | Strong and soft weights use config; no stated preferences yields directional score one.                                                        | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-100 Strong and soft weights use config; no stated preferences`                                      |
| REQ-101     | P15, P16      | Heuristic is never exposed or described as a probability or desirability rank.                                                                 | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-101 Heuristic is never exposed or described as a probability`                                       |
| REQ-102     | P15, P16      | Allocator handles general non-bipartite eligibility graphs with greedy b-matching.                                                             | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-102 Allocator handles general non-bipartite eligibility graphs with greedy b-matching`              |
| REQ-103     | P15, P16      | Edges sort by least-served endpoint wait bucket, stated fit and seeded tie-break.                                                              | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-103 Edges sort by least-served endpoint wait bucket, stated fit`                                    |
| REQ-104     | P15, P16      | Each step mixes rule-best choice with uniform feasible-edge exploration and logs normalized conditional q.                                     | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-104 Each step mixes rule-best choice with uniform feasible-edge exploration`                        |
| REQ-105     | P15, P16      | Fixed inputs and seed produce deterministic allocation; no member exceeds capacity or weekly allowance.                                        | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-105 Fixed inputs and seed produce deterministic allocation; no member`                              |
| REQ-106     | P15, P16      | Offline exact small-graph benchmark reports the allocation gap without implying optimal greedy matching.                                       | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-106 Offline exact small-graph benchmark reports the allocation gap without`                         |
| REQ-107     | P15, P16      | Unserved reasons distinguish zero eligible supply, retrieval miss, capacity and pause.                                                         | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-107 Unserved reasons distinguish zero eligible supply, retrieval miss, capacity`                    |
| REQ-108     | P15, P16      | Atomic reservation rechecks bilateral gates under sorted account/policy/capacity locks before recording the pair.                              | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-108 Atomic reservation rechecks bilateral gates under sorted account/policy/capacity locks`         |
| REQ-109     | P15, P16      | Reservation expiry and release are idempotent under two-batch, block/reserve and accept/expiry races.                                          | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-109 Reservation expiry and release are idempotent under two-batch, block/reserve`                   |
| REQ-110     | P15, P16      | Safety uncertainty goes to review and is never an exploration bonus.                                                                           | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-110 Safety uncertainty goes to review and is never an`                                              |
| REQ-111     | P15, P16      | Operator additions and edits apply the same gates and receive audit events.                                                                    | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-111 Operator additions and edits apply the same gates and`                                          |
| REQ-112     | P15, P16      | Human batch approval writes delivery intent and exposure accounting in a single transaction.                                                   | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-112 Human batch approval writes delivery intent and exposure accounting`                            |
| REQ-113     | P15, P16      | Exposure accounting remains intact after closure; there is no unilateral likes inbox.                                                          | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-113 Exposure accounting remains intact after closure; there is no`                                  |
| REQ-114     | P15, P16      | Fairness audit reports opportunity-conditioned and absolute coverage, concentration and uncertainty.                                           | M3         | `core/scoring; core/allocator; db/reservations`      | `REQ-114 Fairness audit reports opportunity-conditioned and absolute coverage, concentration and`        |
| REQ-115     | P17           | After a plan, ask once at a local morning time whether they met, with an explicit skip.                                                        | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-115 After a plan, ask once at a local morning`                                                      |
| REQ-116     | P17           | Would like to meet again uses Yes, Unsure, No or Skip and at most the configured optional chip count.                                          | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-116 Would like to meet again uses Yes, Unsure, No`                                                  |
| REQ-117     | P17           | Integrity discrepancy and discomfort route independently to integrity and safety; member may choose either, both or neither.                   | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-117 Integrity discrepancy and discomfort route independently to integrity and`                      |
| REQ-118     | P17           | Attendance records BOTH_REPORTED, ONE_REPORTED, HOST_CONFIRMED_FOR_EVENT, DISPUTED or UNKNOWN.                                                 | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-118 Attendance records BOTH_REPORTED, ONE_REPORTED, HOST_CONFIRMED_FOR_EVENT, DISPUTED or UNKNOWN`  |
| REQ-119     | P17           | Event attendance is not evidence that two participants met.                                                                                    | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-119 Event attendance is not evidence that two participants met`                                     |
| REQ-120     | P17           | Silence, off-platform meetings and no second booking never negate a privately stated Yes.                                                      | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-120 Silence, off-platform meetings and no second booking never negate`                              |
| REQ-121     | P17           | Safety departure and unknown attendance never trigger automatic no-show penalties.                                                             | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-121 Safety departure and unknown attendance never trigger automatic no-show`                        |
| REQ-122     | P17           | Success exit is optional and follow-ups have separate consent and explicit censoring.                                                          | M2, M5     | `core/feedback; web/reflections; db/feedback`        | `REQ-122 Success exit is optional and follow-ups have separate consent`                                  |
| REQ-123     | P18           | Every venue has human approval, entrance, timezone hours, accessibility, cost, no-purchase/alcohol-free options and transit details.           | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-123 Every venue has human approval, entrance, timezone hours, accessibility,`                       |
| REQ-124     | P18           | Partner staff contact/training, complaint references, emergency exits, last review and review expiry are maintained with role-limited fields.  | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-124 Partner staff contact/training, complaint references, emergency exits, last review`             |
| REQ-125     | P18           | Expired, closed, private, isolated or access-incompatible locations are excluded.                                                              | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-125 Expired, closed, private, isolated or access-incompatible locations are excluded`               |
| REQ-126     | P18           | Both members accessibility, budget, activity and availability gates precede venue ranking.                                                     | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-126 Both members accessibility, budget, activity and availability gates precede`                    |
| REQ-127     | P18           | Venues rank by max travel plus configured imbalance penalty and the same stable shortlist is shown to both.                                    | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-127 Venues rank by max travel plus configured imbalance penalty`                                    |
| REQ-128     | P18           | Member area origins and route histories are never disclosed to counterparties.                                                                 | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-128 Member area origins and route histories are never disclosed`                                    |
| REQ-129     | P18           | Venue closure or substantive change invalidates approvals and requires bilateral reconfirmation.                                               | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-129 Venue closure or substantive change invalidates approvals and requires`                         |
| REQ-130     | P18           | Cancel or decline requires no reason and cannot incur a safety-exit penalty.                                                                   | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-130 Cancel or decline requires no reason and cannot incur`                                          |
| REQ-131     | P18           | Manual arrival/late/leave messages never create live ETA or location telemetry.                                                                | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-131 Manual arrival/late/leave messages never create live ETA or location`                           |
| REQ-132     | P18           | Calendar export discloses only agreed plan fields to the requesting participant.                                                               | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-132 Calendar export discloses only agreed plan fields to the`                                       |
| REQ-133     | P18           | Optional Web Share/copy includes selected venue, time and first name; no address-book upload or automatic alerts.                              | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-133 Optional Web Share/copy includes selected venue, time and first`                                |
| REQ-134     | P18           | Under-21 pairs exclude alcohol-primary venues; all suggestions have a non-drinking option (founder refinement).                                | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-134 Under-21 pairs exclude alcohol-primary venues; all suggestions have a`                          |
| REQ-135     | P18           | Focus offer after a second confirmed plan is optional and has no public badge.                                                                 | M4         | `core/venues; core/plans; web/plans; db/venues`      | `REQ-135 Focus offer after a second confirmed plan is optional`                                          |
| REQ-136     | P19           | Known verified organizers submit events at reviewed venues for operator approval of time, conduct and consent language.                        | M6         | `core/events; web/events; db/events`                 | `REQ-136 Known verified organizers submit events at reviewed venues for`                                 |
| REQ-137     | P19           | RSVP and dating opt-in are separate versioned choices; ordinary attendance never enters a dating pool.                                         | M6         | `core/events; web/events; db/events`                 | `REQ-137 RSVP and dating opt-in are separate versioned choices; ordinary`                                |
| REQ-138     | P19           | Host-confirmed attendance and rotating check-in code have scoped expiry and revocation.                                                        | M6         | `core/events; web/events; db/events`                 | `REQ-138 Host-confirmed attendance and rotating check-in code have scoped expiry`                        |
| REQ-139     | P19           | Event end expires pool membership and Go authority but retains already mutual ordinary connections.                                            | M6         | `core/events; web/events; db/events`                 | `REQ-139 Event end expires pool membership and Go authority but`                                         |
| REQ-140     | P19           | Organizers receive only operational attendance and never dating rosters, matches, refusals, sexuality, feedback or cases.                      | M6         | `core/events; web/events; db/events`                 | `REQ-140 Organizers receive only operational attendance and never dating rosters,`                       |
| REQ-141     | P19           | Rescheduled/canceled events are deduplicated; changed discovery scope requires renewed consent.                                                | M6         | `core/events; web/events; db/events`                 | `REQ-141 Rescheduled/canceled events are deduplicated; changed discovery scope requires renewed`         |
| REQ-142     | P19           | No attendee scraping, employer/group dating linkage, broad marketplace or admission status quota is built.                                     | M6         | `core/events; web/events; db/events`                 | `REQ-142 No attendee scraping, employer/group dating linkage, broad marketplace or`                      |
| REQ-143     | P20, P21      | Verification claims state the specific check and never imply safety, background clearance or universal truth.                                  | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-143 Verification claims state the specific check and never imply`                                   |
| REQ-144     | P20, P21      | Verification uses a working development fake and documented manual alternative; no real vendor integration is implicit.                        | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-144 Verification uses a working development fake and documented manual`                             |
| REQ-145     | P20, P21      | Contact ownership, age, consent and proportionate review are distinct checks.                                                                  | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-145 Contact ownership, age, consent and proportionate review are distinct`                          |
| REQ-146     | P20, P21      | Precautionary restrictions use neutral wording and provide appeal with fresh independent review.                                               | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-146 Precautionary restrictions use neutral wording and provide appeal with`                         |
| REQ-147     | P20, P21      | Report count alone never causes automatic permanent suspension or dismissal of a new case.                                                     | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-147 Report count alone never causes automatic permanent suspension or`                              |
| REQ-148     | P20, P21      | Identity assurance, integrity discrepancy, logistics reliability and conduct cases never merge into a universal score.                         | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-148 Identity assurance, integrity discrepancy, logistics reliability and conduct cases`             |
| REQ-149     | P20, P21      | Report form accepts minimal optional detail and provides acknowledgment and member case tracking.                                              | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-149 Report form accepts minimal optional detail and provides acknowledgment`                        |
| REQ-150     | P20, P21      | Staff roles and case assignment enforce least privilege with audited narrative reads.                                                          | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-150 Staff roles and case assignment enforce least privilege with`                                   |
| REQ-151     | P20, P21      | Kill switches independently disable venue, event, account, client version, new-person Go and all Go while reporting remains available.         | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-151 Kill switches independently disable venue, event, account, client version,`                     |
| REQ-152     | P20, P21      | Live Go requires named incident owner, staffed window, severity process, verified help resources and published support hours.                  | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-152 Live Go requires named incident owner, staffed window, severity`                                |
| REQ-153     | P20, P21      | A confirmed revocation leak or exploitable location oracle stops the affected feature until reviewed remediation.                              | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-153 A confirmed revocation leak or exploitable location oracle stops`                               |
| REQ-154     | P20, P21      | Adversarial synthetic tests cover multi-account filters, caches, timing, venue choice, error text and repeated Go toggles.                     | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-154 Adversarial synthetic tests cover multi-account filters, caches, timing, venue`                 |
| REQ-155     | P20, P21      | No authorization-store outage degrades into allowed discovery or stale cached authority.                                                       | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-155 No authorization-store outage degrades into allowed discovery or stale`                         |
| REQ-156     | P20, P21      | Cross-device blocks and stale token replay remain denied.                                                                                      | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-156 Cross-device blocks and stale token replay remain denied`                                       |
| REQ-157     | P20, P21      | Case exports require justified scope and audited access; learning roles cannot join identities to case narratives.                             | M2, M7     | `core/safety; db/safety; web/ops`                    | `REQ-157 Case exports require justified scope and audited access; learning`                              |
| REQ-158     | P22           | Contact credentials, birth date and verification refs are isolated from display profile data.                                                  | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-158 Contact credentials, birth date and verification refs are isolated`                             |
| REQ-159     | P22           | Sensitive durable fields use separated encryption keys and audited service access; transport and backups use encryption.                       | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-159 Sensitive durable fields use separated encryption keys and audited`                             |
| REQ-160     | P22           | Outbox records intent atomically with domain state; delivery rechecks authority and uses idempotency.                                          | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-160 Outbox records intent atomically with domain state; delivery rechecks`                          |
| REQ-161     | P22           | No mass-profile download, phone/email user search or client-readable proximity table exists.                                                   | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-161 No mass-profile download, phone/email user search or client-readable proximity`                 |
| REQ-162     | P22           | Every D1–D15 data class has an explicit collection, access, use, retention and deletion contract.                                              | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-162 Every D1–D15 data class has an explicit collection, access,`                                    |
| REQ-163     | P22           | Raw vendor evidence deletion is verified contractually; no operator-held biometric template enters matching.                                   | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-163 Raw vendor evidence deletion is verified contractually; no operator-held`                       |
| REQ-164     | P22           | Chat and plan retention clocks start at closure; reported evidence is copied to an isolated case hold.                                         | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-164 Chat and plan retention clocks start at closure; reported`                                      |
| REQ-165     | P22           | Primary stores, media/CDN, caches, exports, snapshots and vendor copies all participate in deletion receipts.                                  | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-165 Primary stores, media/CDN, caches, exports, snapshots and vendor copies`                        |
| REQ-166     | P22           | Backup expiry is bounded; restore is gated on tombstone replay and verification before traffic.                                                | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-166 Backup expiry is bounded; restore is gated on tombstone`                                        |
| REQ-167     | P22           | Legal holds are case-specific, reviewable and do not preserve unrelated data.                                                                  | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-167 Legal holds are case-specific, reviewable and do not preserve`                                  |
| REQ-168     | P22           | Append-only audit is minimized with retention review; it does not mean indefinite private-data retention.                                      | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-168 Append-only audit is minimized with retention review; it does`                                  |
| REQ-169     | P22           | No appearance representations, raw GPS, location history, contact import or audit-demographic collection in MVP.                               | M1, M5, M7 | `db; worker/deletion; web/api/v1`                    | `REQ-169 No appearance representations, raw GPS, location history, contact import`                       |
| REQ-170     | P23, P26      | Primary observed outcome counts each distinct fixed-cohort member at most once within configured horizon.                                      | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-170 Primary observed outcome counts each distinct fixed-cohort member at`                           |
| REQ-171     | P23, P26      | Mutually positive requires both private Yes after reported meeting; nonresponders remain in denominator.                                       | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-171 Mutually positive requires both private Yes after reported meeting;`                            |
| REQ-172     | P23, P26      | Follow-through denominator is mutually confirmed plans; numerator both-reported attendance with one/disputed/unknown shown.                    | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-172 Follow-through denominator is mutually confirmed plans; numerator both-reported attendance`     |
| REQ-173     | P23, P26      | Second-meeting and durable-success observations remain separate, self-reported and censored.                                                   | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-173 Second-meeting and durable-success observations remain separate, self-reported and censored`    |
| REQ-174     | P23, P26      | Coverage horizon shows offer distribution and all distinct unserved reasons.                                                                   | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-174 Coverage horizon shows offer distribution and all distinct unserved`                            |
| REQ-175     | P23, P26      | Attention cost reports median and p90 active minutes with cohort totals and no sensitive screen capture.                                       | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-175 Attention cost reports median and p90 active minutes with`                                      |
| REQ-176     | P23, P26      | Go funnel reports session and assigned-member denominators plus Explore displacement and context.                                              | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-176 Go funnel reports session and assigned-member denominators plus Explore`                        |
| REQ-177     | P23, P26      | Agency metrics treat permission refusal and Nearby off as healthy controls, not churn.                                                         | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-177 Agency metrics treat permission refusal and Nearby off as`                                      |
| REQ-178     | P23, P26      | Equity reports Gini/top-decile share, wait distribution and uncertainty with small-cell suppression.                                           | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-178 Equity reports Gini/top-decile share, wait distribution and uncertainty with`                   |
| REQ-179     | P23, P26      | Abuse metrics separate raw reports, adjudicated cases and detections without incentivizing fewer reports.                                      | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-179 Abuse metrics separate raw reports, adjudicated cases and detections`                           |
| REQ-180     | P23, P26      | Venue/operations metrics show exposure denominators, severity, backlog, appeals and deletion completion.                                       | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-180 Venue/operations metrics show exposure denominators, severity, backlog, appeals and`            |
| REQ-181     | P23, P26      | Every outcome presents both/one/neither/contradictory completeness and bounds when missingness matters.                                        | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-181 Every outcome presents both/one/neither/contradictory completeness and bounds when missingness` |
| REQ-182     | P23, P26      | Pilot coverage, follow-through and Go increment gates use config and cannot substitute for operational privacy readiness.                      | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-182 Pilot coverage, follow-through and Go increment gates use config`                               |
| REQ-183     | P23, P26      | No second catchment or broad Go expansion before documented continuation review.                                                               | M5, M7     | `core/metrics; web/ops; worker/metrics`              | `REQ-183 No second catchment or broad Go expansion before documented`                                    |
| REQ-184     | P25, P29, P31 | Consent, blocks, reporting and revocation are fixed requirements, never randomized experiment arms.                                            | M7         | `docs/release; core/contracts; web`                  | `REQ-184 Consent, blocks, reporting and revocation are fixed requirements, never`                        |
| REQ-185     | P25, P29, P31 | Experiments specify target, assignment unit, horizon, practical threshold, missingness and stopping rule before launch.                        | M7         | `docs/release; core/contracts; web`                  | `REQ-185 Experiments specify target, assignment unit, horizon, practical threshold, missingness`         |
| REQ-186     | P25, P29, P31 | No efficacy claim is made from an unpowered or interfering marketplace pilot; safety stopping remains immediate.                               | M7         | `docs/release; core/contracts; web`                  | `REQ-186 No efficacy claim is made from an unpowered or`                                                 |
| REQ-187     | P25, P29, P31 | No infinite feed, paid exposure, streak, read receipt, typing indicator, fake scarcity or refresh reward.                                      | M7         | `docs/release; core/contracts; web`                  | `REQ-187 No infinite feed, paid exposure, streak, read receipt, typing`                                  |
| REQ-188     | P25, P29, P31 | No compatibility percentage, public person review, attendance badge, league or inferred sensitive identity.                                    | M7         | `docs/release; core/contracts; web`                  | `REQ-188 No compatibility percentage, public person review, attendance badge, league`                    |
| REQ-189     | P25, P29, P31 | No background history, camera-roll/contact-graph ingestion, open event marketplace or AI romantic writing.                                     | M7         | `docs/release; core/contracts; web`                  | `REQ-189 No background history, camera-roll/contact-graph ingestion, open event marketplace or`          |
| REQ-190     | P25, P29, P31 | Missing model uses rules; missing features stay explicit unknown/default.                                                                      | M7         | `docs/release; core/contracts; web`                  | `REQ-190 Missing model uses rules; missing features stay explicit unknown/default`                       |
| REQ-191     | P25, P29, P31 | No capacity means no proposal; stale authority means denial; invalid venue means no plan; unstaffed safety means no live Go.                   | M7         | `docs/release; core/contracts; web`                  | `REQ-191 No capacity means no proposal; stale authority means denial;`                                   |
| REQ-192     | P25, P29, P31 | Incident, kill-switch, deletion, restore, staffing and vendor-flow runbooks are reviewed before release.                                       | M7         | `docs/release; core/contracts; web`                  | `REQ-192 Incident, kill-switch, deletion, restore, staffing and vendor-flow runbooks are`                |
| REQ-193     | P25, P29, P31 | Final D1–D15 privacy review lists actual implementation deviations for human review.                                                           | M7         | `docs/release; core/contracts; web`                  | `REQ-193 Final D1–D15 privacy review lists actual implementation deviations for`                         |

## M0 implemented scope

| Check                                                    | Source                         | Executable evidence                                           |
| -------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------- |
| Six-workspace Next.js/worker/core/db/config layout       | M0                             | typecheck, lint, build                                        |
| Versioned infrastructure health with no private payload  | Spec P22                       | `tests/unit/web.test.ts`, `tests/e2e/scaffold.spec.ts`        |
| Pure core trace primitive, property-tested               | M0                             | `tests/unit/core.test.ts`                                     |
| Default-off flags and selected catchment                 | Spec P23                       | `tests/unit/config.test.ts`                                   |
| PostgreSQL-only adapter and PostGIS 16 runtime           | Spec P22                       | `tests/unit/db.test.ts`, `tests/integration/database.test.ts` |
| Schema-role isolation, migration replay and worker queue | Spec P22; I-12 foundation only | `tests/integration/database.test.ts`                          |
| Infrastructure-only worker option validation             | M0                             | `tests/unit/worker.test.ts`                                   |
| Requirement/field inventory completeness                 | M0                             | `tests/unit/docs.test.ts`                                     |

The I-12 foundation probe verifies database privileges on a synthetic transaction-scoped table. It does **not** mark the full safety/report feature complete. All other I-series tests belong to their stated milestones.

### Local verification added on 2026-10-20

`tests/integration/database.test.ts` now executes against real PostgreSQL 16/PostGIS
on Windows. It verifies concurrent migration replay, checksum drift rejection,
safety-role access and denials for all unrelated runtime roles, and pg-boss job
completion without database CREATE privilege. These are infrastructure evidence
for Spec P22 and the I-12 foundation; they do not complete the later product invariants.
Windows service setup, stop/restart, health checks, and migration replay are recorded
in `docs/PROJECT_STATUS.md` and reproduced by the Windows CI job.

## Explicitly outside M0–M7

| Item                                                                                    | Spec              | Reason                                                                                              |
| --------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------- |
| Learned selection, attraction, reliability and abuse models; embeddings; model registry | P13–P16, P20, P24 | No trained or serving ML in the website milestones; only versioned data contracts                   |
| Neighborhood GPS Go, H3 cells, live presence process, background native behavior        | P7–P9             | Event tokens only; requires separate mobile/privacy approval                                        |
| Sensitive demographic research enclave                                                  | P16, P22 D14      | Optional later separately consented research; no MVP collection                                     |
| Culture/religion taxonomy and contact import                                            | P11, P22 D7/D15   | Minimize sensitive collection; language/accessibility needs may be explicit without group inference |
| Payments, pricing experiments, refunds integration, subscriptions                       | P25, P27          | Founder milestone scope excludes commercial implementations                                         |
| Broad event marketplace, booking integration, automated emergency escalation            | P19, P29          | Operationally unsupported and explicitly prohibited                                                 |
| Scientific model comparisons and durable-relationship prediction                        | P3, P14, P24      | Research context, not product requirements                                                          |
| Real verification, maps, payment or messaging-vendor integrations                       | AGENTS §3         | Explicit later task and reviewed contracts required                                                 |

Parts 1–3, 27–28, 30 and 32 provide rationale, business context, change history and failure analysis. Their actionable safeguards are traced above under the governing product parts. Illustrative arithmetic, research sample sizes, legacy v0.1 claims and hypothetical business prices are not executable pilot settings.

## 2026-10-20 audit and M1 reliability repair

The original 193 requirement rows and 20 invariant IDs remain unchanged. No later
milestone is marked implemented by a research document.

| Scope                                       | Implementation / evidence                                                                                                        | Limits                                                                                                               |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Spec P22 durable auth delivery; DEC-026/030 | `packages/db/src/accounts.ts`, migration0004, `apps/web/server/mail.ts`; four tests in `tests/integration/auth-delivery.test.ts` | Per-row failure/commit recovery and concurrency; SMTP at-least-once, not a full process-crash or product outbox test |
| Spec P3/P23/P25/P26 research/experiments    | `docs/research/competitive-landscape-2026.md`, `docs/product/roadmap.md`                                                         | Company claims distinguished from independently verified outcomes; no users recruited                                |
| Spec P20–P22/P31 review                     | `docs/architecture/review-2026-10-20.md`, `docs/security/threat-model.md`, `docs/testing/strategy.md`                            | G01–G15 track remaining work; safety, erasure, matching and Go are not built                                         |
| Founder authorized-tooling boundary         | `docs/research/rea-evaluation.md`                                                                                                | Read-only public source/metadata review; no installation or protected-target inspection                              |

DEC-032 corrects development/CI PostgreSQL readiness: TCP checks avoid the temporary
socket-only initialization server. The existing `dev-services` job still asserts
PostGIS availability and separate development/test databases; it remains the
executable integration gate. Docker is unavailable on this PC, so this check runs
on the disposable GitHub Linux runner, not the local native Windows services.

## M1 merge review requested by the founder

DEC-033 rejects the crosswalk and retains CODEX_PROMPTS numbering/order; deletion
and operational readiness before real users or Go are approved. DEC-034 documents
the scoped text corrections. The [complete rewrite audit](testing/markdown-rewrite-audit.md)
and [merge review](testing/m1-merge-review.md) record the evidence. All 193 requirement
rows and 20 canonical invariant IDs above remain unchanged.

Spec P22 auth regression proof: the four delivery tests fail against the exact
pre-fix `accounts.ts` blob from `3cc38d7`, then pass after restoration. Migration
0004 upgrades a disposable M1 schema, preserving 15 application-table snapshots
and role grants; rollback and migration-runner replay are verified. No later
milestone implementation or production readiness is implied by these checks.

## M2 safety implementation and evidence (2026-10-21)

The original requirement IDs and milestone order remain unchanged. DEC-035 records
M1 merge authorization; DEC-036–038 document the M2 choices and explicit limits.

| Invariant / requirements                   | Implemented module                                                                                                           | Executable evidence and boundary                                                                                                                                                                                                                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I-04; P20/P21/P22 block and deny rules     | `core/safety.isDenied`, `db/member-access`, migrations 0005–0007                                                             | `tests/unit/safety.test.ts`, `tests/unit/safety-architecture.test.ts`, `tests/integration/safety.test.ts`, `tests/e2e/safety.spec.ts`: bilateral profile/photo denial, authoritative fresh checks, both profile race orderings, report/block concurrency; future M3/M4 transition races remain deferred |
| I-11; REQ-117/149 and P17/P20 concern flow | `web/components/safety`, `/safety/concern`, `/safety/help`, `/safety/cases`, `db/safety`                                     | Independent help/report/block/acknowledgement, no-description report, lost-response retry, post-deletion subject and restricted reporter; current profile/settings entry points. Future chat/plan/card/post-meeting surfaces belong to their milestones                                                 |
| I-12; REQ-148/157 safety boundary scope    | `safety.report`, `safety_signal`, `integrity_signal`, `enforcement`, `appeal`; dedicated login/key; `app.enforcement_status` | Real database tests deny app/learning/ops/identity roles access, verify encrypted detail and separate integrity storage; reported-member DTOs omit reporter/case narrative. No claim that later learning/reliability/exports are implemented                                                            |
| I-20; P20/P21 reviewer access              | `AccountStore.withSession/withStaff`, `SafetyStore`, `/ops/safety`, `case_access_audit`                                      | Every case view audited; runtime audit mutation denied; role/session revoked after login denies old authority; controlled revocation/read races; safety role required even for admins                                                                                                                   |
| P20 precaution/appeals/kill switches       | `core/safety`, `db/safety`, `config/safety`, `/ops/safety`                                                                   | Versioned account restriction/lift, independent enforcement after Exit, appeal review, switch persistence and no automatic count-based ban. Config keeps Go off; venue/event enforcement deliberately waits for M4/M6                                                                                   |

Full test totals and CI evidence are recorded in PROJECT_STATUS.md and the M2 PR.
M5 deletion orchestration and M7 human accessibility/security review remain release
gates. An automated axe pass does not certify all of WCAG or operational readiness.

M2 review correction (DEC-039): migration 0009 records directional blocker ownership
and preserves legacy denial without invented provenance. `directional-migration.test.ts`
proves the upgrade from 0008 on real PostgreSQL; `safety.test.ts` proves bilateral
effect, separate direction rows and removal privilege denial (I-04). Unit tests check
all help href/source values for tracking/query leakage (I-11). `db/client-policy`,
the API dispatcher and console enforce CLIENT_VERSION shutdowns; integration and
browser tests prove refusal with reporting/help available (P20/I-11). D9 retention
enforcement, including legal holds, remains M5 backlog work (P22/I-18).

## M3 Explore implementation and evidence (2026-10-22)

The 193 original requirement rows and canonical invariant IDs are preserved.
DEC-040–043 record interpretations and scope; M4/M5/M6 paths remain deferred.

- I-02, P6/P10/P11/P15: `core/explore`, `db/explore-policy` compose bilateral
  stated boundaries, active Explore readiness, approved media, centroid travel
  and next-ten-day availability. `unit/explore.test.ts` and
  `e2e/explore.spec.ts` prove hard boundaries and no ineligible padding.
- I-04, P20 and DEC-036: `lockedExplorePair`, `withMemberPair`, migrations
  0010/0011 and `ExploreStore` enforce locked retrieval/reservation/delivery/
  acceptance. `integration/explore.test.ts` tests both block orderings at all
  three transitions, bilateral grant removal, restriction and queued-mail denial.
  `unit/explore-architecture.test.ts` and the expanded M2 architecture inventory
  classify all new HTTP and worker entries and reject removed guard paths.
- I-05/I-06/I-09, P5/P6/P16: permanent pair history, versioned capacity ledgers,
  weekly delivered/pending counters and slot-held closure. Real Postgres tests
  cover racing batches, lower personal limits, weekly limits after passes,
  accept/expiry, repeat closure and edited concierge additions/removals.
- I-07/I-08, P6/P13: per-member decision versions and distinct expiry/closure
  states. Database and browser tests prove unchanged counterpart DTOs after the
  first accept, mutual acceptance at capacity, private pass, EXPIRED without a
  PASS label, and unavailable profile reads after closure.
- I-15, P13/P15/P16: immutable allocation snapshots and learning exposure/decision
  records; policy/feature versions, retrieval source, feasible-set ID/size, seed,
  step and conditional q. Property tests verify feasibility, no duplicate pair,
  capacity, deterministic replay and q normalization. Operator exposures have
  null q. `scripts/benchmark-explore.ts` compares small synthetic graphs exactly.
- I-11/I-12/I-17/I-20: card/past-opportunity concern links, existing independent
  safety routes, generic SMTP, no member geometry or case narrative in learning,
  current-role operator access and append-only batch audits. M2 isolation tests
  continue to apply. Worker construction does not use ops/safety pools or the case
  key; isolating process secrets beyond the shared local `.env` remains M7 work.
- I-16, P4/P6: `/explore`, `/explore/[id]`, `/ops/explore` have truthful empty
  and capacity states, one full-page profile and no scores/feeds. Two browser
  workflows run axe and real Postgres/MinIO/Mailpit. A real pg-boss integration
  exercises batch, delivery, notification and opt-in reminder maintenance.

Full totals and CI links are recorded in `testing/m3-review.md` and the M3 PR.
Synthetic venue feasibility is not real venue approval; chat/plan block races
belong to M4, and post-meeting/erasure/retention gates belong to M5.

DEC-044 copy follow-up (P4/P20, I-11): `config/accounts` supplies typed labels to
the profile editor and `/app` preview; `components/shell` names the existing
report-status link "My reports". Existing accounts and safety browser workflows
cover these surfaces and their accessibility; stored values and routes are unchanged.

DEC-045 updates I-05: migration 0012 records permanent history on qualifying
closure and retains all opportunities plus an append-only closure ledger.
`integration/explore.test.ts` covers six invalidation paths with later delivery,
undelivered expiry, permanent closure parity, and generated pass/block histories
that cannot be proposed again. Existing delivered-expiry, restriction, operator
removal and mutual-close tests continue to apply.

## M4 implementation evidence (2026-11-03)

- I-04/I-19: `db/connection-policy` calls the authoritative `isDenied` under
  `app.lock_pair`. `db/connections` applies it to reads, sends, delivery, proposals,
  venue/time changes and confirmations. Real PostgreSQL tests cover both orderings
  of block versus message delivery and plan confirmation, stale sessions and
  unrelated-member access. M2/M3 inventories extend to every M4 route/job, with
  negative tests that remove a guard and require the architecture audit to fail.
- I-06/I-08/I-13; REQ-035: chat/plan lifecycle retains the M3 connection slot;
  closure releases once. Tests cover explicit paused-chat consent, Focus keeping
  existing connections, unavailable reads and closure distinct from a pass.
- I-09; Spec P18: `core/connections`, `db/connections`, `db/venues` and migration
  0013 implement complete reviewed venue fields, private meeting preferences,
  both-person filters, stable ranked options, immutable plan revisions and
  bilateral same-revision confirmations. Tests cover revision/cancel/venue races,
  expired reviews, venue shutdown, operator revocation, private DTOs and retries.
- I-11/I-12/I-17/I-20: chat and plan safety links, encrypted messages and private
  operator records, learning/app role denial, audited venue reviews, no member
  origin in options/share and no chat content in learning/logs. Existing safety
  tests remain authoritative for reports, help and case-role isolation.
- P6/P18: browser workflows cover human venue review, mutual -> proposal -> two
  confirmations -> plan page without sending a message, calendar download, copy
  sharing, manual arrival messages, chat, private close, venue shutdown and help.
  Axe runs on venue review, chat and plan pages; mobile overflow is checked.
- Domain/property tests cover the prescribed travel ranking, accessibility/cost/
  activity/alcohol/hour filters, short shared windows, DST gaps/folds, midnight
  opening boundaries, calendar escaping and opt-in paused connection access.

DEC-046–048 explain protective defaults, serialization and remaining release work.
M5 feedback/post-meeting surfaces, D9/D11/D12 retention and deletion remain planned;
M6 event/Go switches remain off. No research build card is implemented.

## Separate security hardening (2026-11-11)

- P22/I-19: `config/security`, `web/security-headers`, `web/proxy`, Next config,
  instrumentation and web/worker startup enforce nonce CSP, nonlocal HSTS/TLS and
  secret validation. `unit/security-hardening` and `e2e/security-hardening` cover
  alternate encodings, direct startup, spoofed headers, blocked injection and
  working hydration. Existing role/object/CSRF suites remain required.
- P22/I-12/I-17: `runtime/monitoring`, worker wrappers and `scripts/monitor` emit
  fixed metadata only. Unit and integration tests cover error sentinel omission,
  pg-boss persistence, successful jobs, down/up probes and redirect refusal.
  External alerts and framework/hosting log privacy remain open (DEC-050).
- P22/I-18 backup infrastructure: `scripts/database-backup`, backup/restore
  CLIs and `integration/backup-restore` prove authenticated encrypted archive,
  fresh database recovery, ledger/grants and tamper rejection. Tombstone replay,
  deletion/retention are implemented by M5 (DEC-057/058); production promotion
  still needs founder approval.
- CI full-history gitleaks, production dependency audit and weekly updates are
  recorded in `security/checklist.md`; these do not replace runtime authorization
  tests or launch readiness review.

## Enforced deletion correction (DEC-007 / DEC-059)

- P20/P22, I-12/I-18/I-19: migration `0017_enforced_rejoin`, `db/accounts` and
  `db/lifecycle` retain only a safety-scoped keyed email plus finite D9 expiry.
  `integration/erasure-enforcement` proves active versus lifted/no enforcement,
  request/consume denial, case normalization, privacy-lock race, expiry, direct
  insert/update guards, role isolation and unchanged legitimate rejoining.
- I-18/I-20: the same suite proves only affected moderation receipts are deleted,
  staff operator/case audit survives, subject linkage is removed, and history
  mutation remains forbidden. Existing audit-review scheduling is unchanged.
- I-18: `scripts/replay-deletions` requires a frozen current safety source in
  addition to independent tombstones. `integration/lifecycle` restores an archive
  made before enforcement/deletion, rejects using the target as its safety source,
  and proves the denied email survives recovery without extending its expiry.

## Profile safety fixture (DEC-061)

- I-03, I-11 · Spec P4, P20. The independent-help test in
  `tests/e2e/safety.spec.ts` persists the initial preference revision and
  verifies the profile preview on `/app` before checking the reporting link.
  The onboarding guard in `apps/web/app/app/page.tsx` remains intact.

## M7 verification on the implemented service

The [release assessment](RELEASE_READINESS.md) lists I-01 through I-20,
the six P23 decisions and the gaps before enrollment. DEC-062 records the
founder's M6 exclusion. The original numbered inventory remains the baseline.

- REQ-025, I-11. [Accessibility review](testing/m7-accessibility.md),
  `tests/e2e/accessibility.spec.ts`, `accounts.spec.ts` and `connections.spec.ts`
  cover navigation, error handling, touch targets and narrow-screen operation.
- REQ-150–156, I-04, I-13, I-14, I-17, I-19, I-20. The API dispatchers call
  `apps/web/server/query-budget.ts` and `AccountStore.rateLimit` with migration 0018.
  `tests/e2e/release.spec.ts` verifies both windows, stale sessions,
  blocks across devices, generic errors, no-store and unavailable Go paths.
  `tests/unit/authorization.test.ts` inventories the real HTTP operations
  exercised by `tests/e2e/authorization.spec.ts` using
  `tests/fixtures/authorization.ts`. Per-case assignment remains open.
- REQ-157–169, I-12, I-15, I-17, I-18. `tests/unit/privacy-scan.test.ts` and
  `tests/integration/privacy-scan.test.ts` use `tests/fixtures/privacy-scan.ts`
  on real artifacts and failure paths. See DEC-005, DEC-064 and the
  [implemented D1–D15 boundary review](PRIVACY_REVIEW.md).
- REQ-182–191. The release assessment applies the pilot and experiment
  constraints. `tests/integration/release.test.ts` covers the rules allocator,
  capacity exhaustion, authorization failure, venue invalidation, stable
  choices and simultaneous mail scheduling. Live event evidence is deferred.
- REQ-192, REQ-193. [Operations](RUNBOOK.md) and [privacy](PRIVACY_REVIEW.md)
  identify the decisions and drills that require human owners.
