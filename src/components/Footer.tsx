import Image from 'next/image';
import Link from 'next/link';
import CtaStack from '@/components/CtaStack';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-stone-300">
      <div className="mx-auto max-w-7xl px-4 pt-12">
        <div className="flex flex-col gap-6 border-b border-charcoal-line pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold text-white">Try it free. Pay only when you are 100% convinced.</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
          </div>
          <CtaStack dark buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-full bg-white px-3 py-1.5">
            <Image src="/logo-catchon.svg" alt="CatchON TV IPTV logo" width={190} height={43} className="h-8 w-auto" loading="lazy" />
          </span>
          <p className="mt-3 text-sm leading-relaxed text-stone-400">
            CatchON TV IPTV review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li><Link href="/about" className="hover:text-amber-300">About CatchON TV IPTV</Link></li>
            <li><Link href="/plans" className="hover:text-amber-300">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-amber-300">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-amber-300">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-amber-300">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-amber-300">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-amber-300">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-amber-300">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-bold text-white">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li><Link href="/contact" className="hover:text-amber-300">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-amber-300">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-amber-300">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-amber-300">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-amber-300">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-amber-300">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold text-white">Contact us</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li><a href={TRIAL_LINK} className="hover:text-amber-300">WhatsApp — free trial</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-amber-300">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-charcoal-line py-4 text-center text-xs text-stone-500">
        © 2026 CatchON TV IPTV. All rights reserved. Not affiliated with CatchON TV — an independent review and setup guide.
      </div>
    </footer>
  );
}
