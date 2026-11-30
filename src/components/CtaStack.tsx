import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — used for EVERY call-to-action group on the site.
 * Buy always on top, Free Trial directly underneath. Never a lone button.
 */
export default function CtaStack({
  buyHref = BUY_LINK,
  trialHref = TRIAL_LINK,
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  size = 'md',
  align = 'center',
  dark = false,
}: {
  buyHref?: string;
  trialHref?: string;
  buyLabel?: string;
  trialLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  const pad = size === 'sm' ? 'px-4 py-2 text-xs' : size === 'lg' ? 'px-8 py-4 text-base' : 'px-7 py-3 text-sm';
  const wrap =
    align === 'left'
      ? 'flex w-full max-w-xs flex-col gap-2 text-left'
      : 'mx-auto flex w-full max-w-xs flex-col gap-2 text-center';
  return (
    <div className={wrap}>
      <a href={buyHref} className={`grad-btn rounded-full ${pad} font-bold`}>
        {buyLabel}
      </a>
      <a
        href={trialHref}
        className={`rounded-full border px-4 py-2.5 text-sm font-bold ${
          dark
            ? 'border-amber-400/50 text-amber-300 hover:bg-amber-400/10'
            : 'border-slate-300 bg-white text-slate-900 hover:border-brand'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
