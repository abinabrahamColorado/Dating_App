# M7 release assessment

**NO-GO for real enrollment, deployment, events or Go.** This review covers
the synthetic Explore preview through M5 plus M7 hardening. The founder
requested M7 while explicitly deferring M6. The original numbering remains
intact (DEC-062). No pilot results are available.

## Founder decisions before opening access

1. Assign the incident lead and backup, safety shifts, independent appeal
   coverage, venue owner, privacy reviewer and recovery owner. Approve
   supported hours and escalation, response, billing and refund policies.
2. Ask counsel to resolve the [D1–D15 departures](PRIVACY_REVIEW.md).
   In particular, encounter times remain linked for up to 180 days against
   the D12 90-day plan target. Review old preference revisions, case
   assignment, audit and tombstone retirement, age assurance and withdrawal.
3. Approve a tested recovery process. An older archive can omit a pending
   deletion if its journal entry has not been written. Reconcile changes to
   sessions, blocks, restrictions, holds, consent, venue and client switches
   before traffic. A successful tombstone replay alone cannot clear this gate.
4. Confirm pilot identity, eligibility, catchment, approved public places,
   research safeguards and the decision thresholds below. Choose hosting,
   key custody and processors before signing off the operating plan.
   Self-hosted Uptime Kuma remains a proposal. No external SDK was added.
5. Commission compensated, voluntary safety and accessibility walkthroughs
   including participants facing elevated risks. Use synthetic scenarios.
   Avoid live adversarial testing on members. Keep M6 and research cards
   separate until expressly authorized.

## P23 gate register

These are pilot hypotheses in [pilot.ts](../packages/config/src/pilot.ts).
Freeze the population, observation windows and thresholds before a pilot.
Retain uncertainty, nonresponse, prior definitions and any change rationale.

| Gate                   | Current evidence and status                                                                                                                                                                   | Required response                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Consent and privacy    | **Open.** Synthetic denial, concurrency, role, leakage and erasure tests run. No live-event revocation evidence, independent abuse review or counsel clearance.                               | Stop the affected surface for any confirmed revocation or location disclosure. Close the review gaps and retest before reopening. |
| Operational readiness  | **Open.** [Runbook](RUNBOOK.md), controls and isolated restore drills exist. Staffing, live help verification, venue reviews, alert routing and complete recovery reconciliation are missing. | Keep enrollment closed. Rehearse incidents, requests, recovery and escalation with the named owners.                              |
| Feasible supply        | **Unmeasured.** At least 80% of enrolled discovery seekers must be able to receive one feasible offer in 14 days.                                                                             | Report exclusions and uncertainty by segment. Adjust recruitment, timing or places without weakening stated boundaries.           |
| Meeting follow-through | **Unmeasured.** Target at least 60% of mutually confirmed plans reported attended.                                                                                                            | Preserve separate two-sided, one-sided, conflicting and unknown counts. Address coordination and support first.                   |
| Experience             | **Unmeasured.** Need interpretable private comfort and mutual-interest outcomes plus review of recurring serious patterns.                                                                    | Use qualitative follow-up and redesign as needed. Silence or few reports cannot show safety.                                      |
| Incremental Go value   | **Deferred.** Early target of five additional mutually positive meetings per 100 eligible members over 28 days against ordinary coordination, without worse privacy or comfort.               | No rollout. Require a separately authorized, staffed study and accept inconclusive results.                                       |

Before any experiment, register its target, assignment unit, interference
risks, practical effect, horizon, missingness plan, owner and stopping rule.
Consent, reporting, block and revocation controls are fixed. Never randomize
them. Do not expand the catchment to hide low supply or infer efficacy from
a small interfering pilot. No scoring UI, feed, inferred traits, individual
location, model serving or research build card is part of this change.

## Invariant evidence

The following results refer to synthetic tests on the implemented paths.
The file stems refer to [unit](../tests/unit), [integration](../tests/integration)
and [browser](../tests/e2e) suites. The [trace](SPEC_TRACE.md) and
[decisions](DECISIONS.md) identify component boundaries and exceptions.

| ID   | Synthetic result | Evidence and limit                                                                                                                                                                     |
| ---- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I-01 | Pass             | accounts, privacy-scan. Adult date gate and identity-only storage. Self-report cannot verify identity.                                                                                 |
| I-02 | Pass             | explore, connections, release. Both members' boundaries remain authoritative.                                                                                                          |
| I-03 | Pass             | accounts, explore. Versioned preference revisions, including the safety dashboard fixture.                                                                                             |
| I-04 | Pass             | safety, explore, connections, release and architecture suites. Cross-device blocks, stale credentials and pair races. Previously delivered copies cannot be recalled.                  |
| I-05 | Pass             | explore, pair-history-migration. Permanent closure reasons and cancelled attempts remain distinct.                                                                                     |
| I-06 | Pass             | explore, connections, release. Atomic reservations, release and exhausted capacity.                                                                                                    |
| I-07 | Pass             | explore, release. Private decisions and simultaneous email scheduling. No guarantee of equal external mailbox arrival.                                                                 |
| I-08 | Pass             | explore, connections. Expiry and archive remain separate from rejection.                                                                                                               |
| I-09 | Pass             | connections, release. Versioned confirmation and rejection of stale or invalid venues.                                                                                                 |
| I-10 | Pass             | lifecycle. Optional private answers, incentives excluded and separate invitations.                                                                                                     |
| I-11 | Pass             | safety, connections, lifecycle. Help, block and reporting across the member journey.                                                                                                   |
| I-12 | Pass             | safety, privacy-scan, lifecycle, backup-restore. Database roles, narratives and projected learning fields.                                                                             |
| I-13 | Pass             | accounts, connections, release. State precedence and persistent Nearby off.                                                                                                            |
| I-14 | Partial          | release. Storage failure denies, disabled Go and repeated unsupported policy changes stay closed. Live epoch invalidation, queued push, event end, lease and restart tests require M6. |
| I-15 | Pass             | explore, privacy-scan, release. Scheduled rules record probability. Operator batches remain separately labeled.                                                                        |
| I-16 | Pass             | explore, release. No proposals when capacity or eligibility fails.                                                                                                                     |
| I-17 | Pass in MVP      | accounts, privacy-scan, release. No device location collection. Static venue data and places volunteered in free text require continued review.                                        |
| I-18 | Pass in fixtures | lifecycle, erasure-enforcement, backup-restore, privacy-scan. Jobs, replay and quarantine. See the recovery blocker above.                                                             |
| I-19 | Pass             | authorization, release. 77 explicit HTTP operations across seven actor states plus object and field checks.                                                                            |
| I-20 | Pass in fixtures | accounts, safety, connections, lifecycle. Staff access and revocation are tested. Case assignment and human audit remain open.                                                         |

## How to verify

Run `corepack pnpm install --frozen-lockfile`, local service setup and
`corepack pnpm setup:accounts` for migration 0018, then one sequential
`corepack pnpm check`. Use [the setup guide](DEVELOPMENT_SETUP.md).
The browser runner creates a test-only database (DEC-066). Use the pnpm script
rather than invoking the browser runner directly. Both CI events must pass
`windows`, `verify` and `dev-services` for the exact proposed commit.

- [HTTP matrix](../tests/e2e/authorization.spec.ts) uses anonymous, revoked,
  incomplete, registered, operator, administrator and safety reviewer states.
  The [inventory](../tests/unit/authorization.test.ts) checks real route
  coverage. Tests compare protected writes after denials, nested identifiers,
  field projections, session ownership and independent reviews. They do not
  enumerate every possible malformed input or role combination.
- [Browser release checks](../tests/e2e/release.spec.ts) and
  [database release checks](../tests/integration/release.test.ts) cover P21
  and P31. The rules allocator runs without a model. Missing capacity, revoked
  access and invalid venues cannot produce a proposal, private response or plan.
  Go and push are absent. An absent endpoint cannot establish live-event safety.
- [Artifact checks](../tests/integration/privacy-scan.test.ts) inspect synthetic
  worker spans, failed job details, encrypted backup bytes and actual restored
  rows, plus four opened projections. [Negative controls](../tests/unit/privacy-scan.test.ts)
  verify detection and error minimization. DEC-005 and DEC-064 permit encrypted
  recovery data and sensitive pseudonymous learning joins. Passing scans do
  not mean the archive is anonymous or prove absence of every possible leak.
- [Accessibility and Lighthouse](testing/m7-accessibility.md) record the 29
  page patterns, criterion review, mobile measurements and human checks.
  Recheck authentication across devices, screen readers, keyboard-only flows,
  real networks and privacy-sensitive speech before sign-off.

## Other residual risks

Account-level budgets limit each account, including failed object probes.
They cannot prevent coordinated accounts, human recognition, collusion or
inferences from a voluntarily chosen public meeting place. Load-test window
boundaries and multiple-device polling. Review paid-provider failures,
ambiguous SMTP delivery, interrupted uploads, passkey recovery, worker crashes,
role segregation, audit scheduling and key rotation on the intended host.
Record decisions and retests privately without exporting narratives, tokens,
locations, production traces or account identifiers.
