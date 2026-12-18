import { Pool } from 'pg';
import { AccountStore } from '@meetwell/db/accounts';
import { Envelope } from '@meetwell/db/encryption';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing server configuration: ${name}`);
  return value;
}
export function appOrigin() {
  return new URL(required('APP_ORIGIN')).origin;
}
/** M1 is usable only on loopback with synthetic data. Release gate is deliberately fail-closed. */
export function requireDevelopmentEnrollment() {
  const origin = new URL(appOrigin());
  if (
    !['local', 'test'].includes(process.env.APP_MODE ?? '') ||
    !['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)
  )
    throw new Error('ENROLLMENT_DISABLED');
}
function webPool(connectionString: string, max: number) {
  return new Pool({
    connectionString,
    max,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
  });
}
// A request holds its session lock while charging the rate budget. The charge
// must commit even on failure. Reserve independent capacity within the same
// five identity connections so waiters on a session cannot starve the holder.
export function webIdentityPools(connectionString: string) {
  return {
    sessionIdentity: webPool(connectionString, 3),
    identity: webPool(connectionString, 2),
  };
}
let cached: AccountStore | undefined;
export function store(): AccountStore {
  if (!cached) {
    requireDevelopmentEnrollment();
    cached = new AccountStore({
      ...webIdentityPools(required('IDENTITY_DATABASE_URL')),
      app: webPool(required('APP_DATABASE_URL'), 5),
      ops: webPool(required('OPS_DATABASE_URL'), 5),
      identityKey: required('IDENTITY_ENCRYPTION_KEY'),
      appKey: required('APP_ENCRYPTION_KEY'),
      lookupKey: required('LOOKUP_KEY'),
    });
  }
  return cached;
}
export function mediaCipher() {
  return new Envelope(required('MEDIA_ENCRYPTION_KEY'));
}
let workerCached: AccountStore | undefined;
/** Workers consume approved outbox intents; they have no operator/safety login. */
export function workerStore(): AccountStore {
  if (!workerCached) {
    requireDevelopmentEnrollment();
    const app = new Pool({ connectionString: required('APP_DATABASE_URL'), max: 5 });
    workerCached = new AccountStore({
      identity: new Pool({ connectionString: required('IDENTITY_DATABASE_URL'), max: 5 }),
      app,
      ops: app, // No ops privileges: staff methods fail closed in this process.
      identityKey: required('IDENTITY_ENCRYPTION_KEY'),
      appKey: required('APP_ENCRYPTION_KEY'),
      lookupKey: required('LOOKUP_KEY'),
    });
  }
  return workerCached;
}
