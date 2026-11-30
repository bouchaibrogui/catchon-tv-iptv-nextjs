'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-charcoal-line bg-charcoal/95 text-white backdrop-blur">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center rounded-full bg-white px-3 py-1.5" aria-label="CatchON TV IPTV home">
          <Image src="/logo-catchon.svg" alt="CatchON TV IPTV logo" width={190} height={43} className="h-8 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-semibold tracking-wide ${pathname === n.href ? 'text-amber-400' : 'text-stone-300 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden flex-col gap-1 sm:flex">
          <a href={BUY_LINK} className="grad-btn rounded-full px-4 py-1.5 text-center text-xs font-bold">
            BUY NOW
          </a>
          <a href={TRIAL_LINK} className="rounded-full border border-amber-400/60 px-4 py-1.5 text-center text-xs font-bold text-amber-300 hover:bg-amber-400/10">
            FREE TRIAL
          </a>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-stone-600 px-3 py-2 text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-charcoal-line px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-stone-200">
              {n.label}
            </Link>
          ))}
          <div className="mt-3 flex w-full max-w-xs flex-col gap-2">
            <a href={BUY_LINK} className="grad-btn rounded-full px-4 py-2 text-center text-sm font-bold">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="rounded-full border border-amber-400/60 px-4 py-2 text-center text-sm font-bold text-amber-300">
              FREE TRIAL
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
