import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import CtaStack from '@/components/CtaStack';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ, TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'CatchON TV IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://catchon-tv-iptv.com/', languages: { en: 'https://catchon-tv-iptv.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'CatchON TV IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://catchon-tv-iptv.com/hero-catchon.jpg',
  brand: { '@type': 'Brand', name: 'CatchON TV IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CatchON TV IPTV',
  url: 'https://catchon-tv-iptv.com/',
  logo: 'https://catchon-tv-iptv.com/logo-catchon.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@catchon-tv-iptv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@catchon-tv-iptv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — centred charcoal cinema layout with a big amber play mark.
          (Siblings use a split hero with a side panel; this one is centred.) */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <Image
          src="/hero-catchon.jpg"
          alt="CatchON TV IPTV — 4K sports and movies at home"
          fill
          className="kenburns object-cover opacity-30"
          priority
        />
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:py-24">
          <a
            href={TRIAL_LINK}
            aria-label="Play — start your free 24-hour trial"
            className="grad-btn pulse-glow mx-auto flex h-20 w-20 items-center justify-center rounded-full"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-9 w-9" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </a>
          <p className="mt-8 text-xs font-bold tracking-[0.3em] text-amber-400 sm:text-sm">MORE THAN 185,000+ STREAMS</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Catch every game,
            <span className="grad-text block">every show, live</span>
            <span className="mt-2 block text-[0.5em] font-semibold leading-[1.3] text-stone-300">— CatchON TV IPTV in 4K &amp; 8K</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-300">
            57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
          </p>
          <div className="mt-8">
            <CtaStack dark size="lg" buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
          </div>
          <p className="mt-4 text-sm text-stone-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-400">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
        </div>
      </section>

      {/* TONIGHT ON TV — horizontal schedule strip with its own stacked CTA */}
      <section className="border-y border-charcoal-line bg-charcoal-soft text-white" aria-label="Tonight on TV">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 lg:flex-row lg:items-center">
          <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <p className="flex items-center text-xs font-bold tracking-[0.25em] text-amber-400 sm:col-span-2 lg:col-span-1">TONIGHT ON TV</p>
            {TONIGHT.map((t) => (
              <div key={t.ch + t.time} className="border-l-2 border-amber-500/60 pl-3">
                <p className="font-display text-lg font-bold text-amber-400">{t.time} · {t.ch}</p>
                <p className="text-sm text-stone-300">{t.show}</p>
              </div>
            ))}
          </div>
          <div className="shrink-0">
            <CtaStack dark size="sm" buyLabel="BUY NOW" trialLabel="WATCH IT FREE TONIGHT" />
          </div>
        </div>
        <p className="mx-auto max-w-7xl px-4 pb-6 text-xs text-stone-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
      </section>

      {/* PRICING — first on the page (siblings put stats/marquee before pricing) */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">OUR IPTV PLANS</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold text-slate-900">Pick a plan — <span className="grad-text">every price published up front</span></h2>
        <p className="mt-2 max-w-2xl text-slate-500">Pick a plan — every Buy button opens WhatsApp for instant activation, and every card has a free trial underneath it.</p>
        <div className="mt-10"><PricingSection /></div>
      </section>

      {/* WHY US — split layout: sticky intro + image left, numbered rows right */}
      <section className="bg-[#fff7ed]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">WHY CATCHON TV IPTV</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Why CatchON TV IPTV</h2>
            <div className="mt-6 overflow-hidden rounded-2xl">
              <Image src="/hero-catchon.jpg" alt="Watching premium IPTV in 4K at home" width={1200} height={675} className="w-full object-cover" loading="lazy" />
            </div>
            <div className="mt-6">
              <CtaStack align="left" buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
            </div>
          </div>
          <ol className="space-y-0">
            {[
              ['01', 'Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
              ['02', 'True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
              ['03', 'Free remote installation', 'We install it for you remotely, free, in English — or follow the step-by-step guides for your device.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 border-b border-amber-900/10 py-6 first:pt-0 last:border-0">
                <span className="font-display text-3xl font-bold text-amber-500">{n}</span>
                <span>
                  <h3 className="text-xl font-bold text-slate-900">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CHANNELS — static grid (siblings use an animated marquee) */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">CHANNELS INCLUDED</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Every channel you actually watch</h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      {/* STATS — dark charcoal band, bare numbers (siblings use white cards) */}
      <section className="bg-charcoal text-white" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 lg:grid-cols-4">
          <Counter dark value={57000} suffix="+" label="Live channels" />
          <Counter dark value={185000} suffix="+" label="Movies & series" />
          <Counter dark value={49000} suffix="+" label="Series in the library" />
          <Counter dark value={13} suffix="" label="Devices supported" />
        </div>
      </section>

      {/* TRUST — numbered rows, not cards */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 max-w-3xl font-display text-4xl font-bold text-slate-900">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
        <p className="mt-2 max-w-2xl text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
        <ol className="mt-10">
          {[
            ['01', 'No card details needed', 'Start the free trial with no payment information.'],
            ['02', 'Written refund policy', 'The refund terms are written down on the Refund Policy page.'],
            ['03', 'WhatsApp support', 'Message us on WhatsApp for help with setup, activation or channels — including free remote installation.'],
            ['04', 'Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
          ].map(([n, t, d]) => (
            <li key={n} className="flex gap-5 border-b border-slate-200 py-5 first:pt-0 last:border-0">
              <span className="font-display text-2xl font-bold text-amber-500">{n}</span>
              <span>
                <h3 className="text-lg font-bold text-slate-900">{t}</h3>
                <p className="mt-1 text-sm text-slate-500">{d}</p>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <CtaStack buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
        </div>
      </section>

      {/* FAQ — two columns: sticky heading + CTA left, questions right */}
      <section className="bg-[#fff7ed]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">QUESTIONS, ANSWERED</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Frequently asked questions</h2>
            <p className="mt-3 text-slate-600">Still unsure? Test the real service free for 24 hours before you pay anything.</p>
            <div className="mt-6">
              <CtaStack align="left" buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
            </div>
          </div>
          <div className="space-y-4">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GUIDES — horizontal rows with thumbnails, not a card grid */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-sm font-bold tracking-[0.25em] text-[#e07b00]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-10 space-y-6">
          {featured.map((a) => (
            <article key={a.slug} className="flex flex-col gap-4 border-b border-slate-200 pb-6 last:border-0 sm:flex-row sm:gap-6">
              <Link href={`/blog/${a.slug}`} className="block shrink-0 overflow-hidden rounded-2xl">
                <Image src={a.image} alt={a.title} width={320} height={180} className="h-44 w-full object-cover sm:h-[135px] sm:w-60" loading="lazy" />
              </Link>
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-slate-900">
                  <Link href={`/blog/${a.slug}`} className="hover:text-brand-dark">{a.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{a.metaDescription}</p>
                <Link href={`/blog/${a.slug}`} className="mt-3 inline-block text-sm font-bold text-brand-dark">Read the guide →</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>
    </>
  );
}
