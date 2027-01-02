# Milestone backlog

M0 was reviewed and merged in PR #2. M1 was merged with explicit founder approval
in PR #3 at `a4dee472951f4d11968de6613e6d416f0e227df8`; main CI is green.
M2 merged in PR #5 at `5711fe60dfdec9e9ffa6a2f50b2ea38dea2ecb0f`; main CI
39723068853 passed. M3 PR #6 merged with founder approval at
`010a80bc40a96cc0576a0370e6238f9b988e487c`; main CI 41772404412 passed.
M4 PR #8 merged with founder approval at `cc6ecf1`; main CI 42974176138 passed.
Setup PR #10 merged at `176207a`. Its Windows download failure was repaired by
PR #12, merged at `7f15c33`; main CI 43824003084 is green (DEC-052).
PR #11 merged at `37bb33f` after all six checks passed at `cdab890`; main CI
43879455326 passed. Docs/design PR #9 merged at `cc61242` after update/green CI;
main CI 43881320513 passed. M5 is implemented in
[PR #22](https://github.com/abinabrahamColorado/Dating_App/pull/22); verification
evidence is recorded in PROJECT_STATUS.md. It merged on 2026-11-18 at `83e3a23`.
PR #21 cleared the Next.js and semver production advisories. The DEC-059
erasure correction and checkout update merged in #23 and #14. DEC-060 merged
in #24. DEC-061 landed in #26 and React types merged in #25. Recheck #17
separately with founder authorization.
Keep the unchanged production audit on every update.
Research build cards remain unauthorized.
Monitoring vendor selection waits for hosting. Plan self-hosted Uptime Kuma;
no Sentry or vendor SDK. See [monitoring](operations/monitoring.md).
The earlier hosted preview remains an independent design reference.

Local PostgreSQL, MinIO and Mailpit started successfully on 2026-12-17.
The November startup failure did not recur. No host policy changes were needed.

DEC-059 recovery prerequisite: the operations owner must preserve the current
safety denial set independently of old archives before any traffic promotion.
Restore release fails closed without that source. Hosting must supply off-host
custody/recovery and preserve the lookup key throughout the finite denial period.

PR #11 integration verification is complete: DEC-054 repaired the block/profile
race fixture's transaction ordering without weakening denial assertions. All six
checks passed before the explicitly approved merge.

The separate setup audit (DEC-049) standardizes Corepack/Node and durable guidance.
The sidebar primary folder is corrected and verified. Remaining setup work:
activate and verify main's PR/check/force-push/deletion protections after owner sign-in, and validate
workspace access with automatic review. See [setup evidence](DEVELOPMENT_SETUP.md).

Latest review: [execution roadmap](product/roadmap.md),
[architecture gaps](architecture/review-2026-10-20.md),
[competitive research](research/competitive-landscape-2026.md),
[REA evaluation](research/rea-evaluation.md). DEC-029 requires explicit merge
approval. Audit branch `codex/m1-audit-auth-delivery` is stacked on M1 and repairs
auth mail failure isolation. Its CI exposed a PostgreSQL initialization race;
DEC-032 switches readiness to TCP without relaxing the database assertions.
PR #1 is the superseded M0 proposal, now closed without merging with the approved
comment `Superseded by #2.`.

PR #4 merged into M1; PR #3 subsequently merged into main. The founder rejected DEC-031's
crosswalk: CODEX_PROMPTS numbering and order govern. Deletion and operational
readiness before real users or Go are approved; M5 already precedes M6. Duplicate
auth emails after ambiguous sends are accepted. REA stays uninstalled; competitor
research is complete for now (DEC-033). DEC-035 authorizes this M2 build only.

| Milestone | Deliverable                                                                                                                             | Gate before moving on                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| M0        | Requirement map, architecture, config, pnpm scaffold, real infrastructure/migration/test setup                                          | Green quality gates; founder review of decisions and scope                                                          |
| M1        | Public site, email magic link/passkey, adult onboarding, moderated media, versioned preferences, state axes, ops foundation             | I-01/I-02-function/I-03/I-13/I-19 tests; onboarding and axe E2E; no public pilot yet                                |
| M2        | Bilateral deny policy, independent reports/blocks, case review/appeals, integrity routing, staff audit and kill switches                | Database role isolation; safety reachability on existing surfaces; race tests for available transitions             |
| M3        | Bilateral eligibility, travel/availability, deterministic heuristic/allocator, atomic reservations, review/outbox, private finite cards | Property/concurrency suites; I-02/I-05/I-06/I-07/I-08/I-15/I-16; exact small-graph benchmark                        |
| M4        | Mutual chat, approved venue operations, immutable plan versions and bilateral approval, calendar/share                                  | I-09 confirmation/closure/cancel races, venue filters, I-04 and I-11 on new surfaces                                |
| M5        | Private feedback, attendance provenance, outcome cohorts/exports, metrics and deletion/restore                                          | I-10/I-12/I-18; denominator fixtures; forbidden-field scans; deletion drills                                        |
| M6        | Flagged events and event-token Go; existing matches first, separate new-person gate                                                     | I-14 revocation/retry/restart races; organizer isolation; staffed-window readiness; flags remain off until approval |
| M7        | Route/role/object matrix, security/rate budgets, accessibility/mobile audit, runbooks, privacy/release review                           | All20 invariant suites green; P23 gates and documented human operations/legal/venue review                          |

## Dependency refinements

- DEC-050/051 security follow-up: [the 49-item register](security/checklist.md)
  names remaining release owners. Before hosting, review bucket IAM, network/TLS,
  build/access/framework log privacy, universal route rate budgets, key custody,
  external monitoring/alert ownership and isolated staging. No vendor is approved.
- M5 implements deletion, independent journal replay, encrypted snapshot
  invalidation, private-media version/orphan cleanup and D-table retention jobs.
  Backup expiry is P22 deletion orchestration; D14 is optional demographic
  research and remains uncollected. Real PostgreSQL/restore/browser evidence is
  tracked in PROJECT_STATUS.md; do not equate implementation with a launch.
- Before launch: assign inactive-state, audit-minimization and annual D9 review
  owners; validate case-specific legal holds, retention and consent wording with
  the privacy/legal owner. Choose hosting, independent off-host journal/backup/media
  custody, keys, RPO/RTO and restore-drill cadence. Configure external platform log
  retention and scoped object-version cleanup permissions. No outside vendor SDK.
- M5 limitations (DEC-055–058): in-app follow-ups only; optional active-time counts
  are incomplete client measurements; all exports are invalidated on erasure/TTL;
  restore requires a source freeze and independently verified current journal.
  Pilot-wide opaque receipt invalidation can require refreshing a command.

- M3 review correction completed in DEC-045: temporary system cancellations and
  undelivered reservation expiry permit later re-entry; permanent refusals and
  delivered expiry remain excluded. Pre-fix CANCELLED records lack operator-removal
  provenance and remain explicitly marked LEGACY_CANCELLED; no real-user migration
  is authorized by the local synthetic repair.

- Completed in merged M3 PR #6: founder-requested human-readable profile preview
  labels and "My reports" member navigation (DEC-044). M2 PR #5 had already merged
  when this follow-up arrived. No remaining work or milestone change for this copy.

- M2 defines reusable safety interfaces; M3/M4/M5/M6 must add the relevant race and reachability tests when their paths exist. Do not ship fake plan/chat handlers in M2 merely to make its full future matrix appear complete.
- M1 records deletion and immediately disables discovery; M5 completes orchestration. Do not open live enrollment before deletion and safety flows are ready.
- M3 may introduce a public-venue read model/seed contract solely to test feasibility; full operator venue management belongs to M4. Synthetic venues must not be presented as reviewed real locations.
- M4 implements the founder's under21 alcohol-primary exclusion alongside accessibility, cost and operating-hour filters.
- M5 creates learning-ready data only. No training or inference service belongs to any of the eight milestones.
- M6 must reuse connection-held capacity for existing-match Go, not require an unnecessary free slot. Full stranger Go remains a separate feature flag.
- Production credentials, encryption key management, deployment topology and vendor contracts need a reviewed design before collecting real member data. M1 is restricted to loopback synthetic development.

## Future work outside these eight tasks

Pricing/payments; demographic research; pooled models/embeddings; broad neighborhood GPS; native apps/background permissions; real verification/map vendors; open event marketplace; booking integrations; automated trusted-contact escalation. Each needs a separate authorized milestone and explicit privacy/operations gates.

- V1/V2 matching work: [Algorithm literature and build cards A1–A10](research/algorithm-literature.md); each card requires its data threshold to be met and explicit founder approval before implementation.

## Release work retained from M1

- Complete: G07 auth delivery repair/regression evidence; M2 fixes G02 session
  revalidation and G03 staff-role revocation at protected operations, including
  case access and staff media reads. M2 fixes G04 independent enforcement.
- G08: M2 command keys survive ambiguous-response retries while the page remains
  open. M1's other command keys and swallowed refresh failures remain open;
  page-reload recovery of pending M2 commands also remains open (DEC-038).
- Before real accounts: G09 ambiguous media-upload commit compensation remains
  open. M2 did not change upload writes. Live enrollment remains disabled.
- G01 shared auth-mail wiring is fixed in M3: web and worker use `packages/runtime`;
  worker construction uses queue, app and identity pools, not ops/safety pools.
  Local processes still share ignored `.env`; production process-secret isolation
  and purpose-scoped identity delivery remain M7 work.

- M2 complete: reporting/appeals for restricted/exited members, separate safety
  and integrity queues, audited safety-role access, bilateral profile/photo denial,
  precaution/lift, account and stored venue/event/Go controls. Before live use:
  named reviewers, per-case assignment/workload routing (REQ-150), incident lead,
  support hours, escalation and case-retention review. Appeals require a different
  reviewer from the challenged decision maker.
- M3 implemented: bilateral grants on delivery, revocation on terminal transitions,
  locked denial at retrieval/reservation/delivery/acceptance; both orderings of
  block-vs-reservation/delivery/acceptance are tested on Postgres. Queued product
  mail is checked again under the pair lock. SMTP already accepted by a transport
  cannot be recalled; see DEC-042.
- M4 implemented: locked denial for chat send/delivery, plan proposal/change/
  confirmation; both orderings of block versus delivery/confirmation; concern
  links on chat/plan screens; venue shutdown exclusion and plan invalidation.
- M5: enforce D11 encrypted-chat and D12 plan retention after closure, plus active
  account deletion. Immutable plan versions/confirmations need a narrowly scoped
  erasure path; safety-held evidence stays isolated. Do not preserve content in
  command receipts or backups beyond its authorized retention window.
- M7: pagination/load budgets beyond the pilot, manual screen-reader review,
  interrupted browser command recovery after reload, and generic opted-in plan
  reminder delivery. M4 adds no automatic alerts or new outbound message emails.
- M5/M6: add post-meeting concern links and enforce stored event/Go shutdowns;
  retain report/help access during every shutdown. M5 retains erasure/restore work.
- M3 implemented: bilateral preference/block/capacity/travel/availability gates,
  conditional exposure logging, permanent pair history and a synthetic exact benchmark.
  Before scaling beyond 200 review members: load-test retrieval/lock duration and
  introduce a reviewed bounded retrieval policy with explicit retrieval-miss accounting.
  Do not silently truncate the exhaustive pilot cohort (DEC-040).
- M5 implementation under verification: erasure, encrypted media-orphan cleanup,
  auth/counter expiry, tombstone replay and retention tests. D9 has case-specific
  hold/release controls and audited annual-review views. Operational review is a
  human responsibility; no blanket indefinite retention exception is approved.
- M7: passkey listing/removal/recovery with recent authentication; production
  KMS/key rotation, scoped object-storage credentials, real mail transport, strict
  CSP, per-request body deadlines, broader abuse budgets, additional staff abuse scenarios,
  manual screen-reader testing and accessibility audit. Keep live enrollment closed.
- Founder review: provisional vocabulary, age-out/return policy, operational support,
  name/areas, privacy review and production providers. See DEC-024–028.

- M3–M7: whole-process worker crash/slow transport tests, body deadlines, queue
  monitoring, test-fixture isolation under repeated auth budgets, immutable CI
  action revisions and automated secret/dependency scanning (G07/G13/G15).
- Product research: proposed comprehension/coverage/planning/Go/cost experiments
  need a reviewed protocol and relevant live safety/privacy gates. No competitor
  outcome, unique algorithm or market advantage has been established by desk research.

## M7 review and remaining release work

Use the [release assessment](RELEASE_READINESS.md) and DEC-062–066.
The current review includes HTTP authorization, per-actor budgets, artifact
checks, mobile accessibility, failure handling and operations documentation.
This supersedes the earlier planning notes for those items. M5 is merged.

- Founder and counsel must resolve the [privacy departures](PRIVACY_REVIEW.md),
  particularly D12 meeting-time linkage, history, holds, case assignment,
  raw identifiers, audit and tombstone retirement. Do not silently change
  retention or remove evidence.
- Recovery owner must reconcile pending requests and all post-backup security
  changes before reopening traffic. Exercise loss of a source or journal,
  media custody and key rotation with the actual host.
- Assign incident, safety, independent appeal, venue and accessibility reviewers.
  Complete the [human audit](testing/m7-accessibility.md), safety walkthroughs,
  slow-delivery and abuse-load exercises and the [runbook](RUNBOOK.md) drills.
- Reassess the proposed caps under assistive, multiple-device and shared-network
  use. Inspect historical operator seeds before releasing any old projection.
- M6 remains unauthorized. Token replay, event end, stale epochs, restarts,
  presence leases, push timing and staffed-window shutdown need independent
  tests before any live Go experiment. No research cards are authorized.

## Infrastructure verification

Track current evidence in PROJECT_STATUS.md and the original recovery history in
M0_REPORT.md. The Windows checkout now runs real PostgreSQL 16/PostGIS, MinIO and
Mailpit. Six database integration tests pass locally, including a restricted-worker
durable job. Preserve the distinction between local native verification, Linux
Compose CI, and unverified installer paths. GitHub CI remains a merge gate.
