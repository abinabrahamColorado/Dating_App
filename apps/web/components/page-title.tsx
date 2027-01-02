'use client';
import { usePathname } from 'next/navigation';

// WCAG 2.4.2. Use only fixed labels in tabs and browser history. Never echo
// names, case IDs, query strings, chat, meeting details or account state.
const titles: Record<string, string> = {
  '/app': 'My profile',
  '/how-it-works': 'How it works',
  '/apply': 'Apply',
  '/deletion-receipt': 'Request receipt',
  '/onboarding': 'Set up your profile',
  '/explore': 'Introductions',
  '/feedback': 'After a meeting',
  '/outcomes': 'Follow-up',
  '/privacy': 'Privacy',
  '/settings': 'Settings',
  '/signin': 'Sign in',
  '/terms': 'Terms',
  '/verify': 'Verify sign-in',
  '/safety': 'Safety',
  '/safety/help': 'Get help',
  '/safety/cases': 'My reports',
  '/safety/concern': 'Something felt off',
  '/ops': 'Review console',
  '/ops/explore': 'Review introductions',
  '/ops/metrics': 'Service measures',
  '/ops/safety': 'Safety review',
  '/ops/safety/retention': 'Retention review',
  '/ops/venues': 'Venue review',
};
function label(path: string) {
  if (path.startsWith('/connections/'))
    return path.includes('/plans/') ? 'Meeting plan' : 'Conversation';
  if (path.startsWith('/members/')) return 'Member profile';
  if (path.startsWith('/explore/')) return 'Introduction';
  if (path.startsWith('/safety/cases/')) return 'Report status';
  return titles[path];
}
export function PageTitle() {
  const path = usePathname(),
    name = label(path);
  return <title>{name ? name + ' · Meetwell' : 'Meetwell — room for a real connection'}</title>;
}
