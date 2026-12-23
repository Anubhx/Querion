'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth, UserButton } from '@clerk/nextjs';
import { Menu, X } from 'lucide-react';
import { Mark } from './Mark';

const LEFT = [['#features', 'Features'], ['#how', 'How it works']];
const RIGHT = [['#try', 'Try it'], ['#safety', 'Safety'], ['#faq', 'FAQ']];
const link = 'rounded text-[14px] text-white/80 transition-colors hover:text-white';
const pill = 'inline-flex min-h-10 items-center rounded-lg bg-[#0F3BFF] px-4 text-[14px] font-semibold text-white hover:bg-[#2553FF]';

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
    <nav aria-label="Main" className="relative z-30 px-5 py-4 sm:px-8">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 font-semibold text-white">
          <Mark className="size-5" /> Querion
        </Link>
        <div className="hidden gap-7 lg:flex">
          {LEFT.map(([href, label]) => <a key={href} href={href} className={link}>{label}</a>)}
        </div>
        <div className="ml-auto hidden items-center gap-7 lg:flex">
          {RIGHT.map(([href, label]) => <a key={href} href={href} className={link}>{label}</a>)}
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
          className="ml-auto flex size-11 items-center justify-center rounded-lg text-white lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div id="menu" className="absolute inset-x-3 top-full flex flex-col rounded-xl border border-white/10 bg-[#091128] p-3 lg:hidden">
          {[...LEFT, ...RIGHT, isSignedIn ? ['/dashboard', 'Dashboard'] : ['/sign-in', 'Sign in']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-white/85 hover:bg-white/5">
              {label}
            </a>
          ))}
          {!isSignedIn && <Link href="/sign-up" className={`${pill} mt-2 justify-center`}>Get started</Link>}
        </div>
      )}
    </nav>
  );
}
