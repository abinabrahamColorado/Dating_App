# Meetwell incident and recovery runbook

**Synthetic preview only. No staffed service hours are approved.** Real enrollment,
events and Go remain closed. Use this guide for rehearsal and release review.
Only the founder can authorize deployment or a traffic change. See Spec P20–P23,
P29 and P31, [the privacy inventory](PRIVACY_REVIEW.md) and
[the requirement register](SPEC_TRACE.md) (REQ-150–157, REQ-164–168, REQ-192).

## Incident response

**Stop the affected feature immediately** for a reproducible disclosure after
revocation, a location or presence leak, or an uncontained severe incident. Do
not wait for a pattern, an experiment or a second report. Contain a credible
suspected leak while investigating.

1. **Triage.** The receiving reviewer takes ownership until an incident lead
   accepts handoff. Prioritize possible imminent harm. Keep public
   `/safety/help`, independent reporting, blocking and appeals reachable wherever
   authority can be verified. A failed database or authorization check must
   deny private work. Public help needs no sign-in or database. Never imply
   somebody is monitoring the preview for emergencies.
2. **Contain.** Use the [shutdown controls](#shutdown-controls) below. For
   suspected staff misuse, remove the affected role through an authorized
   administrator and assign an independent investigator. If controls are
   unreachable or too narrow, keep the affected service offline and stop its
   delivery workers. Preserve public help separately. Escalate lost reporting
   access immediately. There is no alternate staffed intake in this preview.
3. **Record and escalate.** In a restricted incident record, note UTC times,
   feature and release, severity, owner, scope, opaque request reference, control
   applied and verification result. Keep narratives and identifying evidence
   in the safety case only. Do not put links containing private IDs, contact
   details, coordinates, tokens, raw logs, screenshots or dumps in tickets,
   public GitHub or chat. Engage the privacy lead and counsel for scope,
   preservation, notification decisions and applicable deadlines. Use only an
   approved communication channel. Never identify a reporter or blocker.
4. **Investigate.** Compare audited actions with the incident timeline. Check
   for other affected permissions, devices, queued deliveries, exports and
   restored copies. Reproduce with isolated synthetic fixtures. If keys may be
   exposed, isolate the affected credentials and involve their custodian.
   Preserve recoverability, including the keyed signup denial lookup (DEC-059).
   Never replace secrets to make a failed decryption appear successful.
5. **Verify and decide.** Require a reviewed fix, regression evidence on the
   affected path, fresh denial checks for blocked and stale sessions, and
   working independent support. Reconcile backlog, outstanding mail and plans
   before restarting delivery. Document unresolved exposure, user support,
   timing, owners and corrective actions. Require safety and operations review
   and explicit founder authorization before restoring access. Keep controls
   in place if any check fails. Prior disclosures cannot be recalled.

### Operational signals

From the prepared synthetic checkout run `corepack pnpm monitor --once` for
web liveness. A healthy `/api/v1/health` says nothing about authorization, worker
progress, staffing or restore readiness. Check the worker heartbeat, job failures,
oldest pending deletion, overdue reviews, urgent queue age and delivery backlog.
The `operator` view at `/ops/metrics` suppresses small cells. A blank aggregate
cannot establish an empty queue. Use the authorized queue for individual work.

Consult [monitoring](operations/monitoring.md),
[authentication delivery](operations/auth-delivery.md) and
[Explore delivery](operations/explore.md). A failed acknowledgement can
duplicate a generic sign-in email. Hold uncertain introduction mail for
authorized reconciliation. Never reset it just to drain a queue.

## Safety queue staffing and handoff

| Coverage                            | Current status                                   | Required before opening                                                                                                                                     |
| ----------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Review hours and after-hours intake | **No hours staffed or published.** Preview only. | Founder must approve and publish a weekly schedule in `America/New_York`, holiday exceptions, after-hours notice, safe contact channel and escalation path. |
| Incident lead and deputy            | Unassigned                                       | Name trained primary and backup responders, confirm contacts privately and rehearse handoff and shutdown.                                                   |
| Reviewers and appeals               | Unassigned                                       | Assign named reviewers per shift and case, with an independent appeal reviewer. Check capacity against queue age and unresolved work.                       |
| Privacy, recovery and venue owners  | Unassigned                                       | Name counsel, privacy lead, key and backup custodians, recovery operator and venue lead. Verify local resources and venue checks before service.            |
| Live Go                             | No windows permitted                             | Requires separate authorization, verified continuous human coverage for each window and working revocation. Lose coverage, stop live activity immediately.  |

A proposed pilot target in [pilot settings](../packages/config/src/pilot.ts)
is acknowledgment of nonurgent reports within 24 hours. It is unverified.
An automatic receipt is separate from human acknowledgment. At each shift
start, confirm access, incoming handoff and escalation coverage. In
`/ops/safety`, refresh **Review queue**, check **Safety cases**, **Profile
integrity** and **Appeals**, and check subsequent pages. Do not rely on email
alerts. The preview has no paging service or enforced per-case assignments.

- **URGENT** indicates possible immediate harm. During staffed operation, triage
  immediately and escalate to the incident lead. **HIGH** includes threats,
  coercion or a serious ongoing concern. Review next and raise to urgent if
  warranted. **STANDARD** covers remaining concerns. Reassess severity even
  when a report lacks detail.
- Open only the assigned record. Set **In review**, save the review and
  verify the new status. Keep integrity concerns separate from reports and
  attendance. Avoid conclusions based only on counts, cancellations or
  silence. Record a neutral disposition before closure using the approved
  restricted process. The console records status and severity, with no
  general-purpose case notes or case export.
- Members can use **Something felt off** independently of feedback or blocking,
  and `/safety/cases` to check their own status or appeal. A different reviewer
  from the challenged decision maker must decide the current appeal.
- End the shift with an acknowledged handoff of outstanding case references,
  severity, age, due reviews, active restrictions and next actions in the
  restricted system. If no replacement accepts, escalate to the lead, suspend
  new affected activity and leave Go off. Never promise continuous coverage.

There is no payment processor or refund command. Record any unresolved fee
concern privately for the operations lead. Before charging, approve a
cancellation and refund policy including safety exits and service failures.
Never condition help, cancellation, deletion or relief on matching feedback.

## Shutdown controls

Use an authorized `safety_reviewer` session at `/ops/safety`. Neither
`admin` nor `operator` alone grants access. Sign in again if recent
authentication is required. Refresh before acting and after saving. On a
version conflict, reload and review the current state. Avoid blind retries.
Check **Case access audit** and confirm the expected effect with synthetic
accounts. See [safety operations](operations/safety.md) and
[connection and venue operations](operations/connections-plans.md).

For a rehearsal, a local administrator can grant a registered synthetic
reviewer access using `corepack pnpm staff:grant reviewer@synthetic.invalid safety_reviewer`.
Remove the drill role afterward with `corepack pnpm staff:revoke reviewer@synthetic.invalid safety_reviewer`.
These commands only work on the loopback development database. Check old
sessions can no longer open cases after revocation. Use a separate reviewer
for appeals. See [local reviewer setup](DEVELOPMENT_WINDOWS.md).

| Scope          | Apply                                                                                                                                                                                                                | Verify and recover                                                                                                                                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Account        | In an eligible report, **Apply precautionary restriction**. Alternatively enter an authorized reference under **Restrict a single account**, then **Check account control** and **Restrict account pending review**. | Verify new interactions stop and reporting and appeals remain. Lift only after review of the current restriction or independent appeal. Closing a case is separate.                                                                  |
| Venue          | Use the exact venue ID from `/ops/venues`. Under **Safety switches**, choose **Venue**, enter the reference and **Save shutdown**.                                                                                   | Check suggestions exclude it and affected active and future plans are invalidated. Reinspect and reapprove the venue before clearing. Require a new proposal and both confirmations.                                                 |
| Client version | Choose **Client version**, enter the exact affected release from [safety configuration](../packages/config/src/safety.ts) or the affected client, and **Save shutdown**.                                             | Verify ordinary requests fail with HTTP 426. Check public help, authentication, reporting, deletion and the receipt separately. A stopped web build cannot clear its own stop. Use a reviewed supported build and a safety reviewer. |
| Event          | Choose **Event**, enter the event UUID and **Save shutdown**.                                                                                                                                                        | Verify the stored override only. Event sessions are absent. There is no live event-end or cancellation behavior to certify.                                                                                                          |
| New-person Go  | Choose **Set new-person Go shutdown**.                                                                                                                                                                               | Verify console shutdown is on for that scope.                                                                                                                                                                                        |
| All Go         | Choose **Set all Go shutdown**.                                                                                                                                                                                      | Verify console shutdown is on for all Go. This does not shut down Explore.                                                                                                                                                           |

The Go switches store independent stops. Clearing either cannot enable a
feature disabled in configuration. Events, Go and new-person Go are disabled,
with no live sessions to revoke. A stopped running client version also guards
Explore batch, delivery and mail and connection delivery. Authentication mail
and maintenance are separate. Already authorized in-flight work may complete.
The client switch does not replace a full infrastructure stop.

After remediation and approval, use **Clear shutdown** on the matching row or
the corresponding Go control. Verify the scope and configuration again.
Never recreate revoked grants, old plans or lost consent by editing SQL.

## Deletion requests

1. Direct a signed-in synthetic member to `/settings` → **Request account
   deletion**. Require recent authentication and the explicit acknowledgment
   before **Request deletion**. Pause and exit alone do not request erasure.
   Escalate lost access or a disputed request privately to the privacy lead.
   There is no general support override or email-based receipt lookup.
2. Verify sign-out, denial of old sessions and a pending or completed status at
   `/deletion-receipt` in the same browser. **Refresh status** shows request,
   deadline and completion. The private receipt cookie lasts up to 60 days.
   Clearing it loses access. Never copy the cookie or confirm whether a
   safety record exists.
3. On the prepared synthetic service, `corepack pnpm worker` runs
   `privacy.erase` every five minutes and `privacy.retain` hourly.
   Monitor pending age against the configured 30-day active-store deadline.
   Escalate stalled work immediately, including later requests queued behind
   a repeatedly failing oldest job. A pending job is never evidence of erasure.
4. The worker records an encrypted independent tombstone before purging
   object versions and delete markers, invalidating all local learning
   snapshots and scrubbing affected batches and primary rows. On failure
   verify journal readability, original keys, storage permissions and worker
   health. Restore access to the correct stores and let the worker retry.
   Never mark the job complete by hand. Verify the completed receipt and an
   isolated deletion canary through [lifecycle checks](../tests/integration/lifecycle.test.ts).
5. Apply [the D9 rules](PRIVACY_REVIEW.md) separately. Under
   `/ops/safety/retention` a safety reviewer can record annual review, place or
   renew a justified case-specific hold with a finite UTC end and next review
   within a year and no later than that end, or release it. Review the current
   hold version and audit after saving. Recording review does not renew a hold.
   Never retain unrelated chats, plans or profiles under a blanket hold.
   Enforced email denials have their own fixed expiry.

See [privacy operations](operations/privacy-lifecycle.md) for residual
pair denials, audit, safety records and artifact custody. A completion receipt
does not remove already received email or user-shared copies.

## Restoring from backup with tombstones

Use the [backup and restore procedure](operations/backup-restore.md) for
cluster roles, key custody, archive size, permissions and recovery checks.
These steps are for an isolated, approved synthetic drill. Record UTC start
and finish, archive age, data loss interval, journal verification, canary and
role results and the decision to stay isolated. Recovery time and data loss
objectives, backup frequency and drill cadence remain unassigned.

1. **Prepare.** Use PostgreSQL 16 tools, trusted source data, a separate
   operator process and the original keys via approved secret injection.
   Supply `BACKUP_DATABASE_URL` and a separate `BACKUP_ENCRYPTION_KEY`.
   Keep keys, current safety state, media and the deletion journal recoverable
   independently. For a new drill archive in the prepared default directory,
   use a fresh name. For recovery, use the existing verified archive.

   ```powershell
   Set-Location E:\Buisness\Dating_App
   $archive = Join-Path '.local\privacy\backups' ("drill-" + [guid]::NewGuid() + ".mwbackup")
   corepack pnpm db:backup $archive
   ```

2. **Establish current state.** Stop intake of new writes during the isolated
   drill, let pending source erasures finish and freeze the source, workers and
   independent artifacts. An authorized operator should confirm the following
   returns zero on the current source. Compare the protected deletion inventory
   with the journal, including requests after the archive was made.

   ```sql
   SELECT count(*) AS incomplete
   FROM ops.deletion_jobs
   WHERE completed_at IS NULL OR journaled_at IS NULL;
   ```

   Run `corepack pnpm privacy:journal` on that trusted source and independently
   verify and retain the current digest and count. A new deletion request may
   still be waiting for its first worker pass. The old archive and a readable
   journal alone cannot prove completeness. Never initialize a replacement for
   a missing journal. If current state cannot be established, keep recovery
   offline.

3. **Restore in quarantine.** Set `RESTORE_CLUSTER_URL` for a separate cluster
   with the six reviewed group roles. Leave web and worker disconnected.

   ```powershell
   corepack pnpm db:restore $archive
   ```

   Require a fresh `meetwell_restore_` database. Reject expired, future-dated,
   unauthenticated or untrusted archives. Check schema versions and migration
   checksums, role grants, absence of readiness and denial of member work.
   Only use a compatible schema with reviewed migrations. Keep failed targets
   isolated. Never overwrite a database or restore a readiness row manually.

4. **Replay.** Point `RESTORE_DATABASE_URL` at that new target and
   `SAFETY_RESTORE_SOURCE_DATABASE_URL` at the independently verified frozen
   current safety database. Supply the original application, identity, lookup
   and lifecycle keys. Use the current independent journal and **isolated
   copies** of the corresponding private media and export stores. Verify all
   paths and credentials before proceeding. Replay deletes object versions
   and purges snapshots, even during a drill. Never target shared stores.

   ```powershell
   $digest = Read-Host 'Independently verified current journal digest'
   corepack pnpm db:release-restore $digest
   ```

   [Replay](../scripts/replay-deletions.ts) repeats erasures, checks for pending
   jobs and changed journal or safety input, copies current unexpired keyed
   rejoin denials with original expiries and attests the target database name
   and OID. A failure requires continued quarantine and investigation before
   another attempt. The command does not authorize traffic.

5. **Check before any release decision.** Recheck deleted canaries in the
   database, media versions and snapshots, retained safety denials, key
   recovery and role isolation. Reconcile changes since the archive, including
   blocks, restrictions, revoked sessions and staff grants, consent, holds,
   expired rows, switches and pending notifications. Replay does not import
   all current safety or authorization state. Keep workers off to avoid
   duplicate delivery. Keep the source frozen through any separately approved
   cutover. End a drill without routing traffic. Any unresolved discrepancy
   blocks promotion.

## Vendor list and data flows

No production processor is approved. The following inventory describes
development services and explicit handoffs. Review any new recipient,
purpose, location, access, deletion, incident terms and retention before use.

| Recipient or component                                 | What crosses the boundary                                                                                                                                                                                                     | Operation and disposal                                                                                                                                               |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local PostgreSQL/PostGIS and pg-boss                   | Separate identity, app, safety, learning and ops schemas. Public venue geography. Scheduled jobs use empty payloads and sweep durable records.                                                                                | Use scoped roles. Review queue failures without dumping outbox rows. Database backups include queues and sensitive records.                                          |
| Local MinIO through the S3 client                      | Random object ID and encrypted re-encoded photo. No public CDN.                                                                                                                                                               | Limit bucket access. Verify deletion of every version and marker. Inventory any independent media backups.                                                           |
| Local Mailpit through SMTP                             | Recipient address, generic sign-in link with secret fragment, or generic Explore update and link.                                                                                                                             | Treat mailbox access as sensitive. Mailbox copies have separate custody and are outside database erasure. No live mail or push provider.                             |
| Local filesystem and recovery operator                 | Encrypted database archive, learning snapshots and independent encrypted deletion journal.                                                                                                                                    | Separate keys and directories. Apply archive expiry, purge exports and retain tombstones through verified recovery coverage.                                         |
| Browser, device authenticator and member-selected apps | Passkey challenge and public credential response. Voluntary calendar download with plan UID, venue and time. Sharing sends the first word of the sender's display name, venue, address and time via share sheet or clipboard. | No contact upload. External recipients and synced calendars can retain copies. No automatic check-in or emergency notification.                                      |
| Member-selected help services                          | The device opens a selected call, text or external resource link from public help.                                                                                                                                            | No automatic report forwarding. Reverify jurisdiction, links and hours before publication.                                                                           |
| Local monitor and CI                                   | Health probe checks a fixed path. GitHub Actions processes code and synthetic tests only by policy.                                                                                                                           | Never upload real data or production secrets. Review test artifacts for private content. Self-hosted Uptime Kuma remains a plan, with no external alert integration. |

No real identity or biometric service, map provider, payment service, booking
integration, ad tracker, external analytics or crash-reporting SDK is part of
the member workflow. Revisit the [privacy review](PRIVACY_REVIEW.md) and
[security checklist](security/checklist.md) before any provider change.
