import type { Pool } from 'pg';
import { expect } from 'vitest';

// Pool.end() can resolve after removing clients from the pool but before
// PostgreSQL observes their disconnect. Never terminate a still-live socket.
export async function waitForDatabaseDisconnect(cluster: Pool, database: string) {
  await expect
    .poll(async () => {
      const result = await cluster.query(
        "SELECT 1 FROM pg_stat_activity WHERE datname=$1 AND backend_type='client backend'",
        [database],
      );
      return result.rowCount;
    })
    .toBe(0);
}
