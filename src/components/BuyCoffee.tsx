import type { Locale } from '../i18n'

/**
 * 「请我们喝杯咖啡」（Paul 2026-12-23）：只放网站页脚和关于页的一行文字链接，不弹窗、不放按钮图。
 * App 和视频简介里都不放。App 用的是 NativeApp，不会渲染这里。
 * 2026-12-23 收款（Stripe）已接通，付款框亲眼确认过。要临时收起链接，把 COFFEE_LIVE 改成 false。
 */
export const COFFEE_URL = 'https://buymeacoffee.com/notsofastshow'
export const COFFEE_LIVE: boolean = true

const COPY = {
  zh: {
    link: '请我们喝杯咖啡',
    lead: '网站和视频都免费看。如果哪一条帮到了你，愿意的话，可以',
    tail: '。不方便也完全没关系，来看就很好。',
  },
  en: {
    link: 'buy us a coffee',
    lead: 'The website and videos are free. If something here helped you, you can ',
    tail: '. If not, that’s completely fine. We’re glad you’re here.',
  },
} satisfies Record<Locale, unknown>

export function BuyCoffee({ locale, className = 'mt-3 max-w-[62ch]' }: { locale: Locale; className?: string }) {
  if (!COFFEE_LIVE) return null
  const c = COPY[locale]
  return (
    <p className={className} data-buy-coffee="">
      {c.lead}
      <a href={COFFEE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-[3px]">{c.link}</a>
      {c.tail}
    </p>
  )
}
