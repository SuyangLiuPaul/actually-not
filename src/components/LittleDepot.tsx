import type { Locale } from '../i18n'

/**
 * 「小站游戏屋 / Little Depot」（Paul 2026-12-23）：同一位作者做的小游戏。
 * App Store 上架前（计划 2027-01-19 09:00 墨尔本时间）商店页打不开，所以只写「即将上线」，不写日期，不放商店按钮。
 * 上架并确认商店页能打开后：把 STORE_LIVE 改成 true，按钮就会出现。
 */
export const DEPOT_SITE = 'https://little-depot-games.netlify.app'
export const DEPOT_STORE = 'https://apps.apple.com/app/id6850002602'
const STORE_LIVE: boolean = false

const SHOTS = ['hub', 'sudoku', 'calm'] as const

const COPY = {
  zh: {
    name: '小站游戏屋',
    status: '即将上线 · iPhone / iPad',
    line: '十三个彩铅画风的动脑小游戏，每个一万关。没有倒计时，慢慢来。',
    intro: '也是我们做的，想动动脑、又不想赶时间的时候可以玩。',
    features: [
      '首页的天空跟着你那里的天气变。',
      '每天一个小动物印章，盖在日历上。',
      '每天一张小纸条，附一条冷知识；桌面也有小组件。',
    ],
    gamesLabel: '十三个游戏：',
    games: '小站装车、火柴算式、一笔画、数织填色、翻灯笼、小动物回家、连线配对、推箱子小仓库、中国象棋残局、国际象棋残局、动物数独、扫落叶、果汁分杯。',
    price: '免费，底部有一条小横幅广告，没有弹窗广告；一次买断 US$2.99 可以移除广告。支持简体、繁體和 English。',
    when: '上架后，中国大陆以外的地区都可以下载。',
    site: '看看游戏官网',
    store: 'App Store 下载',
    alts: ['小站游戏屋首页：十三个小游戏，一间小屋', '动物数独和扫落叶的游戏画面', '翻灯笼的游戏画面：没有倒计时'],
  },
  en: {
    name: 'Little Depot: Cozy Puzzles',
    status: 'Coming soon · iPhone / iPad',
    line: 'Thirteen cosy pencil-style puzzles, 10,000 levels each. No timers. Take your time.',
    intro: 'Also made by us, for when you want to think a little without being rushed.',
    features: [
      'The sky on the home screen follows your local weather.',
      'A little animal stamp for your calendar every day.',
      'A small note and a curious fact each day, plus Home Screen widgets.',
    ],
    gamesLabel: 'The thirteen games: ',
    games: 'Depot Loading, Match Sums, One Line, Picture Grid, Lanterns, Piglet Home, Linked Pairs, Crate Pusher, Xiangqi Endings, Chess Endings, Animal Sudoku, Leaf Sweeping and Juice Sorting.',
    price: 'Free, with one small banner ad at the bottom and no pop-up ads. A single US$2.99 purchase removes the banner. In English, Simplified Chinese and Traditional Chinese.',
    when: 'It will be available everywhere except mainland China.',
    site: 'Visit the game’s website',
    store: 'App Store',
    alts: ['Little Depot home screen: thirteen calm puzzles, one little house', 'Animal Sudoku and Leaf Sweeping', 'Lanterns: no timers, take your time'],
  },
} satisfies Record<Locale, unknown>

const link = 'underline decoration-dotted underline-offset-[3px]'

function Links({ locale }: { locale: Locale }) {
  const c = COPY[locale]
  return (
    <>
      <a href={DEPOT_SITE} target="_blank" rel="noopener noreferrer" className={link}>{c.site}</a>
      {STORE_LIVE && <>{' · '}<a href={DEPOT_STORE} target="_blank" rel="noopener noreferrer" className={link}>{c.store}</a></>}
    </>
  )
}

export function LittleDepot({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const c = COPY[locale]
  const head = (
    <div className="flex items-start gap-3">
      <img src="/depot/icon.webp" width={56} height={56} alt="" loading="lazy" className="shrink-0 rounded-xl" />
      <div className="min-w-0">
        <p className="text-[15px]" style={{ color: 'var(--ink)' }}>
          <strong className="mr-2">{c.name}</strong>
          <span className="inline-block text-[13px]" style={{ color: 'var(--ink-faint)' }}>{c.status}</span>
        </p>
        <p className={detailed ? 'text-[15px] leading-[1.8]' : ''} style={{ color: 'var(--ink-soft)' }}>{c.line}</p>
        {!detailed && <p><Links locale={locale} /></p>}
      </div>
    </div>
  )
  if (!detailed) return <section className="mb-8 max-w-[62ch]" data-little-depot="">{head}</section>

  return (
    <div className="space-y-4 text-[15px] leading-[1.9]" style={{ color: 'var(--ink-soft)' }} data-little-depot="">
      {head}
      <p>{c.intro}</p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {SHOTS.map((s, i) => (
          <img key={s} src={`/depot/${s}-${locale}.webp`} width={480} height={1043} alt={c.alts[i]} loading="lazy"
            className="h-auto w-full rounded-lg border" style={{ borderColor: 'var(--rule)' }} />
        ))}
      </div>
      <ul className="list-disc space-y-1 pl-5">{c.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <p><strong style={{ color: 'var(--ink)' }}>{c.gamesLabel}</strong>{c.games}</p>
      <p>{c.price}</p>
      <p>{c.when} <Links locale={locale} /></p>
    </div>
  )
}
