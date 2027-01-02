# Decisions and unresolved questions

Date: 2026-10-16. Status: M0 review proposals unless explicitly a founder-supplied fact. Source authority: AGENTS.md, architecture v0.2, then the uploaded milestone prompts and founder launch facts. No product behavior beyond infrastructure is implemented in M0.

| ID      | Question / ambiguity                                                                                                    | Choice and reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Source / follow-up                                                  |
| ------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| DEC-001 | Earlier preview uses Vinext/D1; repository requires a different stack.                                                  | Start the production repository foundation with Next.js App Router, PostgreSQL16/PostGIS, TypeScript, pnpm and pg-boss. Keep the preview outside this repository as design reference only. It is not production evidence.                                                                                                                                                                                                                                                                                                                                        | AGENTS §3; Spec P22/P23; founder supplied exact M0 sequence         |
| DEC-002 | M0 asks for area centroids while I-17 prohibits raw location.                                                           | Store static public area/venue reference geography only; never member device coordinates or inferred origins. Eight broad provisional Manhattan areas are chosen in config. Public reference data must not be mistaken for a member fix. User-selected area and plan context are still sensitive and excluded from learning/logs/queues.                                                                                                                                                                                                                         | Spec P9/P18/P22; M0 launch facts; founder review of area list       |
| DEC-003 | Ages18–30: what happens on the31st birthday?                                                                            | No new introductions outside the configured cohort; existing consensual connections can close/report/access own records. No automatic harmful disclosure or erasure. Admission and age refresh use New York local date. Final continuing-chat policy is an M1 founder question.                                                                                                                                                                                                                                                                                  | Spec P4/P5; founder age range; no invented date of birth            |
| DEC-004 | Go activation says free capacity but existing matches already hold slots.                                               | Existing-match Go reuses the held connection slot. New-person Go requires new bilateral slots. Last-slot acceptance never self-cancels.                                                                                                                                                                                                                                                                                                                                                                                                                          | Spec P5/P6 overrides an overly broad reading of M6; I-06            |
| DEC-005 | M7 says no personal data in logs/backups; P22 describes encrypted sensitive backups and a possible7-day raw-IP maximum. | Collect no ordinary raw access/IP logs in MVP. Logs/queues/exports use allowlists with no narrative, personal location or message content. Backups may contain authorized encrypted product data, never plaintext sensitive fields; restore must replay tombstones before service. A blanket claim that encrypted backups contain no personal data would be false.                                                                                                                                                                                               | Spec P21/P22; I-12/I-17/I-18; counsel validates production policies |
| DEC-006 | P22 discusses learned models and sensitive audit demographics beyond the milestone scope.                               | No models, embeddings, training jobs, demographic collection or model registry in M0–M7. Record time-valid allowlisted outcomes only. Dormant retention maxima in config do not enable collection.                                                                                                                                                                                                                                                                                                                                                               | Spec P14/P24/P29; founder milestone instructions                    |
| DEC-007 | Permanent pair exclusion versus deletion and anti-evasion.                                                              | Account IDs are never reused. Retain the necessary restricted pair-denial key while either identity remains; remove personal payload and joins on schedule. The founder's 2026-11-18 update authorizes only the existing keyed email lookup plus expiry in safety for 24 calendar months after an enforced deletion request; no email denial is created for an unenforced member. Same-email signup receives the normal generic response. No biometrics, contact ingestion or indefinite retention. Tombstones survive until covered copies expire. See DEC-059. | Spec P5/P10/P20/P22; I-05/I-12/I-18; founder approval 2026-11-18    |
| DEC-008 | Paused messaging is optional in the spec; other prompts can imply total suspension.                                     | Pause blocks new discovery and Go. M1 offers an explicit retain-existing-chat choice and retained-plan reminder preference. Cancellation, exit, block/report and appeal remain available.                                                                                                                                                                                                                                                                                                                                                                        | Spec P5; I-13                                                       |
| DEC-009 | Under21 members and alcohol-first venues.                                                                               | The founder's requested product rule excludes alcohol-primary venues for any pair with a member under21; every proposed venue must have a non-drinking option. This is a conservative product requirement, not a legal compliance assertion.                                                                                                                                                                                                                                                                                                                     | Founder instruction; Spec P18; M4                                   |
| DEC-010 | Numeric defaults missing from the spec: exact morning, small-cell suppression, audit review interval.                   | Proposed local feedback hour10, minimum aggregate cell10, audit retention review every90days. Centralize and mark as M0 hypotheses. Do not turn review into an indefinite retention permission. Schedule/rate/idempotency windows not needed by M0 remain explicitly unresolved until their implementing milestone.                                                                                                                                                                                                                                              | Spec P17/P22/P26; founder review                                    |
| DEC-011 | Hard exclusion when a candidate's attribute is unknown.                                                                 | Unknown cannot satisfy a required known boundary. Members may explicitly choose a different setting; the allocator cannot impute or relax it. Strong/flexible unknowns are omitted from both heuristic numerator and denominator.                                                                                                                                                                                                                                                                                                                                | Spec P11/P12; M3                                                    |
| DEC-012 | Response extensions versus expiry and closed-pair permanence.                                                           | Only an explicit bounded policy may extend a still-live offer before expiry, with held capacity and updated version. Expired pairs remain closed; no unilateral resurrection or timer-refresh reward. Exact accommodation policy needs founder review in M3.                                                                                                                                                                                                                                                                                                     | Spec P6; I-05/I-08/I-09                                             |
| DEC-013 | Append-only audit versus personal-data deletion.                                                                        | Use minimal opaque subject handles, action/purpose and request IDs; no narrative payload. Runtime cannot update/delete events. A separately audited retention/deletion principal can purge expired partitions and identity links subject to justified holds.                                                                                                                                                                                                                                                                                                     | Spec P20/P22; I-18/I-20                                             |
| DEC-014 | Requirement to test every invariant versus M0 prohibition on product features.                                          | Map all invariants now and implement their tests in the assigned milestones. M0's safety-role probe demonstrates only the access foundation; no fake passing product invariant test or empty feature stub is added.                                                                                                                                                                                                                                                                                                                                              | M0 explicit scope; AGENTS §4/§7                                     |
| DEC-015 | Safety screens in M2 require chat/plans not built until M4.                                                             | M2 establishes reusable safety controls and context authorization; integrate each later surface with its reachability/race tests as that milestone adds it. A public pilot cannot launch between incomplete milestones.                                                                                                                                                                                                                                                                                                                                          | Spec P17/P20/P23; milestone dependency                              |
| DEC-016 | M0 environment lacks Docker and maps only UID0, so PostgreSQL cannot run as its required non-root service user.         | Supply a real Ubuntu native installer and Compose setup. Run database gates on real PostgreSQL16/PostGIS in GitHub CI. No SQLite/in-memory substitute and no fabricated local pass. CI failures remain blocking for merge.                                                                                                                                                                                                                                                                                                                                       | AGENTS §3; environment evidence; M0 validation report               |
| DEC-017 | Latest stable Next/Vitest patches were younger than the24h dependency-age guard.                                        | Pin the preceding mature stable patch (Next16.4.1, Vitest5.0.4) and exact direct versions; lock transitive resolution. Upgrade deliberately after review. No stack change.                                                                                                                                                                                                                                                                                                                                                                                       | Registry metadata checked2026-10-16; dependency hygiene             |
| DEC-018 | MinIO's latest release no longer has the old downloadable Linux binary endpoint.                                        | Build official release RELEASE.2025-10-15T17-29-55Z from pinned commit9e49d5e7a648f00e26f2246f4dc28e6b07f8c84a in Compose/native setup. Mailpit v1.31.6 archive is checksum-verified.                                                                                                                                                                                                                                                                                                                                                                            | Official upstream release metadata; exact pins in scripts; dev only |
| DEC-019 | Product name and eight areas were not included in an exact filled-in M0 file.                                           | Use Meetwell as an explicitly provisional working name. Choose Lower East Side, East Village, Greenwich Village, Chelsea, Midtown, Upper West Side, Upper East Side and Harlem. Coordinates are approximate reference inputs, not validated routing data.                                                                                                                                                                                                                                                                                                        | Founder-supplied Claude plan; M0 permits chosen centroids           |
| DEC-020 | Safety schema readability vs operational staff and serving enforcement.                                                 | Only the case-authorized safety role reads narrative/evidence. Operator/admin roles receive no implicit safety membership. Serving uses a synchronized minimal deny projection; migration/break-glass capabilities are isolated from runtime and audited operationally.                                                                                                                                                                                                                                                                                          | Spec P20/P22; I-12/I-19/I-20                                        |

## Toolchain compatibility (DEC-021)

2026-10-16: Pin TypeScript 6.0.3, the latest stable 6.0 patch, because the current stable typescript-eslint 8.71.2 explicitly rejects TypeScript 7 and requires `<6.1.0`. This preserves strict TypeScript and a supported lint pipeline. Upgrade the compiler after the linter supports its API. Source: installed package peer requirements and official npm registry version metadata. Approve only the reviewed esbuild installer with pnpm's per-package build policy; do not enable arbitrary dependency scripts.

## Local recovery and Windows development (DEC-022)

2026-10-20: The founder selected `E:\Buisness\Dating_App` as the permanent local
checkout and authorized organizing and continuing the project locally and on GitHub.
Recover the unpublished M0 files from the previous chat's Git tree payload and final
patches. Preserve the existing repository specification and instructions. Re-run checks
locally; historical passes do not certify this checkout.

The Windows machine has Node/Git but no Docker or installed PostgreSQL/WSL distribution.
Add a project-local native Windows setup using official pinned PostgreSQL/PostGIS
binary distributions, a pinned Go compiler for the existing MinIO source build, and
Mailpit. Keep the apt-based Linux and Compose paths. This adds an installation method
without changing the specified database or application stack. Bind services to loopback,
use port 55432 to avoid the default database port, and preserve existing `.env` and data.
Checksums/provenance are documented in DEVELOPMENT_WINDOWS.md.

## Reproducible migrations and worker startup (DEC-023)

2026-10-20, Spec P22: Enforce LF text files so immutable migration hashes agree across
Windows/Linux. Close the dedicated migration session on every completion/failure,
releasing its advisory lock even when explicit unlock is impossible, and always close
the pool. Test concurrent replay, checksum drift, real durable jobs, and safety access
under every unrelated runtime role. Start the worker from the repository root so the
documented `.env` is loaded. Keep Next type generation and builds sequential.

The first real database run exposed pg-boss attempting `CREATE SCHEMA` with a
restricted role. Configure `createSchema: false` because migration 0001 already creates
the queue schema. Verify that real jobs execute while the worker still lacks database
CREATE privilege; do not fix initialization by widening runtime privileges.

## Authoritative source and local release gate (DEC-024)

2026-10-20, Spec P4/P22/P23/P31: The founder explicitly designated the supplied
67-page PDF as the main architecture and authorized justified improvements.
The supplied PDF and `docs/architecture-v0.2.pdf` are byte-identical (SHA-256
`c4c27ec3560cee9855d4129e06769e10330e87e0dff86935d4206740c77dd4a0`).
All 32 parts of the extracted text were read; the state-machine diagram (page 12)
and architecture diagram with its continuation (pages 61–62) were inspected visually.
Preserve the original PDF and text. The PDF governs if extraction differs.

M1 permits accounts only with explicit local/test mode and a loopback application
origin. The web server binds to loopback. Use synthetic data; production enrollment
remains disabled until safety, erasure/restore, operations and legal review are ready.
Development terms/privacy are versioned acknowledgements, not launch-ready legal
documents. Birth-date entry is self-asserted adult eligibility, not identity verification.

## Explicit preferences and state authority (DEC-025)

2026-10-20, Spec P4/P5/P11/P12: Use provisional, explicitly stated gender,
relationship intention/structure, smoking and interest options from
`packages/config/src/accounts.ts`. No attribute is inferred. Optional smoking
supports unknown; unknown fails a hard exclusion. Who-to-meet is a required
structural eligibility choice. Age, intention, structure and smoking expose all
three exact preference labels. Store immutable encrypted USER revisions, prior
version and future-introduction scope. Richer taxonomies need pilot review.

`app.members` owns account state/version/policy epoch; identity owns credentials,
birth date and consent. A single state authority avoids competing cross-schema
copies. Mutation receipts and row locks protect retries and racing edits.
Activation/resumption recheck age, profile/preferences and reviewed photos.
Removing any photo moves an active account back to onboarding, conservatively
requiring a fresh readiness check. Exit has no self-service restoration in M1.
Deletion immediately disables authority and revokes sessions; M5 performs erasure.

## Authentication, encryption and local adapters (DEC-026)

2026-10-20, Spec P8/P21/P22: Magic links are short-lived, single-use, browser-bound
and explicitly submitted after opening. Keep tokens in URL fragments to avoid
request/referrer logging. Pending email uses an encrypted identity outbox; failures
retry through pg-boss. SMTP retries may duplicate a generic email, never a login.
Optional resident passkeys require user verification and bound one-time challenges.
Sensitive operations require recent authentication. Active sessions can be inspected
and revoked. Passkey removal/recovery management remains a release-hardening item.

Use AES-256-GCM envelope encryption with random per-record data keys, separate
identity/profile/media wrapping keys, and authenticated row/field context. Lookup
tokens use a separate keyed HMAC; random session/link tokens are hashed. Generated
keys and role passwords stay only in ignored `.env`. These local keys are not a
production KMS or tested key-rotation deployment. MinIO and Mailpit are local adapters;
MinIO development root credentials are confined to loopback synthetic storage.
Production purpose-scoped object credentials, mail transport and key custody require
review before the local gate is changed.

New operational limits live in `packages/config/src/accounts.ts`; spec-supplied
numeric pilot hypotheses remain in `pilot.ts`. Dependency release-age enforcement
was retained: AWS S3 client 3.1152.0 was selected because 3.1153.0 was too new.

## Private media and staff controls (DEC-027)

2026-10-20, Spec P4/P20/P21/P22: Decode uploaded images, bound bytes/pixels,
reject animation, orient and re-encode to JPEG without metadata, then encrypt before
private S3 storage. Random object IDs never authorize retrieval. Owners may preview
their uploads; photo reviewers receive only the pending queue and audited reads.
Operators/admins may review; safety-reviewer status alone grants no photo access.
Audit-log reads require admin. Exited/restricted staff lose role authorization;
moderators cannot approve their own uploads. No public staff-assignment endpoint.

Real PostgreSQL tests showed media row locking requires UPDATE privilege.
Forward migration 0003 adds a narrow owner-media locking function instead of
granting the application role permission to approve photos. The removal function
can only mark REMOVED. Audit/preference/consent histories are append-only to runtime.
S3 write and database commit cannot be one transaction: ordinary failures compensate,
but a crash may leave an encrypted orphan. M5 must reconcile orphans and deletion.

## Verification scope and remaining gates (DEC-028)

2026-10-20: M1 tests use real PostgreSQL/PostGIS, a private test bucket, Mailpit,
synthetic images and Chromium's virtual authenticator. Scripted onboarding latency
does not measure human comprehension or moderation turnaround. Axe and keyboard/
mobile checks provide automated evidence, not a completed assistive-technology audit.
The full I-19 route matrix and I-20 case-access controls expand with later milestones.
No report, allocator, chat, plan, feedback, erasure job, event-Go or serving model
is claimed implemented by this milestone. Review and merge M1 before M2.

## Founder questions before live enrollment (still open)

1. Keep **Meetwell** as the working name, and keep all eight provisional areas? A narrower catchment may be easier to operate.
2. Confirm ages18–30 inclusive and the proposed policy when an active member turns31.
3. Who owns incident response, and what support hours can actually be staffed? Go remains off until this is resolved.
4. Which relationship intentions and structures are supported first, and which optional boundaries are appropriate for the pilot? Never infer these.
5. Are the repository and architecture intended to stay public? GitHub currently reports this repository as public; M0 contains source and synthetic test data only.
6. What production hosting, email and private object-storage providers will be reviewed later? No vendor commitment is made by development MinIO/Mailpit.
7. Who reviews privacy/retention and venue accessibility before live enrollment? Confirm case-hold and age-out decisions before implementation.

These questions do not block a synthetic scaffold. Unresolved operational choices block the relevant live feature, not reporting, cancellation or deletion access.

## Founder execution directive and approval boundary (DEC-029)

2026-10-20: The founder's Meetwell principal-engineering directive is the latest
work instruction. Preserve the PDF, current project root and existing M0/M1 work;
verify historical claims, perform dated competitor/REA research and execute a safe
focused slice. Explicit founder approval is required for merges, shared force-push,
branch deletion, deployment, irreversible production migration and consequential
product/privacy changes. Research recommendations are proposals, not approvals.
No REA installation is justified now; its evaluation is in docs/research.

## Isolate durable authentication delivery failures (DEC-030)

2026-10-20, Spec P22; refinement of DEC-026. The M1 sender transmitted a batch in one
transaction. A later SMTP/decryption failure rolled back earlier sent markers and
could repeatedly delay later requests. Commit one message at a time under SKIP
LOCKED. Persist attempt count and next-attempt time for failure; cap attempts and
batch size in account configuration. Migration0004 is additive. SMTP adapter
timeouts include greeting; operational logs contain counts only, never provider
errors, email or token. Four PostgreSQL regressions cover poison/failure isolation,
retry/expiry/exhaustion, concurrent runners and COMMIT failure after SMTP acceptance.

Alternative: a lease/fencing outbox avoids network-held transactions but is larger
than this local M1 repair. Retain one bounded row lock for now; socket idle timeout
is not a total delivery deadline. SMTP can duplicate after ambiguous delivery or
commit; token consumption remains single-use. No exactly-once delivery claim.
No public API/UI behavior or vendor changed. Operational details and rollback are
in docs/operations/auth-delivery.md. Whole-process crash/transport fault tests and
product-notification authorization remain later release work. PR merge is pending
explicit approval; no production migration was performed.

## Milestone crosswalk and pre-pilot privacy gates (DEC-031)

**REJECTED by the founder; superseded by DEC-033.** The text below records the
historical proposal only. It is not the approved roadmap.

2026-10-20, Spec P23/P31/P32. The directive's historical M5–M7 labels differ from
CODEX_PROMPTS: repository M5 already includes deletion, M6 event Go, M7 hardening.
Preserve repository IDs and their trace links, document the crosswalk in
docs/product/roadmap.md, and retain deletion/restore before live enrollment/Go.
This is a reconciliation proposal, not silent approval of a different launch
sequence. Hardening and human operations begin before M7's final gate. The PDF's
timeline assumes people/budget that have not been committed; no date is promised.

Alternatives were to renumber all existing trace rows or move deletion later;
neither improves correctness. Architecture findings G01–G15 distinguish current
code, proposed fixes, migration/test impact and required decisions. No ML, Rust,
GPS processing, paid exposure, live enrollment or consequential matching policy
change was introduced by this audit.

## Wait for final PostgreSQL initialization (DEC-032)

2026-10-20, Spec P22/P31 infrastructure reliability. PR #4's first remote run
39541603202 failed its real Compose assertion: `postgis_version()` did not exist
after a socket-based `pg_isready` probe reported healthy. The upstream image uses
a socket-only temporary server during initialization, then starts the TCP server
after its scripts complete. Use `pg_isready -h 127.0.0.1` in Compose and the CI
service container. Retain both database assertions; do not mask this with a sleep
or weaken the PostGIS requirement. No schema, product policy or data migration.

Source: [upstream PostgreSQL entrypoint](https://github.com/docker-library/postgres/blob/master/docker-entrypoint.sh),
`docker_temp_server_start` and initialization ordering. Verification is the real
fresh-volume `dev-services` job and application checks on the new PR head. Docker
is unavailable locally; native Windows checks do not substitute for this job.
The broader option is a schema-aware readiness probe; TCP plus the existing SQL
assertions is sufficient for this initialization race. Rollback only changes the
probe and reintroduces that race. No data cleanup or production operation occurs.

## Founder decisions for the M1 merge review (DEC-033)

2026-10-20, Spec P22/P23/P31. The founder explicitly rejected the roadmap crosswalk.
Keep the milestone numbering and order in CODEX_PROMPTS.md without reinterpretation:
M0 foundation, M1 accounts/onboarding, M2 safety, M3 Explore, M4 connections/plans,
M5 feedback/outcomes/metrics/deletion, M6 events/Go prototype, M7 hardening/release.
Deletion and operational readiness before any real users or Go are approved.
M5 before M6 already satisfies the deletion order; no renumbering is required.
Synthetic development may continue in that order; live use remains gated.

The founder accepted possible duplicate magic-link emails after an ambiguous
SMTP send as a documented limitation. Tokens remain expiring, browser-bound and
single-use; this does not authorize duplicate product notifications or relax consent.
REA stays uninstalled. Competitor research is complete for now; no further research
or tool installation is part of this task. PR #3 must not be merged yet; do not
start M2 or close the superseded open M0 PR #1.

## Correct and audit the Markdown rewrite (DEC-034)

2026-10-20. The earlier broad text rewrite was inappropriate. Recover the original
creation text from this task's execution record, compare all eight affected
documents with commit 90b371f and inspect every non-formatting difference. Restore
the altered Mailpit URL, Timeleft +1 identifier and five lines of invariant-ID
spelling. Other changes only separate prose labels from unchanged numbers/versions
or format unchanged PR references; no changed thousand separators, clock times,
version values or quoted sentences were found. The complete line-by-line inventory
is in docs/testing/markdown-rewrite-audit.md. No source PDF or prompt was changed.

Never run blanket regex rewrites over documents again. Use explicit edits and
review the diff for numbers, times, versions, identifiers, URLs and quotations.
The regression proof and migration review are in docs/testing/m1-merge-review.md.

## M1 merge and M2 authorization (DEC-035)

2026-10-21, Spec P17/P20/P21/P22. The founder approved merging PR #3 with a
merge commit, closing PR #1 with `Superseded by #2.`, and building M2 on
`codex/m2-safety-core`. PR #3 merged at `a4dee472951f4d11968de6613e6d416f0e227df8`;
main CI run [39547453037](https://github.com/abinabrahamColorado/Dating_App/actions/runs/39547453037)
passed Windows, Linux verification and development-service checks. PR #1 is closed
and unmerged. This supersedes only the earlier task's stop instructions in DEC-033.
Milestone numbering/order, the real-user/Go gates, accepted ambiguous SMTP duplicates,
uninstalled REA and completed research scope are unchanged. Do not merge M2 or start M3.

## Immediate denial and bounded profile access (DEC-036)

2026-10-21, Spec P20/P21/P22, I-04/I-19. `core/safety.isDenied(u,v)` is the single
pure bilateral policy. The database gateway locks both member rows in ascending
UUID order, loads fresh block/state/enforcement facts and checks explicit disclosure
authority before producing an allowlisted profile or approved photo. Block and
restriction writes take the same locks. A read already holding the locks orders
before a block; a block acknowledgement means subsequent reads are denied. Already
delivered or in-flight authorized bytes cannot be recalled from a member's device.
This is a transaction ordering guarantee, not a claim to control network delivery.

M2 must not create a discovery feed or fake introductions. Cross-member profile
access therefore requires an unexpired `app.profile_access` grant; there is no M2
runtime writer or member-search endpoint. Real PostgreSQL/browser fixtures supply
synthetic grants to prove the boundary. M3 will issue grants atomically with real
introductions. The existing own-profile preview and settings expose the reusable
concern flow today; unavailable profile pages preserve its reporting entry point.
This is a protective scope choice, not an implemented M3 feature.

The architecture test inventories all HTTP/worker entry points, seals reviewed
self/infrastructure handlers against unclassified changes, and checks that both
member-data handlers return through the policy gateway. A bypass mutation is
rejected. Future routes/jobs must extend the classification and race suite after
review; never refresh the baseline hashes automatically. Static checks complement
database/browser denial tests and do not replace code review.

## Revocation, safety storage and reviewer authority (DEC-037)

2026-10-21, Spec P17/P20/P21/P22, I-11/I-12/I-20. Every authenticated HTTP operation
revalidates its session under a PostgreSQL transaction lock; per-member advisory
locking orders concurrent sessions and revocation without lock upgrades across
connections. Staff operations lock current role rows and account state through the
protected operation. Revoking a role or session waits for an already-authorized
operation and denies every subsequent operation, including requests carrying an old
Authority object. Safety review requires `safety_reviewer`; `admin` and `operator`
alone never grant case access. Local grants/revocations are explicitly audited.
M2 review scope is the explicitly assigned safety role. Finer per-case assignment
and workload routing (REQ-150) remain a pre-release operations design item; no live
safety service is claimed by this development console.

Report, SafetySignal, Enforcement, Appeal and CaseAccessAudit live in `safety` and
use its dedicated runtime login. Report, integrity and appeal descriptions use a
separate encryption key. IntegritySignal has a separate table and queue; it is not
matching feedback, a safety report or a reliability score. Report subjects have no
account foreign key so deletion cannot destroy the reporting route. Reporter identity
is omitted from reported-member responses and routine triage DTOs. No case export,
learning integration, narrative logging, permanent ban or count-based enforcement exists.

Serving reads only a boolean through the fixed-search-path SECURITY DEFINER
`app.enforcement_status` function. Enforcement is independent of account state, so
Exit cannot clear it. Precaution/lift and appeal decisions use version checks and
idempotency receipts; an older appeal cannot lift a newer restriction. The reviewer
who issued the challenged restriction cannot decide its appeal, and unknown decision
provenance fails closed. Two trained reviewers are needed for independent appeals.
Queue summaries,
case views, appeal views and own-status views are audited before response. Audit
history is append-only to runtime roles. Report/help paths never consult interaction
denial or shutdown switches. Requests may still fail closed on an unavailable store.

## M2 help, operational switches and retry scope (DEC-038)

2026-10-21, Spec P17/P20/P21. NYC resources are configured in `packages/config`:
911 verified against [NYC emergency guidance](https://www.nyc.gov/main/your-government/contact-nyc-government)
and 988 Suicide & Crisis Lifeline verified with the US helpline connector. No other
local number is included. Help is public and independent of sign-in, report/block
choices and switches. Support hours are not promised; founder confirmation of the
incident lead, reviewer roster, coverage and escalation process remains a release gate.

The console can restrict/lift one account and store versioned venue/event/Go
shutdowns. Config keeps Go and new-person Go disabled; clearing a console shutdown
cannot enable a config-disabled feature. Venue/event enforcement belongs to M4/M6,
as explicitly requested. Introductions/acceptance/outbox block races belong to M3;
chat/delivery/plan-confirmation races belong to M4. No placeholder handlers were built.

M2 commands retain a failed request's idempotency key in component memory until
acknowledgement. A browser test drops the first successful report response and proves
retry creates one report. Narratives are never persisted to browser storage. Reloading
the page loses that pending key; members can check their case list before resubmitting.
G08's broader M1 retry/refresh work and G09's upload compensation remain in the backlog.
Staff media reads now retain the role lock while fetching bytes because the shared
revocation boundary changed; unrelated media-write behavior is unchanged.

## M2 review corrections and conditional merge approval (DEC-039)

2026-10-21, Spec P20/P22, I-04/I-11/I-12. The founder approved merging PR #5
with a merge commit after clean help links, directional block ownership, client
version shutdown and the D9 backlog entry pass full checks and CI. Main CI must
then pass before branching M3. This supersedes the earlier M2 merge stop only;
the new M3 PR must remain unmerged.

988 links/source use the exact query-free canonical values requested. Every help
href/source is tested for query/tracking leakage. Migration 0009 preserves earlier
unordered blocks in `app.legacy_pair_denials`: their initiator was not stored, so
assigning one would fabricate provenance. Those denials remain bilateral and have
no runtime removal privilege. New `app.blocks` rows require `blocker_id`, one row
per direction and a pair lookup index. No block-list or removal API/UI is added;
future removal must authorize the blocker and cannot erase the opposite direction.
The migration is tested on a disposable real Postgres database upgraded from 0008.

CLIENT_VERSION shutdowns use a bounded release identifier. The HTTP gate checks
both the supplied version and the server's configured web release, with no cached
permit. Authentication, registration needed for reporting, own member bootstrap,
report/block/appeal/status routes and public help remain available. Other APIs are
refused with HTTP 426. A claimed version is release metadata, not authentication;
identity/object authorization still applies. The current build cannot bypass its
own shutdown by changing a header. Database failure denies ordinary activity.

D9 enforcement belongs to M5: 24 calendar months after closure, annual review,
shorter retention where unneeded and scoped legal holds. No retention completion
is claimed in M2. Migrations 0001–0008 and the source architecture remain unchanged.

## M2 merge and M3 allocation scope (DEC-040)

2026-10-22, Spec P5/P6/P10/P13/P15/P16. The founder's conditional M2 merge was
completed after 67 local tests and both PR/push CI runs passed. PR #5 merged with
merge commit `5711fe60dfdec9e9ffa6a2f50b2ea38dea2ecb0f`; main CI run 39723068853
passed before `codex/m3-explore-engine` was created. M3 must be reviewed in one PR
and remain unmerged. M4 is not authorized by this task.

The pilot uses exhaustive general-graph retrieval for at most 200 review members.
Larger snapshots fail explicitly instead of silently excluding people. The worker
prepares one weekly review at 14:00 America/New_York on Monday; human approval is
required before outbox delivery. Unserved reasons retain the original generation
snapshot. An explicit operator-selected cohort, concierge addition or removal marks
the whole batch as operator policy with unknown propensity. Unedited full-cohort
allocation logs the exact conditional mixture probability at each step, never a
marginal inclusion probability or a probability of attraction.

Waiting priority uses the longer wait of the two endpoints, bucketed weekly.
Travel uses public area/venue centroids, configurable mode speeds and a detour
factor; it is an estimate, not routing. No member coordinates are accepted. The
pure heuristic supports strong weight 2 and soft weight 1; M1's explicit settings
currently supply only strong inputs. Interests are self-description and are not
silently converted into soft preferences. Unknown descriptions contribute to neither
numerator nor denominator. No heuristic value is sent to a member or shown in ops.
The exact small-graph benchmark optimizes cardinality, then heuristic sum; it does
not establish fairness or predict attraction. The fixed 20-case run matched exact
cardinality in 14 cases and trailed by one edge in six.

## M3 capacity, grants and private decisions (DEC-041)

2026-10-22, Spec P5/P6/P13/P16, I-04/I-05/I-06/I-07/I-08/I-09/I-20. Reservations
hold a slot and pending weekly allowance for both members atomically. The pilot
reservation lease is 24 hours; proposed introductions last 48 hours. Delivery
creates both profile grants and consumes weekly delivered allowance. Passing frees
capacity but never refunds a delivered exposure. Week rollover checks the new
week's allowance before delivery. Lowering a personal cap applies prospectively;
existing held introductions remain answerable. Mutual acceptance keeps the held
slots until close, block, restriction or exit.

Every gate uses `isDenied` under `app.lock_pair`. Multi-pair operations acquire the
union of member IDs in ascending order before visiting pairs; ledgers use the same
order. A block either commits before a transition and denies it, or waits for that
transition and then revokes its resulting grants/slots. Data already disclosed
cannot be recalled. Database triggers remove grants and close held opportunities
on directional block, restriction and account invalidation. The slot-held guard
and version compare-and-swap release exactly once. Migrations 0010/0011 are new;
previous applied migrations remain unchanged.

Each member has a separate decision version. The other's first acceptance changes
neither that version nor their card DTO, preventing a response-version side channel.
Pass is neutral unavailability to the other member; expiry is EXPIRED without a
negative learning label; a closed connection has its own CLOSED presentation.
Amended 2026-11-03 by the founder (DEC-045): permanent pair history is written on
PASS, BLOCK, RESTRICTED, operator removal after review, a closed MUTUAL connection,
or expiry after delivery to both members. Profile/preference/epoch edits, pause,
Focus and withdrawn photo approval cancel pending introductions without permanent
exclusion. Undelivered reservation expiry also permits a later attempt after all
gates pass. Attempt, exposure and audit records remain separate from exclusion.
Retained mutual connections still obey the shared deny gate.
Operator views and edits require current roles and append an audit with batch ID.
Operators cannot review or curate their own introductions.

Guarded identity reads reuse the transaction that already checked the session.
Borrowing a second identity-pool slot can deadlock when all slots hold sessions;
a one-connection real-Postgres regression first reproduced the timeout, then passed
with reuse. Worker reads outside a session continue to use their own identity pool.

## M3 durable notification and runtime boundary (DEC-042)

2026-10-22, Spec P8/P20/P22. Weekly batch, delivery, maintenance and mail are real
pg-boss jobs with empty payloads. The web and worker share server-only runtime/mail
adapters. Worker construction uses app/identity pools and a separate queue login,
without constructing operator/safety pools or using the case key. Local processes
still load the shared ignored `.env`; isolated production process secrets remain
M7 work. Serving never reads safety narratives.
Release shutdown gates batch, delivery and mail; maintenance continues to expire
authority. Report/help paths retain their independent M2 access.

Product mail is generic and rechecks the pair under locks immediately before SMTP.
A durable SENDING claim precedes external I/O. Only definitely-unsent failures
retry, with configured delay/budget. Ambiguous SMTP, process loss or uncertain
commit becomes UNCERTAIN for manual verification, without automatic resend.
This deliberately differs from the accepted M1 duplicate magic-link limitation.
Already-accepted SMTP cannot be recalled; holding the pair lock orders a concurrent
block after an in-flight authorized send. There is no exactly-once SMTP claim.
An opted-in member may receive one unanswered-introduction reminder; no opt-in
means no reminder. Failed rows do not prevent other outbox rows from progressing.

## M3 experience and remaining release gates (DEC-043)

2026-10-22, Spec P4/P6/P17/P22. `/explore` lists a finite set of introduction links;
each opportunity has one full-page profile with approved photos, name/age,
intention, interests and one prompt. Private Accept/Pass, truthful empty text,
capacity settings, opt-in reminders, mutual connection and closure are working.
Concern/help links survive unavailable or closed cards using the member's existing
opportunity context. No chat, plan, swipe stack, comparison screen or score is added.

M3 provides a public-venue read model and an explicit local-only synthetic fixture
command. It does not approve real meeting places; venue review and venue shutdown
enforcement belong to M4, as already agreed. M5 retains erasure/restore, D9 retention
and legal holds. Production enrollment remains disabled. In-memory command keys
survive an ambiguous response while a page remains open; reload recovery and the
remaining M1 upload/retry issues remain in the backlog. Live release still needs
the founder's approved venue inventory, staffed safety coverage, privacy/retention
review and the later milestone gates.

## Founder profile preview and navigation copy (DEC-044)

2026-10-22, Spec P4/P20, I-11. The profile preview uses the same typed intention
and structure labels as the profile editor, for example "A long-term relationship
· Monogamous". The member navigation label is "My reports". Stored values and
report routing are unchanged. This founder-requested copy follow-up is included
in M3 PR #6 because M2 PR #5 had already merged; PR #6 remains unmerged.

## Pair exclusion follows closure, not reservation (DEC-045)

2026-11-03, Spec P5/P10, I-05. The founder corrected DEC-041's overly broad
reservation-time exclusion. Migration 0012 removes insertion-time history and
replaces the lifetime pair uniqueness constraint with one live opportunity per
pair. `opportunities` retains each attempt; append-only `opportunity_closures`
records the prior state, reason and delivery status. Only the approved permanent
closure reasons enter `pair_history`. Block records still prevent re-entry even
when no opportunity existed. Delivery means the atomic publication of both cards
and both profile grants, independently of optional email transport.

Applied migrations 0010/0011 remain unchanged. The forward repair preserves
existing passes, blocks, restrictions, delivered expiries and closed mutual
connections, while removing premature reservation history. The old CANCELLED
state did not distinguish operator removal from system invalidation; those
synthetic pre-release records remain marked LEGACY_CANCELLED in the audit ledger,
without inventing a permanent refusal. New operator removals have an explicit
OPERATOR_REMOVED reason. No exposure, decision or original opportunity is erased.
An already-closed attempt cannot revoke a later attempt's grants or release its
capacity. Current state, denial, weekly budget and live-pair checks still apply.

CI's expanded historical fixtures exposed a full-batch performance defect: the
initial candidate query included every paused account and then evaluated all of
their pairs. Scheduled retrieval now selects active Explore accounts only, before
the unchanged authoritative locked pair gates. This bounds candidate work to the
current cohort; it does not cache eligibility or weaken any reservation gate.

## M4 connection authority and consent (DEC-046)

2026-11-03, Spec P5/P6/P18, I-04/I-06/I-08/I-09/I-11. The founder authorized M4
after the corrected M3 merge and green main CI. PR #6 merged at `010a80b`; main
run 41772404412 passed before this branch. M4 remains unmerged for review.

Chat uses encrypted text and polling, with a durable delivery sweep and no read
receipts, typing indicators or message-content learning. Send, delivery and every
plan read/transition recheck `isDenied` under `app.lock_pair`. Existing connection
access has an explicit purpose in the same deny function: paused members must
have selected the existing "Keep existing chats while paused" setting; discovery
still denies every paused member. Focus keeps existing connections. Temporary
unavailability reveals no counterpart details and still allows private closure.
Closure cancels pending messages/plans and releases the inherited slot once.

Plan content has an immutable revision independent of the row's CAS version.
Each person confirms the same content revision; one confirmation never invalidates
the other person's opportunity to confirm. Changing venue/time creates a revision
and requires both confirmations again. Confirmed plan IDs, not reconfirmations of
one plan, count toward the optional Focus offer. Archiving is a private closure,
distinct from PASS; inactivity is never inferred rejection or attendance.

## Reviewed venues, private choices and stable suggestions (DEC-047)

2026-11-03, Spec P6/P18/P20, I-09/I-12/I-17/I-20. M4 extends the M3 venue read model
with the complete human-review fields. Partner contact/training and operational
complaints are encrypted in `ops`, separate from public venue details and safety
cases. Staff reads/writes require current roles and audit rows. No map vendor or
real venue is automatically approved; the old minimal synthetic fixture cannot
be suggested as a complete M4 venue.

Meeting preferences are private per connection. Protective defaults are free,
no-purchase venues with alcohol-free options, no required accessibility features
unless selected, and no alcohol-primary venue without both explicit choices and
both ages at least 21. The member can edit these choices; edits invalidate future
plans for renewed bilateral consent. A venue review must cover the whole meeting.

Candidates pass both people's availability, access, budget, activity, hours and
travel gates, then rank by the specified maximum-travel plus imbalance formula.
Store the ordered choices for a time/preference snapshot; area edits do not
silently rerank or refill it. Every use revalidates current eligibility. Explicit
"Refresh reviewed places" requests a new snapshot. Empty supply remains empty.
Neither member sees the other's origin, travel score or private preferences.

Catalog reads hold shared advisory lock (40,1); operator edits and venue switches
hold it exclusively before writing. Catalog revocation locks plans in ID order
and never takes member locks, preserving member -> catalog -> plan ordering.
Venue edits/shutdowns invalidate future proposed and confirmed plans. Review
expiry is also checked at reads/confirmation and in the durable maintenance job.
Re-enabling a place never silently restores a plan or its old approvals.

## Meeting time, sharing and release boundaries (DEC-048)

2026-11-03, Spec P6/P18/P22. The pilot uses New York time for member scheduling;
venue hours retain their own IANA timezone. Ambiguous or nonexistent local times
are rejected. All occupied civil minutes, including midnight and DST boundaries,
must fit permitted hours. The optional default duration is 30 minutes, with a
5–120 minute pilot range in config; this is not a shared two-hour availability gate.

Only a currently confirmed plan can produce a calendar file or be shared. The
calendar contains the venue/time, with escaped and folded text. Share uses the
browser's share sheet or copy fallback and only the venue, time and the sharing
member's first name. The three arrival/late/leaving messages are explicit member
actions. There is no contact import, automatic safety alert, live ETA or tracking.

M5 retains D9/D11/D12 retention, scoped legal holds and deletion/restore. M7 retains
production process-secret isolation, manual accessibility review and generic
opted-in plan reminder delivery. Real venue approval, staffed safety coverage and
launch privacy review are founder release questions. REA remains uninstalled;
algorithm research cards remain unimplemented and need separate explicit approval.

## Development environment and continuity (DEC-049)

2026-11-03, founder setup-audit request; engineering workflow and Spec P22/P23
release boundaries. Resumed 2026-11-11 after the explicitly approved M4 merge.
Use `E:\Buisness\Dating_App` as this PC's authoritative checkout and preserve
existing chats/files. Change the sidebar primary folder only through supported
app controls; do not edit internal app databases or rewrite historical chat state.
The settings dialog recovered after a slow load; the primary folder was saved
through the app and verified by its project-list tool as the actual Git repository.

Keep the verified GPT-6 Astra/Extra High setting and record repository defaults.
Use Node 24.19.0, Corepack 0.35.0 and pnpm 12.11.2, frozen installs, an early
toolchain check and sequential verification. Do not alter the machine-wide PATH
or the app's bundled pnpm fallback. Separate worktrees isolate concurrent edits.

The founder authorized main protections: PR required, the existing `verify`,
`windows`, `dev-services` GitHub Actions checks required, force-push/deletion
blocked, merge commits retained, no bypass list. Require zero additional reviews
so the sole maintainer is not locked out; explicit founder merge approval remains
a separate workflow obligation. Public visibility is unchanged. The prepared
ruleset is not yet active: the browser needs owner sign-in and the connector has
no administration capability. See `docs/DEVELOPMENT_SETUP.md` for exact UI steps.

Recommend workspace access with automatic review after fixing the project root.
Explain network/process/cache tradeoffs and verify under that mode before claiming
it sufficient. Current Full access/never-approve settings remain unchanged during
this audit. No approval is inferred for M5, deployment, live users or
research build cards. Healthy development checks are not launch readiness.

## DEC-050 — Separate security hardening and privacy-limited monitoring

Date: 2026-11-11. Spec P22, I-12/I-17/I-19. Founder authorization: the seven-part
hardening request after approving M4 PR #8. DEC-049 is reserved for the separate
development-setup PR #10; this branch starts from merged M4, not that setup branch.

Use per-request CSP nonces in Next Proxy, forwarded to the renderer and returned
in response headers. Static `next.config.ts` headers cannot create request-bound
nonces, so it retains static protections/HSTS while Proxy sets CSP. Render the
root dynamically and disable HTML caching; this trades static-page caching for a
correct nonce boundary. No unsafe-inline scripts; style attributes remain allowed
for existing React UI and unsafe-eval is development-only. This follows
[Next's nonce guidance](https://nextjs.org/docs/app/guides/content-security-policy).

Reject nonlocal configuration with missing/example/short passwords or malformed,
low-diversity/reused 256-bit keys. Apply at wrapper, direct Next and worker startup.
Require implicit SMTP TLS or mandatory STARTTLS with certificate verification,
using the shared mail adapter and preserving timeout/retry semantics. Plaintext is
loopback local-only, including the test server: browser tests now use APP_MODE=local
with the existing isolated TEST database URLs/bucket, not a nonlocal TLS exception.
This does not remove the existing local enrollment gate or authorize production.

Nonlocal database URLs support only the `sslmode` query option: other query
parameters can override credentials/authority in PostgreSQL's parser after a URL
userinfo check. Reject them rather than validate a different connection from the
one used. Malformed monitor origins also receive a generic parse error because
native URL errors retain their input. Both review findings have regression tests.

Add pinned/checksummed full-history gitleaks with a removed-secret regression,
production dependency audit and weekly reviewed Dependabot PRs. Four historical
architecture-test hash literals are narrowly excepted by path AND line; no real
secret was found, no broad allowlist or history rewrite was performed.

Operational telemetry accepts no free-form error/request payload. Fixed events,
random request IDs and timestamps support local web/worker/uptime observation;
queue error persistence is sanitized before pg-boss sees it. External alert routing,
provider, retention and ownership require a founder decision. No SDK/account is
added. Framework stderr and hosting logs remain explicitly open, not implicitly
certified by the safe telemetry API. See the monitoring runbook and checklist.

The 49 checklist items use the founder's exact list; absent features are marked
not applicable. Open operational controls identify owners and remain launch gates.
No milestone, matching card, privacy policy or repository visibility is changed.

## DEC-051 — Authenticated backups and quarantine-only fresh restore

Date: 2026-11-11. Spec P22, I-12/I-18. The founder requests a backup/restore tool
and a real fresh-database proof without starting M5.

Encrypt the entire PostgreSQL custom dump with a separate random AES-256-GCM key.
Authenticate before any restore SQL or database creation. Keep plaintext only in
memory with a 256 MiB compressed pilot bound, refuse archive overwrite, validate
the six privilege groups, and restore only to a new generated database. Preserve
grants and migration ledger; never drop/clean an existing database, promote it or
start a worker. A failed restore may leave a new quarantined database for review.

Real PostgreSQL tests recover synthetic encrypted content, check ledger/no-op
migration behavior and safety-role isolation, and reject wrong-key/tamper before
creation. Archives exclude media, application keys and cluster login credentials.
The runbook names their separate recovery obligations and the migration-owner
default-privilege check. Windows directory ACLs need operator verification.

M5 still owns deletion tombstones/replay before serving, retention/legal holds and
backup expiry; the tool does not complete I-18. Scheduling, off-host storage,
RPO/RTO, key custody, media recovery and release approval remain human operations
decisions. No restored database may serve real users at this milestone.

## Restore the pinned Windows PostGIS download (DEC-052)

2026-11-16, development reproducibility; Spec P22/P23 release boundaries. The
founder approved merging setup PR #10, then updating PR #11 only after main CI
passes. PR #10 merged at `176207ad0c49f88d384f9570dcd47a5ecfba28a0`. Main run
43819695236 passed `verify` and `dev-services`, but Windows setup failed before
tests because the pinned PostGIS URL returned HTTP 404.

The official OSGeo directory moved that same 3.6.2 archive into its `archive/`
subdirectory. Correct only the manifest URL; retain the version, SHA-256,
extraction path and checksum enforcement. No new dependency version, fallback
mirror, bypass or product change is introduced. The repair PR records fresh
download/checksum evidence and CI; main remains red until a separately approved
repair merge passes its main run. Do not update or merge PR #11 before that gate.

## DEC-053 — Approved integration and monitoring direction

Date: 2026-11-16. Spec P22/P23; founder's explicit merge instructions.
PR #12 merged at `7f15c33`; main CI 43824003084 passed all three jobs.
The founder approved resolving PR #11's workflow conflict by retaining the pinned
Node/Corepack/pnpm setup, full-history secret scan, production dependency audit,
PostgreSQL 16 backup client and every existing quality gate. Merge #11 only after
all six checks pass; then update and merge the docs/design-only PR #9 after green
CI. Start M5 from green updated main, publish a separate PR, and do not merge M5.

Monitoring vendor selection is deferred until hosting is chosen. Plan self-hosted
Uptime Kuma on founder-controlled infrastructure; no Sentry or vendor SDK.
Independent probing, notification destination, on-call owner and retention remain
release decisions. This direction authorizes documentation, not a deployment.

## DEC-054 — Establish the block race's transaction order

Date: 2026-11-16. Spec P20/P22, I-04. The founder explicitly approved this focused
test repair after one Windows check at `b37a08d` failed while the other five checks
passed. The existing fixture waited for any queued pair-lock request; that did not
prove that the block owned the locks before the competing read began.

Use a temporary, synthetic-member-scoped test trigger to pause the real block
command after it acquires both member locks. PostgreSQL blocking-process evidence
must then prove the profile read waits behind that exact block transaction before
the gate is released. Keep the denial assertion and check another read after block
completion. Remove the temporary trigger/function in cleanup. No runtime policy,
CI step or security assertion is weakened. Fresh CI must prove the revised fixture;
a passing rerun of the old fixture alone would not resolve the ordering gap.

## DEC-055 — Private, optional meeting feedback and outcomes

2026-11-16. Spec P13/P17, I-10/I-11/I-12. M5 asks once at 10:00 in the
confirmed venue's civil timezone on the morning after the planned start. A future
plan invalidated before that start loses its prompt; closing a connection after
the start preserves the member's own optional meeting record. No email nag or
automatic mutual-Yes disclosure is added. Explicitly reviewing prior meetings is
a member choice, not a repeated prompt. Invitations use the existing chat send
and delivery guards; answers and chips never enter a message. A voluntary
off-platform second-meeting report counts only when both members report it.

Matching answers, integrity review and safety reports stay separate. Feedback
contains no free text. The optional chip step offers at most two P17 choices.
Success exit and each 30/90-day consent commit atomically with the account change;
missing or withdrawn follow-ups remain unknown. Follow-ups are available in-app
once due; no new external transport or re-engagement campaign is introduced.

## DEC-056 — Fixed cohorts, honest completeness and reviewed gates

2026-11-16. Spec P23/P26. Operators freeze disjoint cohorts of active,
discovery-seeking, unrestricted members before observation. Configuration and the
denominator are frozen with the cohort. Erasure removes member linkage and
recomputes snapshots without shrinking that denominator. The primary observed
rate counts distinct members with both-reported attendance and both private Yes
answers for a meeting in the 28-day window. Attendance disagreement is
contradictory; different preferences are not a contradiction. Off-platform second
meetings are a lower-bound self-report, not verified attendance.

Publish numerator, denominator, observation window and completeness. System
observations and single-person measurements explicitly identify what "one"
means. Suppress an entire metric group if its denominator or any nonzero
component/complement is smaller than the configured cell minimum. Operators
cannot retrieve raw answers through the metrics API. Privacy-sensitive operations
counts receive the same suppression; exact case work remains in the audited
safety console. These controls do not establish differential privacy.

Attention measurement is separately opt-in, counts active seconds only, and never
reads event contents. It excludes hidden, unfocused and idle browser time. The
display is median/p90 minutes per member meeting-participation, with measured
members, eligible members, total minutes and participation denominator. It is
incomplete voluntary client measurement, not surveillance or a causal estimate.
Expired raw-time windows and consent beginning after cohort enrollment produce
unknown attention, never zero cost. The primary outcome includes response
sensitivity bounds: unresolved members may contribute zero or one positive;
these are bounds, not an imputed estimate.

Numerical gates use configured thresholds and mature observation windows.
Consent/privacy, operations and experience also need an administrator's encrypted,
audited evidence review; it expires after the configured 30 days. Missing/expired
evidence fails closed. No review changes live enrollment or Go flags. Go's
incremental-value gate remains unevaluated and failing until separately authorized
work supplies evidence. No learned matching card or M6 feature is included.

## DEC-057 — Erasure barriers, independent journal and restore quarantine

2026-11-16. Spec P22, I-18/I-19. Requesting deletion disables the account,
revokes sessions and creates the job in the policy transaction. A private
HttpOnly receipt capability lasts through the configured erasure and backup
window. The receipt reports dates/status only; its standard safety-retention
notice never confirms whether the member is involved in a case.

All runtime transactions take a shared privacy barrier; erasure, exports and
metric refresh take an exclusive barrier. Nested transactions reuse the outer
lease to avoid reacquiring behind a queued writer. Erasure first durably records
an encrypted independent tombstone, then purges private media versions and all
registered/on-disk learning exports before committing primary-store deletion.
Failed external cleanup keeps the job pending; account access stays disabled.
Encrypted batch summaries are scrubbed and affected feasible-set payloads removed.
Exports are invalidated across the pilot. Erasure removes the deleted member's
command receipts and moderation caches; other members' minimal opaque result-ID
receipts remain within their TTL so retries cannot duplicate unrelated messages.
Receipt payloads contain no partner profile, feedback or chat content.

Necessary opaque pair-denial keys follow DEC-007: retain while either identity
exists, then until supported backup risk has expired. Account identifiers cannot
be reused. Safety evidence stays isolated under D9, not copied into the learning
or serving boundary. No CDN/search/model/vendor-data adapter exists; private
media is no-store and a configured CDN without a purge implementation fails.

Backup format v2 authenticates its creation time and refuses restores older than
the configured 30-day expiry. It excludes database readiness attestation data.
A restored database therefore refuses member API work and worker startup. The
operator must freeze the source, independently verify the current journal digest,
replay every tombstone into a fresh restore, and verify the digest again before
attesting that specific database name/OID. A backup cannot attest itself. Static
public help/liveness is not member-data serving. Traffic promotion still requires
founder approval. This is a bounded single-database pilot workflow, not a claim of
distributed failover or independently managed off-host disaster recovery.

## DEC-058 — Retention authority and human review

2026-11-16. Spec P22 D4–D15, I-12/I-18/I-20. The worker gets narrow maintenance
functions, never direct safety-table reads or arbitrary deletion grants. Runtime
histories remain append-only. The migration owner can delete inside reviewed
retention functions; a user-set session flag cannot bypass the history trigger.

D5/D8 learning and feedback rows expire; D11/D12 closed communication/planning
payloads, expired authentication artifacts and D13 counters have separate cutoffs.
D9 reports, integrity records and appeals expire after closure plus 24 calendar
months unless a finite case-specific hold applies. Holds need encrypted rationale,
an explicit end and a review date within 12 months. Every hold view/change is
audited and staff revocation is rechecked. Inactive state and audit minimization
are review queues rather than silently treating inactivity as consent to erase.
Raw GPS, appearance embeddings, demographic research, contact imports and vendor
evidence remain uncollected; there is no pretend retention job for absent data.

Local encrypted journals/exports and backup-directory cleanup are implemented.
Journal tombstones are retained until the operations owner verifies all covered
copies have expired; no automatic pruning assumes unknown external copies are
gone. Hosting, off-host journal/backup custody, key recovery, RPO/RTO, media
recovery, log retention and staffed review owners remain launch decisions.
Windows Device Guard still blocks local PostgreSQL. Do not evade that policy;
record local non-database checks separately from real PostgreSQL CI evidence.

## DEC-059 — Enforced deletion and minimal safety continuity (updates DEC-007)

2026-11-18. Founder-approved separate security correction; Spec P20/P22,
I-12/I-18/I-19/I-20. Migration 0017 preserves only `email_lookup` (the existing
HMAC-SHA256 lookup) and `expires_at` in `safety.rejoin_denials`. No member ID,
email ciphertext, case reference, reason or narrative is added. Active restriction
at deletion request creates the record; erasure also checks enforcement to cover
pending requests and replay. Expiry is the original request plus
`retention.D9_SAFETY_AFTER_CLOSURE_MONTHS` in UTC calendar months (24). Retries and
denied signup attempts cannot renew it. Expired rows stop denying immediately and
are physically removed by retention. Case legal holds do not extend this record.
Unenforced or already-lifted accounts get no new denial. Different email addresses
remain outside this mechanism; do not infer identities from photos or contacts.

Identity authentication receives only a boolean definer function. Request and
consumption both check it; database identity inserts/email-key updates also guard
against bypass, serialized with erasure. The existing generic signup/link errors
remain unchanged. A denied request creates no email-keyed rate counter or mail
payload outside safety. Keep the lookup key stable for the lifetime of retained
keys; a future key-rotation design needs dual-key lookup or a reviewed migration.

Erasure removes moderation receipts only for the departing actor or their photos.
Unrelated retries survive. Operator audit rows made by the departing staff member
remain, with optional subject linkage cleared; actor ID, action, timestamp and
opaque event/request IDs remain under the existing audit review. No identity
payload is retained. Case-access audit remains within its existing D9 boundary.
Only the erasure owner can perform this exact unlinking; runtime audit writes
remain append-only and unrelated fields cannot be rewritten.

An old database backup cannot establish the latest enforcement state. Restore
release therefore also requires a frozen, independently recovered current safety
database via operator-only `SAFETY_RESTORE_SOURCE_DATABASE_URL`. Its minimal denial
set is copied directly into the target safety schema, with original expiries,
and checked for change before readiness. It is never put in the ordinary deletion
journal or learning snapshots. Missing current safety state keeps recovery closed;
off-host custody remains a hosting/operations decision, not permission to weaken
recovery. This adds no vendor, biometric collection, M6 work or deployment approval.

## DEC-060 — Session capacity and test isolation

2026-12-17. Spec P17/P22, I-09/I-10/I-11/I-12/I-18/I-19 and REQ-025.
The #17 trace showed both the feedback and attention reads pending after
reload. Web requests held session connections while waiting for independently
committed rate charges from the same pool. Reserve three identity connections
for session guards and two for ordinary identity work. This keeps the five
connection limit, the existing roles and the revocation lock. A failed request
must still consume its rate budget. A failed feedback read ends the loading
state and leaves the error visible.

Browser files share one server, venue catalogue and review queues. Run them
with one worker, use the rendered home page for startup readiness and check
the completed plan and document title before accessibility scans. Preserve
the live polling, deadlines and zero retries. Restore tests wait for PostgreSQL
to observe disconnects before dropping only the named fixture databases.
Production backup, restore and erasure semantics stay unchanged.

## DEC-061 — Complete the profile safety fixture

2027-01-01 · Spec P4, P20 · I-03, I-11

The [failed #17 run](https://github.com/abinabrahamColorado/Dating_App/actions/runs/50205508115/job/154836901943)
showed an active synthetic profile with no preference revision. The dashboard
correctly redirected to onboarding. Seed one revision through the account store
before activation. Assert its presence, the preview and the dashboard URL before
checking the safety link. Keep production onboarding and all existing assertions,
timeouts and retry settings unchanged.

## DEC-062 — Scope of the M7 review

2027-01-01 · Spec P20–23, P29, P31 · I-04, I-13, I-14, I-17, I-19

The founder requested M7 on a separate branch while expressly deferring M6.
Keep the original milestone numbers and leave Go, events and push unavailable.
Exercise real negative requests, unchanged Ghost policy and absent subscriptions.
Do not substitute those results for live token, epoch, event-end, push timing,
restart, lease or staffing tests. Require those before any future activation.
Use synthetic identities on loopback only. M7 is for review, with no authority
to merge, enroll, deploy or start research cards.

## DEC-063 — Actor budgets across devices

2027-01-01 · Spec P9, P20–22 · I-04, I-11, I-17, I-19

Short rate windows alone allow prolonged enumeration. Charge one bounded
operation against both the existing per-minute rate and a fixed hourly
query window before object access, even for misses. Migration 0018 extends the
same identity counters. It stores no new identifiers. Keep the existing
retention and deletion paths. The actor key is independent of session, IP,
target and device. Unknown or repeated selectors fail closed.

Use the proposed `pilot.QUERIES_PER_HOUR` limits for Explore including member
photos, connection and venue work, feedback, and profile or filter edits.
Two active chat tabs can keep polling with room for manual actions. Review
limits and accessibility impact under realistic load before enrollment.
Safety access, session revocation, outcomes and deletion do not spend this
hourly allowance. Distributed accounts and bursts across window boundaries
remain risks. No fingerprinting, location collection or tracking is added.

## DEC-064 — Verify outputs and minimize diagnostics

2027-01-01 · Spec P13, P21–22 · I-12, I-15, I-17, I-18

Keep DEC-005. Recovery archives contain authorized encrypted data. Pseudonymous
joins and event times in the four approved learning projections remain sensitive.
Scan synthetic markers in actual logs, worker spans and job output, outboxes,
encrypted files, opened projections and restored rows under quarantine. Also
test the detector with deliberate positives. These checks cannot certify
arbitrary future inputs, infrastructure or processors.

Require UUIDs on operator batch seeds to keep free text out of exports.
Scheduled seeds are server-controlled. Prior rows are unchanged and require
review before reuse. Replace failure stacks before pg-boss can persist file
paths. Disable browser trace retention and publish only opaque test IDs
and runner status on CI failure. Never copy production data into tests.

## DEC-065 — Accessible navigation and release evidence

2027-01-01 · Spec P4, P17, P21, P23 · REQ-025, I-11

Use fixed, purpose-specific page titles without names or object IDs. Focus
the new step, invalid field or deletion receipt after changes. Preserve
action errors across polling. Readers can hide message updates without
turning off the authorization checks. Keep 44-pixel targets and test keyboard
order, obstruction, narrow screens, spacing and reduced motion. Keep the
preview out of search indexing. The [audit](testing/m7-accessibility.md)
distinguishes local evidence from required human sign-off.

## DEC-066 — Isolate synthetic release data

2027-01-01 · Spec P21–22 · I-18, I-19, I-20

The authorization matrix issues real sessions and exercises immutable
cohorts and staff readiness writes. Running it in a persistent database
can consume shared limits and change the next review. Use
`corepack pnpm test:e2e` to create a fresh, local PostgreSQL database for
each browser run, keeping the boundary-specific logins. Match test media
against records created in that database. Wait for disconnects and drop
only the database generated for this run. Do not force termination,
truncate the shared database or loosen any audit or immutability trigger.
