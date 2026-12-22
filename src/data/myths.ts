import type { Myth } from '../types'
import { MYTHS_EXTRA } from './myths-extra.ts'
import { APP_PLATFORM, filterMythsForPlatform } from './platform.ts'

/**
 * 每条都尽量做到：结论有出处、承认不确定的地方、说明这个说法当初是怎么来的。
 * 凡是「证据不足」而不是「已被证伪」的，正文里都会讲清楚区别。
 */
export const MYTHS: Myth[] = [
  // ─────────────────────────── 吃 ───────────────────────────
  {
    id: 'breakfast',
    category: 'eat',
    belief: '早上不吃饭对身体不好，会变胖、会伤胃',
    truth: '「不吃早饭会变胖」是反的：对照试验里，不吃早饭的人反而略轻一点。',
    detail:
      '多项随机对照试验的汇总分析发现，让原本不吃早饭的人开始吃，体重并不会下降；让原本吃早饭的人停下来，体重也不会上升——平均反而轻了约 0.44 公斤，因为吃早饭的那组一天总共多摄入了约 260 千卡。所谓「不吃早饭会让代谢变慢、身体进入饥荒模式」，在实验里没有出现。\n\n不过有一点要老实说：同一批研究里，不吃早饭的人低密度脂蛋白胆固醇（LDL-C）偏高一些。所以准确的结论不是「早饭没用」，而是「早饭跟胖瘦没有因果关系」。',
    origin:
      '几十年的观察性研究确实发现吃早饭的人普遍更瘦，于是被反复引用成「早饭减肥」。但吃早饭的人往往同时也睡得好、抽烟少、运动多——早饭更像是健康生活方式的一个标记，而不是原因。这个结论后来又被麦片广告推了一把。',
    instead:
      '按你自己的饥饿感来。真正影响体重的是一天总共吃了多少，不是分几顿吃。如果不吃早饭让你中午暴食，那就吃；如果不吃也很舒服，不用逼自己。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Sievert et al., BMJ 2019 —— 早餐与体重的随机试验汇总',
        url: 'https://www.bmj.com/content/364/bmj.l42',
      },
      {
        label: 'Bonnet et al., Obesity 2020 —— 不吃早餐与体成分的系统综述',
        url: 'https://onlinelibrary.wiley.com/doi/full/10.1002/oby.22791',
      },
    ],
    related: ['late-eating'],
  },
  {
    id: 'bone-soup',
    category: 'eat',
    belief: '骨头汤补钙，煮得越久越白越补',
    truth: '骨头汤里的钙少得可怜，那锅奶白色主要是脂肪。',
    detail:
      '钙以羟基磷灰石的形式牢牢锁在骨头的矿物结构里，普通炖煮温度根本溶不出来。实测下来，一碗骨头汤的钙含量通常只有每 100 毫升几毫克，和自来水差不多；要靠它补足一天所需的钙，得喝掉几十碗。\n\n汤熬成奶白色也不是「精华出来了」，那是脂肪被乳化成小液滴散射光线的结果——越白，往往意味着脂肪越多。加醋确实能溶出一点钙，但要溶出有意义的量，那个酸度已经没法喝了。',
    origin:
      '「以形补形」的老思路：骨头是钙做的，那喝骨头汤自然补钙。听上去顺理成章，只是没考虑钙到底溶不溶得出来。',
    instead:
      '要补钙，牛奶、酸奶、豆腐（石膏点的）、深绿色叶菜、带骨小鱼都比骨头汤高出一两个数量级。一杯牛奶约 250 毫克钙。汤可以喝，就当它是汤。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: '中国营养学会《中国居民膳食指南》—— 钙的食物来源',
        url: 'https://www.cnsoc.org/',
      },
    ],
    related: ['soup-nutrition', 'cramp-calcium'],
  },
  {
    id: 'leftovers',
    category: 'eat',
    belief: '隔夜菜有亚硝酸盐，吃了会致癌',
    truth: '及时冷藏的隔夜菜，亚硝酸盐远低于国家标准。真正的风险是细菌，不是癌。',
    detail:
      '多家机构做过实测：4°C 冷藏 24–48 小时的剩菜，亚硝酸盐增长非常缓慢，蔬菜类通常远低于腌渍蔬菜 20 mg/kg 的国标限量。而且亚硝酸盐本身不致癌，它需要在特定条件下与蛋白质分解产物结合成亚硝胺才有致癌性，日常饮食很难凑齐这些条件。\n\n关键变量不是「过了一夜」，而是「在什么温度下过的夜」。同样的菜放在 25°C 室温下 12 小时，亚硝酸盐就明显上升，有的会超标——但那时候更该担心的是细菌繁殖。',
    origin:
      '亚硝酸盐、亚硝胺、致癌，这三个词被压缩成了一句口号，中间的剂量和条件被省掉了。剂量决定毒性，这一步一省，结论就变形了。',
    instead:
      '菜做好后尽快分装、盖好、放冰箱（别等凉透，两小时内进冰箱）。绿叶菜尽量当顿吃完，剩的肉菜彻底加热再吃。凭味道和外观判断，别凭「隔了几夜」。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: '澎湃新闻 —— 隔夜菜亚硝酸盐实测',
        url: 'https://www.thepaper.cn/newsDetail_forward_13273228',
      },
      {
        label: '浙江在线 —— 隔夜菜实验报道',
        url: 'https://zjnews.zjol.com.cn/zjnews/tznews/201603/t20160316_607651.shtml',
      },
    ],
    related: ['moldy-fruit'],
  },
  {
    id: 'msg',
    category: 'eat',
    belief: '味精吃多了对身体不好，会掉头发、口渴',
    truth: '几十年双盲试验没能重复出「味精敏感」，谷氨酸钠和番茄、奶酪里的谷氨酸是同一种东西。',
    detail:
      '在双盲对照条件下——受试者不知道自己吃的是味精还是安慰剂——所谓的头痛、潮红、心悸等症状无法被稳定重复出来。多国食品安全机构（包括 FDA、欧盟 EFSA、联合国粮农组织／世卫组织联合专家委员会）复审后都把味精列为一般认为安全。\n\n谷氨酸本身广泛存在于番茄、海带、帕玛森奶酪、母乳里。你的身体分不出这个谷氨酸是从海带来的还是从发酵罐来的。',
    origin:
      '1968 年《新英格兰医学杂志》登过一封读者来信，作者描述自己在中餐馆吃完饭后不适，猜测可能与味精有关。这封信催生了「中餐馆综合征」这个说法，媒体广泛传播，之后半个世纪的对照试验都没能支持它。这个标签本身也带着当年对华人餐馆的偏见。',
    instead:
      '正常用就行。味精的钠含量约为食盐的三分之一，用它替代一部分盐反而能降低总钠摄入。真要控制的是总钠，不是味精。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'FDA —— Questions and Answers on MSG',
        url: 'https://www.fda.gov/food/food-additives-petitions/questions-and-answers-monosodium-glutamate-msg',
      },
    ],
    related: ['detox', 'iodine-salt'],
  },
  {
    id: 'collagen',
    category: 'eat',
    belief: '吃猪蹄、燕窝、银耳补胶原蛋白，皮肤会变好',
    truth: '胶原蛋白进了胃就被拆成氨基酸，身体不会把它原样送到你脸上。',
    detail:
      '胶原蛋白是大分子蛋白质，无法整块穿过肠壁。它会被消化酶切成氨基酸和小肽，进入身体的公共氨基酸池，然后按照身体自己的优先级去合成需要的东西——可能是肌肉，可能是酶，轮不到你指定「请送到法令纹」。\n\n近年确实有一些关于水解胶原肽的试验报告了皮肤含水量和弹性的小幅改善，机制可能和特定小肽的信号作用有关。但那是特定剂量的补充剂，不等于炖猪蹄；而且这类研究不少由厂商资助，样本小，结论还谈不上稳固。',
    origin:
      '还是「以形补形」：皮肤里有胶原蛋白，那就吃胶原蛋白。名字对上了，代谢过程被跳过了。',
    instead:
      '皮肤最怕的是紫外线。防晒霜、帽子、不抽烟、睡够觉，这几样的证据强度远超任何口服胶原。猪蹄好吃就吃，但它主要给你的是脂肪。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Harvard Health —— Considering collagen drinks and supplements?',
        url: 'https://www.health.harvard.edu/blog/considering-collagen-drinks-and-supplements-202304122911',
      },
    ],
  },
  {
    id: 'eight-glasses',
    category: 'eat',
    belief: '每天必须喝够八杯水',
    truth: '「八杯」这个数字没有实验依据，而且它漏算了食物里的水。',
    detail:
      '这个建议常被追溯到 1945 年美国国家研究委员会的一份文件，原文建议成人每天约 2.5 升水——但紧接着有一句话：「其中大部分包含在预制食品中。」后半句在传播中被弄丢了，剩下一个赤裸裸的数字。\n\n人体有相当精密的渗透压调节系统，口渴就是它的输出信号。除非你在高温下劳作、发烧、腹泻，或者有医生特别叮嘱，跟着渴感喝就够了。反过来，短时间内灌下大量水稀释血钠，是有致命风险的（运动性低钠血症）。',
    origin:
      '一句被截断的引用，加上瓶装水行业几十年的顺水推舟。',
    instead:
      '渴了就喝。想要一个粗略的自查指标，看尿色：淡黄色说明水分充足，深黄说明该喝了。汤、粥、水果、茶、咖啡都算数。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Valtin, Am J Physiol 2002 —— "Drink at least eight glasses of water a day." Really?',
        url: 'https://journals.physiology.org/doi/full/10.1152/ajpregu.00365.2002',
      },
    ],
    related: ['coffee-dehydrate', 'alkaline-diet', 'water-meal'],
  },
  {
    id: 'coffee-dehydrate',
    category: 'eat',
    belief: '咖啡和茶利尿，越喝越缺水，不能算进喝水量',
    truth: '适量咖啡是净补水的——它带进来的水比多排掉的那点多得多。',
    detail:
      '咖啡因确实有轻微利尿作用，但一杯咖啡里 98% 以上是水。对照试验直接比较过喝咖啡和喝等量白水的人，全天体液状态没有显著差别。日常习惯喝咖啡的人还会对咖啡因的利尿作用产生耐受。',
    origin:
      '把「有利尿作用」直接等同于「会让你脱水」，跳过了净收支这一步。',
    instead:
      '咖啡和茶可以正常计入每天的液体摄入。真需要注意的是别喝太晚影响睡眠——咖啡因半衰期约 5 小时。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Killer et al., PLoS ONE 2014 —— 咖啡与白水的补水效果对照试验',
        url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0084154',
      },
    ],
    related: ['eight-glasses', 'pregnancy-taboos'],
  },
  {
    id: 'spicy-ulcer',
    category: 'eat',
    belief: '吃辣会吃出胃溃疡',
    truth: '绝大多数胃溃疡是幽门螺杆菌感染或止痛药引起的，不是辣椒。',
    detail:
      '1980 年代，澳大利亚的 Barry Marshall 和 Robin Warren 提出胃溃疡由幽门螺杆菌引起。当时主流观点认为是压力和辛辣饮食，没人信，Marshall 索性自己喝下一培养皿细菌，把自己搞出了胃炎。两人在 2005 年拿到诺贝尔生理学或医学奖。\n\n今天已知的两大主因是幽门螺杆菌感染和长期服用非甾体抗炎药（布洛芬、阿司匹林这类）。辣椒素可能刺激已经存在的溃疡让你难受，但它不制造溃疡。',
    origin:
      '「吃辣以后胃疼」是真实体验，但那是刺激症状，不等于造成了损伤。相关被读成了因果。',
    instead:
      '反复上腹痛、饱胀、黑便，去查幽门螺杆菌（呼气试验很方便），别自己戒辣了事。长期吃止痛药的人尤其要警惕。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: '诺贝尔奖官网 —— 2005 年生理学或医学奖',
        url: 'https://www.nobelprize.org/prizes/medicine/2005/summary/',
      },
    ],
    related: ['porridge-stomach'],
  },
  {
    id: 'moldy-fruit',
    category: 'eat',
    belief: '水果烂了一小块，把坏的地方切掉就能吃',
    truth: '这条是反的——霉菌毒素早就扩散到你看不见的地方了。',
    detail:
      '你看到的那块霉斑只是霉菌的「果实」，菌丝已经在柔软多汁的果肉里蔓延开，展青霉素这类毒素也随之扩散。研究测过，在肉眼可见霉斑之外的「好」果肉里，仍能检出毒素。展青霉素耐热，煮了也不管用。\n\n有个例外：硬质食物。硬奶酪、胡萝卜、卷心菜这类水分低、结构致密的东西，霉菌不易深入，切掉霉斑周围 2–3 厘米可以继续吃。软的（水果、面包、软奶酪、果酱）整个扔掉。',
    origin:
      '这条不是老人言，是「看不见就等于没有」的直觉，加上不舍得扔。',
    instead:
      '软质食物长霉了整个丢掉。硬质食物切掉霉斑及周围 2–3 厘米，刀不要碰到霉斑。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'USDA —— Molds on Food: Are They Dangerous?',
        url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/molds-food-are-they-dangerous',
      },
    ],
    related: ['leftovers'],
  },
  {
    id: 'honey-crystal',
    category: 'eat',
    belief: '蜂蜜结晶了说明掺了糖，是假蜂蜜',
    truth: '结晶恰恰是天然蜂蜜的正常物理现象，和真假无关。',
    detail:
      '蜂蜜是葡萄糖和果糖的过饱和溶液。葡萄糖溶解度较低，温度降低时会自然析出成晶体。结晶快慢取决于蜜源——油菜蜜、椴树蜜葡萄糖比例高，很容易结晶；洋槐蜜、枣花蜜果糖多，常年不结晶。\n\n所以「不结晶」也不代表是假的。想恢复液态，把蜜罐坐在 40°C 左右的温水里慢慢化开就行，别直接加热或微波。',
    origin: '「纯天然 = 永远清澈透亮」的想象，正好和事实反过来。',
    instead: '看蜜种，别看结晶。真假蜂蜜要靠检测，肉眼判断基本不可靠。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'National Honey Board —— Honey crystallization',
        url: 'https://honey.com/',
      },
    ],
    related: ['honey-for-sugar'],
  },
  {
    id: 'honey-for-sugar',
    category: 'eat',
    belief: '用蜂蜜代替白糖，就算控糖了',
    truth: '蜂蜜里的糖本来就属于「要少吃」的游离糖，把白糖换成蜂蜜，糖还是糖。',
    detail:
      '世界卫生组织（2015）对「游离糖」的定义，包括加入食物的单糖和双糖，以及天然存在于蜂蜜、糖浆、果汁、浓缩果汁中的糖。它建议游离糖低于每日总能量的 10%（强推荐），最好低于 5%（条件推荐）。中国营养学会《中国居民膳食指南（2022）》的建议是：添加糖每天不超过 50 克，最好控制在 25 克以下。（我们没有查到这版指南专门把蜂蜜列为添加糖的原文，所以蜂蜜这一点只引用世界卫生组织的定义。）\n\n再算一笔账：按美国农业部 FoodData Central 的数据，每 100 克蜂蜜含总糖 82.1 克，一汤匙是 21 克，21 × 0.821 约等于 17 克（这是我们自己的换算，所以说「左右」）。17 克，差不多已经是一天最好不超过的 25 克的三分之二。\n\n同一条抗老视频里的另一条建议是「先吃菜再吃饭，餐后血糖能低将近 40%」，只对了一半。确实有研究：2015 年发表在 Diabetes Care 上的一项研究，11 位超重或肥胖、正在服用二甲双胍的 2 型糖尿病患者吃同样的一顿饭，「先吃菜和蛋白质、主食最后」与「先吃主食」相比，饭后 30、60、120 分钟的血糖分别低约 28.6%、36.7%、16.8%。所以「将近 40%」最接近的只是饭后一小时那一个时间点；而且只有 11 个人，全是糖尿病患者并且都在服药。后来的研究（2019 年 15 位糖尿病前期患者；2025 年 meta 分析；2026 年纳入 6 项研究、144 人的系统综述）看到了类似的趋势，但后者的证据把握度（GRADE）为「低」，各研究之间差别也很大。结论：先吃菜值得试、没坏处，但「低四成」不能套在每个人身上。',
    origin:
      '蜂蜜是天然的、不经精炼，听上去就比白糖「干净」，于是「换成蜂蜜」被当成一种控糖办法。这个说法在一条很火的抗老视频里出现，和「先吃菜再吃饭」放在一起讲，听上去都像是简单可行的健康小窍门。（我们不点名那条视频，只核对这两句话。）',
    instead:
      '想控糖，办法是少放，不管放的是白糖还是蜂蜜；添加糖每天最好不超过 25 克。蜂蜜当调味可以，别当作「不算糖」。先吃菜再吃饭可以试，但别指望固定的降幅。本条是科普，不构成医疗建议；糖尿病患者的饮食请听医生的。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'WHO —— Guideline: Sugars intake for adults and children（2015，游离糖的定义与 10% / 5% 建议）',
        url: 'https://www.who.int/mediacentre/news/releases/2015/sugar-guideline/en/',
      },
      {
        label: '中国营养学会《中国居民膳食指南（2022）》核心推荐 —— 添加糖每天不超过 50 克，最好 25 克以下',
      },
      {
        label: 'USDA FoodData Central —— Honey（SR Legacy，FDC 169640）',
        url: 'https://fdc.nal.usda.gov/fdc-app.html#/food-details/169640/nutrients',
      },
      {
        label: 'Shukla et al., Diabetes Care 2015 —— 进食顺序对餐后血糖和胰岛素的影响（11 位 2 型糖尿病患者）',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4876745',
      },
      {
        label: 'Shukla et al., Diabetes Obes Metab 2019 —— 糖尿病前期患者的进食顺序与餐后血糖（15 人）',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30101510/',
      },
      {
        label: 'Acta Diabetologica 2025 —— 2 型糖尿病营养素进食顺序的 meta 分析',
        url: 'https://link.springer.com/article/10.1007/s00592-025-02586-0',
      },
      {
        label: 'McKenzie et al., Endocrinol Diabetes Metab 2026 —— 系统综述（6 项研究、144 人，GRADE 低）',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13121093/',
      },
    ],
    related: ['honey-crystal', 'sugar-hyper', 'juice-fruit'],
  },
  {
    id: 'microwave',
    category: 'eat',
    belief: '微波炉有辐射，加热的东西致癌、营养全被破坏',
    truth: '微波是非电离辐射，只能让水分子转动生热，改变不了食物的化学结构。',
    detail:
      '「辐射」这个词涵盖了从无线电波到伽马射线的一大片光谱。能打断化学键、损伤 DNA 的是电离辐射（X 射线、伽马射线）。微波的能量比可见光还低几个数量级，它做的事就是让水分子快速振动、互相摩擦生热——和火烤、水煮的本质区别只在加热方式。\n\n营养方面，微波往往还占优：加热时间短、用水少，水溶性维生素（维生素 C、部分 B 族）的流失通常比长时间水煮更少。',
    origin:
      '「辐射」一词在中文语境里几乎等同于核辐射，一个词把两类完全不同的物理现象绑在了一起。',
    instead:
      '正常用。要注意的是容器——用标注「微波炉适用」的器皿，避免普通塑料盒和保鲜膜直接接触高温食物。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'FDA —— Microwave Ovens: 辐射类型与安全性',
        url: 'https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens',
      },
    ],
    related: ['phone-radiation'],
  },
  {
    id: 'soup-nutrition',
    category: 'eat',
    belief: '汤熬久了精华都在汤里，喝汤比吃肉有营养',
    truth: '蛋白质基本还在肉里。汤里溶出来的主要是水、脂肪、嘌呤和游离氨基酸。',
    detail:
      '实测显示，长时间炖煮后，肉中的蛋白质只有很小一部分溶入汤中——大头仍留在肉块里。汤好喝，是因为溶出了游离氨基酸、核苷酸和脂肪，这些负责风味，不负责营养密度。\n\n另外，肉汤嘌呤含量不低，痛风或高尿酸的人要特别注意；浓汤的钠含量往往也很高。',
    origin:
      '「汤浓味鲜 = 营养都出来了」的直觉。味道浓度和营养密度是两回事。',
    instead: '汤和肉一起吃。真觉得肉柴，那也是口感问题，不是营养跑了。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: '中国营养学会 —— 膳食指南科学研究报告',
        url: 'https://www.cnsoc.org/',
      },
    ],
    related: ['bone-soup', 'postpartum-confinement'],
  },
  {
    id: 'egg-yolk',
    category: 'eat',
    belief: '蛋黄胆固醇高，一天不能超过一个鸡蛋',
    truth: '对大多数人来说，吃进去的胆固醇对血液胆固醇影响有限。',
    detail:
      '肝脏每天自己合成的胆固醇，远超一般饮食摄入量，而且会根据吃进来的量自动调节产量。基于这些证据，美国 2015–2020 版膳食指南取消了「每日胆固醇摄入不超过 300 毫克」的硬性上限。\n\n要留一句余地：约 15–25% 的人属于「高反应者」，饮食胆固醇对他们血脂的影响更明显；糖尿病患者的相关研究结论也更复杂。真正对血液 LDL 影响更大的，一般是饱和脂肪和反式脂肪——也就是煎蛋时那块黄油，而不是蛋黄本身。',
    origin:
      '早年研究发现血胆固醇高与心血管病相关，就顺推「少吃含胆固醇的食物」。中间那一步——吃进去的会不会变成血里的——当时没验证。',
    instead:
      '健康人每天一到两个全蛋没有问题。已有心血管疾病或血脂异常的，按医生的建议来。别为了躲胆固醇只吃蛋白——蛋黄里有胆碱、叶黄素和大部分维生素。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: '美国膳食指南 2015–2020 —— 取消胆固醇摄入上限',
        url: 'https://health.gov/our-work/nutrition-physical-activity/dietary-guidelines/previous-dietary-guidelines/2015',
      },
    ],
  },
  {
    id: 'five-second',
    category: 'eat',
    belief: '掉地上五秒内捡起来还能吃',
    truth: '细菌转移在接触的瞬间就发生了，不看秒表。',
    detail:
      '罗格斯大学做过一项系统实验，用四种表面（不锈钢、瓷砖、木头、地毯）和四种食物，测试 1 秒到 300 秒的接触时间。结论是：时间确实有影响——放得越久转移越多——但转移在接触的第一瞬间就已经开始，不存在「五秒安全窗」。\n\n影响更大的其实是食物的含水量和地面材质。西瓜片沾到的细菌最多，软糖最少；地毯的转移率反而低于瓷砖。',
    origin:
      '这是个人人都想相信的规则，所以没人愿意去验证它。它的功能是给「我要吃掉它」提供一个体面的理由。',
    instead: '看掉在哪儿。自家刚拖过的地板上掉块饼干，风险很低；公共场所的地面，扔了吧。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Miranda & Schaffner, Appl Environ Microbiol 2016 —— 五秒规则实验',
        url: 'https://journals.asm.org/doi/10.1128/AEM.01838-16',
      },
    ],
    related: ['swallowed-gum'],
  },
  {
    id: 'late-eating',
    category: 'eat',
    belief: '过了八点吃东西一定会胖，睡前吃的全变成脂肪',
    truth: '决定胖瘦的是一天的总热量，不是时钟。',
    detail:
      '脂肪不会因为天黑了就换一套代谢规则。在总热量相同的对照研究里，把同样的食物分配到不同时间，体重变化差异很小。\n\n不过这条要给昼夜节律留个位置：确实有研究发现，同样的热量在晚上吃，餐后血糖反应更差、饱腹感更低，而且深夜进食的人往往一天吃得更多。所以准确的说法是——晚吃本身不直接变脂肪，但它容易让你吃得更多、睡得更差。',
    origin:
      '「晚上不消耗热量，所以会囤起来」——但基础代谢在睡觉时也一直在运转，占了一天消耗的大头。',
    instead:
      '关注一天总量。真的饿了就吃点，蛋白质加纤维，别吃到撑影响睡眠。反流的人睡前 2–3 小时别吃。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Vujović et al., Cell Metabolism 2022 —— 晚进食对能量消耗与食欲调节的影响',
      },
    ],
    related: ['breakfast'],
  },
  {
    id: 'porridge-stomach',
    category: 'eat',
    belief: '胃不好就喝粥养胃',
    truth: '粥好消化，但它不修胃；对反流的人还可能帮倒忙。',
    detail:
      '「养胃」这个说法本身就很模糊。粥的确容易消化、对急性期的胃减轻了负担，短期喝没问题。但它是高升糖、低蛋白的流质，长期以粥为主食容易蛋白质摄入不足。\n\n对胃食管反流的人，大量流质会让胃内容物体积增大、更容易反上来；粥不需要充分咀嚼，也少了唾液和咀嚼带来的那部分消化准备。',
    origin: '把「好消化」直接等同于「有治疗作用」。前者是真的，后者没有依据。',
    instead:
      '胃病要找原因——幽门螺杆菌、药物刺激、反流，各有各的处理方式。日常规律吃饭、别过烫过辣、戒烟限酒，比换成粥有用。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— GERD 生活方式管理',
        url: 'https://www.mayoclinic.org/diseases-conditions/gerd/diagnosis-treatment/drc-20361959',
      },
    ],
    related: ['spicy-ulcer', 'water-meal'],
  },
  {
    id: 'detox',
    category: 'eat',
    belief: '要定期排毒、清宿便，喝果汁断食排出体内垃圾',
    truth: '肝和肾一天 24 小时都在做这件事，它们不需要果汁的帮助。',
    detail:
      '「毒素」在这类宣传里从来不指名道姓——问是哪一种毒素、用什么指标衡量排出了多少，一般得不到答案。人体的解毒系统（肝脏的两相代谢、肾脏滤过、肠道排泄、肺、皮肤）是持续运转的。\n\n「宿便」在解剖学上不存在这个东西；结肠不会累积一层几公斤重的陈年残渣。灌肠和大剂量泻药反而可能造成电解质紊乱、脱水，严重的会损伤肠道菌群和黏膜。',
    origin:
      '19 世纪流行过一种「自体中毒」理论，认为肠道内容物腐败会毒害全身，当时甚至有医生为此切除结肠。理论早已被推翻，但「体内有毒需要清」这个意象留了下来，成了极好的营销框架。',
    instead:
      '想帮肝肾减负，就是老三样：少喝酒、别乱吃来路不明的补剂、吃够纤维和水。真的怀疑中毒（重金属、药物），去医院做检测。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NIH NCCIH —— "Detoxes" and "Cleanses": What You Need To Know',
        url: 'https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know',
      },
    ],
    related: ['msg', 'alkaline-diet', 'juice-fruit', 'magnet-bracelet', 'craving-deficiency', 'daily-bowel'],
  },
  {
    id: 'swallowed-gum',
    category: 'eat',
    belief: '吞下去的口香糖会粘在肠子里，七年才排得出来',
    truth: '胶基确实消化不了，但消化道对付它的办法是推出去——几天内随粪便排出。',
    detail:
      '口香糖的胶基抗酸抗酶，这正是它能越嚼越久的原因。但「消化不了」不等于「出不来」：消化道处理一切咽得下又消化不了的东西都用同一个办法——靠蠕动推着走，和食物残渣一起排出。这个过程通常以天计，谈不上年。\n\n真正需要留意的例外：短时间内吞下大量口香糖，尤其是小孩，有过极罕见的个案报告——它和其他不易消化的东西缠在一起形成粪石造成梗阻。也就是说，偶尔吞一次完全没事，把口香糖当糖吞不行。',
    origin:
      '一句标准的「吓唬小孩别乱吞东西」的说辞，精确到「七年」显得格外有依据。它大概把「胶基不可消化」这个真实事实，和「会在体内待很久」的想象拼在了一起。',
    instead:
      '嚼完吐到纸巾里包好扔掉。孩子偶尔吞了一次不用慌，更不用催吐——真到要担心的量，你会先看到他拿口香糖当饭吃。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Nemours KidsHealth —— What If I Swallow Gum?',
        url: 'https://kidshealth.org/en/kids/swallowed-gum.html',
      },
      {
        label: 'Mayo Clinic —— Swallowing gum: Is it harmful?（专家问答）',
      },
    ],
    related: ['five-second'],
  },
  {
    id: 'sugar-hyper',
    category: 'eat',
    belief: '孩子吃了糖会亢奋、坐不住、管不住',
    truth: '双盲试验里糖和行为兴奋没有因果关系——变的往往不是孩子，是大人的眼光。',
    detail:
      '1995 年《美国医学会杂志》（JAMA）汇总了当时所有设计合格的对照试验：一组孩子吃糖，另一组吃尝不出区别的安慰剂，在双盲条件下测量行为。结论是糖没有可检测到的兴奋或多动效应。\n\n更说明问题的是「期望实验」：研究者告诉妈妈「孩子刚吃了糖」（实际吃的是安慰剂），妈妈们随即评价孩子更亢奋，录像里也能看到她们管得更紧、靠得更近。糖没变，变的是观察者。',
    origin:
      '生日聚会、甜饮料、兴奋的小孩总是一起出现，归因落在了最显眼的糖上——但聚会本身就够兴奋了。这个因果又恰好迎合「天然好、精制坏」的直觉。',
    instead:
      '限制糖的理由是龋齿和总热量，不是「怕亢奋」。孩子吃完糖真的很闹，先看看场合、睡眠和他到底多兴奋——再决定下次还带不带去生日会。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Wolraich et al., JAMA 1995 —— 糖与儿童行为认知的汇总分析',
        url: 'https://pubmed.ncbi.nlm.nih.gov/7474248/',
      },
      {
        label: 'Hoover & Milich, J Abnorm Child Psychol 1994 —— 母亲期望效应实验',
      },
    ],
    related: ['juice-fruit', 'craving-deficiency', 'honey-for-sugar'],
  },
  {
    id: 'carrot-vision',
    category: 'eat',
    belief: '多吃胡萝卜视力好，晚上也看得清',
    truth: '维生素 A 缺乏确实会导致夜盲，但你不缺的话，吃再多也吃不出「夜视仪」。',
    detail:
      '胡萝卜富含 β-胡萝卜素，是维生素 A 的原料，而维生素 A 是视网膜感光物质的必需成分。严重缺乏维生素 A 会造成夜盲甚至失明——这部分是真的。但逻辑到此为止：对摄入正常的人来说，额外补充并不能提升视力，就像油箱加满油不会让车跑得更快。\n\nβ-胡萝卜素吃太多的真实后果是胡萝卜素血症：皮肤发黄，手掌脚掌最明显。无害，停吃就退——只是你得到的不是「看得更清」，而是「看起来更黄」。',
    origin:
      '二战时英国皇家空军装备了机载雷达，夜间拦截成功率大增。为了掩盖雷达的存在，英军对外宣称飞行员靠大量吃胡萝卜获得了夜间视力，还专门做了宣传海报。这场宣传太成功，战后几十年全世界的家长都在用它劝孩子吃胡萝卜。',
    instead:
      '胡萝卜是好蔬菜，正常吃就行。看东西模糊去验光——真正常见的夜间视力问题是度数不准、散光没矫正、白内障早期，这些胡萝卜都帮不上。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Smithsonian Magazine 2013 —— A WWII Propaganda Campaign Popularized the Myth That Carrots Help You See in the Dark',
        url: 'https://www.smithsonianmag.com/arts-culture/a-wwii-propaganda-campaign-popularized-the-myth-that-carrots-help-you-see-in-the-dark-28812484/',
      },
    ],
    related: ['glasses-worse'],
  },

  {
    id: 'juice-fruit',
    category: 'eat',
    belief: '鲜榨果汁等于吃水果，还更好吸收',
    truth: '差远了——榨汁丢掉了膳食纤维和饱腹感，留下的是一杯游离糖。',
    detail:
      '完整水果里的糖被细胞壁包着，消化吸收慢；榨成汁之后糖被释放出来，按世界卫生组织的分类属于「游离糖」，和饮料里的添加糖是同一类、同样需要限制。果汁的升糖速度接近含糖饮料，而且液体不顶饱，一杯下去可能就是两三个水果的糖，你还觉得挺健康。\n\n美国儿科学会 2017 年的建议说得更直白：1 岁以内婴儿不要喝果汁，大一点的孩子也要限量——直接吃水果永远更好。要留余地的是：果汁不是毒药，偶尔喝一杯没事，问题是把它当健康食品天天喝。',
    origin:
      '果汁从诞生起就是当健康食品卖的——「浓缩果园精华」听起来比「糖水」高级。自家榨的又多一层「无添加」光环，但无添加改变不了糖被释放出来这件事。',
    instead:
      '直接吃水果，喝白水。真想喝果汁，控制在一小杯（约 150 毫升）以内，而且别拿它顶替水果份额。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Heyman & Abrams, Pediatrics 2017 —— 美国儿科学会果汁建议',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28562300/',
      },
      {
        label: 'WHO —— 游离糖定义包含果汁（Guideline: Sugars intake, 2015）',
      },
    ],
    related: ['detox', 'sugar-hyper', 'honey-for-sugar'],
  },

  {
    id: 'water-meal',
    category: 'eat',
    belief: '吃饭时喝水会冲淡胃液，影响消化',
    truth: '消化系统没那么脆弱——随餐喝水不耽误消化，有时还帮点忙。',
    detail:
      '「冲淡胃液就消化不动」低估了胃的调节能力：胃酸分泌随进食动态调整，一餐里喝的那杯水对胃内酸碱度的影响，身体随手就补回来了。Mayo Clinic 的专家问答说得很直白：随餐喝水不会干扰消化，反而有助于软化食物、顺利吞咽。\n\n要留余地：胃食管反流的人一餐灌太多水会胀、会加重反流感——那是容量问题，不是「稀释胃酸」；做完减重手术的人另有专门医嘱，不在这条讨论范围。',
    origin:
      '这句大概率跟「趁热吃」「吃饭别说话」出自同一套餐桌管教——出发点多半是让孩子专心吃饭，说重了就成了生理学断言。',
    instead:
      '想喝就喝，正常量就好。真正要留意的是拿含糖饮料下饭——那杯饮料的热量才是实打实的。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Water after meals: Does it disturb digestion?',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/expert-answers/water-after-meals/faq-20058394',
      },
    ],
    related: ['eight-glasses', 'porridge-stomach'],
  },

  {
    id: 'craving-deficiency',
    category: 'eat',
    belief: '特别想吃某样东西，说明身体缺它含有的营养',
    truth: '渴望基本不来自营养缺乏——它更多是心理、激素和节食限制的产物。唯一的例外是缺铁导致的异食癖。',
    detail:
      '「想吃巧克力是缺镁」「想吃红肉是缺蛋白质」这类对应关系流传很广，但从生物-心理-社会角度系统梳理过证据的综述结论很清楚：食物渴望和营养缺乏之间没有可靠的对应。实验里能稳定预测渴望的是另一些因素：正在节食限制、情绪波动、以及刚看到闻到食物线索。\n\n唯一有扎实证据的例外：缺铁的人可能出现「异食癖」——特别想吃冰块、泥土这类没有营养的东西，补铁之后这种渴望会消失。注意方向是反的：缺什么偏想吃不含它的东西，这个机制和「身体缺什么就馋什么」恰好相反。',
    origin:
      '「身体比你自己更知道需要什么」听起来既神秘又体贴，还顺带赦免了嘴馋——不是我想吃，是身体需要。把欲望正当化的说法，从来传得都快。',
    instead:
      '想吃就吃一点，没关系。频繁失控的嘴馋，先检查睡眠、压力和是不是吃得太克制；如果突然特别想吃冰、墙皮这类东西，去查一下铁蛋白。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Rogers & Smit, Pharmacol Biochem Behav 2000 —— 从生物-心理-社会视角审视食物渴望的证据',
        url: 'https://pubmed.ncbi.nlm.nih.gov/10837838/',
      },
      {
        label: 'Mabe et al., Transfus Med 2022 —— 异食癖（嗜冰）与缺铁的关联',
        url: 'https://pubmed.ncbi.nlm.nih.gov/35750589/',
      },
    ],
    related: ['sugar-hyper', 'detox'],
  },

  // ─────────────────────────── 身体 ───────────────────────────
  {
    id: 'wet-hair',
    category: 'body',
    belief: '洗完头不吹干会有湿气，会头疼、会感冒',
    truth: '感冒由病毒引起。头发湿着会让你难受，但不会凭空变出病毒。',
    detail:
      '英国的普通感冒研究单位做过经典实验：让志愿者受冷、淋湿，再和保暖组比较感冒发生率，两组没有差别——除非他们体内本来就带着病毒。也就是说，受凉可能让已经潜伏的感染更快表现出症状，但它不制造感染。\n\n至于「湿气」，这是中医的一套理论概念，和现代医学里的病因学不是同一个体系，也没有对应的可测量指标。头发湿着睡觉真实存在的问题是别的：头皮长时间潮湿容易滋生马拉色菌、加重脂溢性皮炎，湿发摩擦枕头也更容易断。',
    origin:
      '冬天感冒确实多，而冬天也正是头发不容易干、容易受凉的季节。两件事同时发生，被读成了一件导致另一件。真正的原因更可能是室内聚集、通风差和空气干燥让病毒更易传播。',
    instead:
      '想吹就吹，主要是为了舒服和护发，不是为了防感冒。防感冒最有效的还是洗手、通风、少摸脸、该打疫苗打疫苗。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic Health System —— Can wet hair make you sick?',
        url: 'https://www.mayoclinichealthsystem.org/hometown-health/speaking-of-health/can-wet-hair-make-you-sick',
      },
      {
        label: 'Eccles, Common cold 综述（PMC）',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10324571/',
      },
    ],
    related: ['vitamin-c', 'sick-yearly', 'ac-facial-paralysis'],
  },
  {
    id: 'knuckle-crack',
    category: 'body',
    belief: '掰手指会得关节炎，手指会变粗',
    truth: '声音来自关节液里气泡的形成，和关节炎没有已知联系。',
    detail:
      '那声「咔」是关节腔内压力骤降时溶解气体形成气泡的声音（2015 年有研究用实时核磁共振拍到了这个过程）。\n\n加州有位医生 Donald Unger 用六十年时间做了一个单人对照实验：只掰左手，右手不掰。六十年后两只手都没有关节炎。他因此获得 2009 年搞笑诺贝尔奖。更正式的人群研究也没有发现掰手指与骨关节炎的关联。\n\n一项较早的研究提到长期掰手指的人可能握力略低、手部软组织肿胀稍多，但样本小，后续研究未能稳定重复。',
    origin: '关节响听起来就像有什么东西在磨损，直觉上很有说服力。',
    instead: '想掰就掰。如果关节响的同时伴有疼痛、肿胀或卡住，那才需要看医生——那不是这回事。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Kawchuk et al., PLoS ONE 2015 —— 实时核磁下的关节弹响',
        url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0119470',
      },
      {
        label: 'Unger, Arthritis & Rheumatism 1998 —— 六十年单人实验',
        url: 'https://pubmed.ncbi.nlm.nih.gov/9588755/',
      },
    ],
  },
  {
    id: 'gray-hair',
    category: 'body',
    belief: '拔一根白头发会长出十根',
    truth: '一个毛囊只能长一根头发。拔掉它，最多还是长回一根。',
    detail:
      '毛囊的数量在出生时就基本定了，拔掉一根头发不会激活周围的毛囊，也不会让它们改变颜色。反复拔同一个位置倒是可能损伤毛囊，导致那里以后长不出来——效果和传说正好相反。\n\n白头发看起来「越来越多」是真的，但那是色素干细胞随年龄自然耗竭的过程，和你拔不拔没关系。',
    origin:
      '人在发现第一根白发时才开始留意头发，于是接下来注意到的每一根都像是「新长的」。典型的注意力偏差。',
    instead: '想去掉就剪掉，别拔。染发是另一个选择，接受也是。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Scientific American —— Why does hair turn gray?',
        url: 'https://www.scientificamerican.com/article/why-does-hair-turn-gray/',
      },
    ],
    related: ['shaving', 'cotton-swab'],
  },
  {
    id: 'shaving',
    category: 'body',
    belief: '剃了以后毛会长得更粗、更黑、更快',
    truth: '刀片只切断露在外面的部分，碰不到决定粗细颜色的毛囊。',
    detail:
      '天然的毛发末端是细而渐尖的，被剃刀切断后留下的是平整的横截面，摸起来扎手、看起来钝粗。加上新长出来的一小截还没被阳光和空气氧化褪色，显得更深。\n\n1928 年就有对照实验测量过剃毛前后的毛发直径和生长速度，没有发现差别，后续研究结论一致。',
    origin: '触感和视觉的变化是真实的，只是原因被归错了——变的是切口形状，不是毛本身。',
    instead: '按喜好来。想让重新长出来时不那么扎，可以试试蜡脱或激光——它们作用在毛囊层面。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Hair removal: Does shaved hair grow back thicker?',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/adult-health/expert-answers/hair-removal/faq-20058427',
      },
    ],
    related: ['gray-hair'],
  },
  {
    id: 'glasses-worse',
    category: 'body',
    belief: '近视戴眼镜会越戴越深，能不戴就别戴',
    truth: '恰恰相反——度数配得不足，近视进展可能更快。',
    detail:
      '有随机对照试验专门比较过「足矫」和「欠矫」两组儿童的近视进展，结果是欠矫组进展更快，试验因此被提前终止。故意配低度数不是保护，是放任。\n\n近视加深的主因是眼轴变长，这由遗传和环境（近距离用眼时间、户外光照不足）共同驱动，和你戴不戴眼镜无关。',
    origin:
      '孩子开始戴眼镜的年龄，正好也是近视自然进展最快的年龄段。同时发生，被读成了因果。',
    instead:
      '按验光结果足矫。控制进展有证据支持的手段：每天户外活动 2 小时、低浓度阿托品滴眼液、角膜塑形镜（OK 镜）、离焦框架镜——找眼科医生评估。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Chung, Mohidin & O’Leary, Vision Research 2002 —— 欠矫加快近视进展的随机试验',
      },
    ],
    related: ['blue-light', 'reading-dark', 'carrot-vision', 'lasik-cure'],
  },
  {
    id: 'blue-light',
    category: 'body',
    belief: '防蓝光眼镜能缓解眼疲劳、保护视力',
    truth: '2023 年 Cochrane 系统综述汇总 17 项随机试验：证据不支持这个说法。',
    detail:
      'Cochrane 综述纳入了六个国家的 17 项随机对照试验，结论是防蓝光镜片可能不会减轻用电脑时的眼疲劳症状，对睡眠质量大概也没有影响。至于对比敏感度、色觉辨别、黄斑健康这些指标，没有一项研究做了评估，所以完全无法判断。\n\n注意这是「证据不足以支持」，不是「已证明有害」。屏幕发出的蓝光强度，也远低于自然日光。',
    origin:
      '蓝光在高强度下确实能损伤视网膜细胞（体外实验和动物实验里），这部分是真的。营销把它平移到了日常屏幕的强度上，中间跳过了剂量。',
    instead:
      '眼疲劳主要来自持续近距离聚焦和眨眼减少。用 20-20-20 法则：每 20 分钟看 20 英尺（约 6 米）外 20 秒。调低屏幕亮度到和环境接近，必要时用人工泪液。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Singh et al., Cochrane Database Syst Rev 2023',
        url: 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013244.pub2/full',
      },
    ],
    related: ['glasses-worse', 'night-mode-phone'],
  },
  {
    id: 'reading-dark',
    category: 'body',
    belief: '在暗处看书、躺着看手机会把眼睛看坏',
    truth: '光线暗会让眼睛累，但不会造成永久损伤。真正影响近视的是户外时间太少。',
    detail:
      '昏暗环境下阅读会让人眯眼、眨眼减少、调节肌持续紧张，结果是酸胀、干涩、头痛——这些都是可逆的疲劳，休息后消退，没有证据显示它们会造成结构性损伤。\n\n近视这件事上，被反复验证的关键因素是户外光照。多项随机试验发现，增加学生每天户外活动时间能显著降低近视发生率。机制可能与高强度自然光刺激视网膜多巴胺释放、抑制眼轴增长有关。',
    origin:
      '「用眼过度伤眼睛」听起来天经地义，而且暗处看书之后眼睛确实难受，体验支持了这个结论。',
    instead:
      '开灯看书是为了舒服。真想保护孩子的视力，让他们每天在户外待够两小时——这比任何护眼灯、护眼贴的证据都硬。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'He et al., JAMA 2015 —— 增加户外活动降低儿童近视发生率的整群随机试验',
      },
    ],
    related: ['glasses-worse'],
  },
  {
    id: 'ten-percent-brain',
    category: 'body',
    belief: '人只用了大脑的 10%，开发剩下的就能变天才',
    truth: '功能成像显示大脑几乎所有区域都有活动，没有大片闲置的区域。',
    detail:
      'fMRI 和 PET 扫描能看到，即使在睡眠中，大脑各区域也保持着活动；一天之内，几乎所有脑区都会被用到。从演化角度也说不通：大脑只占体重 2%，却消耗约 20% 的能量，如果 90% 是闲置的，这种代价高昂的器官早就被自然选择裁掉了。\n\n更直接的反证是脑损伤——如果 90% 的脑组织没用，那么大部分中风和外伤应该不产生任何后果。事实显然不是这样。',
    origin:
      '来源已经很难考证，常被错误地归到爱因斯坦头上。可能源于早期神经科学对胶质细胞功能的误解，也可能来自「人的潜能远未发挥」这类励志说法的字面化。自我提升产业让它一直活着。',
    instead: '想提升认知能力，睡眠、有氧运动、学新技能的证据都比「开发潜能」的课程扎实得多。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Scientific American —— Do people only use 10 percent of their brains?',
        url: 'https://www.scientificamerican.com/article/do-people-only-use-10-percent-of-their-brains/',
      },
    ],
    related: ['left-right-brain'],
  },
  {
    id: 'antibiotics-cold',
    category: 'body',
    belief: '感冒了吃点消炎药（抗生素）好得快',
    truth: '普通感冒是病毒引起的，抗生素对病毒完全无效。',
    detail:
      '抗生素攻击的是细菌特有的结构——细胞壁、核糖体、代谢通路。病毒没有这些东西，所以抗生素找不到靶点。吃了不会缩短病程，只会带来腹泻、过敏等副作用，并推动耐药菌产生。\n\n黄绿色鼻涕也不代表细菌感染。那个颜色来自中性粒细胞里的髓过氧化物酶，是免疫反应本身的颜色，病毒感染中后期很常见。',
    origin:
      '「消炎药」这个中文俗称本身就是个大坑——它把抗生素和真正的抗炎药（布洛芬这类）混为一谈，让人以为凡是有炎症就该吃它。感冒本来 7–10 天自愈，吃药后好转的时间正好对上，强化了错觉。',
    instead:
      '对症处理：休息、补水、需要时用退烧止痛药。症状超过 10 天不见好、或先好转又突然加重伴高热，再去看医生评估是否继发细菌感染。抗生素处方交给医生。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— Antibiotic Prescribing and Use: Common Cold',
        url: 'https://www.cdc.gov/antibiotic-use/colds.html',
      },
    ],
    related: ['sick-yearly'],
  },
  {
    id: 'vitamin-c',
    category: 'body',
    belief: '感冒了赶紧补维生素 C，能好得快',
    truth: '对普通人群，维生素 C 既不能预防感冒，症状出现后再补也基本没用。',
    detail:
      'Cochrane 系统综述汇总了几十项试验：在一般人群中，常规补充维生素 C 不能降低感冒发生率。长期规律服用的人，病程平均缩短约 8%（成人）——大概就是十天的感冒变九天多一点。\n\n关键在于「长期规律服用」。症状已经出现后才开始吃，多数试验没有观察到效果。有一个例外人群：马拉松运动员、极寒环境作业者这类承受极端体力应激的人，补充维 C 确实显著降低了感冒风险。',
    origin:
      '诺贝尔奖得主莱纳斯·鲍林在 1970 年出版《维生素 C 与普通感冒》，大力推广大剂量疗法。他的声望让这个说法迅速普及，但后续的对照试验没有支持他的结论。',
    instead:
      '正常饮食就能满足需要，一个猕猴桃或半个甜椒就够一天的量。感冒了主要还是休息和补水。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Hemilä & Chalker, Cochrane Database Syst Rev —— Vitamin C for preventing and treating the common cold',
        url: 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD000980.pub4/full',
      },
    ],
    related: ['wet-hair', 'flu-shot', 'sick-yearly'],
  },
  {
    id: 'flu-shot',
    category: 'body',
    belief: '打了流感疫苗反而会得流感',
    truth: '灭活疫苗里的病毒已经没有活性，不可能引起流感。',
    detail:
      '注射用的流感疫苗是灭活疫苗或重组蛋白疫苗，里面没有能复制的病毒。接种后一两天的低热、乏力、注射部位酸痛，是免疫系统正在建立防护的正常反应，不是流感。\n\n人们产生这个印象通常有几个原因：疫苗需要约两周才能产生足够抗体，这期间感染了；或者得的是其他呼吸道病毒引起的感冒；或者当季流行株与疫苗株匹配不佳——疫苗有效性本来就不是 100%，通常在 40–60% 之间，但即使突破感染，重症和住院风险也显著降低。',
    origin: '时间上的巧合。接种季正好是呼吸道病毒高发季，「打完就病了」的经历非常容易发生。',
    instead:
      '每年流行季前接种，尤其是老人、慢性病患者、孕妇和小孩。它的价值不只是不得病，更是不得重症。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— Misconceptions about Seasonal Flu and Flu Vaccines',
        url: 'https://www.cdc.gov/flu/prevent/misconceptions.htm',
      },
    ],
    related: ['vitamin-c', 'mmr-autism'],
  },
  {
    id: 'cramp-calcium',
    category: 'body',
    belief: '腿抽筋就是缺钙，赶紧补钙',
    truth: '成年人夜间腿抽筋绝大多数与血钙无关，补钙通常没有效果。',
    detail:
      '血钙浓度受甲状旁腺激素严密调控，真正低到引发手足搐搦的低钙血症是明确的病理状态，通常还伴有口周麻木、手足痉挛等表现，不是「偶尔小腿抽一下」。\n\n常见的夜间腿抽筋，目前认为更多与肌肉疲劳、神经末梢异常放电有关，也可能与脱水、电解质紊乱、某些药物（利尿剂、他汀）、下肢血管或神经问题相关。多数情况找不到明确原因。',
    origin:
      '钙离子确实参与肌肉收缩和舒张，这是真的。但「参与这个过程」被推成了「缺它就会抽筋」，跳过了体内血钙其实非常稳定这一层。',
    instead:
      '抽筋当下：反方向拉伸（小腿抽筋就勾脚背、伸直膝盖）。预防：睡前拉伸小腿、注意补水、检查在用的药。频繁发作或伴随麻木无力，去查一下原因。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Muscle cramp',
        url: 'https://www.mayoclinic.org/diseases-conditions/muscle-cramp/symptoms-causes/syc-20350820',
      },
    ],
    related: ['bone-soup', 'sprain-heat'],
  },
  {
    id: 'tongue-map',
    category: 'body',
    belief: '舌头分区：舌尖尝甜、两侧尝酸、舌根尝苦',
    truth: '舌头上几乎每一处都能尝出全部基本味道。',
    detail:
      '这张图是彻底的误会。舌头各区域对不同味道的敏感度确实有极其轻微的差异，但差别小到没有实用意义——舌尖同样能尝出苦味，舌根同样能尝出甜味。\n\n味觉受体细胞分布在整个舌面乃至软腭和咽部的味蕾中，每个味蕾都包含能感受多种味道的受体细胞。',
    origin:
      '1901 年德国研究者 D. P. Hänig 测量了舌头不同区域的味觉阈值，发现了微小差异。1942 年哈佛心理学家 Edwin Boring 把这些数据翻译并绘成图表时，坐标处理不当，把「略微更敏感」画成了「只在这里敏感」。这张图进了教科书，流传了大半个世纪。',
    instead: '不用做什么。下次看到这张图，可以拿舌尖蘸一点苦的东西自己验证。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'ScienceAlert —— How a mistranslation made you think your tongue had taste zones',
        url: 'https://www.sciencealert.com/how-a-mistranslation-made-you-think-your-tongue-had-taste-zones',
      },
    ],
  },
  {
    id: 'left-right-brain',
    category: 'body',
    belief: '左脑管逻辑、右脑管艺术，开发右脑能让孩子更聪明',
    truth: '「左脑人／右脑人」在脑成像研究里找不到；稍复杂的任务，两侧半球都在协同。',
    detail:
      '某些功能确实有偏侧化：多数人的语言功能偏左半球，空间注意偏右半球——这是功能层面的统计倾向。但「一个人整体是左脑型还是右脑型」是另一回事。2013 年一项研究分析了上千人的静息态脑成像，没有找到任何人整体偏向使用某一侧半球的证据；说话、算数、画画、弹琴，样样都是两侧一起干。\n\n由此推出的「右脑开发班」「蒙眼识字」「全脑速读」就站不住了：它们承诺几天训练唤醒某一侧大脑，收费不菲，效果经不起对照检验，有的干脆靠小把戏（比如从眼罩缝里看）制造效果。',
    origin:
      '上世纪 60 年代对「裂脑人」（切断胼胝体的癫痫病人）的研究拿了诺贝尔奖：这些病人身上两侧半球表现出明确分工。这套严谨发现进入大众文化后被简化成「左脑逻辑、右脑艺术」的人格标签，然后被培训市场接手，变成一门生意。',
    instead:
      '想让大脑发育好，方法朴素得没什么可卖的：睡够、运动、阅读、丰富的玩耍和对话。没有任何短期课程能给大脑「扩容」。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Nielsen et al., PLoS ONE 2013 —— 上千人静息态脑成像检验左右脑假说',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23967180/',
      },
    ],
    related: ['ten-percent-brain'],
  },
  {
    id: 'mmr-autism',
    category: 'body',
    belief: '疫苗会导致自闭症，尤其是麻腮风三联疫苗',
    truth: '这个说法源自一篇因造假被撤稿的论文；此后覆盖上千万儿童的研究都没发现关联。',
    detail:
      '1998 年《柳叶刀》刊登了 Andrew Wakefield 的论文，声称麻腮风疫苗与自闭症有关。后来的调查揭出：数据被篡改，研究由起诉疫苗厂商的律师出资，Wakefield 本人还持有竞争疫苗的专利——利益冲突一样没披露。2010 年《柳叶刀》正式撤稿，英国医学总会吊销了他的行医资格，BMJ 的系列调查把这篇论文定性为「精心策划的骗局」。\n\n另一边是证据：丹麦一项覆盖五十多万儿童的研究直接比较了打过和没打过麻腮风疫苗的孩子，自闭症发生率没有差别；Cochrane 系统综述汇总了上千万儿童的数十项研究，结论相同。\n\n要说明的是：自闭症诊断率这些年确实在升高，但那是诊断标准放宽、识别能力提高的结果。它需要一个解释，而「疫苗」恰好有个听起来可信的叙事——打疫苗的年龄和确诊的年龄差不多大。',
    origin:
      '一篇造假论文，加上家长真实的无助，再加上媒体「两面各打一板」的报道方式。Wakefield 后来去了美国，至今仍活跃在反疫苗集会里。',
    instead:
      '按国家免疫规划接种。对疫苗成分、禁忌症有疑问，问接种门诊的医生，别问家长群。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Deer, BMJ 2011 —— 麻腮风疫苗骗局调查',
        url: 'https://www.bmj.com/content/342/bmj.c7452',
      },
      {
        label: 'Cochrane 系统综述 2020 —— 麻腮风疫苗与自闭症（上千万儿童）',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32309885/',
      },
    ],
    related: ['flu-shot', 'antiperspirant'],
  },

  {
    id: 'wine-heart',
    category: 'body',
    belief: '每天一杯红酒，软化血管、保护心脏',
    truth: '「适量饮酒有益健康」是观察性研究造出的假象；把研究偏差控制住后，少量饮酒并没有保护作用。',
    detail:
      '早期研究里有一条著名的 J 形曲线：少量饮酒的人死亡率比完全不喝的人还低。2023 年一项汇总了 107 个队列研究、近 500 万参与者的分析指出，这个「保护」很大程度来自研究方法的问题——很多「不喝酒」的对照组里混着因为生病才戒酒的人（前饮酒者偏差）。校正这些偏差之后，每天一两杯与死亡风险之间没有显著的负相关；风险从每天约 25 克酒精（不到两杯红酒）起开始上升，女性升得更早。\n\n要留余地：这说的是「为了健康去喝」没有依据，不是说喝一杯就会怎样。风险是剂量堆出来的。',
    origin:
      '「喝点反而更健康」是人人想听的消息，传播毫不费力，酒业也乐意资助和引用这类研究。再叠上「法国人吃黄油却心脏病少」的法国悖论，红酒就戴上了保健品的帽子。',
    instead:
      '不喝酒的人，没必要为了「保护心脏」开始喝。喝的人记住一句就够：少喝比多喝好，不喝最好——这是世界卫生组织 2023 年的原话。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Zhao et al., JAMA Netw Open 2023 —— 每日酒精摄入与全因死亡风险的汇总分析（107 个队列）',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37000449/',
      },
      {
        label: 'WHO 2023 —— No level of alcohol consumption is safe for our health',
        url: 'https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health',
      },
    ],
    related: ['alcohol-warm', 'nightcap', 'pregnancy-taboos'],
  },

  {
    id: 'antiperspirant',
    category: 'body',
    belief: '止汗剂堵住汗腺、毒素排不出去，会得乳腺癌',
    truth: '美国国家癌症研究所的结论：没有可靠证据把止汗剂和乳腺癌联系起来。',
    detail:
      '这个说法有两个零件：「铝盐堵汗腺让毒素淤积」和「腋下离乳腺近所以危险」。问题在于：铝盐只在皮肤表面形成暂时的浅表堵塞，而且汗液本来就不是排毒通道——「排毒」是肝和肾的活。大型病例对照研究比较过使用者和非使用者，乳腺癌风险没有差异；美国国家癌症研究所（NCI）在专题页里明确写了「没有结论性证据」。\n\n要留余地：刚剃完毛用会刺痛，那是皮肤刺激，不是中毒；对铝敏感的人选无铝香体剂就好。',
    origin:
      '1990 年代的连锁邮件最早散布了这个说法（中文圈后来换成朋友圈版本）。它完美命中了「现代化学品不可信」的情绪。',
    instead:
      '想用就用，按说明用。不放心就选无铝香体剂——为了气味管理，不是为了「防癌」。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'National Cancer Institute —— Antiperspirants/Deodorants and Breast Cancer',
        url: 'https://www.cancer.gov/about-cancer/causes-prevention/risk/myths/antiperspirants-fact-sheet',
      },
    ],
    related: ['mmr-autism', 'phone-radiation'],
  },

  {
    id: 'sick-yearly',
    category: 'body',
    belief: '每年感冒生病一两次是好事，把病「发出来」，顺便锻炼免疫力',
    truth: '生病不「排毒」也不「练兵」——感冒一次次得，只是因为感冒病毒有 200 多种，每种都得单独免疫一次。',
    detail:
      '普通感冒由 200 多种不同的病毒引起（鼻病毒、冠状病毒、腺病毒……），感染一次只对那一株产生比较牢固的免疫，下一株来了照样中招。没有任何生理机制需要靠「每年病一次」来维持，也没有证据说经常生病的人免疫系统更强。真正和抵抗力相关的，是睡眠、疫苗和基础疾病管理这些不怎么传奇的东西。\n\n要留余地：「卫生假说」确实讨论过生命早期接触微生物与过敏风险的关系——但那是关于环境中的微生物暴露，而且是流行病学层面的相关性，得不出「主动生病有益」的结论。',
    origin:
      '人们观察到小孩常感冒、大人感冒少，就脑补出「病多了就练出来了」。大人感冒少，是因为几十年里把常见毒株都碰过一遍了——是「碰巧都见过了」，不是「生病练出来的」。',
    instead:
      '感冒不值得追求，也不值得硬扛出自豪感。睡好、打流感疫苗、勤洗手；真病了就休息补水，不用安慰自己「这是身体在变好」。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— About Common Cold（200 多种病毒可致普通感冒）',
        url: 'https://www.cdc.gov/common-cold/about/index.html',
      },
    ],
    related: ['antibiotics-cold', 'vitamin-c', 'wet-hair', 'sweat-out-cold'],
  },
  {
    id: 'pregnancy-taboos',
    category: 'body',
    belief: '怀孕就得忌口忌动：咖啡、螃蟹、山楂都不能碰，最好一直躺着养着',
    truth: '孕期真正要忌的清单很短——酒、烟、生食、高汞鱼；多数「禁忌」没有证据，卧床保胎反而有害。',
    detail:
      '有据可查的孕期禁忌其实就几条：酒精（没有安全剂量）、吸烟、生肉生蛋和未巴氏消毒的乳制品（李斯特菌、弓形虫风险）、汞含量高的大型鱼类、咖啡因控制在每天 200mg 以内（ACOG 建议）。除此之外那份长长的忌口单——螃蟹「性寒滑胎」、山楂山楂糕「导致流产」、荔枝、酱油「孩子皮肤黑」——没有任何研究支持。早期流产一半以上是胚胎染色体异常导致的，和那天吃了什么基本无关。\n\n「躺着保胎」更要小心。Cochrane 综述没有找到卧床休息能预防流产的证据；针对早产风险的活动限制，随机试验同样不支持，而且卧床明确增加血栓、肌肉萎缩、骨质流失的风险——ACOG 和 SMFM 都不推荐把卧床当保胎手段。反倒是运动被推荐：没有并发症的孕妇每周至少 150 分钟中等强度活动，能降低妊娠糖尿病和子痫前期的风险。\n\n咖啡要留余地：ACOG 认为每天 200mg 以内（大约一杯半中杯美式）与流产、早产没有明确关联；但也有荟萃分析认为剂量关系不能完全排除。所以稳妥的做法是控制量，而不是滴咖啡不沾，也不是放开喝。手机电脑、染发、日常化妆品同理——非电离辐射没有伤害胎儿的证据，染发的经皮吸收量极低，研究未发现风险。',
    origin:
      '产科历史上是「万一」逻辑：任何不良结局都可能被归咎于母亲做过的某件事，于是每一次意外都给禁忌清单添一条。加上保胎文化和对流产的隐性污名，「宁可信其有」越滚越长。清单上的很多条目，本质是把罕见风险当成了必然因果。',
    instead:
      '照短清单执行：戒酒戒烟、肉蛋做熟、奶喝巴氏消毒的、避开高汞鱼、咖啡一天一小杯以内。保持日常活动和正常运动，别躺着不动。养猫的把铲屎交给别人（弓形虫），具体用药和检查听产科医生的——别听亲戚群里的。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'ACOG Committee Opinion 804 (2020) —— Physical Activity and Exercise During Pregnancy',
        url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period',
      },
      {
        label: 'ACOG Committee Opinion 462 (2010) —— Moderate Caffeine Consumption During Pregnancy',
        url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2010/08/moderate-caffeine-consumption-during-pregnancy',
      },
      {
        label: 'NHS —— Foods to avoid in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/',
      },
      {
        label: 'Aleman et al., Cochrane Database Syst Rev 2005 —— 卧床休息预防流产的综述（无获益证据）',
        url: 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003576.pub2/full',
      },
    ],
    related: ['period-exercise', 'coffee-dehydrate', 'wine-heart', 'postpartum-confinement'],
  },
  {
    id: 'postpartum-confinement',
    category: 'body',
    belief: '坐月子不能洗头洗澡、不能刷牙、不能开窗吹风，要捂着躺着，否则会落下月子病',
    truth: '产后真正要注意的是卫生、活动、营养和情绪——「捂月子」没有依据，极端捂法每年都捂出产褥中暑。',
    detail:
      '所谓「月子病」——产后腰背酸痛、头痛、关节不适——更多和激素变化、抱娃姿势、睡眠碎片化有关，不是「受了风寒」。没有证据表明洗头洗澡刷牙会导致这些毛病。产褥期出汗多、有恶露，恰恰更需要清洁：淋浴（伤口愈合后）、刷牙、勤换洗，都是降低感染风险的正事。\n\n「捂」有实打实的危险：产褥中暑是中暑的一种，密闭高温的房间里再加厚衣被，几乎每年夏天都有产妇因此被送医甚至死亡的报道。「躺」同样不妙——产后血液处于高凝状态，长期卧床增加静脉血栓风险，而血栓正是孕产妇死亡的重要原因之一，早下床活动才是正规建议。饮食上催奶浓汤主要是水和脂肪，均衡吃饭比喝汤实在。\n\n要留余地：反对的是没依据的禁忌，不是休息本身。产后确实需要恢复——避免重体力劳动、护理伤口、42 天复查都不能省；约八分之一的产妇会出现产后抑郁，情绪持续低落需要被认真对待和筛查，而不是被说成「矫情」。ACOG 把产后照护定义为持续 12 周的过程，重点是恢复质量，不是行为禁忌。',
    origin:
      '坐月子诞生在另一个时代：没有抗生素、营养差、取暖难，产后感染（产褥热）曾是孕产妇的头号杀手。在那种条件下，少碰水、多捂盖是有朴素防护逻辑的。问题是居住和医疗条件早就变了，规则没有跟着变。',
    instead:
      '正常洗头洗澡刷牙（淋浴、及时吹干）、房间通风、均衡饮食、尽早下地活动；盯住真正要紧的信号：出血量、发热、伤口红肿、情绪持续两周以上的低落。42 天产后复查别跳过。家人能给的最好照顾，是分担夜奶和家务，不是没收手机和逼她躺着。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'WHO (2022) —— 产后母婴照护建议（卫生、活动、并发症识别）',
        url: 'https://www.who.int/publications/i/item/9789240045989',
      },
      {
        label: 'ACOG Committee Opinion 736 (2018) —— Optimizing Postpartum Care（产后是持续 12 周的恢复过程）',
        url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2018/05/optimizing-postpartum-care',
      },
      {
        label: 'ACOG —— Postpartum Depression（约 1/8 产妇，需筛查和干预）',
        url: 'https://www.acog.org/womens-health/faqs/postpartum-depression',
      },
    ],
    related: ['pregnancy-taboos', 'soup-nutrition', 'fever-sweat'],
  },

  {
    id: 'nail-moons',
    category: 'body',
    belief: '指甲上的月牙越少，说明身体越虚',
    truth: '月牙是甲母质没被皮肤盖住的部分，大小主要由遗传和指甲生长速度决定，和「虚不虚」无关。',
    detail:
      '指甲从根部的甲母质长出来，新长出的角蛋白细胞还没完全角质化时发白，这就是月牙。有人甲母质位置靠前、皮肤盖得少，月牙就大；有人天生靠后，十个手指都看不到月牙——两种都完全正常。同一个人，拇指月牙通常最大、小指最小，因为拇指指甲长得最快。\n\n要留余地：月牙的「突然变化」——比如短期内全部消失或突然变大——确实值得看一眼医生，因为它可能伴随甲状腺或营养问题。但这和「月牙少=虚」是两回事：盯着自己的月牙数量判断健康，没有意义。',
    origin: '把容易观察的身体特征当成健康晴雨表，是很自然的联想。月牙长在手上天天见，「它应该反映点什么」的说法就这么传开了。',
    instead: '不用数月牙。指甲真正值得留意的信号是：颜色明显改变、凹陷、增厚、纵向黑线。担心身体就去体检，别看手相。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: '甲母质与指甲生长的解剖学常识 —— 见皮肤科教材（本条无稳定公开链接）',
      },
    ],
  },
  {
    id: 'daily-bowel',
    category: 'body',
    belief: '每天必须排便一次，不排就是宿便堆积、毒素吸收',
    truth: '正常排便频率的范围是一天三次到一周三次。「宿便」不是医学概念，肠道不会存着「毒」等你排。',
    detail:
      '医学上判断便秘看的是排便困难、粪便干硬、排便不尽感，而不是「没每天打卡」。NHS 的便秘指南写得明白：每个人的规律不同，一天三次到一周三次都算正常范围。粪便在结肠里多待一天，只是水分被吸收得更多一些，并不存在「毒素被重新吸收进血液」这件事——健康人的肠道屏障和肝脏本来就在处理代谢废物。\n\n「宿便」这个词在任何解剖学和消化病学教材里都找不到。它流行起来是因为排毒产品营销需要一个听起来可怕的词（见本站「排毒」条目）。\n\n要留余地：排便习惯「突然改变」——持续几周的明显变稀、变细、带血——是需要就医的信号，这和工作日多跑一次厕所完全是两回事。',
    origin: '「每天一次」听起来整齐又自律，很容易变成道德标准；再配上「宿便排毒」的商业话术，焦虑就齐了。',
    instead: '看自己的规律，不看日历。多喝水、吃够膳食纤维、动起来；排便习惯突然改变超过两三周，去看消化科。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Constipation（排便频率的正常范围）',
        url: 'https://www.nhs.uk/conditions/constipation/',
      },
    ],
    related: ['detox'],
  },
  {
    id: 'lasik-cure',
    category: 'body',
    belief: '做了近视手术，近视就治好了',
    truth: '手术只是用激光把角膜磨成一副「永久的隐形眼镜」。眼轴还是那么长，高度近视的眼底风险一点没少。',
    detail:
      '近视的本质是眼轴变长，光线聚焦在视网膜前面。激光手术（LASIK、全飞秒）改变的是角膜的曲率，让焦点重新落回视网膜——它解决的是「不用戴眼镜」，不是「眼睛恢复正常」。被拉长的眼球壁和变薄拉伸的视网膜原封不动。\n\n所以高度近视（600 度以上）的人做完手术，视网膜裂孔、脱离、黄斑病变的风险依然高于常人，定期查眼底仍然必要。这一点手术同意书里通常写了，但广告里不写。',
    origin: '「摘掉眼镜」和「治好近视」在日常语言里被划了等号——效果上确实都是看得清，但医学上一个是矫正，一个是治愈，差得很远。',
    instead: '想摘镜、条件合适就去做，它是成熟的矫正手段。但术后该查眼底还查眼底，尤其是高度近视的人——别因为不戴眼镜了就当自己是正视眼。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: '眼科学教材共识：近视手术是屈光矫正，不改变眼轴和眼底 —— 本条无稳定公开链接',
      },
    ],
    related: ['glasses-worse'],
  },

  // ─────────────────────────── 睡 ───────────────────────────
  {
    id: 'nightcap',
    category: 'sleep',
    belief: '睡前喝一杯酒助眠，睡得更沉',
    truth: '酒精让你更快睡着，但会毁掉后半夜的睡眠结构。',
    detail:
      '酒精有镇静作用，入睡潜伏期确实缩短。但它同时抑制快速眼动睡眠（REM），并且在肝脏代谢完之后产生反弹效应——通常在后半夜，导致频繁觉醒、浅睡增多。多导睡眠图记录显示，喝酒那晚的睡眠质量指标全面变差。\n\n酒精还会松弛上呼吸道肌肉，加重打鼾和睡眠呼吸暂停；利尿作用让你半夜起来上厕所。所以「睡得沉」是入睡阶段的主观感受，整晚的客观质量是下降的。',
    origin: '「更快睡着」的体验非常直接，而后半夜的碎片化睡眠你自己往往察觉不到。',
    instead:
      '睡不着先查原因：咖啡因、屏幕、作息不规律、焦虑。失眠的一线治疗是认知行为疗法（CBT-I），效果比任何助眠饮品都可靠。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Ebrahim et al., Alcohol Clin Exp Res 2013 —— 酒精对睡眠的影响综述',
        url: 'https://onlinelibrary.wiley.com/doi/10.1111/acer.12006',
      },
    ],
    related: ['snoring', 'insomnia-rest', 'wine-heart', 'milk-sleep'],
  },
  {
    id: 'weekend-catchup',
    category: 'sleep',
    belief: '平时少睡点没事，周末补回来就行',
    truth: '能补回一部分，但不是全部——认知损伤和代谢影响不会一起被抹掉。',
    detail:
      '一项对照研究让受试者连续限制睡眠，然后给予周末恢复性睡眠。结果是：主观困倦感确实改善了，但胰岛素敏感性没有恢复，而且恢复期后重新进入工作日限制睡眠时，代谢指标反而更差。\n\n这里要留余地：也有大规模队列研究发现，周末补觉的人死亡风险低于长期睡眠不足且不补的人。所以补觉不是没用，它只是不能完全对冲欠下的账。而且周末大幅晚起会造成「社会性时差」，让周一更难受。',
    origin:
      '睡眠债这个比喻太好用了——欠了还上就行。但生理系统不是账本，有些影响不是补回时长就能逆转的。',
    instead:
      '尽量让工作日和周末的起床时间差控制在一小时以内。真的欠了觉，补觉比不补好，但别把它当成常规方案。',
    stakes: 'wasteful',
    confidence: 'debated',
    sources: [
      {
        label: 'Depner et al., Current Biology 2019 —— 周末恢复性睡眠对代谢的影响',
      },
    ],
    related: ['eight-hours', 'insomnia-rest', 'nap-long'],
  },
  {
    id: 'eight-hours',
    category: 'sleep',
    belief: '每个人都必须睡够八小时',
    truth: '八小时是人群平均值，个体需求分布在一个范围里。',
    detail:
      '美国睡眠医学会和睡眠研究会给成年人的建议是每晚 7 小时以上，多数指南给出的范围是 7–9 小时。这是一个区间，不是一个必须命中的数字。有人 7 小时就精神饱满，有人需要 9 小时。\n\n更值得担心的是把「必须八小时」变成焦虑本身——躺在床上盯着时钟计算「我只剩五小时了」，这种睡眠焦虑（有个专门的说法叫 orthosomnia，源于对睡眠追踪数据的过度关注）反而会让入睡更难。',
    origin:
      '八小时最初来自工业时代的劳工运动口号：「八小时工作、八小时休息、八小时自由支配」。它是一个社会时间分配方案，不是一个医学处方。',
    instead:
      '判断标准看白天：如果白天不需要靠咖啡硬撑、注意力正常、周末不需要大幅补觉，那你的睡眠时长大概是够的。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Watson et al., SLEEP 2015 —— AASM 与 SRS 成人睡眠时长共识声明',
      },
    ],
    related: ['weekend-catchup', 'elder-sleep', 'night-owl'],
  },
  {
    id: 'snoring',
    category: 'sleep',
    belief: '打呼噜说明睡得香、睡得沉',
    truth: '响亮的鼾声往往是气道受阻的信号，可能是睡眠呼吸暂停。',
    detail:
      '打鼾是气流通过狭窄的上呼吸道时软组织振动产生的。轻微的鼾声可能无关紧要，但如果鼾声响亮、时断时续、伴有呼吸暂停后的喘息或憋醒，那很可能是阻塞性睡眠呼吸暂停（OSA）。\n\nOSA 患者一整夜可能经历几十甚至上百次微觉醒，睡眠结构被反复打断——恰恰是睡得最不好的状态。长期未治疗的 OSA 与高血压、心律失常、卒中、糖尿病风险升高相关，白天嗜睡也显著增加交通事故风险。',
    origin: '「睡着了才会打呼」这个观察是对的，然后被顺推成「打呼说明睡得深」。',
    instead:
      '这几个信号要当回事：鼾声很响、旁人观察到呼吸停顿、夜间憋醒、晨起头痛口干、白天怎么睡都困。有这些就去做睡眠监测。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Obstructive sleep apnea',
        url: 'https://www.mayoclinic.org/diseases-conditions/obstructive-sleep-apnea/symptoms-causes/syc-20352090',
      },
    ],
    related: ['nightcap', 'sleepwalk-wake', 'elder-sleep', 'dream-sleep-quality'],
  },
  {
    id: 'sleepwalk-wake',
    category: 'sleep',
    belief: '梦游的人不能叫醒，会把人吓疯、吓出病来',
    truth: '叫醒梦游者不会造成伤害，顶多是对方迷糊几秒——不叫醒反而可能让他受伤。',
    detail:
      '梦游（睡行症）发生在深睡眠期。这时候被唤醒，人会短暂意识模糊、发蒙，有的会有点烦躁——这叫「意识混浊性觉醒」，几分钟内自行缓解，不会留下任何伤害。「吓疯」「吓丢魂」没有任何医学依据。\n\n真正的风险在另一边：梦游者可能开门走出去、爬窗、碰倒热水、下楼梯踩空。英国国民保健署（NHS）的建议是：可以温和地把他引导回床上；不好引导的话，轻轻唤醒是安全的做法。',
    origin:
      '梦游者被叫醒时那一脸茫然很有冲击力，看起来像「魂还没回来」。各地民俗都给这个画面配了解释。',
    instead:
      '别围观、别摇晃、别大声喊。牵着他慢慢走回床上；叫得醒就叫，叫不醒就在旁边守着。频繁发作或有危险动作的，去看睡眠门诊。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Sleepwalking',
        url: 'https://www.nhs.uk/conditions/sleepwalking/',
      },
    ],
    related: ['snoring'],
  },

  {
    id: 'insomnia-rest',
    category: 'sleep',
    belief: '睡不着没关系，闭着眼睛躺着也是一种休息',
    truth: '在床上长时间睡不着，反而会让大脑学会「床＝清醒」，失眠被越养越牢。',
    detail:
      '慢性失眠的一线非药物疗法（认知行为治疗 CBT-I）里有一条核心操作叫刺激控制：躺下大约 20 分钟还睡不着，就起床到别处做点平静的事，困了再回床。原理是行为条件反射——床如果总和「翻来覆去的清醒」配对，大脑会形成联结，一上床就精神。\n\n要留余地：闭眼躺着确实比刷手机强，偶尔一晚睡不着也不必紧张到立刻起床。这条针对的是长期的、每周好几晚的入睡困难。',
    origin:
      '「休息总没坏处」的直觉，加上「努力就能睡着」的错觉。可惜睡眠大概是唯一一件越用力越得不到的事。',
    instead:
      '固定起床时间比固定入睡时间重要；睡不着超过 20 分钟就起来，灯光调暗，别看时间。长期失眠去看医生做 CBT-I，效果比安眠药持久。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Edinger et al., J Clin Sleep Med 2021 —— AASM 成人慢性失眠行为治疗指南',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33164742/',
      },
    ],
    related: ['nightcap', 'weekend-catchup', 'melatonin-sleep', 'dream-sleep-quality', 'night-mode-phone'],
  },
  {
    id: 'elder-sleep',
    category: 'sleep',
    belief: '人老了觉自然变少，睡不踏实是正常现象',
    truth: '睡眠需求并不随年龄明显下降——老人常见的睡不好，是疾病、药物等因素造成的，可以也应该治。',
    detail:
      '睡眠医学的综述说得很清楚：衰老会带来睡眠结构的变化（深睡变少、更容易醒），但没有证据表明老年人需要的睡眠变少了，睡眠紊乱也不是衰老的必然组成部分。老人睡不好的真实原因通常是慢性疾病、多种药物、心理社会因素和原发性睡眠障碍（比如呼吸暂停）——这些大多有对应的处理办法。\n\n把「老失眠」当成正常的代价不小：长期睡不好和跌倒、认知下降、心血管风险都相关。',
    origin:
      '大家看到的老人都起得早，就反推出「老人不需要睡」。其实早睡早起更多是生物钟前移，夜里醒得多是睡眠连续性变差——都不是「不需要」。',
    instead:
      '家里老人长期睡不好，别劝「年纪大了都这样」。带去评估一下：排查睡眠呼吸暂停、复查药物清单、处理疼痛和夜尿，很多情况能改善。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Miner & Kryger, Sleep Med Clin 2017 —— Sleep in the Aging Population',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28159095/',
      },
    ],
    related: ['eight-hours', 'snoring', 'melatonin-sleep'],
  },

  {
    id: 'melatonin-sleep',
    category: 'sleep',
    belief: '失眠就吃褪黑素，天然激素安全又助眠',
    truth: '褪黑素是「对表」的，不是「催眠」的——它调的是生物钟，对普通慢性失眠的效果小到指南不推荐。',
    detail:
      '褪黑素的正经用途是调整生物钟时机：倒时差、纠正睡眠相位后移（越夜越精神的节律），这些有较扎实的证据——Cochrane 对时差反应的综述就给了肯定结论。但对最常见的「躺下睡不着、夜里老醒」的慢性失眠，它的平均效果只是把入睡时间缩短几分钟；美国睡眠医学会 2017 年的药物治疗指南明确建议，不要把褪黑素当安眠药用。\n\n要留余地：「天然激素」不等于随便吃。市售剂量常常远超生理分泌量，长期安全性数据也有限；老人、孕妇、在用抗凝药的人，先问医生。',
    origin:
      '「人体自己分泌的东西」听起来天然无害，加上不用处方就能买到（在国内它是保健品）。「天然」和「买得到」被当成了「对症」。',
    instead:
      '倒时差、作息紊乱，低剂量褪黑素可以短期试试；长期失眠的首选是 CBT-I（认知行为治疗），效果比任何药都持久。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Sateia et al., J Clin Sleep Med 2017 —— AASM 慢性失眠药物治疗指南',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27998379/',
      },
      {
        label: 'Herxheimer & Petrie, Cochrane Database Syst Rev 2002 —— 褪黑素防治时差反应',
        url: 'https://pubmed.ncbi.nlm.nih.gov/12076414/',
      },
    ],
    related: ['insomnia-rest', 'elder-sleep', 'night-owl', 'milk-sleep'],
  },
  {
    id: 'night-owl',
    category: 'sleep',
    belief: '夜猫子就是懒、不自律，早睡早起的人都更优秀',
    truth: '晨型还是夜型，很大程度上写在基因里——这是一种生理倾向，不是道德品质。',
    detail:
      '2019 年一项近 70 万人的全基因组研究，把和「晨型」相关的基因位点从 24 个扩到 351 个，这些位点集中在生物钟调节、视网膜信号等通路上。携带最多「晨型等位基因」的 5% 的人，平均入睡时间比携带最少的 5% 早约 25 分钟。晚睡晚起是一种有生理基础的「时型」（chronotype），就像有人天生高一点、有人矮一点。\n\n要留余地：基因决定的是倾向，不是全部——光照、咖啡因、作息习惯都能移动节律。拿「我是夜型」当熬夜刷手机的借口，就偷换概念了。',
    origin:
      '农业社会把「日出而作」和勤劳绑定，早起成了美德符号；后来的工作制又默认按晨型人的节律设计，夜型人自然显得「懒」。',
    instead:
      '别和别人比起床时间，比睡眠规不规律。必须早起的夜型人：早晨见强光、晚上调暗灯光、固定起床点，节律可以一点点往前挪。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Jones et al., Nat Commun 2019 —— 近 70 万人的时型全基因组研究',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30696823/',
      },
    ],
    related: ['eight-hours', 'melatonin-sleep'],
  },

  {
    id: 'dream-sleep-quality',
    category: 'sleep',
    belief: '做梦多说明没睡好，一夜无梦才是深睡眠',
    truth: '每个人每晚都做 4–6 次梦，记不住只是因为你没在做梦时醒来。「多梦」的感觉往往来自频繁觉醒。',
    detail:
      '梦主要发生在快速眼动（REM）睡眠期，正常人每晚经历 4–6 个 REM 周期，做梦是大脑的常规活动，不是睡眠质量差的标志。你觉得「一夜无梦」，是因为从非 REM 期醒来，梦没被记住而已。\n\n反过来，「做了一晚上梦好累」的真实原因通常是：夜里醒了很多次（压力、打鼾、呼吸暂停、 alcohol、环境吵），每次正好在 REM 期醒来，梦就被记住了。问题在「醒得多」，不在「梦得多」。\n\n要留余地：频繁做噩梦且影响白天状态，或者梦中大喊大叫、拳打脚踢（可能是 REM 睡眠行为障碍），这两样都值得看医生——但这是梦境内容和行为异常，不是「梦多」本身。',
    origin: '梦是睡眠里唯一能被主观感知的部分，很自然地被当成了睡眠质量的「读数」。可惜这个读数测的是记忆，不是深度。',
    instead: '别把「有没有做梦」当睡眠报告。早上醒来精力如何、白天困不困才是指标。真觉得多梦又疲惫，先查夜间觉醒的原因：打鼾、饮酒、压力。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: '睡眠医学共识：梦主要发生在 REM 期，人人每夜都做梦 —— 本条无稳定公开链接',
      },
    ],
    related: ['insomnia-rest', 'snoring'],
  },
  {
    id: 'nap-long',
    category: 'sleep',
    belief: '午觉睡得越久越解乏，最好能睡足一两个小时',
    truth: '超过半小时的午觉容易把人拖进深睡眠，醒来反而昏沉更久。20–30 分钟才是甜区。',
    detail:
      '睡眠分周期，入睡约 30 分钟后开始进入深睡眠。在深睡眠阶段被闹钟拽起来，会经历明显的「睡眠惰性」——那种脑袋发懵、反应变慢的状态能持续半小时到一小时。所以「睡了两个小时更累」不是错觉，是醒错了阶段。\n\nNASA 当年为飞行员做的小睡研究常被引用：约 26 分钟的小睡显著提升了警觉度和操作表现。短暂小睡主要补充的是清醒度，不欠深睡眠的债。\n\n要留余地：如果晚上严重缺觉，白天补一个完整的 90 分钟周期比硬扛强；只是对多数作息正常的人，「午睡以短为佳」更实用。',
    origin: '「累了就多睡」的直觉直接套用到了午觉上。但午觉的功能是快速回血，不是夜间睡眠的缩减版。',
    instead: '午觉定 20–30 分钟的闹钟，下午三点前睡。醒来缓五分钟再干活。晚上真缺觉，问题要在晚上解决。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Napping: do\'s and don\'ts for healthy adults',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/napping/art-20048319',
      },
    ],
    related: ['weekend-catchup'],
  },
  {
    id: 'milk-sleep',
    category: 'sleep',
    belief: '睡前喝一杯热牛奶，里面的色氨酸能助眠',
    truth: '一杯牛奶里的色氨酸少得不足以影响睡意。觉得有用，是温热饮品加仪式感带来的安慰剂效应。',
    detail:
      '色氨酸确实是合成褪黑素和血清素的原料，这个生化链条是真的。问题出在剂量：一杯牛奶大约含 100mg 色氨酸，而研究里影响睡眠的色氨酸补充剂量是克级的——差着十倍往上。而且色氨酸要穿过血脑屏障还得和其他氨基酸竞争转运，一杯牛奶掀不起什么浪。\n\n但「喝了好像真有用」也不全是错觉：固定的睡前仪式会建立条件反射，温热饮品让人放松，再加上「我喝了助眠的」这个预期本身就有镇静效果。这是安慰剂的标准剧本——有效，但有效成分不是色氨酸。',
    origin: '「色氨酸→褪黑素→助眠」这条生化链每一步都是真的，于是「牛奶含色氨酸」被顺理成章地接到了结论上，中间的剂量鸿沟被忽略了。',
    instead: '喜欢喝就喝，把它当放松仪式没问题。真失眠别指望食物：固定作息、睡前一小时调暗灯光、少看手机，长期失眠的一线疗法是认知行为疗法（CBT-I）。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: '色氨酸剂量与睡眠的生化讨论 —— 见睡眠医学综述（本条无稳定公开链接）',
      },
    ],
    related: ['nightcap', 'melatonin-sleep'],
  },
  {
    id: 'night-mode-phone',
    category: 'sleep',
    belief: '睡前玩手机没事，开个夜间模式（护眼模式）就不影响睡眠了',
    truth: '夜间模式只减少了蓝光这一项刺激，而睡前玩手机最大的问题是内容让你越看越精神。',
    detail:
      '夜间的强光（尤其是蓝光部分）确实会抑制褪黑素分泌、推迟睡意，夜间模式把屏幕调暖，能去掉一部分影响——这一步是有依据的。但也就到此为止了：短视频、消息、游戏的内容刺激会持续拉高觉醒度，真正让你「再刷五分钟就到两点」的是多巴胺，不是光谱。\n\n实验里影响睡眠的除了光线，还有「睡前使用时长」和「内容参与度」。开着最暖的夜间模式刷一小时短视频，对睡眠的伤害远大于不开夜间模式看十分钟电子书。',
    origin: '「蓝光伤睡眠」被科普成功后，手机厂商顺势推出夜间模式，「开了就没事」是技术解决方案主义的典型推论——解决了变量里最好解决的那个，然后假装问题解决了。',
    instead: '睡前半小时到一小时把手机放远点是最有效的做法。实在要用，夜间模式 + 调暗亮度 + 看静态内容（电子书而不是视频），并给自己设个硬性停止时间。',
    stakes: 'wasteful',
    confidence: 'limited',
    sources: [
      {
        label: '屏幕光线、使用行为与睡眠的关系 —— 见睡眠医学综述（本条无稳定公开链接）',
      },
    ],
    related: ['blue-light', 'insomnia-rest'],
  },

  // ─────────────────────────── 运动 ───────────────────────────
  {
    id: 'spot-reduction',
    category: 'move',
    belief: '练腹肌能减肚子，练手臂能瘦胳膊',
    truth: '局部减脂不成立。脂肪从哪里先掉，由基因和激素决定，你点不了菜。',
    detail:
      '经典实验：让受试者只训练一侧手臂，数周后测量两侧的皮下脂肪厚度。结果是训练侧肌肉变强了，但两侧脂肪减少的幅度没有差别。类似设计的仰卧起坐试验也得到同样结论——腹部训练增强了腹肌，但腹部皮下脂肪厚度并未特别下降。\n\n脂肪是通过全身性的脂解作用动员的，脂肪酸进入血液循环后供全身使用，不存在「就近取材」。',
    origin:
      '训练后局部会充血、发热、有紧绷感，感觉「那里在燃烧」。这个体感非常具体，很难不相信。健身器材广告则一直在强化它。',
    instead:
      '想减脂就制造热量缺口（饮食为主）+ 保持力量训练（保住肌肉）。腹肌训练照做，它让肌肉更明显——只是要等脂肪层整体变薄才看得见。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Ramírez-Campillo et al., J Strength Cond Res 2013 —— 单侧腿部训练后的区域脂肪变化',
      },
    ],
    related: ['sweat-fat', 'fasted-cardio', 'muscle-to-fat'],
  },
  {
    id: 'sweat-fat',
    category: 'move',
    belief: '出汗越多说明脂肪烧得越多，穿暴汗服效果好',
    truth: '汗是体温调节的手段，不是脂肪的排放口。称重掉的是水。',
    detail:
      '出汗量取决于环境温度、湿度、个人汗腺密度和适应程度，和脂肪消耗没有对应关系。桑拿房里坐半小时能出一身汗，消耗的热量却很少。\n\n脂肪的代谢产物是二氧化碳和水，其中大部分（按质量算约 84%）通过呼吸以二氧化碳形式排出。所以真要说「排」，主要是呼出去的。\n\n穿不透气的暴汗服会阻碍散热，核心体温上升，在高强度运动中有中暑风险。',
    origin: '「大汗淋漓 = 练得狠」的直觉，加上运动后称重确实轻了几斤（喝水就回来了）。',
    instead:
      '用运动强度和时长衡量效果，不看汗量。运动中和运动后及时补水；夏天户外运动注意补充电解质。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Meerman & Brown, BMJ 2014 —— When somebody loses weight, where does the fat go?',
        url: 'https://www.bmj.com/content/349/bmj.g7257',
      },
    ],
    related: ['spot-reduction', 'fasted-cardio', 'standing-desk', 'fat-burn-30min'],
  },
  {
    id: 'lactic-acid',
    category: 'move',
    belief: '第二天肌肉酸痛是乳酸堆积，要按摩把乳酸揉散',
    truth: '乳酸在运动结束后一小时内就基本清干净了。延迟性酸痛是肌纤维的微损伤。',
    detail:
      '血乳酸在剧烈运动后 30–60 分钟内就回到基线水平，而延迟性肌肉酸痛（DOMS）通常在 24–72 小时后达到高峰。时间对不上。\n\nDOMS 的机制目前认为是离心收缩造成的肌纤维和结缔组织微损伤，以及随之而来的炎症反应和痛觉敏化。这也解释了为什么下坡跑、放慢下放杠铃这类离心动作特别容易引起酸痛。\n\n顺带一提，乳酸本身也不是废物——它可以被心肌、其他肌纤维和肝脏重新利用为能量底物。',
    origin:
      '1920 年代的经典研究把肌肉疲劳和乳酸联系起来，这在「运动中的急性疲劳」层面有一定道理。后来被外推到了「运动后第二天的酸痛」，两件事被混为一谈。',
    instead:
      '酸痛期做低强度活动（散步、轻松骑车）促进血流，通常比完全静止舒服。按摩和拉伸能缓解主观不适，但不是在「揉散乳酸」。逐步增加训练量能明显减少 DOMS。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Cheung et al., Sports Medicine 2003 —— DOMS 的机制与处理综述',
        url: 'https://link.springer.com/article/10.2165/00007256-200333020-00005',
      },
    ],
    related: ['static-stretch', 'anabolic-window', 'muscle-to-fat', 'more-exercise'],
  },
  {
    id: 'static-stretch',
    category: 'move',
    belief: '运动前要好好静态拉伸，不然容易受伤',
    truth: '运动前长时间静态拉伸不减少受伤率，还会暂时削弱力量和爆发力。',
    detail:
      '多项系统综述发现，运动前静态拉伸对降低总体运动损伤率没有明确效果（对减少肌肉拉伤可能有一点作用，但证据不强）。同时，持续 60 秒以上的静态拉伸会短暂降低肌肉的最大力量和爆发力输出，这个影响能持续一段时间。\n\n真正被证据支持的是热身本身——提高肌肉温度、逐步激活神经肌肉系统。像 FIFA 11+ 这样包含动态动作和力量控制的结构化热身方案，在足球运动员中确实显著降低了损伤率。',
    origin:
      '体育课几十年的标准流程，加上「肌肉拉长了就不容易撕裂」的直觉类比。这个流程比支持它的证据出现得早。',
    instead:
      '运动前做动态热身：高抬腿、开合跳、弓步走、专项动作的低强度版本，让心率和肌温上来。静态拉伸留到运动后，用来改善柔韧性。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Behm et al., Appl Physiol Nutr Metab 2016 —— 热身中静态与动态拉伸的系统综述',
        url: 'https://cdnsciencepub.com/doi/10.1139/apnm-2015-0235',
      },
    ],
    related: ['lactic-acid', 'anabolic-window'],
  },
  {
    id: 'ten-thousand-steps',
    category: 'move',
    belief: '每天必须走满一万步才算达标',
    truth: '这个数字来自 1965 年的计步器商品名，不是研究结论。',
    detail:
      '1965 年，日本山佐时计计器公司推出一款计步器，取名「万歩計」——「万」「歩」「計」，一万步计。选这个数字一部分是因为汉字「万」看起来像个走路的人，一部分是因为好记好卖。产品上市时，并没有针对「一万步」的研究。\n\n后来的队列研究给出了更细的图景：以老年女性为例，与每天约 2,700 步相比，走到约 4,400 步时死亡风险已明显下降，收益持续增加到约 7,500 步后趋于平台。也就是说，从久坐到稍微多走一点，收益最大；一万步不是门槛。',
    origin: '一个好记的商品名，被当成了健康标准，然后被计步 App 和手环写进了默认设置。',
    instead:
      '别纠结那个整数。从现在的步数往上加一两千步，收益就很实在。走路速度（每分钟约 100 步以上算中等强度）比总步数更值得关注。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Lee et al., JAMA Internal Medicine 2019 —— 步数、步频与老年女性全因死亡率',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6547157/',
      },
      {
        label: 'Popular Science —— 一万步的由来',
        url: 'https://www.popsci.com/health/10000-steps-debunk-science/',
      },
    ],
    related: ['women-lifting', 'running-knees', 'fat-burn-30min'],
  },
  {
    id: 'women-lifting',
    category: 'move',
    belief: '女生撸铁会练成金刚芭比，还是有氧安全',
    truth: '女性睾酮水平大约是男性的十五分之一，自然训练下不会意外长成那样。',
    detail:
      '肌肉肥大高度依赖雄激素水平。女性的睾酮浓度通常只有男性的 5–10%，这从生理上限制了肌肉增长的速度和上限。那些极度肌肉化的形象，几乎都涉及多年专项训练加上药物。\n\n反过来，力量训练对女性的好处证据很硬：增加骨密度（对绝经后骨质疏松尤其重要）、提高静息代谢率、改善胰岛素敏感性、降低跌倒风险。',
    origin:
      '健美比赛照片作为视觉参照物太强烈了，一张图抵过一堆解释。健身房里「女生练线条、男生练力量」的分区文化也在强化它。',
    instead:
      '该练就练。想要「线条」，需要的恰恰是肌肉量加上适度的体脂——而肌肉正是力量训练给的。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'ACSM —— Resistance Training for Health',
        url: 'https://www.acsm.org/',
      },
    ],
    related: ['ten-thousand-steps', 'running-knees', 'period-exercise'],
  },

  {
    id: 'running-knees',
    category: 'move',
    belief: '跑步伤膝盖，跑多了早晚得换关节',
    truth: '恰恰相反——休闲跑者的膝髋骨关节炎发生率比久坐人群低。',
    detail:
      '2017 年一项汇总了 17 项研究、超过 11 万人的系统综述发现：休闲跑者膝髋骨关节炎发生率约 3.5%，久坐不动的人约 10%。软骨不是「用一点少一点」的损耗件——适度负荷会给它带来营养和强化。\n\n要留余地的是两头：竞技级大跑量运动员的发生率确实偏高（约 13%）；已经有关节旧伤、体重过大的人也需要控制量、循序渐进。但对普通休闲跑者，「跑步磨膝盖」不是事实。真正和关节炎强相关的是肥胖、旧伤和遗传。',
    origin:
      '直觉太顺了：跑步每一步都在撞击，膝盖听起来就是耗材。机器确实会磨损，但生物组织会适应——不用的那台「机器」，才退化得快。',
    instead:
      '循序渐进加量（每周增幅别超一成），疼就减量不硬扛，体重大的先从快走开始。为了膝盖戒掉跑步，是捡了芝麻。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Alentorn-Geli et al., JOSPT 2017 —— 跑步与膝髋骨关节炎的系统综述',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28504066/',
      },
    ],
    related: ['ten-thousand-steps', 'women-lifting', 'period-exercise'],
  },
  {
    id: 'fasted-cardio',
    category: 'move',
    belief: '早上空腹运动直接烧脂肪，减肥效率高',
    truth: '运动中多烧的那点脂肪是账面数字；拉长到几周看，空腹和不空腹的减脂效果没有差别。',
    detail:
      '空腹运动时，脂肪的供能比例确实更高——这是这个说法「科学感」的来源。但身体不按单次运动结账，之后的代谢会自己找平。直接检验这一点的随机对照试验（年轻女性、规律有氧、控制饮食、持续四周）发现：空腹组和非空腹组减掉的体重和体脂没有显著差异。\n\n要留余地：那项试验样本很小（20 人），算不上盖棺定论；但「空腹运动明显更减肥」目前确实拿不出像样的证据。',
    origin:
      '把「当下烧什么」当成「最终减什么」，是健身圈最常见的混淆。加上晨练本来就空腹，方便的事最容易被说成正确的事。',
    instead:
      '什么时间练、练前吃不吃，按你舒服、能坚持的来。空腹练要是头晕没劲，就吃点再练——减脂看的是长期的能量总账。',
    stakes: 'harmless',
    confidence: 'limited',
    sources: [
      {
        label: 'Schoenfeld et al., J Int Soc Sports Nutr 2014 —— 空腹与进食后有氧运动的体成分对照试验',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25429252/',
      },
    ],
    related: ['sweat-fat', 'spot-reduction'],
  },
  {
    id: 'anabolic-window',
    category: 'move',
    belief: '练完 30 分钟内必须补蛋白粉，错过窗口就白练了',
    truth: '「合成窗口」比传说宽得多——前后好几个小时都算数，全天吃够总量才是关键。',
    detail:
      '运动营养学界自己复查过这个概念：2013 年的综述（作者正是当年推广窗口理论的人之一）结论是，所谓窗口远不止 30 分钟，很可能横跨训练前后数小时。只要一天的蛋白质总量够（大致每公斤体重 1.6 克上下）、别集中在一顿，练后立刻喝粉和一小时后正常吃饭，对增肌的影响差别不大。\n\n要留余地：两种情形确实建议练后及时补——训练前完全空腹，或者一天要练第二次。普通人一天一练，没那么紧急。',
    origin:
      '健身房传说和补剂营销的天作之合：「不吃就白练」直接通向「赶紧买蛋白粉」。紧迫感是卖点，不是科学。',
    instead:
      '练完饿了就吃，不饿就正常吃饭。盯总量、盯长期，比掐着表灌粉有用得多。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Aragon & Schoenfeld, J Int Soc Sports Nutr 2013 —— 重新审视合成窗口',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23360586/',
      },
    ],
    related: ['lactic-acid', 'static-stretch'],
  },

  {
    id: 'muscle-to-fat',
    category: 'move',
    belief: '肌肉不练就会变成脂肪，练出来的迟早变一身膘',
    truth: '肌肉和脂肪是两种完全不同的组织，不会互相转化——停练后是「肌肉变少」和「脂肪变多」两件事同时发生。',
    detail:
      '停练后，肌肉因缺乏刺激而萎缩（去训练效应），围度和力量下降；与此同时，很多人的食量还维持在训练期的水平，热量盈余变成脂肪堆起来。一个缩水、一个膨胀，看起来就像「肌肉变成了脂肪」。\n\n这个误传还带来一个反向的焦虑：有人因此不敢停练、不敢休息。其实恢复训练后肌肉重建比从零开始快得多——「肌肉记忆」在细胞层面有一定依据，萎缩时肌核并不会轻易消失。',
    origin:
      '退役运动员发福的样子太有说服力了——皮相上确实是「腱子肉变肥肉」。人们看到相关，脑补了转化。',
    instead:
      '停练期把食量调回日常水平就行。中断过也别怕，重新开始比你想象的快。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Mujika & Padilla, Sports Med 2000 —— 去训练导致的生理与运动表现变化',
        url: 'https://pubmed.ncbi.nlm.nih.gov/10999420/',
      },
    ],
    related: ['spot-reduction', 'lactic-acid'],
  },
  {
    id: 'period-exercise',
    category: 'move',
    belief: '生理期不能运动，躺着养着才不会落下毛病',
    truth: '没有证据说经期运动有害；规律运动反而可能减轻痛经。',
    detail:
      'Cochrane 2019 年的系统综述汇总了相关试验：证据质量虽然不高，但方向一致——每周三次以上、每次 45 分钟上下的规律运动，可能让痛经强度明显下降（100 分疼痛评分平均降约 25 分）。经期运动「落下毛病」的说法，现代医学里找不到依据。\n\n要留余地：量大、痛经严重、有贫血或妇科病的情况，减量或休息是对的，倾听身体永远没错。错的是把「经期不能动」当成对所有人的铁律。',
    origin:
      '把生理期的正常不适归因于「受了风、着了凉、动了身子」，是传统养护观的一部分——出发点是保护，但保护过度就成了限制。',
    instead:
      '没特殊不适就正常运动，强度按当天状态调；瑜伽、散步这类轻量的对痛经还特别友好。疼到影响生活，去排查继发性痛经（比如子宫内膜异位），别硬扛也别硬躺。',
    stakes: 'harmless',
    confidence: 'limited',
    sources: [
      {
        label: 'Armour et al., Cochrane Database Syst Rev 2019 —— 运动与痛经的系统综述',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31538328/',
      },
    ],
    related: ['running-knees', 'women-lifting', 'pregnancy-taboos'],
  },
  {
    id: 'fat-burn-30min',
    category: 'move',
    belief: '运动必须超过 30 分钟才开始燃烧脂肪，少于 30 分钟等于白练',
    truth: '脂肪从第一分钟起就在供能，只是比例不同——不存在第 31 分钟才接通的「燃脂开关」。',
    detail:
      '运动时脂肪和碳水化合物同时在供能，比例随强度变化：低强度时脂肪供能占比高，高强度时碳水占比高。「30 分钟后才开始燃脂」大概是对「运动一段时间后脂肪供能占比逐渐上升」的误读——那是一条渐变曲线，不是一个开关。\n\n对减脂真正起决定作用的是总热量缺口和总运动量。世界卫生组织的身体活动指南说得很清楚：健康收益来自一周累计的活动量，不要求单次跨过某个时间门槛；把活动拆成几段十分钟，只要总量相当，收益相当。\n\n要留余地：高强度间歇（HIIT）和普通有氧的对比研究里，减脂效果差异很小。选你能长期坚持的那种，比选「理论上效率最高」的那种重要得多。',
    origin:
      '运动生理学教材里确实有「运动约 20–30 分钟后脂肪供能占比逐渐上升」的曲线图。一条渐变曲线被读成一个阈值，阈值又变成门槛，门槛最后变成「不到 30 分钟等于白动」。',
    instead:
      '动起来就算数，十分钟也是运动。想减脂，盯住一周的总活动量和饮食总量；能拆成几段完成的，没必要硬凑一整段。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'WHO 2020 —— 身体活动与久坐行为指南（健康收益取决于累计量）',
        url: 'https://www.who.int/publications/i/item/9789240015128',
      },
    ],
    related: ['ten-thousand-steps', 'sweat-fat', 'more-exercise'],
  },
  {
    id: 'morning-exercise',
    category: 'move',
    belief: '早上的空气最新鲜，晨练最养人',
    truth: '「早上空气最新鲜」恰恰说反了——日出前近地面的空气往往更差；而锻炼效果和时间段基本无关。',
    detail:
      '植物夜里只呼吸、不光合作用，并不会「净化空气」；更要紧的是逆温现象——夜间地面散热快，近地空气比上层冷，污染物被压在低空散不出去，等日出后地面被晒热、对流起来，空气才开始好转。所以天不亮就去公园猛练，吸进去的污染物浓度往往正是一天里偏高的水平。\n\n至于锻炼效果，对照研究里晨练和晚练在血压、体能、代谢指标上的差别都很小。最优的运动时段，就是你能长期坚持的那个时段。\n\n要留余地：极端高温天气里，清晨反而是避开中暑风险的合理选择。这条反对的不是晨练本身，是「早上空气好所以必须晨练」的因果。',
    origin:
      '「一日之计在于晨」的文化惯性，加上半句生物课——「植物吸二氧化碳吐氧气」。后半句「没光的时候不吐」被忘了。',
    instead:
      '看空气质量 App（AQI）选出门时间，比看钟点靠谱；污染重的日子改室内。锻炼时段按自己的作息挑，别为了「吸新鲜空气」摸黑出门。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'US EPA AirNow —— Air Quality Index (AQI) Basics（污染物浓度随时间变化）',
        url: 'https://www.airnow.gov/aqi/aqi-basics/',
      },
    ],
    related: ['more-exercise', 'sweat-out-cold'],
  },
  {
    id: 'sweat-out-cold',
    category: 'move',
    belief: '感冒了去跑个步、蒸个桑拿，出透一身汗就能把病「逼出来」',
    truth: '汗里没有病毒，感冒不会被「逼出来」；发热时剧烈运动，可能把小病拖成心肌炎。',
    detail:
      '感冒由病毒引起，病程取决于免疫系统清除病毒的速度，出汗在这个过程中没有任何作用——汗的成分是水和电解质，不含病毒。「出了汗感觉好点」多半是体温波动带来的主观感受，和病程无关。\n\n真正要警惕的是反面：病毒感染期（尤其是有发热、肌肉酸痛、明显乏力时）做剧烈运动，与病毒性心肌炎风险相关，而心肌炎的早期症状和感冒很像，带病硬练是有真实死亡案例的。运动医学里有个实用的「颈部法则」：症状只在脖子以上（流鼻涕、打喷嚏、轻微嗓子痛），可以做低强度活动；症状到了脖子以下（发热、胸闷、浑身酸痛、腹泻），就彻底休息。\n\n蒸桑拿同理：高温加脱水，会让正在发热的身体雪上加霜。',
    origin:
      '这是「捂汗退烧」的运动版，底层是同一个错觉：出汗和退烧在时间上经常一起出现，于是汗被当成了药。',
    instead:
      '记住颈部法则：脖子以上的小症状，散步级别的活动可以；发烧、浑身酸痛，停训休息。恢复后从平时强度的一半开始加回来，别想着「把落下的补回来」。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Is it OK to exercise if I have a cold?（颈部法则）',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/expert-answers/exercise/faq-20058494',
      },
    ],
    related: ['sick-yearly', 'fever-sweat', 'morning-exercise'],
  },
  {
    id: 'more-exercise',
    category: 'move',
    belief: '运动越多越好，一天都不能停，停一天前面的就白练了',
    truth: '训练的效果是在休息时长出来的；没有恢复日的连续硬练，练出来的是过度疲劳，不是健康。',
    detail:
      '运动带来的提升遵循「刺激—恢复—适应」：训练造成微小的肌纤维损伤和糖原消耗，身体在恢复期把它们修复到比之前略高的水平。把恢复日拿掉，损伤和疲劳持续累积，结果是过度训练综合征——静息心率升高、睡眠变差、情绪低落、运动表现下降、更容易生病。\n\n世界卫生组织 2020 年的指南建议每周 150–300 分钟中等强度（或 75–150 分钟高强度）有氧，加每周至少两天力量训练。注意它说的是一周的总量，不是每天打卡；而且收益曲线在超过推荐量几倍后就趋于平坦，极端量的耐力运动对心脏是否有额外风险，目前仍有争论。\n\n「停一天就白练」在生理上也不成立：停训后体能下降以周为单位缓慢发生，不是按天清零。',
    origin:
      '健身社交媒体的打卡文化把「坚持」可视化成了连续天数，断更一天就像破戒。运动心理学和进食障碍研究里都提到过这种心态的代价。',
    instead:
      '一周留 1–2 个休息日或轻松日，睡眠优先。连续几天疲劳、静息心率比平时高、抗拒训练，就减一周量。目标是「练几十年」，不是「连续打卡几十天」。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'WHO 2020 —— 身体活动与久坐行为指南（每周 150–300 分钟中等强度）',
        url: 'https://www.who.int/publications/i/item/9789240015128',
      },
      {
        label: 'Kreher & Schwartz, Sports Health 2012 —— 过度训练综合征综述',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23016079/',
      },
    ],
    related: ['fat-burn-30min', 'morning-exercise', 'lactic-acid'],
  },

  // ─────────────────────────── 生活 ───────────────────────────
  {
    id: 'alcohol-warm',
    category: 'life',
    belief: '冷天喝口酒暖身子',
    truth: '酒让你觉得暖，实际上加速了核心体温流失——在真冷的环境里很危险。',
    detail:
      '酒精扩张皮肤血管，大量温热的血液涌向体表，皮肤温度感受器传回「暖和」的信号。但这些热量正在通过皮肤散失到环境中，核心体温实际在下降。\n\n更糟的是酒精还会削弱寒战反应——寒战是身体产热的重要机制——并损害判断力。这就是为什么严寒地区的失温死亡案例中，饮酒是一个常见因素：人感觉暖和，于是脱衣服、在户外坐下，然后失温。',
    origin: '主观体感和客观生理状态在这件事上正好相反，而人只能感知到前者。',
    instead: '真冷就穿够、进屋、喝热的非酒精饮品。已经出现失温迹象的人绝对不能给酒。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Hypothermia',
        url: 'https://www.nhs.uk/conditions/hypothermia/',
      },
    ],
    related: ['baijiu-disinfect', 'wine-heart'],
  },
  {
    id: 'baijiu-disinfect',
    category: 'life',
    belief: '伤口用高度白酒消毒',
    truth: '消毒需要 70–75% 的酒精浓度，白酒最高也就 60% 左右，达不到。',
    detail:
      '有意思的是，酒精杀菌不是浓度越高越好。95% 的酒精会让细菌表面蛋白迅速凝固，形成一层保护壳，反而阻止酒精继续渗入。75% 左右是渗透与变性之间的最佳平衡点。\n\n52 度的白酒只有 52% 的乙醇，达不到有效浓度；而且白酒里含糖分和其他有机物，理论上还可能为细菌提供养分。往开放伤口上倒酒还会造成剧痛和组织刺激。',
    origin: '「酒精能消毒」这句话是对的，「白酒是酒精」也是对的，但中间那个浓度门槛被跳过了。',
    instead:
      '小伤口：清水或生理盐水冲洗干净是第一位的，然后可以用碘伏（比酒精温和，不刺激创面）。医用酒精用于完好皮肤的消毒，不往开放伤口里倒。伤口深、有异物、动物咬伤、出血不止，去医院。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— Chemical Disinfectants: Alcohol（有效浓度 60–90%）',
        url: 'https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/chemical-disinfectants.html',
      },
    ],
    related: ['alcohol-warm'],
  },
  {
    id: 'phone-radiation',
    category: 'life',
    belief: '手机、Wi-Fi 辐射致癌，睡觉要把手机放远点',
    truth: '手机和 Wi-Fi 发的是非电离辐射，能量不足以打断化学键或损伤 DNA。',
    detail:
      '电离辐射（X 射线、伽马射线、紫外线的高能部分）能把电子从原子上打掉，这是它损伤 DNA 的原理。手机用的射频电磁波，光子能量比可见光还低几个数量级，物理上做不到这件事，它唯一确认的生物效应是轻微加热。\n\n世卫组织下属的国际癌症研究机构（IARC）在 2011 年把射频电磁场列为 2B 类「可能致癌」，这个分类经常被误读——2B 意思是「证据有限、不能排除」，同组还有芦荟提取物和腌菜。此后规模最大的几项队列研究（如涵盖数十万人的 COSMOS 研究）没有发现手机使用与脑瘤的关联，而在手机普及的几十年里，脑瘤发病率也没有相应上升。',
    origin:
      '还是「辐射」一词的歧义，加上 2B 分类被媒体简化成「世卫组织认定手机可能致癌」。',
    instead:
      '不用为辐射调整生活。手机影响睡眠是真的，但原因是内容让人兴奋和光照抑制褪黑素——所以睡前放远点还是有道理的，只不过理由不是辐射。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: '美国国家癌症研究所（NCI）—— Cell Phones and Cancer Risk',
        url: 'https://www.cancer.gov/about-cancer/causes-prevention/risk/radiation/cell-phones-fact-sheet',
      },
    ],
    related: ['microwave', 'antiperspirant'],
  },
  {
    id: 'battery-charge',
    category: 'life',
    belief: '手机要用到没电再充满，充一整夜会把电池充坏',
    truth:
      '用到没电再充，是老式镍镉电池的规矩，锂电池反而讨厌深度放电。「充一整夜」这一半部分是对的：充一整夜不会一下子充坏，但长时间停在满电、又热，会老得快一些。',
    detail:
      '「记忆效应」是镍镉电池的特性，锂离子电池没有这个问题。锂电池的损耗主要取决于充放电循环次数、以及在高电量和高温下停留的时间。深度放电到 0% 反而会加速老化。\n\n手机充满后会停，掉一点再补，不会整夜一直灌。不过这段时间电池都接近满电，所以很多手机有优化充电或充电上限。',
    origin:
      '镍镉电池时代的正确经验，在电池化学早已换代之后被完整继承了下来。',
    instead:
      '不需要满电时，可以设个上限（多数从 80% 起）；要用就充满。高温也伤电池，别在暴晒的车里充。消防部门建议醒着的时候充，别压在枕头、被子下；鼓包、损坏就停用。',
    stakes: 'harmless',
    confidence: 'limited',
    sources: [
      {
        label: 'Apple —— 电池与性能',
        url: 'https://support.apple.com/zh-cn/HT208387',
      },
      {
        label: 'Apple —— About Charge Limit and Optimised Battery Charging on iPhone（英文）',
        url: 'https://support.apple.com/en-au/108055',
      },
      {
        label: 'Apple —— Batteries: Maximising Performance（英文）',
        url: 'https://www.apple.com/au/batteries/maximizing-performance/',
      },
      {
        label: 'Werner 等, Batteries 2021, 7(2):28 —— Calendar Aging of Li-Ion Cells—Experimental Investigation and Empirical Correlation（英文）',
        url: 'https://www.mdpi.com/2313-0105/7/2/28',
      },
      {
        label: 'NSW Fair Trading —— Lithium ion battery safety（英文）',
        url: 'https://www.nsw.gov.au/housing-and-construction/safety-home/electrical-safety/lithium-ion-battery-safety',
      },
    ],
  },
  {
    id: 'more-detergent',
    category: 'life',
    belief: '洗衣液多放点洗得更干净',
    truth: '超过临界浓度后清洁力不再提升，多出来的只会残留在衣服和机器里。',
    detail:
      '表面活性剂要达到一定浓度（临界胶束浓度）才能形成胶束、包裹油污，但一旦超过这个点，再加就不会提升去污能力了。多余的洗涤剂需要更多次漂洗才能带走，实际上常常是被留在织物纤维里。\n\n后果很具体：衣物发硬、颜色发暗、贴身衣物可能刺激皮肤；洗衣机内筒和管道里积累的洗涤剂残留会成为霉菌的养料，那股洗衣机异味就是这么来的。',
    origin:
      '「多放点更干净」在很多场景里成立（比如擦地时多用点水），被泛化到了有饱和点的化学过程上。',
    instead:
      '按包装刻度放，水软的地区可以再少一点。衣服少的时候按比例减量。定期用高温筒自洁程序清洗洗衣机。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'ACI —— Laundry detergent dosing guidance',
        url: 'https://www.cleaninginstitute.org/',
      },
    ],
  },
  {
    id: 'sponge-microwave',
    category: 'life',
    belief: '洗碗海绵微波一下就消毒了，可以接着用',
    truth: '能杀掉一部分细菌，但幸存下来的往往是更难对付的那批。',
    detail:
      '一项德国研究检测了使用过的厨房海绵，发现细菌密度极高（可达每立方厘米数百亿）。更值得注意的是，经过定期「清洁」（微波、煮沸）的海绵，其菌群中耐受性强的种类占比反而更高——弱的被杀掉了，腾出的生态位被强的填满。\n\n海绵的多孔结构、常年潮湿、附着食物残渣，本身就是近乎完美的细菌培养基。',
    origin: '「加热能杀菌」是对的，但「杀掉大部分」不等于「回到干净状态」，剩下的那部分会重新长满。',
    instead:
      '把海绵当消耗品，一到两周换一块。每次用完拧干、摊开放在通风处。切生肉的区域用可以高温洗的抹布或刷子，刷子比海绵更容易保持干燥。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'Cardinale et al., Scientific Reports 2017 —— 厨房海绵微生物组研究',
        url: 'https://www.nature.com/articles/s41598-017-06055-9',
      },
    ],
  },
  {
    id: 'sunscreen-cloudy',
    category: 'life',
    belief: '阴天、冬天、在室内不用防晒',
    truth: 'UVA 能穿透云层和普通玻璃，一年四季都在。',
    detail:
      '云层对紫外线的阻挡有限，多云天气仍有相当比例的紫外线到达地面（具体比例随云的类型和厚度变化，薄云时甚至可能因散射而增强）。\n\nUVA 波长更长，穿透力更强，能透过普通窗玻璃（UVB 大部分被玻璃挡住，UVA 不能）。UVA 深入真皮层，是光老化——皱纹、松弛、色斑——的主要推手。有一张著名的临床照片：一位卡车司机三十年来左脸长期靠窗，两侧面部的老化程度差异极其明显。',
    origin: '把「晒黑」和「紫外线伤害」画了等号。晒黑主要是 UVB 的即时效应，而 UVA 的伤害是无声累积的。',
    instead:
      '日常防晒选广谱（标注 PA+++ 或 broad spectrum）产品。长时间在窗边工作、开车通勤的人尤其值得涂。物理遮挡——帽子、长袖、防晒膜——同样有效。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Gordon & Brieva, NEJM 2012 —— Unilateral Dermatoheliosis',
        url: 'https://www.nejm.org/doi/full/10.1056/NEJMicm1104059',
      },
    ],
  },
  {
    id: 'thunder-phone',
    category: 'life',
    belief: '打雷时在室内不能用手机，会引雷',
    truth: '手机是电池供电的无线设备，不会把雷电引进来。',
    detail:
      '雷电击中的是高处、导电、接地良好的物体。手机体积小、不接地、发射功率极低（不到 1 瓦），不构成引雷条件。\n\n室内真正需要注意的是有线连接：接着电源线充电时使用、有线固定电话、连着网线的设备——雷击可能通过电力线或通信线路传导过来。金属水管也是路径之一，所以雷暴时不建议洗澡。',
    origin:
      '「金属引雷」这个印象加上早年确实有雷暴中使用有线电话触电的案例，两者合并后被套到了手机上。',
    instead:
      '雷暴时室内用手机没问题，但拔掉充电线。避免使用有线电话、别洗澡、远离窗户和金属管道。在户外则要尽快进入建筑物或汽车内。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'NOAA —— Lightning Safety Myths',
        url: 'https://www.weather.gov/safety/lightning-myths',
      },
    ],
  },

  {
    id: 'cotton-swab',
    category: 'life',
    belief: '耳屎要常掏，棉签转一转才干净',
    truth: '耳屎是会自己排出的保护性分泌物；棉签只会把它推得更深，还可能捅伤耳道和鼓膜。',
    detail:
      '耳屎（耵聍）不是脏东西：它抗菌、润滑、挡灰。耳道自带清洁机制——咀嚼和说话时，耳道皮肤像传送带一样把耳屎慢慢送出来。耳鼻喉科的临床指南写得直白：不要把棉签或挖耳勺伸进耳道。棉签掏耳朵的真实后果，常常是把耳屎推成栓塞；急诊室里也不缺棉签头掉在耳道里、甚至鼓膜穿孔的病例。\n\n要留余地：耳屎栓塞确实会发生（常用入耳式耳机的人更容易），症状是闷胀、听不清——那也该让医生处理，不是自己拿工具掏。',
    origin:
      '「能掏出东西来」的即时反馈太爽了，棉签又是家里现成的。爽感被当成了效果。',
    instead:
      '洗完澡用毛巾擦外耳廓就够了。觉得堵、闷、听不清，去耳鼻喉科，医生一分钟就能冲出来。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Schwartz et al., Otolaryngol Head Neck Surg 2017 —— AAO-HNS 耳屎临床指南',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28045632/',
      },
    ],
    related: ['gray-hair', 'nosebleed'],
  },
  {
    id: 'alkaline-diet',
    category: 'life',
    belief: '酸性体质是万病之源，要多吃碱性食物、喝碱性水中和',
    truth: '血液酸碱度由肺和肾精密控制在 7.35–7.45，食物动不了它分毫；「酸碱体质」从头到尾是个营销概念。',
    detail:
      '「酸性」「碱性」食物确实会改变尿液的 pH——但那只是肾脏把多余的酸排出去的结果，恰恰说明缓冲系统在正常工作。血液 pH 真要被食物推动哪怕零点几个单位，就是酸中毒或碱中毒，要进 ICU，不是喝柠檬水能调的。2016 年发表在 BMJ Open 的系统综述专门查了「碱性饮食防癌」的证据：没有任何人体研究支持。\n\n要留余地：多吃蔬菜水果本来就是好习惯——但益处来自纤维、维生素和替代掉的高热量食物，不来自「碱性」。',
    origin:
      '这个概念 2000 年代靠几本畅销书和「酸碱体质自测表」传遍全球，中文圈再叠上养生号的转发。概念的提出者 Robert O. Young 后来在美国因无照行医被判刑——概念本身却没有跟着消失。',
    instead:
      '省下碱性水的钱。均衡饮食的理由有一大把，「调酸碱」不在其中。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Fenton & Huang, BMJ Open 2016 —— 膳食酸负荷、碱性水与癌症关联的系统综述',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27297008/',
      },
    ],
    related: ['detox', 'eight-glasses', 'magnet-bracelet', 'iodine-salt'],
  },

  {
    id: 'magnet-bracelet',
    category: 'life',
    belief: '磁疗手环、磁疗床垫能促进血液循环、治各种疼',
    truth: '随机对照试验的汇总结论：静磁体对疼痛的效果和安慰剂没有显著差别。',
    detail:
      '2007 年《加拿大医学会杂志》的荟萃分析汇总了静磁体镇痛的随机对照试验：设盲合格的 9 项试验合并后，磁疗组和对照组的疼痛改善差异是 2.1 毫米（100 毫米疼痛量表）——统计学上不显著，临床上更没有意义。\n\n要留余地：骨关节炎那个小分支里，证据不足以完全排除一点效果，作者原话是「值得进一步研究」。但「促进血液循环保健治病」这种大说法没有证据支撑。顺带一提，血液里的铁在血红蛋白中，不是铁磁性的，磁场吸不动它。',
    origin:
      '磁场看不见摸不着又自带「科学感」，是保健品的完美素材。戴上觉得舒服这件事，安慰剂效应和疼痛的自然波动就能解释。',
    instead:
      '疼去查原因，别先买设备。已经买了也不用扔——它大概率无害，只是没用。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Pittler et al., CMAJ 2007 —— 静磁体镇痛的系统综述与荟萃分析',
        url: 'https://pubmed.ncbi.nlm.nih.gov/17893349/',
      },
    ],
    related: ['alkaline-diet', 'detox', 'standing-desk'],
  },
  {
    id: 'standing-desk',
    category: 'life',
    belief: '换个站立办公桌，站着上班就能减肥治腰痛',
    truth: '站立比坐着每小时只多消耗约 9 千卡——指望它减肥不现实，它是个舒适度工具，不是健康设备。',
    detail:
      '2018 年一项汇总 46 项研究的荟萃分析算得很清楚：站和坐的能量消耗差是每分钟 0.15 千卡。一天站 6 小时多消耗约 54 千卡——理论上一年能对应约 2.5 公斤脂肪，前提是「吃的一点没变多」，而现实中站饿了总会多吃一口。\n\n要留余地：站立办公不是一无是处——打破连续久坐本身有益，对部分人的腰背不适也有缓解。但它治不了已经存在的腰椎问题，更不是减肥方案。',
    origin:
      '「久坐是新的吸烟」这句话火了之后，站立桌成了现成的解药商品。恐惧营销的第一步是制造恐惧。',
    instead:
      '比买桌子更有效的免费方案：每半小时起来走两分钟、接水走楼梯。真要买，买可升降的，站坐轮换着用。',
    stakes: 'wasteful',
    confidence: 'strong',
    sources: [
      {
        label: 'Saeidifard et al., Eur J Prev Cardiol 2018 —— 站立与坐姿能量消耗差异的荟萃分析',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29385357/',
      },
    ],
    related: ['sweat-fat', 'magnet-bracelet'],
  },
  {
    id: 'iodine-salt',
    category: 'life',
    belief: '碘盐吃多了导致甲状腺结节，现在谁还敢吃碘盐',
    truth: '结节高发主要是超声检查普及「找」出来的；真正的风险恰好在另一端——碘摄入不足。',
    detail:
      '体检季甲状腺结节检出率动辄百分之几十，但这是高分辨率超声把几毫米的小结节都照出来的结果——过去摸不到、看不见，不是过去没有。目前没有可靠证据把合格加碘盐和甲状腺结节、甲状腺癌挂上钩。反面的证据反而硬：碘是合成甲状腺激素的原料，缺碘会导致甲状腺肿，孕妇缺碘影响胎儿神经发育——这正是中国 1995 年推行全民食盐加碘的原因。\n\n要留余地：碘也不是越多越好——过量碘摄入与亚临床甲减、自身免疫性甲状腺炎的风险上升有关（中国不同碘摄入水平地区的对比研究证实过这一点）。已经确诊甲亢、桥本甲状腺炎的，遵医嘱选盐。',
    origin:
      '结节检出率上升和食盐加碘政策在时间上重叠，两件事被焊成了因果。再叠上「后加进去的东西总是可疑」的心理。',
    instead:
      '普通家庭正常吃加碘盐就好；有甲状腺疾病史的人问内分泌科医生。与其纠结盐，不如把体检报告里那个几毫米的结节按医嘱复查。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Teng et al., N Engl J Med 2006 —— 碘摄入水平与中国甲状腺疾病的对比研究',
        url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa054022',
      },
    ],
    related: ['msg', 'alkaline-diet'],
  },

  {
    id: 'new-clothes-wash',
    category: 'life',
    belief: '新衣服不洗就直接穿，反正出厂是干净的',
    truth: '「新」不等于干净：布料在生产和运输中会带甲醛整理剂、染料浮色和一路的灰尘细菌，贴身穿之前洗一次是划算的。',
    detail:
      '纺织品为了防皱防缩会做树脂整理，甲醛是常见残留之一——各国对贴身衣物的甲醛含量有标准，超标会引起接触性皮炎，而一次水洗就能去掉大部分。染色布料的浮色、仓储运输的灰尘和微生物也同理。\n\n要留余地：这里说「划算」而不是「致命」。正规渠道的衣物甲醛大多在标准限值内，直接穿一次通常不会怎样——这条要反对的是「出厂=干净」的默认假设，不是制造恐慌。外套大衣这类不贴身的，不洗直接穿问题不大。',
    origin: '新衣服看起来笔挺干净，「脏」是看不见的，于是被默认为不存在。',
    instead: '贴身衣物（内衣、T 恤、床品）过一遍水再穿；皮肤敏感的人和婴幼儿衣物尤其要洗。外衣不贴身，看心情。',
    stakes: 'harmless',
    confidence: 'limited',
    sources: [
      {
        label: '纺织品甲醛整理与接触性皮炎 —— 见纺织品安全国家标准 GB 18401 及皮肤科资料（本条无稳定公开链接）',
      },
    ],
  },
  {
    id: 'toilet-std',
    category: 'life',
    belief: '公共马桶圈会传染性病，坐上去就危险了',
    truth: '淋病、梅毒、HIV 这些病原体离开人体很快失活，经由马桶圈传播的病例在医学上从未被证实过。',
    detail:
      '性传播疾病的病原体大多是脆弱的：HIV 在体外几分钟到几小时内失活，梅毒螺旋体对干燥极其敏感，淋球菌离开黏膜环境也活不久。它们要传播，需要的是黏膜对黏膜、体液对体液——马桶圈既干燥又常温，还要隔着你完整的大腿皮肤，这条路在生物学上走不通。CDC 和主流性病指南都不把马桶圈列为传播途径。\n\n要留余地：马桶圈确实可能有大肠杆菌等肠道细菌（来自冲水气溶胶），但完整的皮肤本身就是屏障，勤洗手比扎马步有用得多。皮肤有开放伤口时垫张纸，是卫生考虑，不是防性病。',
    origin: '「脏地方=生病」的直觉加上对性病的耻感——把感染归因于马桶，比承认性接触容易说出口。这个替罪羊一当就是几十年。',
    instead: '用公共卫生间后认真洗手就够了。真正的性病预防是安全套和定期筛查，不是半蹲姿势。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— 性病传播途径说明（不经马桶圈等日常接触传播）',
      },
    ],
  },
  {
    id: 'ac-facial-paralysis',
    category: 'life',
    belief: '空调、风扇对着脸吹，会吹成面瘫',
    truth: '面瘫（贝尔麻痹）的主流解释是病毒引发的神经炎症，冷风直吹没有被证实是病因。',
    detail:
      '贝尔麻痹是面神经突然发炎水肿、在骨性管道里被卡住导致的一侧面部瘫痪。目前的主流观点认为它和疱疹病毒等感染后的炎症反应有关，NHS 等机构的病因列表里没有「吹风」这一项。「吹空调后面瘫了」的新闻每年夏天都有，但先后关系不等于因果——面瘫的发病率常年稳定，夏天吹空调的人以亿计，真要是病因，面瘫早该夏季爆发了。\n\n要留余地：「寒冷暴露诱发」是一个被讨论过的假说，有些病例报告提过，但从未被系统研究证实。真正的风险信号是：除了面部无力还伴随肢体无力、言语不清——那是中风，立刻打 120。',
    origin: '「受风」是传统病因观里的万能解释之一，恰好面瘫又常发生在熬夜疲劳免疫力低的时候——和开空调的季节重合，罪名就安上了。',
    instead: '空调风扇该用用，别整晚对着头吹更多是为了不着凉、不口干，不是防面瘫。出现一侧脸动不了，48 小时内就医用激素效果最好——别在家拔火罐等它自己好。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Bell\'s palsy（病因与病毒相关，未列冷风）',
        url: 'https://www.nhs.uk/conditions/bells-palsy/',
      },
    ],
    related: ['wet-hair'],
  },
  {
    id: 'hand-sanitizer',
    category: 'life',
    belief: '免洗洗手液搓两下，就和洗手一样干净了',
    truth: '免洗洗手液能杀多数细菌和包膜病毒，但去不掉油污、诺如病毒和艰难梭菌——流水加肥皂仍然是金标准。',
    detail:
      '含酒精（60% 以上）的免洗洗手液对多数常见病原体是有效的，流感、新冠这类包膜病毒都在射程内，这是 CDC 认可的。但它的短板也很明确：对诺如病毒（上吐下泻的常见元凶）和艰难梭菌效果差；手上有明显污垢、油脂时酒精根本接触不到微生物；它还不去除农药、重金属这类化学残留——洗手是「冲走」，免洗只是「杀死一部分」。\n\n所以 CDC 的建议是分层：没有洗手条件时免洗洗手液是很好的替代，有条件时流水肥皂优先。',
    origin: '「消毒」这个词自带终极感，听起来像是洗手的升级版。其实它是便携版——牺牲了一些覆盖面，换来随时随地。',
    instead: '外出吃饭前、没水源时用免洗洗手液（用量要够、搓到干）；在家、便后、手上有油有土时老老实实流水洗手 20 秒。',
    stakes: 'harmless',
    confidence: 'strong',
    sources: [
      {
        label: 'CDC —— Clean Hands / Hand Sanitizer Use（酒精免洗的适用与局限）',
        url: 'https://www.cdc.gov/clean-hands/about/index.html',
      },
    ],
  },

  // ─────────────────────────── 关键时刻 ───────────────────────────
  {
    id: 'nosebleed',
    category: 'urgent',
    belief: '流鼻血要仰头，或者举起对侧手臂',
    truth: '仰头会让血流进咽喉——该做的是身体前倾。',
    detail:
      '仰头并不能止血，它只是让血从后鼻孔流进咽部，你看不见了而已。血咽下去会刺激胃黏膜引起恶心呕吐，量大时还有误吸的风险，对小孩和意识不清的人尤其危险。\n\n绝大多数鼻出血来自鼻中隔前下方的一片血管丛（利特尔区），位置很浅，直接压迫就能止住。「举对侧手臂」则完全没有生理依据。',
    origin:
      '仰头之后确实「看不到血了」，这个即时反馈让人以为止住了。一个靠错误反馈自我强化的动作。',
    instead:
      '若大量出血、呼吸困难或明显虚弱头晕，先打急救电话（中国大陆 120，其他地区使用当地号码）。一般鼻血可坐下前倾、张口呼吸，捏住鼻翼柔软的部分，连续按压 10–15 分钟，不要中途松手查看。仍不止血、吞入大量血而呕吐，或头部撞击后开始出血，应及时去急诊；不要自己开车，可请人送医或呼叫救护车。冰袋可能有帮助，但证据不强，不能代替持续按压。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Nosebleed',
        url: 'https://www.nhs.uk/conditions/nosebleed/',
      },
    ],
    related: ['burn-toothpaste', 'cotton-swab'],
  },
  {
    id: 'fever-sweat',
    category: 'urgent',
    belief: '发烧要捂汗，捂出一身汗就退烧了',
    truth: '捂着会阻碍散热，把体温推得更高。婴幼儿捂热可能致命。',
    detail:
      '发烧时体温调定点被上调，身体主动产热并减少散热，所以你会觉得冷、会寒战。这时候裹紧被子进一步阻断散热，核心体温只会继续上升。\n\n婴幼儿的体温调节能力和汗腺功能都不成熟，过度包裹可能导致「捂热综合征」——高热、大汗、脱水、抽搐，严重的会造成多器官损伤甚至死亡。中国儿科文献对此有明确警示。\n\n退烧时出汗是体温下降的结果，不是原因。因果顺序反了。',
    origin: '退烧的时候确实会出汗，这个先后顺序被读反了：不是出汗让烧退了，是烧退了所以出汗。',
    instead:
      '穿着透气、盖薄一点，保持室内通风。多喝水。需要时按体重用对乙酰氨基酚或布洛芬。三个月以下婴儿发热、高热不退、精神差、抽搐、皮疹，立刻就医。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Fever in children',
        url: 'https://www.nhs.uk/conditions/fever-in-children/',
      },
    ],
    related: ['alcohol-rub-fever', 'postpartum-confinement', 'heatstroke-pinch', 'sweat-out-cold'],
  },
  {
    id: 'alcohol-rub-fever',
    category: 'urgent',
    belief: '孩子发烧用酒精擦身降温',
    truth: '酒精可经皮肤和呼吸道吸收，儿童有中毒风险，各国指南都不推荐。',
    detail:
      '儿童体表面积与体重之比大、皮肤屏障较薄，酒精擦浴可能经皮吸收，挥发的酒精蒸气也会被吸入，有导致低血糖、意识障碍甚至昏迷的报告。\n\n另外，酒精快速蒸发会引起皮肤血管收缩和寒战，寒战本身产热，反而可能推高核心体温——降温效果也未必达到预期。基于这些原因，主流儿科指南已明确不推荐酒精擦浴。',
    origin: '「酒精挥发吸热」这个物理事实是对的，但没考虑到皮肤吸收和寒战反应这两个生理层面的问题。',
    instead:
      '按体重用对乙酰氨基酚或布洛芬（三个月以下婴儿先就医，不要自行用药）。温水（约 32–34°C）擦浴可以作为辅助，让孩子舒服一点。核心是补水和观察精神状态。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NICE 指南 NG143 —— Fever in under 5s',
        url: 'https://www.nice.org.uk/guidance/ng143',
      },
    ],
    related: ['fever-sweat', 'heatstroke-pinch'],
  },
  {
    id: 'burn-toothpaste',
    category: 'urgent',
    belief: '烫伤了抹牙膏、酱油、香油、冰敷',
    truth: '这些都会加重损伤或妨碍后续处理。正确做法是流动的凉水。',
    detail:
      '牙膏、酱油这类东西会在创面形成覆盖层，把热量捂在组织里，还会污染伤口、增加感染风险；深色的酱油和香油覆盖创面后，医生难以判断烫伤深度。清创时把它们弄掉，会造成额外的痛苦和损伤。\n\n冰块直接接触也不行——低温会使局部血管强烈收缩，加重组织缺血，还可能造成冻伤，让原本二度的烫伤变得更深。',
    origin:
      '「凉的东西能降温」和「抹点什么隔绝空气」两个直觉的组合。前半句方向对，后半句坏事。',
    instead:
      '「冲、脱、泡、盖、送」：立即用流动凉水（不是冰水）冲 20 分钟；小心脱掉伤处衣物，粘住就别硬撕；继续浸泡凉水缓解疼痛；用干净纱布或保鲜膜松松盖住；面积大、起大水疱、伤及面部手部会阴或深度烫伤的，尽快送医。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Burns and scalds: first aid',
        url: 'https://www.nhs.uk/conditions/burns-and-scalds/treatment/',
      },
    ],
    related: ['nosebleed', 'stroke-needle', 'fish-bone-vinegar', 'sprain-heat'],
  },
  {
    id: 'seizure-mouth',
    category: 'urgent',
    belief: '癫痫发作要掐人中，往嘴里塞东西防止咬到舌头',
    truth: '往嘴里塞东西会造成牙齿断裂、下颌损伤和窒息。人不会咬断自己的舌头。',
    detail:
      '发作时咬伤舌头通常只是舌侧边缘的表浅伤口，会自行愈合。而强行撬开牙关塞东西，风险要大得多：牙齿断裂、颞下颌关节脱位、施救者手指被咬伤，塞入物碎裂或滑入气道会造成窒息。\n\n掐人中同样没有终止发作的作用，只会在患者脸上留下伤痕。强行按住抽搐的肢体也可能造成骨折或肌肉损伤。\n\n大多数全面性强直阵挛发作会在 1–3 分钟内自行终止。',
    origin:
      '「咬断舌头」这个恐怖意象太有画面感了，在影视作品里被反复呈现，于是「必须塞点什么」成了本能反应。',
    instead:
      '移开周围硬物和尖锐物品；在头下垫软的东西；解开领口；不要按住肢体、不要往嘴里放任何东西；发作停止后帮助侧卧（恢复体位）以保持气道通畅；记录发作时长。超过 5 分钟、连续发作、首次发作、发作后长时间不恢复意识、或伴有受伤，立即叫救护车。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Epilepsy Foundation —— Seizure First Aid',
        url: 'https://www.epilepsy.com/recognition/seizure-first-aid',
      },
      {
        label: 'CDC —— First Aid for Seizures',
        url: 'https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html',
      },
    ],
    related: ['heimlich-baby', 'drowning-silent', 'cpr-hard', 'stroke-needle'],
  },
  {
    id: 'drowning-silent',
    category: 'urgent',
    belief: '有人溺水会大声呼救、拼命扑腾，肯定能发现',
    truth: '真实的溺水几乎是安静的。旁边就有人，也常常没被注意到。',
    detail:
      '溺水者的呼吸系统正在全力应付进水，说话需要的气流被优先让给了呼吸——所以喊不出来。手臂会本能地向侧下方压水试图把口鼻抬出水面，因而无法挥手求救。整个过程中身体多呈直立状态，没有明显的踢腿动作。\n\n美国海岸警卫队的 Frank Pia 把这一系列表现总结为「本能性溺水反应」，通常只持续 20–60 秒，之后人就会没入水下。有相当比例的儿童溺水事件，发生时成年人就在附近。',
    origin: '影视作品里溺水永远伴随着大喊和剧烈扑腾——这是为了让观众看懂，不是现实。',
    instead:
      '看这些信号：头后仰嘴张开、眼神空洞或紧闭、直立在水中但没有踢腿、试图游向某个方向却没有移动、头发盖住眼睛也不去拨、看起来像在「爬一架看不见的梯子」。看到有人在水里安静地不对劲，直接开口问他——答不上来就是需要救援。带孩子游泳时保持视线不离开。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Pia, On Scene —— Instinctive Drowning Response',
        url: 'https://www.uscg.mil/',
      },
      {
        label: 'CDC —— Drowning Prevention',
        url: 'https://www.cdc.gov/drowning/prevention/index.html',
      },
    ],
    related: ['seizure-mouth', 'film-cold-water-minutes'],
  },
  {
    id: 'heimlich-baby',
    category: 'urgent',
    belief: '有人噎住了，先给他喝口水顺一顺',
    truth: '喂水会让本就阻塞的气道更危险。气道和食道是两条路。',
    detail:
      '异物卡在气道里，喝水不会把它冲下去——水本身也要经过咽部，可能引发呛咳误吸，让情况更糟。也不要用手指盲目地在嘴里掏，那常常把异物推得更深。\n\n判断是否完全梗阻很关键：还能咳嗽、能发出声音，说明气道还有通气，应鼓励用力咳嗽；如果咳不出声、说不出话、双手掐住脖子、面色青紫，那是完全梗阻，必须立刻行动。',
    origin: '「顺一顺」把吞咽食物的日常经验误用到了气道梗阻上；噎住时不能用喝水代替正确的判断和急救。',
    instead:
      '完全梗阻时先打急救电话（中国大陆 120，其他地区使用当地号码），请旁人呼救或开免提，同时开始施救。成人和一岁以上儿童：站到身后，交替进行 5 次背部拍击（掌根拍两肩胛骨之间）和 5 次腹部冲击（海姆立克法），直到异物排出。一岁以下婴儿改为 5 次拍背加 5 次胸部按压，不做腹部冲击。患者失去意识就开始心肺复苏。这些动作值得找机会实际练一次。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'American Red Cross —— Adult & Child Choking: Symptoms and First Aid',
        url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking',
      },
      {
        label: '美国红十字会 —— 婴儿气道梗阻：呼救、拍背和胸部冲击',
        url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking',
      },
    ],
    related: ['seizure-mouth', 'cpr-hard'],
  },
  {
    id: 'cpr-hard',
    category: 'urgent',
    belief: '心肺复苏把肋骨按断，说明下手太重、操作失误了',
    truth: '按断肋骨在规范的心肺复苏里很常见，不是做错了——怕按断而不敢用力，才真的会要命。',
    detail:
      '有效的胸外按压要求深度 5–6 厘米、频率每分钟 100–120 次，这个力度作用在成年人的胸廓上，骨骼损伤本来就可能发生。一项用 CT 检查复苏后患者的研究发现，近三成恢复自主循环的人查出了肋骨或胸骨骨折——而骨折和按压是否规范之间没有显著关联。\n\n轻重要分清：肋骨骨折会愈合；心脏骤停不按压，几分钟就是不可逆的脑损伤。复苏指南的态度很明确：不要因为担心骨折而减轻按压或停手。',
    origin:
      '「把人救活还把人弄伤」听起来当然像事故。非专业施救者最常见的两个犹豫——不敢按、按太浅——都和这个顾虑有关。',
    instead:
      '学一次正经的急救培训（红十字会常有公益课），知道正确的深度和频率后放心按。很多地方的「好人法」也保护紧急救助者。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Zaidi et al., Resuscitation Plus 2020 —— CT 评估心肺复苏后的胸部并发症',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34223300/',
      },
    ],
    related: ['heimlich-baby', 'seizure-mouth', 'electric-shock-pull', 'film-cpr-always-works'],
  },
  {
    id: 'stroke-needle',
    category: 'urgent',
    belief: '中风发作时扎手指放血，能急救、能救命',
    truth: '放血够不到脑子里的病灶——缺血性脑卒中每拖延一分钟，就有约 190 万个神经元死亡。',
    detail:
      '中风（脑卒中）分两种：血管堵了（缺血性，占多数）和血管破了（出血性）。无论哪种，指尖放血都影响不了颅内的病灶。缺血性中风真正有效的急救是溶栓和取栓，而它们都有严格的时间窗——经典的「时间就是大脑」测算：大血管堵塞时，每分钟约有 190 万个神经元死亡。掐人中、扎手指、喂水的每一分钟，都在花掉患者脑子里的「存款」。\n\n更要命的是假安心：扎完了、观察观察再说——时间窗就这么关上了。',
    origin:
      '放血疗法在中外都有上千年历史，「放出瘀血、通了就好」符合对流体堵塞的朴素想象。转发这类「急救妙招」的帖子，往往还打着「医生不会告诉你」的旗号。',
    instead:
      '记住 FAST：脸歪（Face）、一侧胳膊抬不起来（Arm）、说话不清（Speech）、立刻打 120（Time）。等救护车时让患者侧卧，不喂水不喂药，别的都别做。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Saver, Stroke 2006 —— Time is brain—quantified',
        url: 'https://pubmed.ncbi.nlm.nih.gov/16339467/',
      },
      {
        label: '中国卒中学会 —— 卒中急救科普（识别、呼救、时间窗）',
      },
    ],
    related: ['seizure-mouth', 'burn-toothpaste'],
  },
  {
    id: 'fish-bone-vinegar',
    category: 'urgent',
    belief: '鱼刺卡喉了，喝口醋软化一下，再吞口饭团压下去',
    truth: '醋软化不了鱼刺——那点接触时间连蛋壳都泡不软；吞饭团反而可能把刺推得更深、划伤食道。',
    detail:
      '鱼刺是钙化的硬组织，泡在醋里几小时都未必软化，喝醋时刺和醋的接触只有一两秒，什么都没发生。吞饭团更糟：本来越过扁桃体、表浅能夹出来的刺，被饭团一压可能扎进更深的组织，甚至推向食道——食道异物穿孔扎到旁边的大血管，是有死亡案例的急症。\n\n正确做法很简单：先别咽了。能看到的表浅刺，让人用干净镊子夹；看不到、或者疼得明显、流口水、呼吸困难，直接去耳鼻喉科急诊，医生用喉镜一分钟就能取出来。',
    origin: '「醋能软化」来自钙+酸会反应的化学常识，「吞下去」来自异物要「弄下去」的直觉——两个都忽略了人体不是烧杯也不是下水道。',
    instead: '停下进食，轻咳试试；看得见就夹，看不见就上医院。别喝醋、别吞饭、别用手指抠。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: '食道异物的处理原则 —— 见耳鼻喉科急诊指南（本条无稳定公开链接）',
      },
    ],
    related: ['burn-toothpaste'],
  },
  {
    id: 'sprain-heat',
    category: 'urgent',
    belief: '扭伤脚马上热敷、擦活血药酒，把淤血揉开',
    truth: '扭伤头一两天要冰敷，不是热敷。急性期热敷和揉搓会扩张血管、加重出血肿胀，揉药酒更是火上浇油。',
    detail:
      '扭伤的本质是韧带撕裂加小血管破裂，伤后 24–48 小时是出血肿胀期。这时候热敷、泡热水、揉药酒，每一件都在扩张局部血管、让肿胀更严重，恢复期反而拉长。急性期的标准处理是：休息、冰敷（隔层毛巾，每次 15–20 分钟）、加压包扎、抬高患肢。过了急性期进入恢复期，热敷才轮得上。\n\n要留余地：老观念里的 RICE 近年被修正为 PEACE & LOVE，更强调急性期后尽早适度负重活动，而不是一直冰敷静养——但「急性期别热敷别揉」这一点始终没有变。',
    origin: '「活血化淤」的逻辑看起来自洽：淤血要散，散要热。可惜扭伤头两天的问题不是淤血散不掉，是血还在出。',
    instead: '刚扭伤：冰敷、加压、抬高，别揉别热敷。48 小时后再考虑热敷和温和活动。肿得厉害、无法踩地、听到过「啪」的一声——去拍个片子排除骨折。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'NHS —— Sprains and strains（急性期处理原则）',
        url: 'https://www.nhs.uk/conditions/sprains-and-strains/',
      },
    ],
    related: ['burn-toothpaste', 'cramp-calcium'],
  },
  {
    id: 'heatstroke-pinch',
    category: 'urgent',
    belief: '中暑晕倒，掐人中能掐醒',
    truth: '掐人中治不了中暑。热射病是会死人的急症：降温、移到阴凉处、打 120，每一分钟都该花在降温上。',
    detail:
      '人中穴那一下疼只能刺激清醒的人，对真正意识障碍的中暑患者没有任何治疗作用——中暑晕倒是核心体温过高导致的中枢功能障碍，不把体温降下来，掐哪里都没用。重症中暑（热射病）的死亡率很高，预后取决于高热持续的时间，所以院前急救的核心就一个字：快降温。\n\n正确步骤：把人移到阴凉通风处，脱去多余衣物，凉水擦拭或浸泡、冰袋敷颈部腋下腹股沟、扇风；意识不清不要喂水（呛咳误吸风险）；体温很高或意识障碍，立即叫急救车。',
    origin: '掐人中是民间急救的「通用起手式」——晕倒了掐一下，至少做了点什么。但刺激疼痛 ≠ 治疗，对中暑这种和体温赛跑的急症，它还挤占了真正有用的降温时间。',
    instead: '记住顺序：移阴凉、脱衣、物理降温、叫急救。掐人中不在任何一步里。身边人热到意识模糊，别犹豫，直接打 120。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: 'Mayo Clinic —— Heatstroke（急救核心是立即降温并呼叫急救）',
        url: 'https://www.mayoclinic.org/diseases-conditions/heat-stroke/symptoms-causes/syc-20353581',
      },
    ],
    related: ['fever-sweat', 'alcohol-rub-fever'],
  },
  {
    id: 'electric-shock-pull',
    category: 'urgent',
    belief: '有人触电了，赶紧上手把他拉开',
    truth: '徒手去拉，电会通过两个人——连环触电就是这么发生的。先呼救并安全断电，不能徒手拉人。',
    detail:
      '人体可以导电；直接接触仍与电源相连的伤者，会让施救者也触电。先打急救电话，并在不冒险的前提下关闭电源。不要把普通木棍、塑料或橡胶当作任何电压下都可靠的绝缘工具。不能安全断电时不要靠近或触碰，等待专业救援。\n\n确认已脱离电源、现场安全后，检查反应与呼吸；没有正常呼吸时按急救调度员指导进行心肺复苏，使用可用的 AED。触电后应接受医疗评估。',
    origin: '看到亲近的人触电，「拉开」是刻在身体里的第一反应。急救知识存在的意义，就是在这种时候给本能踩刹车。',
    instead: '先打急救电话（中国大陆 120；其他地区使用当地号码），同时请人安全断电。未确认断电，绝不徒手接触；无法安全隔离电源时等待专业救援。确认现场安全后再评估呼吸并按调度员指导施救。',
    stakes: 'risky',
    confidence: 'strong',
    sources: [
      {
        label: '圣约翰救护机构 —— 触电急救（家庭及工作场所低压电：勿触碰、断电、呼救）',
        url: 'https://www.sja.org.uk/first-aid-advice/electrocution/',
      },
      {
        label: '梅奥诊所 —— 触电急救：高压电安全距离与医疗评估',
        url: 'https://www.mayoclinic.org/first-aid/first-aid-electrical-shock/basics/art-20056695',
      },
    ],
    related: ['cpr-hard', 'film-electric-shock-thrown-back'],
  },
  {
    id: "gossip",
    category: "life",
    belief: "八卦是坏毛病，背后聊别人就是不对",
    truth: "研究里的「八卦」只是聊不在场的人，多数是中性的家常；有益还是有害，要看真不真、有没有恶意，而不在于聊不聊。",
    detail: "在心理学研究里，八卦的定义很宽：一个人向另一个人谈起不在场的第三者，好话、坏话、家常话都算。本条另外用了两个日常词来做区分（这是我们的用法，不是研究结论）：中伤，是故意说人坏话，甚至编造；谣言，是没有证实就到处传的消息。\n\n每天聊多少、聊什么：Robbins 与 Karan（2020）汇总了 5 项自然观察研究共 467 人，参与者戴着会随机录音的设备，在 2 到 5 天里抽样录下约 5% 到 12% 的声音，再由研究者逐段编码。论文摘要说，八卦以中性、关于社会信息的内容为主。具体数字来自作者单位的新闻稿和作者访谈（我们没能打开论文全文）：平均每人每天约 52 分钟，这是从抽样推算出来的，约 14% 的对话在聊别人，按每天醒着 16 小时算，将近一小时；约四分之三是中性的，负面约 15%，正面约 9%；聊熟人大约是聊名人的 9 倍。摘要还提到：外向的人更常八卦；女性比男性多的只是中性八卦；年轻人的负面八卦更多。新闻稿里说，收入较低、学历较低的人并不比别人更爱八卦。\n\n有益的一面（实验室里的发现）：Feinberg 等（2012）的实验里，志愿者得知有人在游戏中占了别人的便宜。没机会提醒别人的一组，随后心跳又升了约 1.4 下 / 分钟；能写纸条提醒下一位玩家的一组，心跳没有显著变化。注意这个组间差异只是边缘显著（p = .06），样本也只有 52 人；论文里更明确的结果是自评的负面情绪：能提醒的一组明显下降，对照组几乎没变。在同一篇论文的另一个实验里，45 人中有 34 人（76%）愿意自己掏钱，也要把提醒送出去。Feinberg 等（2014）让 216 人分组玩合作游戏：能互相传话时，平均投入（满分 60）从 17.5 升到 29.8；再加上能把自私的人投票请出组，升到 42.9；被请出去的人回来后，合作程度和其他人相近。Jolly 与 Chang（2021）的真人互动实验（我们只读到摘要）认为，八卦帮人间接了解谁可信，也让聊天的双方形成更相近的印象、更亲近。以上都是游戏和实验室情境，换到现实生活，效果会有多大，不能直接推论。\n\n另一面：八卦也很有影响力，也可能不真。Sommerfeld 等（2007）的实验里有 126 名德国大学生，每轮可以给别人写一句评语传给下一位。评语大多如实反映了一个人的表现；但当大家已经亲眼看过某人怎么做，再配上一句事先写好的评语，44% 的人改了决定，其中多数是顺着评语改的，作者说八卦有很强的操纵力。Dores Cruz 等（2024）的荷兰实验发现，传话的人如果和被议论的人利益绑在一起，八卦更容易是假的，会把不合作的人说成合作的；利益和听的人绑在一起时则没有这个现象。听的人对可能是真的和可能是假的信息，反应一样。Testori 等（2022）的电脑模拟（不是真人实验）显示：只有出于善意的八卦才会促进合作；撒谎有好处时，八卦反而拖累合作。在网上，Vosoughi 等（2018）分析了推特 2006 到 2017 年约 12.6 万条经过核查的故事，在控制了账号特征后，假消息被转发的可能性比真消息高约 70%；机器人账号转真假消息的速度一样，所以是人更爱转假消息。\n\n这是相关，不是因果：John 等（2018）的系统综述汇总发现，在网上被欺负过的儿童青少年，自伤的比值比约为其他人的 2.35 倍。这些研究都是观察性的，多数是一次性问卷，作者明确说不能据此推断因果，也可能是反过来，本来就有困难的孩子更容易被欺负。而且「网络欺凌」比「传闲话」宽泛得多，不能简单等同。\n\n关于「八卦像社交理毛」，这只是一个假说：Dunbar（2004）提出，灵长类靠互相理毛维系关系，但理毛最多只占醒着时间的约五分之一，群体变大以后时间不够，语言可能取而代之；他还报告，人们日常对话中约三分之二的时间在谈社会话题。这是对遥远过去的推测，无法直接检验，学界并未定论。2023 年，Rudnicki 等在 Scientific Reports 发表的研究，让大学生朋友两人一组，在经历一个压力任务后聊八卦或聊对照话题；八卦组与对照组在皮质醇和 β-内啡肽上没有差别，作者认为证据不足以支持「八卦类似社交理毛」的类比。\n\n关于「八卦分泌催产素、还能减压」，目前没有定论。我们只找到一项直接测量的小研究：Brondino 等（2017）只有 22 位女大学生，分成两组比较（我们只读到摘要，不清楚检测的具体做法），聊八卦时催产素比「有情绪但不八卦」那一组升得多一些，但压力激素皮质醇在三种聊天里都下降，变化相近。我们没有找到重复验证它的研究；而用唾液测催产素本身也有争议（McCullough 等，2013）。Rudnicki 等（2023）没有测量催产素，所以对催产素这一点没有提供信息。\n\n资料截至 2026 年 11 月。有新的研究或证据，欢迎指出，我们会核实更新。",
    origin: "在日常说法里，「八卦」常常和「中伤」「谣言」混在一起，于是聊别人都带上了贬义；老话也一直在提醒这一点：《荀子·大略》引了一句俗语「流言止于智者」，《增广贤文》里有「来说是非者，便是是非人」。反过来，网上又流行「八卦能分泌催产素、还能减压」。两边都说得过头：一边把所有聊别人都当成坏事，一边把一项 22 人的小研究当成了定论。",
    instead: "分界线其实就两点：真不真，有没有恶意。下面三条分寸是我们的建议，不是研究结论：\n\n1. 没核实的，别传。\n2. 别人的隐私，比如病情、感情、家里的难处，别拿来当谈资。\n3. 当面不能说的，背后也别说：问问自己，他要是就站在旁边，我还会这样说吗？\n\n听到伤人的话，可以不接，可以不传，也可以替不在场的人说一句公道话。要是被议论的是你，能当面说清的就当面说清；遇到网上的辱骂和威胁，留下证据，告诉信任的人，也可以向平台举报。反过来，好话也可以背后说：那项录音研究里，正面的八卦只占不到一成。",
    stakes: 'harmless',
    confidence: 'limited',
    sources: [
      { label: "Robbins & Karan, Soc Psychol Personal Sci 2020 —— 日常生活里谁在八卦、怎么八卦（467 人，随机录音；只读到摘要）", url: "https://doi.org/10.1177/1948550619837000" },
      { label: "加州大学河滨分校新闻稿，2019 年 5 月 3 日 —— 每天约 52 分钟、中性 / 负面 / 正面比例、熟人与名人之比的数字来源（推算值）", url: "https://webarchive.ucr.edu/news.ucr.edu/articles/2019/05/03/uc-riverside-study-busts-myths-about-gossip.html" },
      { label: "Dunbar, Rev Gen Psychol 2004 —— Gossip in evolutionary perspective（理毛与语言的假说）", url: "https://doi.org/10.1037/1089-2680.8.2.100" },
      { label: "Feinberg et al., J Pers Soc Psychol 2012 —— The virtues of gossip（亲社会八卦；52 人、45 人等实验）", url: "https://doi.org/10.1037/a0026650" },
      { label: "Feinberg, Willer & Schultz, Psychol Sci 2014 —— 八卦与排除促进群体合作（216 人）", url: "https://doi.org/10.1177/0956797613510184" },
      { label: "Sommerfeld et al., PNAS 2007 —— 在间接互惠游戏中，八卦可替代直接观察（126 人）", url: "https://doi.org/10.1073/pnas.0704598104" },
      { label: "Jolly & Chang, Curr Biol 2021 —— 八卦推动间接学习、促进社会联结（只读到摘要）", url: "https://doi.org/10.1016/j.cub.2021.03.090" },
      { label: "Brondino et al., Psychoneuroendocrinology 2017 —— 八卦与催产素（22 位女大学生；只读到摘要）", url: "https://doi.org/10.1016/j.psyneuen.2016.12.014" },
      { label: "McCullough et al., Neurosci Biobehav Rev 2013 —— 外周催产素测量存在的问题", url: "https://doi.org/10.1016/j.neubiorev.2013.04.018" },
      { label: "Rudnicki et al., Sci Rep 2023 —— 八卦的进化根源：神经内分泌与心理生理学研究（大学生朋友两人一组）", url: "https://doi.org/10.1038/s41598-023-30126-9" },
      { label: "Dores Cruz et al., Pers Soc Psychol Bull 2024 —— 利益关系如何驱动自利的八卦", url: "https://doi.org/10.1177/01461672231171054" },
      { label: "Testori et al., Sci Rep 2022 —— 只有出于善意的八卦才促进合作（电脑模拟）", url: "https://doi.org/10.1038/s41598-022-08670-7" },
      { label: "Vosoughi, Roy & Aral, Science 2018 —— 网上真假新闻的传播（推特 2006–2017）", url: "https://doi.org/10.1126/science.aap9559" },
      { label: "John et al., J Med Internet Res 2018 —— 儿童青少年的自伤、自杀行为与网络欺凌（系统综述，观察性研究，只说明关联）", url: "https://doi.org/10.2196/jmir.9044" },
      { label: "Dores Cruz et al., Group & Organization Management 2021 —— 八卦的整合定义与研究框架", url: "https://doi.org/10.1177/1059601121992887" },
      { label: "《荀子·大略》（维基文库）", url: "https://zh.wikisource.org/wiki/%E8%8D%80%E5%AD%90/%E5%A4%A7%E7%95%A5%E7%AF%87" },
      { label: "《增广昔时贤文》（维基文库）", url: "https://zh.wikisource.org/wiki/%E5%A2%9E%E5%BB%A3%E6%98%94%E6%99%82%E8%B3%A2%E6%96%87" },
    ],
  },
]

// 新板块（名言 / 电影 / 起源）的条目单独成文件，这里并入同一个列表
MYTHS.push(...MYTHS_EXTRA)

// 平台过滤（仅 Android 包生效，其余平台原样保留）：整个应用只在这一处过滤，
// 所有消费者拿到的都是同一份已过滤的 MYTHS。
if (APP_PLATFORM === 'android') {
  const kept = filterMythsForPlatform(MYTHS, APP_PLATFORM)
  MYTHS.length = 0
  MYTHS.push(...kept)
}
