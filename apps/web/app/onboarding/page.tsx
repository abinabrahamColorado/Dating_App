'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { accountConfig as c } from '@meetwell/config/accounts';
import { Shell } from '../../components/shell';
import { useMember, api, ApiError, Notice, messageOf } from '../../components/client';
import { ProfileEditor, Photos } from '../../components/profile-editor';
export default function Page() {
  const { me, error: loadError, refresh } = useMember();
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const [birthError, setBirthError] = useState(false);
  const birthDate = useRef<HTMLInputElement>(null);
  const photoStep = useRef<HTMLHeadingElement>(null);
  const photos = !!me?.profile && me.preferences.length > 0;
  useEffect(() => {
    if (birthError) birthDate.current?.focus();
  }, [birthError]);
  useEffect(() => {
    if (photos) photoStep.current?.focus();
  }, [photos]);
  return (
    <Shell member>
      <section className="form-page wide">
        <p className="eyebrow">MAKE YOURSELF KNOWN</p>
        <h1>
          A little you.
          <br />
          <em>A good beginning.</em>
        </h1>
        <div id="eligibility-notice">
          <Notice error={loadError || error} />
        </div>
        {!me ? (
          !loadError && <p role="status">Loading your account…</p>
        ) : !me.registered ? (
          <>
            <p>
              First, the essentials. This pilot is for adults aged 18–30. Your birth date stays
              private; your profile will show your age.
            </p>
            <p>
              You will then add a short profile, explicit preferences and two or three photos for
              review. Optional availability can wait. Use synthetic information in this preview.
            </p>
            <form
              className="form-stack"
              onSubmit={async (event) => {
                event.preventDefault();
                setBusy(true);
                setError('');
                setBirthError(false);
                const form = new FormData(event.currentTarget);
                try {
                  await api('account/register', {
                    birthDate: form.get('birthDate'),
                    accepted: true,
                    termsVersion: c.TERMS_VERSION,
                    privacyVersion: c.PRIVACY_VERSION,
                  });
                  await refresh();
                } catch (e) {
                  setBirthError(e instanceof ApiError && e.status === 422);
                  setError(messageOf(e));
                } finally {
                  setBusy(false);
                }
              }}
            >
              <label>
                Birth date
                <input
                  ref={birthDate}
                  type="date"
                  name="birthDate"
                  required
                  autoComplete="bday"
                  aria-invalid={birthError || undefined}
                  aria-describedby={birthError ? 'eligibility-notice' : undefined}
                  onChange={() => {
                    if (birthError) {
                      setBirthError(false);
                      setError('');
                    }
                  }}
                />
              </label>
              <label className="check-row">
                <input type="checkbox" required />I acknowledge the development terms and privacy
                notice.
              </label>
              <p>
                <Link href="/terms" target="_blank">
                  Read terms (new tab)
                </Link>{' '}
                ·{' '}
                <Link href="/privacy" target="_blank">
                  Read privacy notice (new tab)
                </Link>
              </p>
              <button disabled={busy}>{busy ? 'Checking…' : 'Confirm eligibility'}</button>
            </form>
          </>
        ) : photos ? (
          <>
            <div className="progress">
              <h2 ref={photoStep} tabIndex={-1}>
                Step 6 of 6 · Your photos
              </h2>
              <progress max={6} value={6} aria-label="Profile progress" />
            </div>
            <Photos me={me} refresh={refresh} />
          </>
        ) : (
          <ProfileEditor me={me} wizard onSaved={refresh} />
        )}
      </section>
    </Shell>
  );
}
