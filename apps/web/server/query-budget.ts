import { accountConfig } from '@meetwell/config/accounts';
import { lifecycleConfig } from '@meetwell/config/lifecycle';
import { pilot } from '@meetwell/config/pilot';
import { StoreError } from '@meetwell/db/accounts';
import { store } from './runtime';

const perMinute = {
  explore: pilot.EXPLORE_REQUESTS_PER_MINUTE,
  connections: pilot.CONNECTION_REQUESTS_PER_MINUTE,
  lifecycle: lifecycleConfig.REQUESTS_PER_MINUTE,
  write: accountConfig.WRITE_REQUESTS_PER_MINUTE,
};

/** Spec P21. One bounded lookup, page or decision per request. Charge the
 * actor before parsing selectors, so misses and malformed probes also count. */
export async function chargeQuery(
  member: string,
  group: keyof typeof perMinute,
  route: string,
  request: Request,
) {
  if (
    !(await store().rateLimit(
      `${group}:${member}`,
      perMinute[group],
      60,
      undefined,
      pilot.QUERIES_PER_HOUR[group],
    ))
  )
    throw new StoreError('RATE_LIMITED');
  const allowed = new Set(
    route === 'GET connections/:id'
      ? ['before', 'plan']
      : route === 'GET ops/venues'
        ? ['page']
        : [],
  );
  for (const name of new URL(request.url).searchParams.keys()) {
    if (!allowed.delete(name)) throw new StoreError('INVALID_INPUT');
  }
}
