'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth, UserButton } from '@clerk/nextjs';
import { Menu, X } from 'lucide-react';
import { Mark } from './Mark';

const LINKS = [['#features', 'Features'], ['#how', 'How it works'], ['#safety', 'Safety'], ['#faq', 'FAQ']];
const link = 'rounded text-[15px] text-soft transition-colors hover:text-ink';
const pill = 'inline-flex min-h-10 items-center rounded-md bg-cobalt px-4 text-[15px] font-medium text-white transition hover:bg-cobalt-h';

export function Navbar() {
  const { isSignedIn } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <Mark className="size-5" /> Querion
        </Link>
        <div className="hidden gap-8 lg:flex">
          {LINKS.map(([href, label]) => <a key={href} href={href} className={link}>{label}</a>)}
        </div>
        <div className="hidden items-center gap-6 lg:flex">
          {isSignedIn ? (
            <>
              <Link href="/dashboard" className={pill}>Dashboard</Link>
              <UserButton />
            </>
          ) : (
            <>
              <Link href="/sign-in" className={link}>Sign in</Link>
              <Link href="/sign-up" className={pill}>Get started</Link>
            </>
          )}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="flex size-11 items-center justify-center rounded-md lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div id="menu" className="absolute inset-x-3 top-full flex flex-col card rounded-xl p-3 lg:hidden">
          {[...LINKS, isSignedIn ? ['/dashboard', 'Dashboard'] : ['/sign-in', 'Sign in']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 hover:bg-band">
              {label}
            </a>
          ))}
          {!isSignedIn && <Link href="/sign-up" className={`${pill} mt-2 justify-center`}>Get started</Link>}
        </div>
      )}
    </nav>
  );
}
