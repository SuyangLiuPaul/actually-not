# 交接文档

写给接手这个项目的人（或 AI）。读完这一份就能上手，不需要翻聊天记录。

---

## 0. 一句话

「先别急着信」（英文 Not So Fast；信不信，查过再说。）是一个中英双语静态站点，收录 188 条**听起来天经地义、但证据并不支持**的生活常识
（早上不吃饭伤身、洗完头不吹干有湿气、骨头汤补钙……），每条附出处。
中文版在根路径，英文版（Not So Fast）在 `/en` 前缀下，页头可互相切换。
纯前端，无后端，无数据库，无环境依赖。

| | |
|---|---|
| 本地路径 | `/Users/pliu0036/Documents/CodingProject/not-so-fast/site` |
| 线上 | https://actually-not.com |
| 仓库 | https://github.com/SuyangLiuPaul/actually-not （**公开**） |
| Netlify 站点 ID | `1345bcb2-6a9c-4ec8-9ae0-f52cc3933551` |
| 技术栈 | React 19 · TypeScript · Vite 8 · Tailwind v4 · vite-plugin-pwa |

**所有东西都在上面那一个文件夹里**，没有任何文件散落在别处。
克隆仓库 + 补一个 `.env.local`（见第 3 节）就是完整环境。

---

## 1. 五分钟上手

```bash
cd /Users/pliu0036/Documents/CodingProject/not-so-fast/site
npm install
npm run dev          # http://localhost:5173
```

常用命令：

| 命令 | 作用 |
|---|---|
| `npm run dev` | 开发服务器（**Service Worker 在这个模式下是关的**） |
| `npm run check` | lint + 类型检查 + 全部测试。**提交前跑这个** |
| `npm test` | 只跑内容测试 |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 跑构建产物 → 要测 PWA / 离线**必须用这个**，不能用 dev |
| `npm run icons` | 改了 `assets/*.svg` 之后重新生成所有图标 |
| `./scripts/status.sh` | 一眼看清 git / CI / Netlify / 线上 的状态 |
| `./scripts/deploy.sh` | 手动部署（应急用，平时不需要） |

---

## 2. 怎么发布

### 正常流程：推 GitHub 就够了

```bash
npm run check
git add -A
git commit -m "说明改了什么"
git push origin main
```

推上去之后**自动发生两件事**，不需要任何手动操作：

1. **GitHub Actions** 跑 lint + 类型检查 + 内容测试 + 构建 + 校验产物齐全（约 25 秒）
2. **Netlify** 从 main 分支拉代码、构建、上线（约 1 分钟）

两者是**独立**的：CI 失败不会阻止 Netlify 部署。所以别把 `npm run check` 跳过——
它是你唯一的守门员。

查看结果：

```bash
./scripts/status.sh
```

或者 `gh run list` 看 CI，https://app.netlify.com 看部署。

### 应急流程：直接传构建产物

GitHub 挂了、或者 Netlify 的 CI 构建卡住时用：

```bash
./scripts/deploy.sh
```

它会先验令牌、跑检查、构建、打包 `dist/`、上传、等到上线为止。
**注意**：这样传上去的版本和仓库代码就脱节了，事后记得把代码也推上去。

### 认证是怎么配的

- **GitHub**：`gh` CLI 已用账号 `SuyangLiuPaul` 登录（凭据在系统 keychain）。
  换机器的话跑 `gh auth login`。
- **Netlify**：仓库已通过 Netlify 的 GitHub App 关联（installation id `38261963`），
  所以 push 即部署。这个不需要令牌。令牌只有 `deploy.sh` 手动部署时才用到。

---

## 3. 密钥

**这个仓库是公开的。任何令牌都绝不能进被提交的文件。**

真实令牌放在 `.env.local`，这个文件**不会被提交**（`.gitignore` 里 `.env*` 已覆盖）。
换机器 / 重新克隆时：

```bash
cp .env.example .env.local
# 然后填上真实的 NETLIFY_AUTH_TOKEN
```

自己验证一次它确实被忽略了：

```bash
git check-ignore -v .env.local     # 应该输出一行匹配规则
git status --short | grep env      # 应该什么都没有
```

需要新令牌时到 https://app.netlify.com/user/applications 生成。
**注意这是账号级令牌**，能操作该账号下所有站点，不只是这个项目。

> 顺带一提：`../DailyNews/scripts/auto-deploy.sh` 里硬编码了一个**已失效**的
> Netlify 令牌（返回 401）。别从那儿复制，那个文件本身也建议清理掉。

---

## 4. 文件结构

```
actually-not/
├── HANDOVER.md              ← 你正在读的
├── README.md                面向普通访客的介绍
├── .env.local               密钥（不提交，需自己创建）
├── .env.example             密钥模板
│
├── src/
│   ├── data/
│   │   ├── myths.ts         ★ 全部 100 条中文内容都在这一个文件里
│   │   ├── myths-en.ts      ★ 每条对应的英文翻译（Record<id, 文字字段>）
│   │   ├── revisions.ts      ★ 生成物：每条收录/修订日期（npm run revisions，改完内容重跑）
│   │   ├── localized.ts     mythsFor(locale)：按语言合并条目
│   │   └── myths.test.ts    内容完整性测试（1610 条断言，含翻译/插画/修订完整性）
│   ├── i18n.ts              ★ 全部 UI 文案（中英）、分类/风险英文名、/en 路由工具
│   ├── types.ts             数据结构 + 分类 + 风险等级的定义
│   ├── hooks/
│   │   └── useReadProgress.ts 已读进度（localStorage，自动过滤已删除的 id）
│   ├── App.tsx              页面主体：搜索、筛选、卡片网格、主题切换、已读进度
│   ├── components/
│   │   ├── MythCard.tsx     卡片
│   │   ├── MythDetail.tsx   点开后的详情弹层（含分享、已读、相关条目、纠错入口）
│   │   ├── Quiz.tsx         测验「你中了几条」（/quiz，含成绩分享图）
│   │   ├── Strike.tsx       红笔划掉的描边动画
│   │   ├── ErrorBoundary.tsx 渲染出错时的兜底页
│   │   └── UpdatePrompt.tsx  有新版本时右下角的提示
│   ├── index.css            主题变量（纸/墨/红笔）+ 深浅色
│   ├── entry-server.tsx     ★ 预渲染入口（只进 SSR bundle，不进客户端）
│   └── main.tsx             入口（有预渲染 HTML 就 hydrate，否则从头渲染）
│
├── assets/                  图标源文件（SVG，手工维护）
│   ├── icon.svg             主图标
│   ├── icon-maskable.svg    Android 自适应版（内容缩进安全区）
│   └── og.svg               分享图 1200×630
│
├── public/                  会被原样复制到 dist/
│   ├── icons/               ★ 生成物，不要手改
│   ├── og/                  ★ 生成物：每条的 OG 分享图（npm run og），en/ 子目录是英文版
│   ├── illu/                ★ 生成物：每条的卡片插画（npm run illu，场景表在 scripts/illu-scenes.json）
│   ├── favicon.ico/.svg     ★ 生成物
│   ├── og.png               ★ 生成物
│   ├── _redirects           SPA 回退（Netlify 直传时生效）
│   └── _headers             缓存与安全头（Netlify 直传时生效）
│
├── scripts/
│   ├── prerender.ts         ★ 构建期预渲染 170 页（中英 85×2）+ hreflang + sitemap.xml + robots.txt
│   ├── generate-icons.mjs   从 assets/*.svg 生成全部图标
│   ├── generate-og.mjs      为每条内容生成中英两张 OG 分享图（改了文案要重跑）
│   ├── generate-illustrations.mjs  为每条生成卡片插画（AI 生图，场景表 illu-scenes.json）
│   ├── generate-revisions.mjs  从 git 历史生成每条的收录/修订日期
│   ├── check-links.mts      出处链接体检（真实浏览器，不是 curl）
│   ├── deploy.sh            手动部署
│   └── status.sh            状态总览
│
├── netlify.toml             构建配置 + 重定向 + 头（CI 构建时生效）
├── vite.config.ts           Vite + Tailwind + PWA 配置
└── .github/workflows/ci.yml GitHub Actions
```

---

## 5. 想做什么，改哪里

| 你要做的事 | 改这里 |
|---|---|
| 加 / 改 / 删一条内容 | `src/data/myths.ts` + `src/data/myths-en.ts`（英文翻译必须同步，测试会挡），然后 `npm test` 和 `npm run og` |
| 改界面文案 | `src/i18n.ts`（中英两边都要改，T 类型会校验） |
| 加一个新分类 | `src/types.ts` 的 `CATEGORIES` |
| 改配色、深浅色 | `src/index.css` 顶部的 CSS 变量 |
| 改卡片长相 | `src/components/MythCard.tsx` |
| 改详情页长相 | `src/components/MythDetail.tsx` |
| 换图标 | 改 `assets/*.svg` → `npm run icons` → 提交生成物 |
| 改分享卡片文案 | `assets/og.svg` → `npm run icons` |
| 改网页标题 / SEO / meta | `index.html` |
| 改 PWA 名称、快捷方式 | `vite.config.ts` 里的 `manifest` |
| 改缓存策略 | **`netlify.toml` 和 `public/_headers` 两个都要改**（见第 7 节） |

### 加一条内容的格式

```ts
{
  id: 'kebab-case-唯一-英文',      // 会变成它的网址 /xxx，必须小写短横线
  category: 'eat',                  // eat | body | sleep | move | life | urgent
  belief:  '你以为的那句话',
  truth:   '一句话说清其实是什么',
  detail:  '展开讲证据。段落之间用 \n\n 分隔。',
  origin:  '这个说法当初怎么传开的',
  instead: '那到底该怎么做',
  stakes:  'risky',                 // risky 可能有害 | wasteful 白费功夫 | harmless 无伤大雅
  sources: [
    { label: '作者, 期刊 年份 —— 标题', url: 'https://...' },
    { label: '只有文献信息、链接确认不了的，就不写 url' },
  ],
  related: ['另一个条目的id'],       // 可选。写了就必须双向互链（测试会查对称性）
},
```

写完跑 `npm test`，它会检查 id 唯一性、字段非空、出处存在且是合法 https 等等。

**加条目必须同时加英文翻译**：在 `src/data/myths-en.ts` 里按同一个 id 补
`belief / truth / detail / origin / instead / sources` 六个文字字段
（`sources` 的 `url` 必须和中文一致，`label` 翻成英文），然后重跑 `npm run og`
（中英两张分享图一起生成）和 `npm run illu <id>`（卡片插画——先在
`scripts/illu-scenes.json` 里给新 id 写一句 5–12 词的英文场景，具体、画物件不画概念）和
`npm run revisions`（更新收录/修订日期）。
缺翻译、多翻译或缺插画，测试都会挡。

---

## 6. 内容的编辑原则（重要，别破坏）

这个站的全部价值在于**它自己不能也变成一个乱讲的地方**。以下四条是硬约束：

1. **区分「证据不足以支持」和「已被推翻」。**
   防蓝光眼镜是前者（Cochrane 说证据不足），一万步是后者（那是个商品名）。
   正文里必须让读者看出区别，不能都写成「这是假的」。

2. **有争议、有例外的地方要留余地。**
   例：不吃早饭在随机对照试验里不会让人变胖，**但**同批研究里 LDL 胆固醇偏高——
   两边都得写。把一个过度简化的说法换成另一个过度简化的说法，并没有变好。

3. **每条都要有出处**，优先系统综述 > 随机对照试验 > 卫生机构指南 > 科普媒体。

4. **不给医疗建议。** 讲的是人群层面的一般规律，页脚的免责声明不要删。

---

## 7. 陷阱（这些地方很容易踩）

**① 核对出处链接时，curl 会骗你。**
Mayo Clinic、CDC、JAMA、BMJ、Cochrane、NEJM 这些站对 curl 一律返回 403/412，
**不管路径对不对**。不要因为 403 就判定链接失效并删掉。要验证就跑
`npm run links`（真实浏览器体检，见下）；其中 BMJ、NICE 等 7 个站连
headless Chrome 都拦，脚本会把它们单列为「被反爬拦截」，要人工开浏览器复核。
（当初就是这样才发现真正失效的只有个位数，其余几十个 403 全是误报。）

**② 图标和 OG 图不要放进 CI 生成。**
`npm run icons` / `npm run og` 只在本地跑，产物提交进仓库。因为 `og.svg`
和每条的分享图里有中文字，构建机上不一定装了中文字体。
CI 里跑会得到一张字体错乱的分享图。

**③ 缓存头要改两个地方。**
`netlify.toml` 只在 **CI 构建**时生效；`./scripts/deploy.sh` 这种直传 `dist/` 的方式
读不到它，走的是 `public/_headers`。两个文件内容必须保持一致，否则两条发布路径行为会不同。

**④ `sw.js` / `index.html` / `manifest.webmanifest` 必须保持 `max-age=0`。**
如果给它们加了长缓存，用户会**永久卡在旧版本上**，而且没法自救。这是 PWA 最经典的坑。

**⑤ 测 PWA 必须用 `npm run preview`。**
`npm run dev` 里 Service Worker 是禁用的（`devOptions.enabled: false`），
在 dev 模式下测离线永远测不出问题来。

**⑥ 新建 Netlify 站点后的第一次 CI 构建可能会永久卡在 `building`。**
当初就遇到了。取消掉、再推一个提交就正常了。别急着怀疑构建配置。

**⑦ 内容测试的长度阈值是按字段分别设的。**
中文很密，「吃辣会吃出胃溃疡」八个字就是完整一句。别改回一刀切的阈值，会误报。

**⑧ `vite.config.ts` 里 `prerenderPlugin()` 必须排在 `VitePWA()` 前面。**
closeBundle 按插件顺序执行：先预渲染出 62 个 HTML，PWA 才生成 sw.js 的
预缓存清单。顺序反了，预渲染页面就进不了离线缓存（build 不会报错，要查 sw.js 才知道）。
另外 `vite preview` 对 `/wet-hair` 这种无斜杠路径会走 SPA 回退（看不到预渲染页），
加 trailing slash 或看 Netlify 线上才是真实行为。

**⑨ 有的站不用 403 拦，用 404 拦——CI 上会冒出假死链。**
2026-09-03 第一次月度体检，语料里仅有的两条 fda.gov 出处在 GitHub Actions 上
**双双 404**，报成「确定失效」。但同一时刻从本机和另一条独立线路打开都是 200、
标题完全正确。同域链接 100% 一起挂，说明是**域名级封数据中心 IP**，不是两个页面
同时被删。`scripts/check-links.mts` 里的 `BLOCKS_WITH_404` 就是为此加的：这些域名
返回 404 时降级为「被反爬拦截」，要人工复核，不判死链。
往里加域名前先确认两件事：**同域全挂** + **换线路能打开**。只挂一条的，那就是真失效。

---

## 8. 一些设计决定，和为什么

以下都是权衡后的选择，不是随手写的。要改可以，但先知道当初为什么这么定：

- **内容全在一个 `myths.ts` 里，没有用 CMS / markdown / 数据库。**
  81 条纯文本，一个文件最好改、好搜索、好做 diff review，也让测试能静态检查全部内容。

- **图标只用几何图形，不含文字。**
  原本是「对」字加红线，但那依赖系统字体，且 16px 下糊成一团。
  现在是「对勾被红笔划掉」，任何环境渲染一致。红线特意比对勾细、接近水平，
  否则两笔会糊在一起。

- **更新提示不做静默重载。**
  `registerType: 'prompt'`，让用户读完再刷新。自动重载会把人正在看的内容换掉。

- **ErrorBoundary 里有「清除缓存后重试」。**
  PWA 万一缓存到一个坏版本，普通刷新救不回来，必须能反注册 SW + 清 caches。

- **真实路径路由（`/wet-hair`）+ 构建期预渲染，不是 hash 路由。**
  原来是 `#/xxx`，但 hash 部分搜索引擎抓不到，61 条内容在搜索眼里只有一页。
  现在构建时 `scripts/prerender.ts` 用 SSR bundle 渲染 62 个独立 HTML
  （各自带 title/description/canonical/og + sitemap.xml），客户端 hydrate 接管。
  旧的 `#/xxx` 链接由 index.html 里的内联脚本在应用启动前重写到 `/xxx`，
  已经分享出去的链接不断。

---

## 9. 交接前的自检

接手后跑一遍，全绿说明环境是好的：

```bash
cd /Users/pliu0036/Documents/CodingProject/not-so-fast/site
npm install
npm run check              # 应该：lint 无输出、类型通过、676 tests passed
npm run build              # 应该：生成 dist/，PWA precache 约 22 entries
./scripts/status.sh        # 应该：CI success、Netlify ready、线上全 200
git check-ignore .env.local # 应该：输出 .env.local（说明不会被提交）
```

再手动确认一次离线能用：

```bash
npm run preview
# 浏览器打开 http://localhost:4173，等几秒让 Service Worker 装好
# 然后把 preview 进程杀掉，刷新页面 —— 内容应该照常显示
```

---

## 10. 当前状态

- 188 条内容，9 个分类（吃 23 / 身体 23 / 睡 13 / 运动 15 / 生活 17 / 关键时刻 13 / 名言没说过 34 / 电影骗了你 22 / 起源是编的 28）
- 其中 31 条标记为「可能有害」
- **中英双语**：中文版在根路径，英文版在 `/en` 前缀（`/en`、`/en/quiz`、`/en/{id}`），
  全部 UI 文案在 `src/i18n.ts`，条目翻译在 `src/data/myths-en.ts`；
  页面互链 hreflang，英文条目的 OG 图在 `public/og/en/`
- 所有出处链接都做过真实浏览器体检（`npm run links`）；失效的已修，
  确认不了的只保留文献信息、不放死链；GitHub Actions 每月自动复查
- 真实路径路由 + 170 页预渲染（中英）+ sitemap/robots；旧 `#/xxx` 链接自动重写
- 已读进度、详情分享按钮、搜索高亮、相关条目、详情页纠错入口、
  测验「你中了几条」（/quiz + 成绩分享图）、FAQ JSON-LD 结构化数据、
  PWA「随便看一条」快捷方式都已上线
- CI 通过，Netlify 自动部署正常，PWA 离线实测通过
- 每条内容有自己的 OG 分享图（`public/og/`，预渲染时按路由注入 og:image）
- Lighthouse 四项全 100；对比度全部 ≥4.5:1；`prefers-reduced-motion`
  已用真实浏览器实测（reduce 时 transition 降到 0.01ms）。
  屏幕阅读器（VoiceOver/NVDA）真机过一遍详情页仍未做
- 没有已知 bug，没有待办

可以做的方向（都不是必须的）：继续加条目、给条目加配图、
做一个「每日一条」的推送、把内容拆成中英双语。

---

<!-- BEGIN CONTENT_PIPELINE -->
## 11. 新板块与内容管线（2026-10-04）

站点从「100 条生活常识」扩成多板块：`quote` 名言没说过（含「鲁迅没说过」）、`film` 电影骗了你、
`origin` 起源是编的、`word` 这个词你用错了、`why` 为什么长这样。**沿用同一个卡片引擎**，只是多了分类，
没有新路由；分类在 `src/types.ts`（中文名、emoji）、`src/i18n.ts`（英文名、强调色）、
`scripts/generate-og.mjs`（OG 图左上角的板块名）三处登记，加新板块这三处都要动。

**新板块的条目不写在 `myths.ts` 里**，走一条「研究 → 审稿 → 合并」的管线：

```
content-staging/BRIEF.md          研究员任务书（红线、格式、交付）——给 AI 研究员读
content-staging/<name>.json       研究员交稿（中英文 + scene + verification，不发布）
content-staging/<name>.log.md     采用 / 放弃的候选及原因（放弃的也留着，免得重查）
content-staging/approve.py        审稿放行：去研究员口吻、半角标点转全角、补/删出处、跳过重复
                                  → content-staging/approved/<name>.json
content-staging/related-pairs.json  相关条目的成对链接（合并时自动做成双向）
scripts/merge-staging.mjs         approved/*.json → src/data/myths-extra.ts + myths-en-extra.ts（别手改产物）
```

流程：`python3 content-staging/approve.py <name> ...` → `node scripts/merge-staging.mjs` → `npm run og` → `npm test`。
`myths.ts` 末尾把 `MYTHS_EXTRA` 并进 `MYTHS`，`myths-en.ts` 同理，所以其它代码（页面、预渲染、测试、OG、sitemap）完全不用改。

**研究员（AI）产出必须人工审。** 审稿时重点看：出处是否真能打开且支持结论；「查无出处」有没有被写成「是假的」
（区分 `strong` 确切真源 / `limited` 只证明查无 / `debated` 有分歧）；有没有残留「我核对了…」这类研究员口吻
（`approve.py` 的 `voice()` 会清洗常见句式，剩下的要人眼看）；涉及急救的有没有「先打急救电话」。

**插画**：`public/illu/{id}.webp`。新板块的插画用 ChatGPT 图像生成（风格词和流程见 `PLAN-2026-10-04.md`「图片方案」），
下载后用 `node scripts/illu-import.mjs <png> <id>` 裁成 960×400 webp，原图存档在 `content-staging/illu-raw/`；
`node scripts/illu-sheet.mjs out.png id1 id2 ...` 拼总览图做目视检查。**页面脚本不允许直接回传图片数据，所以图片是点
ChatGPT 的下载按钮存到 ~/Downloads 再导入的。** 旧的 104 条是 pollinations.ai 生成的 640×640 方图，质量参差，可以
按同样流程逐步换掉。`scripts/illu-svg/` 是手绘 SVG 兜底库（25 个图元），ChatGPT 额度用完时用。
卡片和详情页都是横幅裁切（object-cover），主体要放在画面中间。

**图源二：Gemini 网页版**（Paul 2026-12-28 同意，和 ChatGPT 轮着用）。哪边有额度用哪边；ChatGPT 的 Chat 模式和 Work 模式额度分开算。Work 账号的 Gemini 当天已无额度时，用 paul95 的 gemini.google.com：每张开新对话，发「Create an image. Style: …（风格词见 `content-staging/illustrations-2026-12-28.json`）Scene: …」，约 60 秒出图；点图右上角「More options」→「Download」，文件名 `~/Downloads/Gemini_Generated_Image*.jpeg`（1344×756），生成一张、下载一张、立刻 `illu-import.mjs`。paul95 一个时段约 18 张，界面会写重置时间。

**OG 图**：左上角红字现在是板块名，页脚统一为「先别急着信 · 每条附出处 · actually-not.com」。
<!-- END CONTENT_PIPELINE -->

---

## 12. 交接现状（2026-10-06，提交 a85971d，已推送上线）

**线上 227 条**：吃 23 / 身体 23 / 睡 13 / 运动 15 / 生活 17 / 关键时刻 13 / 名言没说过 49 / 电影骗了你 22 / 起源是编的 28 / 这个词你用错了 13 / 为什么长这样 11。每条都有中英文、出处、插画、中英 OG 图。测试 3642 项全绿，Netlify 自动部署（push `main` 即可）。

**没做完、可以接着做**
1. 第 7 组 4 张插画风格不一致（暖色满版，别的是奶油底扁平）：`luxun-some-live-dead`、`luxun-one-confidant`、`zh-fools-trouble-themselves`、`zh-liang-qichao-drink-ice`。
2. 近期网格裁切出的插画只有约 768px 宽，偏糊；旧的 104 张 pollinations 方图质量参差。可按统一风格逐步换。
3. `PLAN-2026-10-04.md` 里没写"网格裁切"出图法（见下）。
4. 线上只抽查过 3 个新条目页能打开，没有逐条看内容与图。建议做一次全站目视抽检（每板块 3–5 条）。
5. 已知 lint 警告：`src/App.tsx:128` useEffect 缺 `locale` 依赖（未处理）。
6. ChatGPT 历史里留有一批 "Create … Illustration" 对话，需要 Paul 自己清理。
7. 每个板块还可以继续补条目（准确性优先于数量）。

**出图方法（ChatGPT 限流下唯一跑通的）**：一个对话里让它生成 2×2 四宫格合成图（奶油底、统一风格、无文字、无人脸），用 `/backend-api/conversation/...` 取回图片（约每分钟 1 次 GET，否则 429；别开太多标签页；生成中别关页），再 `node scripts/illu-import-quad.mjs <png> id1 id2 id3 id4` 裁成四张 960×400 webp。检查用 `node scripts/illu-sheet.mjs out.png id...`。单张图用 `scripts/illu-import.mjs <png> <id>`。

**加新条目**：见第 11 节管线（BRIEF → 研究员 JSON → `content-staging/approve.py` → `node scripts/merge-staging.mjs` → `npm run og` → `npm test` → build → push）。新条目必须有 `public/illu/<id>.webp`，否则测试不过；`--only-illustrated` 可先合并已有图的条目。

**注意**：研究员（AI）的稿子一律人工审：出处能打开、结论不过度（"查无出处" ≠ "是假的"）、无"我核对了…"口吻、急救类要写先打急救电话。

### 2026-10-06 接手更新

- 已完成每板块 3–5 条的线上目视抽检：35 条中文详情、对应 70 张中英文 OG 图。完整样本和问题见 PLAN-2026-10-04.md 末尾。
- 四张指定风格不一致插画已重做；另替换旧方图 wet-hair、hand-sanitizer，以及网格图 why-runway-numbers、word-weiyan-weixing。旧方图还剩 102 张。
- 本次使用 Codex 内置图像工具分别生成，原图均 1942×809，用 illu-import 导入。八张均已目视检查，不需要四宫格放大。原图仍仅本地留档。
- 四条名言按既有审核管线修正，审稿覆盖单独留档；「十年饮冰」仍为 limited。另修正三条急救样本的呼救/就医步骤并补官方来源。没有新增条目，仍为 227 条。
- 仍须逐步复核旧条目出处、正文口吻、急救情境，继续换图。generate-revisions.mjs 的历史追踪目前未覆盖新板块，也不能准确捕捉正文修改；详见进度记录。
- ChatGPT 历史对话未操作。

### 2026-10-06 首页玩法更新

- 首页改为「三次改观」：先猜，再显示现有条目的 truth、confidence 和出处；允许直接看答案。10 道中英问题引用现有条目，分名言、电影、物件原理三个主题，每轮三题，题目和选项确定性打乱。没有新增条目，总数仍为 227。
- 顶部保留显眼的「全部 227 条」与搜索入口；完整资料库、11 板块、风险筛选、旧测验、随机阅读、详情路由与分享图均保留。游戏后可去既有 /town/ 小镇继续探索。
- 收藏只保存在浏览器 localStorage 的 actually-not-saved-v1；不需要账号。预渲染首轮 seed 固定为 0，挂载后读取日期，避免水合不一致。新玩法代码在 src/components/PlayDeck.tsx，问题元数据在 src/data/play.ts；结论与出处仍读取原始内容数据，不另写一套。
- 增补 4 项测试，覆盖题目引用、双语选项、洗牌后的正确答案与证据有限的归属问题。3646 项测试通过；按顺序 og、test、tsc --noEmit、build 全绿，lint 无警告。修复 App.tsx 的 locale 依赖警告。
- 浏览器实测：中文三题完成、正确/错误/跳过、展开出处、全文开关与返回焦点、收藏刷新后保留、英文揭晓、搜索后恢复全部 227 条、320/390 像素手机无横向溢出、深浅色布局。急救条目不加入本轮游戏题库，完整资料库随时可查。

生产检查补修：预渲染 root 标注实际路径，客户端仅在路径匹配且没有分类参数时水合；离线首页回退则按真实 URL 渲染，避免英文页/深链 React 418。已读进度等到读取本地记录后才允许写回，修复 StrictMode 首次空集合覆盖旧进度的问题。

### 2026-10-11 三条起源内容

- 按研究稿、逐页出处核对、审稿 approved JSON、合并、插画、OG、测试的流程新增孔明灯（limited）、风筝发明者（limited）、诸葛亮空城计（strong，仅限小说、早期轶事与裴注反驳的文本关系）。没有把「查不到」写成「是假的」，也没有指定未经证实的发明者。
- 网站总数 230 条，起源板块 31 条，其他板块与可能有害条目 45 条均保持原数。三条均有完整中英文、10 个已核对的来源链接、960×400 插画、中英 1200×630 OG 图和 2026-10-11 收录日期。
- 原稿与核对记录见 content-staging/origin-three-2026-10-11.json、同名 log.md；发布稿不含内部核对记录。插画分别由内置图像工具生成，原图 1942×809，原图、导入结果和六张 OG 均目视检查，提示词与风格记录见 content-staging/illustrations-2026-10-11.json。
- 为 staging 条目增加显式审核日期记录（revision-dates.json → revisions-staging.ts），保留旧条目的历史日期；旧 git pickaxe 脚本的历史局限仍存在。以后原生包生成的 entries 元数据读取实际数据长度；本次未重新打包或上传任何商店包，现有构建 2 仍为 227 条。
- 按顺序 og、test（3705 项）、tsc --noEmit、build 全部通过；另外 lint、typecheck、diff --check 通过。构建预渲染 464 页。六个详情路由正文、图片、日期、置信度和无横向溢出已核对，分享元数据以各页预渲染 HTML 为准。

---

## 13. 1.1 版（2026-11-09）：视频、Android 去医疗、iOS 多语言

**版本**：Android versionCode 3 / versionName 1.1；iOS MARKETING_VERSION 1.1 / CURRENT_PROJECT_VERSION 3；`app-build.json` version 1.1.0。

### 怎么出两个商店包（两个包内容不同，务必按各自命令）

```bash
# iOS（含全部 230 条）
npm run app:build                 # 默认 APP_PLATFORM=ios；dist-app/app-build.json 应显示 platform:ios, entries:230
npx cap sync ios
# 然后 Xcode 打包 / 上传（本仓库的自动化不做上传）

# Android（不含 urgent 急救 + body 身体，共 194 条）
APP_PLATFORM=android npm run app:build   # app-build.json 应显示 platform:android, entries:194
npx cap sync android
cd android && ./gradlew bundleRelease    # 或 assembleDebug 本地试装
```

**测完请把工作区留在 iOS 风味**：`npm run app:build && npx cap sync`。`dist-app`、`ios/App/App/public`、`android/app/src/main/assets/public` 都被 git 忽略，不会误提交，但打 Android 包前必须重新用 `APP_PLATFORM=android` 构建，否则会把医疗条目带进 Play 包。

### 为什么 Android 要去掉两个分类
Google Play 个人开发者账号不能发布含「医疗」功能的应用（之前申报的「急救与急救知识」「医疗参考与教育」被拒）。Android 包整体排除 `urgent`、`body`：列表、搜索、每日题、随机、玩法、提醒、相关链接、分类标签、计数全部看不到；条目正文与插画也不进安装包。网站和 iOS 不受影响。
- 唯一过滤点：`src/data/platform.ts`（`filterMythsForPlatform`、`ANDROID_EXCLUDED_CATEGORIES`），`myths.ts` 末尾与 `types.ts` 的 `CATEGORIES` 调用它；其余代码都读过滤后的 `MYTHS`。被排除条目在 `related` 里的链接一并删除（不留断链）。
- 构建时：`scripts/mobile/build.mjs` 用 `APP_PLATFORM` 定义 `VITE_APP_PLATFORM`；Android 时把 `myths.ts` / `myths-en.ts` 替换成已过滤的 JSON（正文不进包），并删掉被排除条目的 `illu/*.webp`。node 脚本（og / links / revisions）不带这个变量，仍然看到全部条目。
- 注意 `tongue-map`（舌头味觉图）属于 `body`，所以 Android 包里没有它，也就没有它的视频。
- 测试：`src/data/platform.test.ts`。

### 视频（YouTube 嵌入）
- `src/data/videos.ts`：条目 id → `{ youtubeId, durationSec, style }`。**10 个 youtubeId 现在都是 `'PENDING'`**；PENDING 时界面完全不渲染（详情页没有播放器、视频列表不出现），所以现在就可以发版。视频上传后，把真实 ID 填进去即可（11 位 ID，测试会校验格式）。
- 详情页（网站 + 原生）：`src/components/EntryVideo.tsx`，9:16、最大宽 360px、居中、youtube-nocookie 嵌入、懒加载，下方说明「看 1 分钟动画」/ "Watch the 1-minute animation"，另有「在 YouTube 打开」兜底链接。
- 原生应用「全部」页顶部的「视频 / Videos」列表：`src/native/VideoShelf.tsx`。有真实视频就一直显示，不依赖日期、开关或解锁（审核 5.6 教训）。
- 站点没有 CSP（`netlify.toml`、`public/_headers` 都没有），无需放行 frame-src；如以后加 CSP，必须允许 `frame-src https://www.youtube-nocookie.com`。Capacitor iOS 的 `allowNavigation` 只管顶层导航，iframe 子帧默认放行，所以没动 `capacitor.config.ts`。
- 待真机验证：iOS 的 WebView 来源是 `capacitor://localhost`，YouTube 有时对非 http(s) 来源报播放器配置错误（153）；真机上用真实视频 ID 试一次。万一不行，兜底链接会在系统浏览器里打开。不要为此改 `server.iosScheme`（会改变本地存储来源，丢用户的收藏和改观簿）。

### iOS 多语言
`ios/App/App/en.lproj` 与 `zh-Hans.lproj` 各有 `InfoPlist.strings`（`CFBundleDisplayName`：Not So Fast / 先别急着信；Info.plist 里没有其他权限说明字符串，所以没有别的要翻）。已在 pbxproj 注册（knownRegions += zh-Hans，`InfoPlist.strings` PBXVariantGroup 进 Resources 阶段）。内容只有简体 + 英文，没有繁体，所以不加 zh-Hant。`CFBundleLocalizations` = zh-Hans, en 与之一致。

### 命令行验证 iOS 构建的坑
`xcodebuild … -scheme App` 在新的 derivedDataPath 上会卡在「Checking out capacitor-swift-pm」之后（0% CPU，不报错）。复用已有的 SPM 缓存就能过：
`cp -R <旧构建>/SourcePackages <某目录>`，然后加 `-clonedSourcePackagesDirPath <某目录> -disableAutomaticPackageResolution`。2026-11-09 用 Codex 留下的 `…/work/ios-build/SourcePackages` 验证通过：模拟器 Debug 构建成功，App.app 内含 en.lproj、zh-Hans.lproj，版本 1.1 (3)。

---

## 14. 1.2 版（2026-11-09）：每日「你信吗？」、三个标签、改观簿 v2、新图标

**版本**：Android versionCode 4 / versionName 1.2；iOS MARKETING_VERSION 1.2 / CURRENT_PROJECT_VERSION 4；`app-build.json` 1.2.0。出包命令与 §13 相同（iOS 230 条、Android 194 条，测完留在 iOS 风味）。设计依据：`content-staging/redesign-2026-11/REDESIGN.md`、`MEETING.md`；截图在同目录 `screens-v1.2/`（390×844，浅色 / 深色，另有 320 宽和 4 张分享图样张）。

### 改了什么
- **三个标签**：今天 / 资料库 / 改观簿（`src/native/NativeApp.tsx` 只做状态和路由，视图在 `TodayView`、`LibraryView`、`JournalView`、`SettingsView`）。「玩法」标签取消：两个实验和 10 道手写挑战题（PlayDeck）收进资料库的折叠书架，随时可用。
- **每日「你信吗？」**（`BeliefCard.tsx`、`journal.ts` 的 `dailyBeliefIds`）：每天 3 条，从**平台过滤后的全部条目**出题（急救类不进随机，沿用旧规则），按本地日期确定，只看当天之前的记录，所以当天怎么答都不改题单。全部表过态以后从最久以前的开始再问。表态：我一直这么以为 / 说不准 / 我不信，或「直接看答案」。揭晓 = 红笔划过、其实、证据强度标签、出处入口、分享结论图、有视频就显示（未上线显示「X 月 X 日上线」）。回应文案在 `copy.ts`（表态 × 证据强度矩阵），研究有限 / 尚有争议永远不说对错。没有分数、连胜、徽章、解锁。
- **改观簿 v2**：「你改观过 N 件事」**只算「我一直这么以为」**（说不准不算）；筛选（改观了 / 本来就不信 / 说不准 / 收藏）、各板块阅读记录、间隔回看（只针对改观过的条目，2 → 7 → 21 天后毕业；「有点忘了」回到 7 天档）。设置在右上角齿轮里（语言、外观、放大文字、提醒、导出、隐私、免责声明、版本）。
- **记录格式**（`journal.ts`）：存储键仍是 `actually-not-journal-v1`（本地存储来源没动，`server.iosScheme` 没动）。每条记录加 `v: 2` 和 `kind`（belief / quiz / review）。1.1 的记录启动时就地迁移为 `kind: 'quiz'`，迁移前把原始字符串备份到 `actually-not-journal-v1-backup`。**1.1 的 `loadJournal` 会丢掉不在 10 道手写题里的记录——已修**：现在不按内容 id 过滤，Android 排除分类的记录保留、只是不显示不计数；认不出的记录（坏数据、以后版本的新类型）原样保留。上限 10000 条。导出（version 2）导出的是存储里的全部原始记录。顺带修了同类问题：`useReadProgress` 和 PlayDeck 读收藏时也会丢掉不认识的 id，然后写回抹掉。
- **提醒**（`reminders.ts`、`platform.ts` 的 `scheduleReminders`）：默认关闭、默认 20:00；用户在 3 个不同的日子打开过 App 后，改观簿里才出现一行开启邀请（拒绝后不再提，设置里始终可以手动开）。每天最多一条，正文是当天第 1 条的说法；本机预排 7 天（id 310–316），每次打开、表态、换语言时静默重排（不弹权限框）。开启前会取消 1.1 的重复提醒 id 301。1.1 已开提醒的用户：保留原时间，下次打开 App 自动换成带内容的通知。
- **结论分享图**（`shareCard.ts`）：canvas 1080×1350，浅色；说法被红笔划掉、其实、证据强度标签（一定印出）、页脚 actually-not.com；不放二维码。App 里用已有的 Filesystem + Share 插件，网页用带文件的 Web Share，不支持就下载 PNG。入口：揭晓卡片和详情页底部（详情页底部还加了「收藏」）。没有新增依赖。
- **语言**：首次启动跟随系统（zh* → 中文，其余英文）；只有在设置里手动选过才记住（`app-locale`）。
- **图标 A**：母版在 `assets/app-icon/`（浅色底向边缘略压暗以便在浅色壁纸上保持轮廓；红笔收笔圆钝）。`npm run icons`（`scripts/generate-icons.mjs`）一次生成网站 favicon / PWA、iOS 浅色 / 深色 / 着色三种外观（单张 1024 的 Xcode 资产目录格式）、Android 自适应前景 / 背景 / 单色主题层 + 旧版圆形和方形启动图标、通知小图标；加 `--check` 输出自查图 `content-staging/redesign-2026-11/icon-check-v1.2.png`（各尺寸、Android 圆形遮罩与安全圆、着色、单色、favicon）。旧的 `scripts/mobile/icons.mjs` 已并入。

### 验证（2026-11-09）
- `npm test` 3739 项通过（新增 33 项：选题确定性与 Android 过滤、旧记录迁移含 Android 排除 id、改观计数口径、2/7/21 回看、提醒排程、分享图排版——全部 230 条中英文都排得进且标签一定印出）；`tsc -b --noEmit`、`npm run lint`、`npm run build` 通过。
- `npm run app:build`（ios，230）与 `APP_PLATFORM=android npm run app:build`（194）、`npx cap sync`、`./gradlew assembleDebug`、iOS 模拟器 Debug 构建（§13 的 SPM 缓存做法）通过；App.app 版本 1.2 (4)，Assets.car 内含 AppIcon 深色与着色两种外观。
- 浏览器（headless Chrome，/app/，390×844 与 320×640，浅色 / 深色）走过：今天提问、揭晓、3 条完成、英文首启、资料库、搜索、无结果、改观簿（有记录 / 空）、回看、设置、详情页；无横向溢出、无控制台错误。

### 没验证、要真机做的
- 本机通知的实际送达与锁屏显示（iOS / Android 13+ 权限框时机），以及 3 天后的开启邀请（网页里不显示提醒相关 UI，所以截图里没有它）。
- 真机上的分享面板（Filesystem 写缓存 + Share files）。网页 headless 里只验证了画图。
- 真机桌面上看图标（iOS 深色 / 着色、Android 主题图标、各家启动器遮罩）。提交商店前请 Paul 亲自看一眼红笔笔触（REDESIGN §6 的风险）。
- VoiceOver / TalkBack 全流程。

## 品牌与关于页（2026-11-12）

公开品牌统一为「先别急着信」/ Not So Fast（域名 actually-not.com 不变；旧名「其实不是」/ Actually Not 不再作品牌用）。
口号：「信不信，查过再说。」/ "Not so fast. Let's check."。联系邮箱 `contact@actually-not.com`（`CONTACT_EMAIL` / `FEEDBACK_EMAIL`，在 `src/i18n.ts`）。
- **保留的旧名**：`cardCta`（卡片上的「其实不是」/ "Actually, not"）是翻开答案的功能标签，不是品牌。
- **/about 与 /en/about**：`src/components/About.tsx`，在 `App.tsx` 里和 `quiz` 一样按路径 id 判断（条目 id 不可取 `about` / `quiz`，有测试挡）；`entry-server.tsx` 的 `ROUTES` 里预渲染。
- 品牌文案改过后要重跑 `npm run icons`（og.png）和 `npm run og`（逐条分享图，本地跑）。
- 硬规则：任何新增文案不得出现关注 / 订阅 / 点赞 / 三连类号召。

---

## 15. 不发版更新内容（远程内容，2026-11-18）

**目的**：原生 App（iOS / Android）加新条目、新视频不用再等商店审核。push 到 main → Netlify 构建 → App 下次打开就拿到。
**前提**：手机上的 App 必须是带这套代码的版本，所以**需要发一次商店版（1.3）**；1.2 及以前的安装包永远只用打包数据。网站本身不变，仍然只用打包数据。

**流程**
1. `npm run build` 末尾（`vite.config.ts` 的 prerenderPlugin → `scripts/content-export.ts`）用 SSR bundle 导出 `dist/content/v1/content.json`：
   全部条目（中文结构 + 中文文字，**完整集合，不按平台过滤**）、英文文字（出处只存 label，url 按下标从中文补回）、
   收录/修订日期、视频表、玩法题；加 `schema: 1`、`version`（内容哈希，内容不变版本就不变）、
   `contentAt`（git HEAD 提交时间）、`generatedAt`（构建时间）。约 820 KB，gzip 约 320 KB（Netlify 自动压缩）。
   产物只在 `dist/`，不进 git，也不进 PWA 预缓存（json 不在 globPatterns）。
2. 缓存头 / CORS：`netlify.toml` 和 `public/_headers` 的 `/content/*`（两边保持一致，见 §7 ③）：
   `max-age=300, must-revalidate`，`Access-Control-Allow-Origin: *`（App 的 WebView 来源是 `capacitor://localhost` / `https://localhost`，属于跨域；内容公开、不带凭据）。
3. App 启动（只在 `Capacitor.isNativePlatform()` 时；`/app/` 网页预览不拉）：`NativeApp` 挂载 → `src/content/native.ts`：
   - 先照常用打包数据渲染（不等网络）；
   - 读本机缓存（Capacitor Filesystem，`Directory.Data/content/v1/content.json`），合法且比打包数据新 → 换上；
   - 后台拉远程（5 秒超时），合法、比当前这份新、条目数没有骤降超过 20% → 先写缓存，再换上。
   - 「新」= `contentAt` 更晚 **且** `version` 不同。打包数据的版本和时间由 `scripts/mobile/build.mjs` 注入（`VITE_CONTENT_VERSION` / `VITE_CONTENT_AT`，也写进 `dist-app/app-build.json`）。
     用提交时间而不是构建时间，是为了重新部署旧提交时 App 不会退回旧内容；商店更新后打包数据比缓存新，缓存自动失效。
4. 校验（`src/content/validate.ts`）：schema、每个字段的类型和取值（分类/风险/证据强度必须是已知值，出处必须 https，related 不能断链，英文出处条数和中文一致，视频 ID 格式，玩法题 3 个选项……），最后重算内容哈希必须等于 `version`（挡住半截下载）。任何一处不对就整份不用，保持当前这份。
5. **Android 继续不含医疗分类**：远程 JSON 是完整集合，换上前经过和打包时同一个 `filterMythsForPlatform`（`src/content/loader.ts` 的 `snapshotFromPayload`），条目、related、英文、视频、日期、玩法题一起去掉 urgent / body。测试在 `src/content/loader.test.ts`。
6. 兜底：`RemoteContentBoundary` 包着 NativeApp，万一某份远程内容让界面渲染出错，记下这个版本（`localStorage content-bad-version`）、退回打包数据、重新渲染；以后不再采用这个版本。
7. 内容白天换上时，当天的「你信吗？」题单不变（`journal.ts` 的 `pinnedDailyIds`，存 `app-daily-picks`）。

**数据访问**：界面照旧调 `mythsFor()`、`videoFor()`、`playQuestions()`，`MythDetail` 的日期读 `contentOverride()`；这些函数在有远程内容时读那一份（`src/content/current.ts`），没有就读打包数据。`NativeApp` 用 `useContentRevision()` 让列表在内容换上时重算。新增读内容的地方也要走这几个函数，别直接 import `MYTHS` / `VIDEOS`（网站专用的 `entry-server.tsx` 除外）。

**App Store 2.5.2**：下载的只是 JSON 数据，经 `JSON.parse` + 逐字段校验后交给已打包的界面渲染；不下载、不执行代码（没有 eval、动态 import、远程脚本或 HTML）。代码注释里也写了（`src/content/schema.ts`、`loader.ts`）。

**改结构**：不兼容的改动要把 `CONTENT_SCHEMA` 加一并换路径（`/content/v2/`），旧 App 继续读 v1。新增分类同理：旧 App 的校验器不认识新分类，会拒绝整份（安全，但旧 App 就拿不到更新了）——加分类要配一次商店发版。

**验证**：`curl -sI https://actually-not.com/content/v1/content.json` 应该看到 200、`cache-control: public, max-age=300, must-revalidate`、`access-control-allow-origin: *`。真机上：装 1.3 → 断网打开（照常显示打包内容）→ 联网重开 → 新条目出现；Android 包里仍然没有急救 / 身体。

## Videos: Bilibili fallback (2026-11-19)
- In `src/data/videos.ts`, each entry gets `bili: "BV..."`, the B站 copy of the zh video. Add it for every new episode once B站 has it; the BV id is in the B站 稿件管理.
- `EntryVideo.tsx` picks the player in this order:
  1. a saved manual choice (localStorage `an-video-src`);
  2. a mainland-China timezone, which gets B站 at once;
  3. otherwise a 3-second probe of a YouTube thumbnail, falling back to B站 if it fails.
- A switch button is always shown. EN pages fall back to the zh B站 copy (there are no EN B站 uploads).
