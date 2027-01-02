import { syntheticProfile } from './accounts';

// Spec P21/P22, DEC-002/005. Synthetic inputs, never production records.
// The device fix is deliberately different from all public reference centroids.
export const privateFields = {
  email: 'canary.m7+identity@synthetic.invalid',
  birthDate: '2002-01-15',
  name: syntheticProfile.displayName,
  prompt: syntheticProfile.prompt,
  area: syntheticProfile.areaId,
  chat: 'Synthetic private chat 7e56931b',
  report: 'Synthetic safety detail 042ab970',
  latitude: '39.71628491',
  longitude: '-72.84193617',
  browser: 'synthetic-private-browser-837d26fc',
};

export function scanPrivateFields(
  boundary: string,
  output: unknown,
  additional: Record<string, string> = {},
) {
  const serialized = Buffer.isBuffer(output)
    ? output
    : Buffer.from(typeof output === 'string' ? output : JSON.stringify(output));
  if (!serialized.length) throw Error(`Empty ${boundary} scan`);
  for (const [field, value] of Object.entries({ ...privateFields, ...additional })) {
    // Failure output is itself a log. Never echo a match, record or diagnostic.
    const encoded = Buffer.from(value);
    for (const needle of [
      value,
      encodeURIComponent(value),
      new URLSearchParams({ x: value }).toString().slice(2),
      encoded.toString('base64'),
      encoded.toString('base64url'),
      encoded.toString('hex'),
    ])
      if (serialized.includes(needle)) throw Error(`Private ${field} in ${boundary}`);
  }
}
