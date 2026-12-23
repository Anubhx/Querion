'use client';

import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { primaryButton } from './cta';

/** Sign-up for visitors, the dashboard for people who already have an account. */
export function StartButton({ className }: { className: string }) {
  const { isSignedIn } = useAuth();
  return (
    <Link href={isSignedIn ? '/dashboard' : '/sign-up'} className={`${primaryButton} ${className}`}>
      {isSignedIn ? 'Open dashboard' : 'Get started free'}
    </Link>
  );
}
