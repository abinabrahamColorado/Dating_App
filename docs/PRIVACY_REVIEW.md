# Meetwell privacy review for counsel

**Release decision pending.** This is an engineering inventory for the
synthetic, loopback-only preview. It describes the implemented Explore service
through M7, including gaps. It confers no legal approval, permission to process
real member data or approval to deploy. No incident, privacy or retention owner
has been confirmed. See the [runbook](RUNBOOK.md) for operational controls and
the [vendor list](RUNBOOK.md#vendor-list-and-data-flows) for recipients.

The baseline is [Spec P22, pages 41–45](architecture-v0.2.pdf#page=41), with
P9, P13, P17–P21, P29 and P31 for context. [Decisions](DECISIONS.md)
DEC-002, 005–007, 013, 024–027, 036–039, 045–048 and 050–059 explain the
implementation choices. Relevant checks include I-01, I-03, I-04, I-10–12,
I-17–20 and REQ-150, 157–169 and 193 in [SPEC_TRACE](SPEC_TRACE.md).

## D1–D15 data flows

The [pilot retention configuration](../packages/config/src/pilot.ts) sets
the targets and cutoffs below. Jobs run periodically and can fail. A cutoff
does not establish successful deletion. **Erasure** means
the account deletion workflow with a 30-day active-store target and the
[exceptions below](#deletion-exceptions-and-restore). Exit and pause do not
trigger erasure. UUIDs, hashes, timing and pair links remain sensitive even
without names. No model is trained or served on any class.

| ID and class                          | Source, precision and purpose                                                                                                                                     | Destination, access and onward use                                                                                                                                                                                                                                                                                  | Retention, departure from P22 and harm                                                                                                                                                                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1 Raw GPS fix                        | No device coordinates, GPS accuracy or fix time requested.                                                                                                        | No presence service, location feed or recipient. Static public venue coordinates belong to D12.                                                                                                                                                                                                                     | No records to purge. P22's 10-second transient processing target is unused. A future fix could expose exact whereabouts.                                                                                                            |
| D2 Current coarse presence            | No live zone, cell, host check-in, event token or presence timestamp. Explore uses a chosen broad area for feasibility.                                           | Area ID, mode of travel and time budget are encrypted in the profile. Eligibility and meeting services use public centroids. No origin or presence is shown on a card.                                                                                                                                              | No live lease or Stop cleanup exists. The declared area follows D11, outside P22's 90-second presence and 24-hour session limits. It can still narrow a person's usual area.                                                        |
| D3 Location history                   | No movement history, visited-cell array, crossing log or IP-based nearby ranking.                                                                                 | No tracking history store. Users may volunteer places in text or images. Plans can associate people with public places.                                                                                                                                                                                             | No location history job. D9, D11 and D12 govern incidental content and plans. Linked facts could reconstruct past meetings.                                                                                                         |
| D4 Sexual orientation and who to meet | Member selects gender and required `whoToMeet` categories for bilateral eligibility. No separate orientation label or inference.                                  | Encrypted `app.profiles` and `app.preference_versions`. Owner sees their settings and preference history. Eligibility uses the latest revision. No raw settings on another person's card or learning export.                                                                                                        | Erasure removes versions. Historical revisions survive edits, pause and exit, beyond an active-setting-only reading. Matching itself can disclose sensitive interests or out a member.                                              |
| D5 Stated and learned attraction      | Stated age, intention, structure and smoking preferences, interests, offers and blind decisions support rules and measurement. An optional attraction chip is D8. | Encrypted settings and allocation sets. The app records pair and decision rows. Restricted learning tables and encrypted exports include exposure policy, version digest, seed, propensity, IDs, decision and timestamps. No learned preference or appearance score.                                                | Inactivity review at 90 days. Learning rows age out at 180 days or erasure. Operational batch data can remain longer. Pair and decision histories can reveal intimate choices.                                                      |
| D6 Appearance representation          | No visual embedding, face analysis, attractiveness score or verification template.                                                                                | No feature pipeline or model recipient. Member-supplied photographs follow D11.                                                                                                                                                                                                                                     | No representation to delete. The future consent and 30-day deletion provision is dormant. Images remain recognizable and can reveal sensitive traits.                                                                               |
| D7 Culture, religion and language     | No structured preference, group inference or language taxonomy. Members could volunteer these facts in prompts, chats or reports.                                 | No dedicated field or eligibility use. Visibility follows the receiving field, including a shared prompt or restricted case.                                                                                                                                                                                        | No independent D7 setting or 30-day removal path. D9 or D11 retention can apply to incidental disclosures. Risk includes outing and discrimination.                                                                                 |
| D8 Post-date feedback                 | Optional met and meet-again answers, up to two chips, second meetings, success exit and separately consented follow-ups measure outcomes.                         | Encrypted `app.matching_feedback` and owner-only responses. Restricted `learning.experience` and `learning.logistics` receive coded outcomes or attendance provenance with IDs and times. Encrypted snapshots and suppressed metrics use separate projections. No answer or mutual Yes is sent to the other person. | Erasure or 180-day cutoffs with different starting events. Exit and follow-up exceptions appear below. Linked feedback can cause embarrassment, pressure or harassment.                                                             |
| D9 Safety reports and evidence        | Reporter ID, optional subject and description, context, severity, status, appeals and separate integrity concerns support human review.                           | Separate safety role and key. Report, integrity and appeal text, context and hold reasons are encrypted. Reporter sees own case status. Audited reviewers can inspect cases. Serving receives enforcement status. Only restricted aggregate counts reach metrics.                                                   | Closed cases expire after 24 calendar months subject to annual review and finite holds. Case data can survive account deletion. A disclosure could identify reporters or expose allegations. See D9 exceptions below.               |
| D10 Identity, age and biometrics      | Email ownership, self-declared birth date, versioned acknowledgments and optional passkeys establish account access and age eligibility.                          | `identity` holds encrypted email and date, keyed lookup, consents, public credentials and session artifacts. Mailpit receives address and link. The app derives age for eligibility and authorized display. No government ID, biometric template or external verification result.                                   | Identity rows remain until erasure, including after exit. D13 governs short-lived artifacts. P22's 24-hour raw vendor evidence target is untested and unused. Breach can connect a legal identity or credential to dating activity. |
| D11 Profile, media and chat           | Display name, prompt, interests, stated facts, availability, photos and private text enable informed decisions and coordination.                                  | Encrypted profile and messages. Re-encoded, metadata-stripped photos are encrypted in private MinIO. Owner, audited photo reviewers and authorized counterparts have different access. Only approved photos and selected profile facts reach granted viewers. Chat is for the connection participants.              | Profile and media persist until removal or erasure, including inactive accounts. Chat expires 90 days after closure or earlier erasure. No automatic case copy. Text, faces and image backgrounds may identify a person or place.   |
| D12 Venue and time plans              | Members choose a reviewed public venue, time and duration. Planning preferences include cost, accessibility, activities and alcohol options.                      | Private preferences and options are encrypted. Linked plan versions, venue snapshots, times and confirmations are relational data. Participants see shared availability and plans. Voluntary calendar or device sharing creates external copies.                                                                    | Plan cleanup at 90 days or erasure. Encounter IDs and exact meeting times persist under D8 for up to 180 days from start. This exceeds P22's proposed linkage window and can expose prior meetings.                                 |
| D13 Security and abuse signals        | Session, browser and token hashes, passkey challenges, rate buckets, counts, window starts and retry receipts protect access. No routine app IP log.              | `identity` holds authentication state and counters. App and safety commands have separate receipts. Operational monitoring uses fixed events and random request IDs. No romantic ranking use.                                                                                                                       | Minimized counters age out at 30 days. No raw access-log store for the proposed seven-day maximum. External log behavior remains unverified. Correlation can reveal identity and activity patterns.                                 |
| D14 Audit demographics                | No voluntary demographic research collection or inferred demographic labels.                                                                                      | No research enclave, research joins or recipient. Operational audits track staff activity. Cohort metrics use suppression.                                                                                                                                                                                          | No research records to expire. The 180-day review limit is dormant. Joining sensitive traits to outcomes would risk reidentification.                                                                                               |
| D15 Contact exclusions                | Direct in-app blocks use member IDs. No address book, uploaded contact tokens or contact ranking.                                                                 | `app.blocks` stores the ordered pair and blocker. Legacy denials and permanent pair history also prevent disclosure. No target notification or positive contact lookup.                                                                                                                                             | Keep denial records while either identity exists and through backup expiry after both erasures. No unblock endpoint. Stored direction, reason and timestamps can expose relationships.                                              |

## Departures and decisions for counsel

Treat the differences below as open review items. A protective omission in
the table does not establish readiness for that feature later.

### Purpose, disclosure and retention clocks

1. **D2, D4, D5 and D11.** Application area selection is validated at intake.
   The profile stores a declared area, optional recurring windows, transport
   and travel limit. A granted viewer gets the display name, derived age,
   intention, interests, prompt, approved photo IDs and subject ID. Shared
   availability and venue results can indirectly reveal constraints. Profile
   edits replace the current encrypted body. Preference edits preserve
   immutable `USER` revisions for future introductions. The 90-day review counts
   accounts without recent session authentication. It does not remove past
   versions, unregistered identities, rejected photos or exited profiles.
   Approve a necessity review and end date for each category.
2. **D5 operational history.** Learning exposure and decision expiry uses
   delivery and decision times. Old Explore batches are removed only when
   no opportunity in the batch holds a slot. A long-lived mutual connection
   can extend retention for other members' attempts, decisions, allocation
   sets and mail metadata. A batch purge can also remove closed connection
   data earlier than its own cutoff. Weekly exposure counts and cohort joins
   lack a rolling expiry. Approve shorter independent clocks or document why
   these records are needed. No automatic personalization reset is applicable.
3. **D8 and D12 linkage.** Encrypted matching answers and prompts follow
   `app.encounters.start_at`. Learning experience and logistics use observation
   and event time. Second-meeting reports use creation time. Each nominal
   window is 180 days. Declined, cancelled and invalidated plans use their
   update time. Other plans use the current revision's scheduled end, and
   connection closure also starts cleanup. Options use creation time.
   Superseded revisions follow their parent plan. For 180 days from the
   scheduled start, encounter rows may still contain both member IDs, plan
   and connection references, revision, exact start and time zone, even if
   cancelled. No venue name is needed to make this identifying. Review
   removing the time and plan link by the D12 deadline.
4. **D8 outcomes.** In-app follow-ups at 30 and 90 days have separate opt-ins.
   Withdrawal clears the answer. Nonresponse stays unknown. The 180-day
   cutoff runs from the due date, and success-exit rows wait for follow-up
   removal. The optional `app.members.exit_reason` has no matching expiry.
   Separately opted-in active seconds per minute expire after 30 days.
   Opting out stops recording, with prior minute rows subject to cleanup.
   Consent records and cohort membership can remain until erasure.
   Approve these clocks and review whether any retained aggregate permits
   reidentification. Suppression alone cannot guarantee anonymity.
5. **D9 evidence and access.** The `safety_reviewer` role is broader than
   case-specific assignment. Staff and case accesses are audited, but the
   application does not enforce assigned caseloads. Neither admin nor operator
   status alone grants access. A report collects volunteered evidence. There
   is no automatic preservation of reported chat, photo or plan content.
   A hold applies only to an individual report, integrity record or appeal.
   It needs a reason, finite end and review within 12 months. Overdue review
   does not shorten a hold. Open cases have no closure clock. The retention
   queue shows a bounded list of due cases and active holds. Review escalation,
   independent appeals, early deletion when no longer needed and access when
   the queue exceeds the page limit.
6. **D10 and D13.** A birth-date declaration and mailbox access do not
   establish verified identity. The server stores a passkey credential ID,
   public key, counter and transports. The authenticator receives an account
   reference. Review age-out, re-entry, passkey removal and recovery.
   Challenges expire in five minutes, sign-in links in 15 minutes and sessions
   in 14 days. Cleanup removes expired challenges, links seven days after
   expiry and sessions 30 days after expiry when no challenge refers to them.
   The 30-day counter window applies to rate records and app command receipts.
   Global and browser-based limits can survive individual erasure. Hourly and
   short-window request budgets use counters without target IDs or payloads.
   Safety command receipts clear on retention. Moderation and venue receipts
   have no general age cutoff.
7. **D11 and D12 secondary copies.** Profile text, photos and chat do not feed
   learning. Re-encoding strips metadata but cannot remove identifying visual
   content. Removed media and unreferenced objects are reconciled, with a
   24-hour grace period for orphans. A crash or ambiguous upload commit still
   requires investigation. Public venue details and entrance coordinates
   come from operators. `ops.venue_private` encrypts partner contacts,
   training and complaints separately. No dedicated expiry or partner removal
   process is defined. Keep member reports out of this record. Calendar files
   include a plan identifier, time and venue. The share sheet or clipboard
   receives the first word of the sender's display name, venue, address and
   time. The service cannot erase copies retained by recipients or devices.

### Storage, access and onward use

- **Encryption coverage.** P22 calls for TLS on all links, separated envelope
  keys and audited service identities. Development permits loopback HTTP,
  SMTP and local storage connections. Validate authenticated transport on
  every hop before hosting, including database and object storage. Selected
  fields use per-value data keys and separate identity, application, media
  and safety wrapping keys. The lifecycle key covers both encrypted exports
  and the journal. The backup key is separate. Local processes share a host
  and development configuration. Production key custody, rotation, process
  isolation, service-access auditing and recovery are unproven.
- **Queryable sensitive data.** Envelope encryption does not cover all
  sensitive columns. Database readers with the relevant grants can see
  participant identifiers, decisions, block direction, case metadata,
  enforcement, plan associations and times, attendance, learning responses,
  outcome and consent states. Protect database files, transaction logs,
  replicas and administrator access. Assess tighter grants and additional
  field protection. Private application responses use `no-store`, which
  cannot retract screenshots, downloaded calendars or delivered cards.
- **Exports and metrics.** The restricted learning role reads separate
  selection, experience and logistics tables. The maintenance worker can
  export allowlisted rows. Snapshots include stable member and encounter or
  opportunity IDs, version digests, allocation fields, categorical answers,
  chips, attendance provenance and timestamps. These are personal data.
  Report text, profile contents, venue and area, chat, birth date and
  demographic research fields are excluded. No external recipient is
  approved. Approve the purpose and notice for each reuse, access controls,
  audit and destruction before any transfer. Metrics use fixed cohorts and
  suppress small cells and complements. The worker sees linked inputs while
  calculating them. Operators get aggregate metrics. Administrators review
  encrypted readiness evidence. Review expiration affects gate validity,
  without automatically deleting that evidence.
- **Queues, logs and traces.** Empty scheduled job inputs are distinct from
  database outboxes, which contain identifiers and encrypted sign-in material.
  Application monitoring limits fields, with separate delivery counts.
  Third-party infrastructure, framework errors, database diagnostics, browser
  artifacts and mailbox retention need verification. A synthetic scan cannot
  certify an unselected host. Review minimization and expiry before enabling
  any external monitor, telemetry or additional vendor.

### Deletion exceptions and restore

- **Primary and derived data.** A deletion request disables access, revokes
  sessions and queues work. The worker removes identity, profile, preference
  revisions, affected conversations and plans, encounter and learning rows
  for both sides of the affected pair, media versions and affected batch
  payloads. It removes metric joins, preserves the fixed denominator and
  invalidates aggregate copies for recomputation. Export creation refuses
  pending erasures. Erasure and hourly retention invalidate all managed
  learning snapshots. A failed external purge leaves the request pending.
  There is no configured CDN, search index, personal server cache, model
  artifact or external deletion adapter. Mailbox copies need separate review.
- **D9 and D15 residual records.** Case-specific evidence and related audit
  survive account deletion under D9. Enforcement can remain while the member
  or applicable reports or appeals exist. Under DEC-059, an enforced deletion
  retains the existing keyed email lookup plus expiry only in
  `safety.rejoin_denials`. The period is 24 calendar months from the original
  request, independent of case closure and holds. An ordinary deletion
  creates no such denial. The lookup key needs continuity. A different address
  is outside this control. Pair denials follow DEC-007. They include opaque
  links and metadata beyond a bare yes/no decision.
- **Audit and tombstones.** Departing staff actor ID, action, request
  reference and time can remain in `ops.audit` with optional subject linkage
  cleared. A 90-day audit review count does not expire those rows. Safety
  access rows tied to cases follow case cleanup. Other access events may
  lack a cutoff. The 60-day receipt cookie lifetime does not expire the
  server-side receipt hash. Job records and independent encrypted tombstones
  include retired member IDs, media IDs, request time and receipt hash.
  Tombstone filenames expose the member UUID to directory readers. There is
  no automatic retirement. Approve minimization and a verified pruning
  process that preserves replay and prevents identifier reuse.
- **Backups.** Per DEC-005, authenticated encrypted archives contain personal
  records, queues and encrypted payloads. Only the configured backup directory
  has automated archive cleanup. Restore rejects archives older than 30 days.
  External copies, media and independent journals require separate custody.
  Tombstones are written during worker processing. A source request still
  awaiting processing may be absent from an older archive and its independent
  journal. Restore replay imports current keyed rejoin denials, without
  synchronizing all subsequent blocks, holds, session revocations or account
  changes. Require the [source freeze, reconciliation and isolated checks](RUNBOOK.md#restoring-from-backup-with-tombstones)
  before considering any traffic change.

## Evidence and outstanding approval

| Review area                          | Implementation and synthetic evidence                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Eligibility, identity and disclosure | [Account schemas](../packages/core/src/accounts.ts), [identity and settings](../packages/db/src/accounts.ts), [profile allowlist](../packages/db/src/member-access.ts), [account tests](../tests/integration/accounts.test.ts)                                                                                                                                                                         |
| Cases, denials and audit             | [Safety store](../packages/db/src/safety.ts), [legal holds](../packages/core/src/legal-hold.ts), [safety tests](../tests/integration/safety.test.ts), [enforced deletion tests](../tests/integration/erasure-enforcement.test.ts)                                                                                                                                                                      |
| Communications and outcomes          | [Plans](../packages/db/migrations/0013_connections_plans.sql), [encounters and learning](../packages/db/migrations/0014_feedback_outcomes.sql), [metric projection](../packages/db/migrations/0016_metric_projection.sql), [connection tests](../tests/integration/connections.test.ts)                                                                                                                |
| Erasure and independent artifacts    | [Cutoffs](../packages/core/src/retention.ts), [retention and export SQL](../packages/db/migrations/0015_privacy_lifecycle.sql), [current erasure SQL](../packages/db/migrations/0017_enforced_rejoin.sql), [artifact custody](../packages/runtime/src/lifecycle-artifacts.ts), [lifecycle tests](../tests/integration/lifecycle.test.ts), [restore tests](../tests/integration/backup-restore.test.ts) |

Before any enrollment, the founder must name accountable reviewers. Counsel
and privacy staff need to resolve the departures above, decide jurisdiction,
age assurance, consent and withdrawal, rights requests, evidence handling,
retention, notices, breach response and processor terms. Engineering and
operations must validate the selected infrastructure, access controls,
deletion coverage and restore drills. Record the responsible person,
decision, date, evidence and next review privately. Keep unresolved items
open in the release assessment.
