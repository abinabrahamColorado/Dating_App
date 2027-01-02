import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PageTitle } from '../components/page-title';
import './globals.css';
// Request-specific CSP nonces cannot be cached in static HTML.
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  description: 'Thoughtful local introductions, at a pace you choose.',
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PageTitle />
        {children}
      </body>
    </html>
  );
}
