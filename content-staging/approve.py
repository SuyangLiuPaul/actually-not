#!/usr/bin/env python3
"""审稿后放行：读 <name>.json → 套用 PATCHES（去掉研究员口吻、修措辞）→ 写入 approved/<name>.json。
用法：python3 approve.py quote-world film origin ...
PATCHES[id][('zh'|'en', field)] = [(旧, 新), ...]；新为空串即删除。找不到旧串直接报错，防止静默漏改。
EXTRA[id] = {字段: 值}  直接覆盖（顶层，如 confidence / related）。"""
import json, sys

PATCHES = {
 'world-aristotle-we-are-what-we-repeatedly-do': {
  ('zh','detail'): [
    ('其中带引号的部分才是对《尼各马可伦理学》的引文，「我们是我们反复做的事」是杜兰特自己的总结。维基语录的 Will Durant 页面可对应到该书第 87 页附近，引文来自《尼各马可伦理学》第一、二卷。','这是杜兰特对亚里士多德德性观的概括，措辞出自杜兰特，不是亚里士多德的原话。'),
    ('\n\n需要说明：我只核对到了维基百科和维基语录对该书出处的说明，没有直接翻到 1926 年的原书页面核对分页。',''),
  ],
  ('en','detail'): [
    ('\n\nCaveat: I verified this through Wikipedia and Wikiquote; I did not open the 1926 book itself.',''),
  ],
 },
 'origin-watt-kettle': {
  ('zh','detail'): [('可以肯定的是：瓦特做热学实验时确实用过水壶当锅炉，所以这个故事有一点事实的影子，但「看到壶盖跳动就发明了蒸汽机」找不到可靠的当时记录。','能说的只有：「看到壶盖跳动就发明了蒸汽机」找不到可靠的当时记录。')],
  ('en','detail'): [('What can be said is that Watt really did use a kettle as a boiler in lab experiments, so the tale has a seed of fact; but a reliable contemporary record of \'saw the lid lift and invented the engine\' has not been found.','All that can be said is that no reliable contemporary record of \'saw the lid lift and invented the engine\' has been found.')],
 },
 'world-napoleon-china-sleeping': {
  ('zh','detail'): [('我这里只核对到了维基百科的整理，没有逐条打开 Hicks 或 Fitzgerald 的原文。','')],
  ('en','detail'): [(' I verified this through Wikipedia\'s account only, not the experts\' original texts.','')],
 },
 'world-god-helps-those-who-help-themselves': {
  ('zh','detail'): [('我对这一条只核对到了维基百科的整理，没有打开 Sidney 或富兰克林的原文。','')],
  ('en','detail'): [(' I verified this only through Wikipedia, not Sidney\'s or Franklin\'s texts.','')],
 },
 'world-churchill-liberal-at-twenty': {
  ('zh','detail'): [('\n\n另有搜索结果提到，丘吉尔中心表示没有人听到过丘吉尔这么说；我没有能打开该中心的页面核对，只能当作旁证。','')],
  ('en','detail'): [('\n\nA search result also mentioned that the Churchill Centre says there is no record of anyone hearing him say it; I could not open that page, so treat it as corroboration only.','')],
 },
  # 2026-12-18 复核（第二轮）：原稿引的 Cochrane 2018 pub4 的 PubMed 页自己就写着
 # 「Update in: Cochrane Database Syst Rev. 2020 Feb 29;3:CD003177 pub5」——pub5 才是最新一版，
 # 而且结论挪动了（冠心病死亡与事件变成「可能略有下降」，低确定性）。照 Paul「以最新为准」的规矩换成 pub5，
 # 全部数字重新从 efetch(32114706) 摘要原文抄。pub5 之后没有更新版。
 'omega3-fish-oil-heart': {
  ('zh','truth'): [('对一般人群，汇总大型随机试验的系统综述看不出鱼油补充剂能降低死亡率或心血管事件；个别分析仍报告小幅获益，研究者之间有分歧。', '对一般人群，汇总大型随机试验的最新 Cochrane 综述看不出鱼油补充剂能降低全因死亡率或总的心血管事件；它另外报告了冠心病事件与冠心病死亡的小幅下降，但把这两项的证据等级定为「低」。')],
  ('en','truth'): [('For the general population, systematic reviews pooling large randomised trials find little or no effect of fish oil supplements on deaths or cardiovascular events. One other analysis still reports a small benefit, so researchers do not fully agree.', 'For the general population, the latest Cochrane review pooling large randomised trials finds little or no effect of fish oil supplements on all-cause mortality or total cardiovascular events. It does report small reductions in coronary heart disease events and deaths, but grades the evidence for those two as low-certainty.')],
  ('zh','detail'): [('2018 年 11 月的 Cochrane 综述汇总了 79 项随机对照试验、112,059 名受试者（检索到 2017 年 4 月，试验持续 12 至 72 个月，多数是胶囊补充剂）。结果显示，增加 EPA 和 DHA（鱼油里的长链 omega-3）对全因死亡率几乎没有影响（RR 0.98，95% 区间 0.90–1.03，高质量证据），对心血管事件也几乎没有影响（RR 0.99，0.94–1.04，高质量证据）。冠心病事件曾出现小幅下降（RR 0.93，0.88–0.97），但在敏感性分析中没能保持住。作者的结论是：以往关于获益的提示，多半来自偏倚风险较高的试验。', '最新的一版是 2020 年 2 月更新的 Cochrane 综述（第五版，取代了 2018 年那一版），汇总了 86 项随机对照试验、162,796 名受试者（检索到 2019 年 2 月，试验持续 12 至 88 个月，多数是胶囊补充剂）。结果显示，增加 EPA 和 DHA（鱼油里的长链 omega-3）对全因死亡率几乎没有影响（RR 0.97，95% 区间 0.93–1.01，高确定性证据），对总的心血管事件也几乎没有影响（RR 0.96，0.92–1.01，高确定性证据），对中风（RR 1.02，0.94–1.12）和心律失常（RR 0.99，0.92–1.06）同样看不出差别。另一方面，这一版报告冠心病死亡「可能略有下降」（RR 0.90，0.81–1.00）、冠心病事件也略有下降（RR 0.91，0.85–0.97）——但作者把这两项都标为低确定性证据，并算出平均要给 334 人和 167 人用药，才多一个人受益。'), ('两篇综述纳入的试验和统计方法不同，结论的方向有差异，所以这条标为「学界有分歧」：确定的是效果即使存在也很小，没有出现过「吃了就能明显保护心脏」的结果。', '两边在冠心病这一块其实是靠拢的，分歧在于把话说到多满：Cochrane 把那两项的证据等级定为「低」，这篇则直接写成「能降低风险」。所以这条标为「学界有分歧」。能确定的是，效果即使存在也很小，而全因死亡率和总的心血管事件这两项，谁也没看出差别。'), ('这是对整体饮食的建议，与补充剂的试验结果是两个问题。', '这是对整体饮食的建议，与补充剂的试验结果是两个问题——顺带一提，同一篇 Cochrane 也写明，关于「吃鱼」本身的证据很少。')],
  ('en','detail'): [('A Cochrane review published in November 2018 pooled 79 randomised controlled trials with 112,059 participants (searched to April 2017; trials ran 12 to 72 months, mostly using capsule supplements). Increasing EPA and DHA, the long-chain omega-3 fats in fish oil, made little or no difference to all-cause mortality (RR 0.98, 95% CI 0.90 to 1.03, high-quality evidence) or to cardiovascular events (RR 0.99, 0.94 to 1.04, high-quality evidence). Coronary heart disease events showed a small fall (RR 0.93, 0.88 to 0.97), but it did not hold up in sensitivity analyses. The authors concluded that earlier hints of benefit seemed to come from trials at higher risk of bias.', 'The current version is the Cochrane review updated in February 2020 (the fifth edition, which supersedes the 2018 one). It pooled 86 randomised controlled trials with 162,796 participants (searched to February 2019; trials ran 12 to 88 months, mostly using capsule supplements). Increasing EPA and DHA, the long-chain omega-3 fats in fish oil, made little or no difference to all-cause mortality (RR 0.97, 95% CI 0.93 to 1.01, high-certainty evidence) or to cardiovascular events (RR 0.96, 0.92 to 1.01, high-certainty evidence), and none to stroke (RR 1.02, 0.94 to 1.12) or arrhythmia (RR 0.99, 0.92 to 1.06). On the other side, this version reports that LCn3 may slightly reduce coronary heart disease mortality (RR 0.90, 0.81 to 1.00) and coronary heart disease events (RR 0.91, 0.85 to 0.97) — but the authors grade both as low-certainty evidence, and work out that 334 and 167 people respectively would need to take it for one extra person to benefit.'), ('The two reviews used different trials and methods and point in different directions, which is why this entry is marked as debated. What is settled is that any effect is small, and no trial pooling has shown that taking the capsules clearly protects the heart.', 'On coronary heart disease the two are actually converging; they differ in how firmly they put it, with Cochrane grading those two outcomes low-certainty and this one stating a reduction outright. That is why this entry is marked as debated. What is settled is that any effect is small, and on all-cause mortality and total cardiovascular events neither one sees a difference.'), ('That is advice about the whole diet and is a separate question from what supplement trials show.', 'That is advice about the whole diet and is a separate question from what supplement trials show; the same Cochrane review notes in passing that there is little evidence on the effects of eating fish itself.')],
 },
 # —— 2026-12-18 批次（复核后的改动，理由见 daily-2026-12-18.log.md）——
 # Sheldon Brown 的踏板页原话是「Bearing friction would, in fact, tend to unscrew pedals threaded in this manner」，
 # 即轴承摩擦也朝松开的方向，不是「朝相反的方向」。原稿的 truth 把方向写反了（detail 里反而是对的）。
 'why-left-pedal-reverse-thread': {
  # 原稿的 belief 说的是「蹬车的转动会把它拧松」——这跟正确答案（蹬踏力的进动）几乎是同一句话，
  # 卡片就变成没有纠正任何东西。Sheldon Brown 真正反驳的是「踏板在轴上转、轴承摩擦把它带松」这个直觉，
  # 所以 belief 改成点名摩擦。
  ('zh','belief'): [('自行车左脚踏板是反牙的，只是因为蹬车的转动会把它拧松，所以反着拧来抵消', '自行车左脚踏板是反牙的，因为踏板一直在轴上转，轴承的摩擦会把正牙的踏板带松，所以反过来拧')],
  ('en','belief'): [("A bicycle's left pedal has a reverse thread just to cancel out the way it turns while you ride", "A bicycle's left pedal has a reverse thread because the pedal spins on its spindle and bearing friction would drag a normal thread loose")],
  ('zh','truth'): [('轴承摩擦产生的力其实朝相反的方向，却不是主因。', '按 Sheldon Brown 的页面，轴承摩擦同样会把这样的反牙踏板拧松，所以它解释不了反牙的由来。')],
  ('en','truth'): [('Bearing friction pushes the other way and is not the main cause.', 'Sheldon Brown\'s page says bearing friction would itself tend to unscrew a pedal threaded that way, so friction does not explain the reverse thread.')],
  # Brandt 原文是 freewheel cones（飞轮的锥形轴承件），不是「飞轮芯」；
  # 锥形座（汽车轮毂那种）才是「可以免掉左旋螺纹」的那一项，锥形轴端与曲柄孔原文说的是解决微动磨损。
  ('zh','detail'): [
    ('即左踏板、右侧中轴轴承碗和飞轮芯；他还说，圆锥形的轴端和曲柄孔能免掉对左旋螺纹的需要，踏板孔的微动磨损才是更严重的问题。',
     '即左踏板、右侧中轴轴承碗和飞轮的锥形轴承件；他还说，如果采用汽车轮毂那样的锥形座，左踏板本来可以不需要左旋螺纹，而锥形的轴端和曲柄孔更主要是为了对付踏板孔的微动磨损——他认为那才是比松脱更严重的问题。'),
  ],
  ('en','detail'): [
    ('left pedals, the right-side bottom bracket bearing cups and freewheel cones. He also says a conical spindle and crank eye would remove the need for left-hand pedal threads, and that fretting of the pedal eye is the more serious problem.',
     'left pedals, the right-side bottom bracket bearing cups and freewheel cones. He also says a conical seat of the kind used on car wheels could have solved this on pedals too, and that the conical spindle face and crank eye matter mainly against fretting of the pedal eye, which he calls a worse problem than unscrewing.'),
  ],
 },
 # 这一段转述的是维基百科对一篇赛车工程文章的概括，那篇文章本次没有打开，出处里也没有登记维基百科。删掉，改为不指名的留白。
 'why-tyre-grooves-water-not-dry-grip': {
  ('zh','detail'): [
    ('还要留一点余地：抓地力并不只由接触面积决定。维基百科转述赛车工程资料说，抓地来自橡胶嵌入路面纹理和分子黏附两种机制，还与温度等有关，接触面积是原因之一，不是唯一的原因。上面的说法限于铺装路面和这些公开资料所写的范围。',
     '还要留一点余地：抓地力并不只由接触面积决定，橡胶配方、胎温、路面材质都有份，这一点上面几份出处都没有展开。以上说法限于铺装路面和这些公开资料所写的范围。'),
  ],
  ('en','detail'): [
    ('One caution: grip does not come from contact area alone. Wikipedia, summarising racing-engineering sources, says grip arises from rubber keying into the road texture and from molecular adhesion, and also depends on temperature. Contact area is one factor among several. The claims above are limited to sealed roads and to what these published sources say.',
     'One caution: grip does not come from contact area alone. Rubber compound, tyre temperature and road surface all play a part, and the sources above do not go into any of that. The claims here are limited to sealed roads and to what these published sources say.'),
  ],
 },
 # 摘要只写炸药「产生高压和高加速度」，没有「雪崩防控的标准手段」这句；
 # Powderguide 的 1500Pa 是计算爆破影响范围时假定的取值，不是测到的输出压力。
 'film-avalanche-shout': {
  ('zh','detail'): [
    ('炸药产生高压和高加速度，是雪崩防控的标准手段。', '炸药产生高压和高的加速度。'),
    ('同一篇文章说，爆炸物产生的压力超过 1500 帕。', '同一篇文章说，计算爆破的影响范围时，一般按至少约 1500 帕来取值。'),
  ],
  ('en','detail'): [
    ('explosives, which produce high pressures and acceleration and are the standard tool of avalanche control.', 'explosives, which produce high pressures and high rates of acceleration.'),
    ('It puts explosive bursts above 1500 Pa.', 'It adds that blast-range calculations assume at least about 1500 Pa.'),
  ],
 },
 # 北京日报客户端那篇文章来源署「北京号」，正文没有署《咬文嚼字》；也没有「贬低厨师和家政工作者」这一句；
 # 朱熹那处只是引了《孟子》原文，没有给出朱熹自己的注解。按页面实际内容改写。
 'word-junzi-yuan-paochu': {
  ('zh','detail'): [
    ('北京日报客户端转载的《咬文嚼字》栏目文章（2025 年 10 月）同样指出，这句话常被拿来说男人不必做家务、君子不事劳作，甚至被用来贬低厨师和家政工作者；文章把本意概括为不忍杀生，并引了朱熹《四书章句集注》的解释。',
     '北京日报客户端 2025 年 10 月 25 日《被曲解误用的「君子远庖厨」》一文同样指出，这句话「如今常被当作『男性不必做家务』『君子应脱离体力劳动』的理论依据」；文章把本意概括为「不忍杀生」，并引了朱熹《四书章句集注》里所录的这段《孟子》原文。'),
  ],
  ('en','origin'): [
    ("I could not find a reliable record of when that reading took hold, so I won't put a date on it.",
     'No reliable record of when that reading took hold could be found, so we put no date on it.'),
  ],
  ('en','detail'): [
    ('A 2025 article from the Beijing Daily site\'s column on Chinese usage (Yao Wen Jiao Zi) says the phrase is often taken out of context to argue that men need not do housework, that gentlemen avoid manual labour, or even to look down on cooks and domestic workers. The article sums up the real point as not bearing to take life, and cites Zhu Xi\'s commentary.',
     'An article published on the Beijing Daily site on 25 October 2025 says the phrase is now often used as grounds for claiming that men need not do housework and that a gentleman should be above manual labour. It sums up the real point as not being able to bear the killing, and quotes the same Mencius passage as recorded in Zhu Xi\'s commentary on the Four Books.'),
  ],
 },
 # 研究员口吻：改成站点口吻，并写明核对范围。
 'word-shangxia-qishou': {
  ('zh','detail'): [
    ('我只查了教育部的这部辞典，其他辞书是否已经收了新义，这里没有核对。', '本次只核对了教育部的这部辞典，其他辞书是否已经收了这个新义，没有查。'),
  ],
  ('en','detail'): [
    ('I checked only the Taiwanese Ministry of Education dictionary; I did not compare other dictionaries to see whether they have added the new sense.',
     'Only the Ministry of Education dictionary was checked here; whether other dictionaries have since added the newer sense was not looked into.'),
  ],
  ('en','origin'): [
    ('The column calls this reading the text at face value; when it began, I could not find.', 'The column calls this reading the characters at face value. When it began could not be established.'),
  ],
 },
 # QI 没有说那本 1997 年的书是「最早的印刷用例」，只是按年代列出；1906–1938 的四处里有书和期刊，不全是报纸。
 # 《Churchill By Himself》列为误引这一点，是 Quote Investigator 与维基语录转述的，richardlangworth.com 那页没写；出版年本次未核。
 'quote-churchill-five-minute-average-voter': {
  ('zh','detail'): [
    ('印刷品里最早标丘吉尔的，是 1997 年 Gary W. Tooze 的《Insights, Insults and Insanity》。更早的 1906 年到 1938 年之间，美国报刊上有讽刺选民无知的段子，主题相近，但那文字不是这句话。',
     '它按年代列出的印刷用例里，有 1997 年 Gary W. Tooze 的《Insights, Insults and Insanity》，同样署丘吉尔。更早的 1906 年到 1938 年之间，美国的报纸、书和期刊上有过讽刺选民无知的段子，主题相近，但那些文字都不是这句话。'),
    ('丘吉尔研究者 Richard M. Langworth 在 2008 年的《Churchill By Himself》里把它列为误引，英文维基语录的「丘吉尔」条在「误归」部分也写了这一条。',
     '英文维基语录的「丘吉尔」条把它收在「误归」一节，并写明 Langworth 的《Churchill By Himself》已经推翻了这个归属；Quote Investigator 引的该书原话是「常被引用，但没有出处」。Langworth 是希尔斯代尔学院丘吉尔项目的资深研究员。'),
    ('Langworth 在自己网站 2015 年的文章里还摘了丘吉尔 1944 年 10 月 31 日在下议院说的一句话',
     '他在自己网站 2015 年 4 月的文章里把这句话称作「丘吉尔根本没说过」的老套误引，并摘了丘吉尔 1944 年 10 月 31 日在下议院说的一句话'),
  ],
  ('en','detail'): [
    ('The earliest printed appearance crediting him is Gary W. Tooze\'s Insights, Insults and Insanity (1997). Between 1906 and 1938 American newspapers and journals had jokes and arguments about uninformed voters, a similar theme, but none of those texts is this sentence.',
     'Among the printed instances it lists in date order is Gary W. Tooze\'s Insights, Insults and Insanity (1997), also crediting Churchill. Between 1906 and 1938 American newspapers, books and journals carried jokes and arguments about uninformed voters, a similar theme, but none of those texts is this sentence.'),
    ('Churchill authority Richard M. Langworth lists it as a misquotation in Churchill By Himself (2008), and the Misattributed section of Wikiquote\'s Churchill page carries it too. In a 2015 post on his own site, Langworth quotes',
     'Wikiquote\'s Churchill page carries it in the Misattributed section and notes that Langworth\'s Churchill By Himself debunks the attribution; the line Quote Investigator takes from that book is "Commonly quoted, but without attribution." Richard M. Langworth is a senior fellow of the Hillsdale College Churchill Project, and in an April 2015 post on his own site he calls the line an ever-popular red herring Churchill never said, and quotes'),
  ],
 },
 # —— 2026-12-17 批次（复核后的改动，理由见 daily-2026-12-17.log.md）——
 # 「大气摩擦」是常见的误说法：加热主要来自高速压缩，出处页面也没写「摩擦」。
 'film-meteorite-lands-red-hot': {
  ('zh','truth'): [('大气摩擦只熔化最外面薄薄一层', '穿过大气时只熔化最外面薄薄一层')],
  ('en','truth'): [('Atmospheric friction melts only a thin outer layer', 'Passing through the air melts only a thin outer layer')],
 },
 # NHM 页面称梅德门特为「Dr Susie Maidment」「Museum dinosaur experts」，没有称古生物学家。
 # 另外体型来自保罗的少数派归并，鳞片外形来自当年主流看法，原稿把两者并成一句。
 'film-jurassic-park-raptor-real-velociraptor': {
  ('zh','detail'): [('自然史博物馆的古生物学家苏茜·梅德门特（Susie Maidment）说', '自然史博物馆的恐龙专家苏茜·梅德门特（Susie Maidment）博士说')],
  ('en','detail'): [("The Museum's palaeontologist Susie Maidment says", "Dr Susie Maidment, one of the Museum's dinosaur experts, says")],
  ('zh','origin'): [('片中动物的体型和外形取自当年的少数派分类意见，又是当时对恐龙的普遍想象：像大蜥蜴一样的鳞片皮肤。', '片中动物的体型取自当年的一个少数派分类意见；一身鳞片的外形则来自当时对恐龙的主流想象。')],
  ('en','origin'): [('the animals on screen took their size and shape from a minority classification of the day and from the then-common picture of dinosaurs as big scaly lizards.', 'the animals on screen took their size from a minority classification of the day, while their scaly look came from the mainstream picture of dinosaurs at the time.')],
 },
 # Plus 原文把「失真、距离难判断」列为代价，没有把「影像变小」列为代价；
 # 「正立、缩小的虚像」这句出自 LibreTexts，按出处归位。
 'why-convex-mirror-closer-warning': {
  ('zh','detail'): [('景物自然变小，镜中的东西看上去就比实际更远，文章把这列为凸面镜的代价。物理学教材《Geometric Optics》的「The Driving Mirror」一节也写到，副驾侧镜通常是凸面镜，镜上刻着这行警告。', '景物自然变小，镜中的东西看上去就比实际更远；文章把失真和距离难以判断列为凸面镜的代价。物理学教材《Geometric Optics》的「The Driving Mirror」一节也写到，副驾侧镜通常是凸面镜，成的是正立、缩小的虚像，镜上刻着这行警告。')],
  ('en','detail'): [('so everything shrinks and objects appear farther away than they are, which the article lists as the downside of a convex mirror. The Physics LibreTexts section "The Driving Mirror" likewise says the passenger-side mirror is usually convex and carries this inscription.', 'so everything shrinks and objects appear farther away than they are; the article lists distortion and the difficulty of judging distance as the price of a convex mirror. The Physics LibreTexts section "The Driving Mirror" says the passenger-side mirror is usually convex, forms an erect, diminished, virtual image, and carries this inscription.')],
 },
 # Nigel Rees 的书不在出处列表里，维基语录才是实际核对到的页面；连载起止按维基百科原文。
 'quote-elementary-my-dear-watson': {
  ('zh','detail'): [
    ('该书 1910 年 1 月已在杂志上连载，1915 年出书', '该书 1909 年 10 月至 1910 年 2 月在杂志上连载，1915 年出书'),
    ('1929 年的影片《福尔摩斯归来》，据 Nigel Rees 的《Brewer\'s Famous Quotations》记载，结尾处让福尔摩斯说了这句话', '维基语录记载，1929 年的影片《福尔摩斯归来》——第一部福尔摩斯有声片——结尾处让福尔摩斯说了这句话'),
  ],
  ('en','detail'): [("According to Nigel Rees's Brewer's Famous Quotations, the 1929 film The Return of Sherlock Holmes ends with Holmes saying it", 'Wikiquote records that the 1929 film The Return of Sherlock Holmes, the first Sherlock Holmes sound film, ends with Holmes saying it')],
  # 核到的传播路径只有报刊（QI）、小说（伍德豪斯）和 1929 年影片（维基语录）；「舞台」没有打开过任何出处。
  ('zh','truth'): [('再经舞台、报刊和电影传开的', '再经报刊、小说和电影传开的')],
  ('en','truth'): [('then spread by newspaper jokes, a novel, the stage and film.', 'then spread by newspaper jokes, a novel and film.')],
 },
 # NASA 原页的顺序是：斯威格特报告 → 洛斯马请重复 → 洛弗尔补充；原稿把后两步写反了。
 # 维基百科没有写「这句台词由汉克斯说出」，只在信息框里列出他饰演洛弗尔。
 'quote-houston-we-have-a-problem': {
  ('zh','detail'): [
    ('随后指令长吉姆·洛弗尔（Jim Lovell）接着汇报，说的是主 B 母线欠压（Main B Bus Undervolt），地面通信员杰克·洛斯马（Jack Lousma）请他们重复一遍。', '地面通信员杰克·洛斯马（Jack Lousma）请他们重复一遍，指令长吉姆·洛弗尔（Jim Lovell）接着补充：飞船出了问题，是主 B 母线欠压（Main B Bus Undervolt）。'),
    ('把台词缩成了「Houston, we have a problem」，由汤姆·汉克斯饰演的洛弗尔说出。', '把台词缩成了「Houston, we have a problem」；片中的洛弗尔由汤姆·汉克斯饰演。'),
  ],
  ('en','detail'): [('Commander Jim Lovell followed with details of a main B bus undervolt, and the capsule communicator, Jack Lousma, asked them to repeat.', 'The capsule communicator, Jack Lousma, asked them to say again, and Commander Jim Lovell followed with the detail that they had had a main B bus undervolt.')],
 },
 # NHS 的紧急就医清单里还有「免疫功能低下」，原稿漏了一项。
 'cranberry-juice-uti': {
  ('zh','instead'): [('糖尿病患者或使用导尿管者，发热或打寒战', '糖尿病患者、使用导尿管者或免疫功能低下者，发热或打寒战')],
  ('en','instead'): [('diabetes or a catheter, a high or low temperature', 'diabetes, a catheter or a weakened immune system, a high or low temperature')],
 },
 # —— 2026-12-16 批次 ——
 # 四条健康条目的 instead 末尾都挂了同一句免责模板；页脚已有免责声明，站内既有条目也不这样写，删掉。
 'ice-water-hurts-stomach': {
  ('zh','instead'): [('这是人群层面的一般规律，不是个人医疗建议。健康人', '健康人')],
  ('en','instead'): [('This is a general, population-level pattern and not personal medical advice. Healthy people', 'Healthy people')],
 },
 'free-range-egg-more-nutritious': {
  ('zh','instead'): [('冷藏保存。这是人群层面的一般规律，不是个人医疗建议。', '冷藏保存。')],
  ('en','instead'): [(' refrigerated. This is a general, population-level pattern and not personal medical advice.', ' refrigerated.')],
 },
 'washing-hair-often-hair-loss': {
  ('zh','instead'): [('找出真正原因。这是人群层面的一般规律，不是个人医疗建议。', '找出真正原因。')],
  ('en','instead'): [(' the real cause. This is a general, population-level pattern and not personal medical advice.', ' the real cause.')],
 },
 'evening-exercise-ruins-sleep': {
  ('zh','instead'): [('按医嘱。这是人群层面的一般规律，不是个人医疗建议。', '按医嘱。')],
  ('en','instead'): [(" doctor's advice. This is a general, population-level pattern and not personal medical advice.", " doctor's advice.")],
 },
 # belief 原本把「油箱中弹」也包进来，但正文只有「封闭油箱蒸气过浓」这一条证据，
 # 查不到任何一手的「子弹打油箱」试验，卡片不该承诺证伪它。另外「所有撞车中的起火比例
 # 要低得多」是从「致命事故是子集」推出来的，报告没有这句话，改成报告实际说了什么。
 'film-car-explodes-crash': {
  ('zh','belief'): [('电影里汽车一撞上东西或者油箱中弹，立刻「轰」地变成火球爆炸', '电影里汽车一撞上东西，立刻「轰」地变成火球爆炸')],
  ('en','belief'): [('In the movies a car that crashes, or whose fuel tank is shot, instantly blows up in a fireball', 'In the movies a car that crashes instantly blows up in a fireball')],
  ('zh','detail'): [('这是致命事故，也就是最严重的一类撞车，所以所有撞车中的起火比例要低得多。', '这是致命事故，也就是最严重的一类撞车；报告没有给出全部撞车里的起火比例。')],
  ('en','detail'): [('Fatal crashes are the most severe kind, so the share across all crashes is lower still.', 'Fatal crashes are the most severe kind; the report gives no figure for the share across all crashes.')],
 },
 # 253/263 与 10.6/9.7 出自同一项新斯科舍省研究（English, PeerJ 2021），原稿写成了两项，合并。
 'free-range-egg-more-nutritious': {
  ('zh','detail'): [('加拿大那项比较里，放养蛋的蛋黄胆固醇略低（每个特大号蛋黄约 253 对 263 毫克）。加拿大新斯科舍省的一项小规模比较（一家农场对一家超市）发现，家庭农场放养蛋与超市笼养蛋的蛋白质含量没有显著差异（10.6% 对 9.7%，P=0.3）。', '加拿大新斯科舍省的一项小规模比较（一家农场对一家超市）发现，家庭农场放养蛋与超市笼养蛋的蛋白质含量没有显著差异（10.6% 对 9.7%，P=0.3），放养蛋的蛋黄胆固醇略低（每个特大号蛋黄约 253 对 263 毫克）。')],
  ('en','detail'): [('In the Nova Scotia comparison below, free-range yolks had slightly less cholesterol (about 253 versus 263 mg per extra-large yolk). A small Nova Scotia comparison (one farm, one supermarket) of family-farm free-range eggs and supermarket caged eggs found no significant difference in protein (10.6% versus 9.7%, P = 0.3).', 'A small Nova Scotia comparison (one farm, one supermarket) of family-farm free-range eggs and supermarket caged eggs found no significant difference in protein (10.6% versus 9.7%, P = 0.3), and free-range yolks had slightly less cholesterol (about 253 versus 263 mg per extra-large yolk).')],
 },
 # Farm Progress 那篇文章的作者署名是「a director of communications」，不是唯一的那位主管。
 'origin-dst-farmers': {
  ('zh','detail'): [('美国农场局联合会的传播主管在', '美国农场局联合会的一位传播总监在')],
 },
}
# —— 2026-12-19 批次（本次会话逐条重开出处复核后的改动，理由见 daily-2026-12-19.log.md）——
PATCHES.update({
 # Askew 2012 全文（PMC3248716）写的是复制盔甲平均 35±5 kg，没有「30–50 千克」这个区间；删掉。
 'film-knight-armour-cannot-get-up': {
  ('zh','detail'): [('所以更准确的画面是：能动、能起身，但很累；而且各来源给的盔甲重量范围略有出入（研究论文引的是 30–50 千克）。', '所以更准确的画面是：能动、能起身，但很累。')],
  ('en','detail'): [(" So the fair picture is mobile and able to rise, but tiring. Sources also differ a little on weight (the journal paper quotes 30–50 kg for medieval field armour).", ' So the fair picture is mobile and able to rise, but tiring.')],
  # 原稿写「没有查到哪一部影视作品让这个画面流行」，但大都会文章第 5 条自己就点名了 1944 年奥利弗版《亨利五世》，
  # 皇家军械博物馆 Woosnam-Savage 的论文（本次已开，books.openedition.org/efr/28460）还给出了完整的追溯链。
  ('zh','origin'): [('展厅里的盔甲孤零零摆着，让人觉得又笨又硬，影视里再把骑士拍成要被人扶起来的样子，观感就固定下来。具体是哪一部影视作品让这个画面流行，目前没有查到可靠的记载。', '展厅里的盔甲孤零零摆着，让人觉得又笨又硬，影视里再把骑士拍成要被人扶起来的样子，观感就固定下来。和它同源的还有「骑士得用起重机吊上马」这一说：皇家军械博物馆的伍斯南-萨维奇查到，最早的记录是 1843 年 11 月 23 日《Punch》杂志对伦敦市长就职日游行的讽刺报道（「给骑士们吊上马鞍的起重机费用」），1898 年莫兰德的漫画《历史的幽默》把画面定了型，1931 年的电影《康州美国佬》第一次把它拍出来，当笑料用；大都会那篇文章则说，1944 年奥利弗版《亨利五世》让这个画面深入人心。顺带一提，伍斯南-萨维奇在 1900 到 2006 年间九百多部「中世纪电影」里只找到六部有起重机吊骑士的场景，所以他认为起重机这一说其实没有人们讲的那么常见——盔甲本身动不了、爬不起来那一说，大都会那篇文章则明确称为「广为流传」。')],
  ('en','origin'): [('Breiding traces such legends to a lack of knowledge of genuine objects and their background. A suit standing alone in a gallery looks stiff and clumsy, and films that show a toppled knight needing help reinforce that look. No reliable record of which film made this image popular has been found.', 'Breiding traces such legends to a lack of knowledge of genuine objects and their background. A suit standing alone in a gallery looks stiff and clumsy, and films that show a toppled knight needing help reinforce that look. A close cousin is the idea that a knight had to be winched onto his horse. Robert C. Woosnam-Savage of the Royal Armouries traces that to a satirical report in Punch of 23 November 1843 on London’s Lord Mayor’s Day, which mentions “Crane charges for hoisting the knights into their saddles”; Arthur Moreland’s cartoon in Humors of History (1898) fixed the image, and the 1931 film A Connecticut Yankee first put it on screen, played for laughs. The Met essay adds that Laurence Olivier’s Henry V (1944) is what lodged it in the popular mind. Woosnam-Savage also found only six crane scenes among more than 900 “medieval movies” made between about 1900 and 2006, and concludes that the crane story itself was never as common as people say; the belief that armour left a man unable to move or to rise is the one the Met essay calls widely held.')],
 },
 'film-medieval-sword-heavy-iron-bar': {
  # Wallace Collection 的通行中文名是「华莱士收藏馆」。
  ('zh','detail'): [('温莱斯（Wallace Collection，伦敦）', '华莱士收藏馆（Wallace Collection，伦敦）'),
   # ARMA 原文点名的是电视上「40 pounds」那句，以及「10 or 15 pounds and more」，没有「20–30 磅」。
   ('该文还点名批评过「40 磅」「20–30 磅」这类说法。', '该文还点名批评过电视上「40 磅」那种说法，以及「10 磅、15 磅甚至更重」的讲法。')],
  ('en','detail'): [('The essay also names and disputes claims of 20–40 lb swords.', 'The essay also disputes a televised claim of 40 lb swords and the notion that they weighed 10 or 15 pounds and more.')],
  # 「装满水的大电水壶约 1.5 千克」是研究员自己估的，满壶水远不止这个数。换成可核对的参照物。
  ('zh','instead'): [('想象中世纪单手剑，可以对照一把装满水的大电水壶（约 1.5 千克）；', '想象中世纪单手剑，可以对照一瓶 1.5 升的矿泉水——大多数单手剑就在这个重量上下；')],
  ('en','instead'): [('A medieval one-handed sword is closer to a full kettle in the hand than to an iron bar, and the skill lay in timing and balance.', 'A medieval one-handed sword sits in the hand at about the weight of a 1.5-litre bottle of water, and the skill lay in timing and balance.')],
 },
 'why-sword-blood-groove-fuller': {
  # Tastes of History 原文没有「检验过的人反复报告」这类话，它说的是「刃既然能切进去，也就能切出来」。
  ('zh','detail'): [('文章说没有证据显示它起放血作用，也没有证据显示传说里的吸附真的会发生，检验过这个说法的人反复报告，有没有凹槽，拔出剑的难易没有区别。', '文章说没有证据显示传说里的吸附真的会发生，并直接写道：刀刃既然能切进去，也就能同样切出来，有没有凹槽都一样。')],
  ('en','detail'): [('and says there is no evidence that the suction in the story ever really happens. According to the article, people who have tested the idea repeatedly report no difference in how hard it is to withdraw a blade. It names no specific testers, so it is only supporting evidence.', 'and says there is no evidence that the suction in the story ever really happens, putting it plainly: if the blade can cut its way in, it can cut its way out again, groove or no groove. It names no testers, so it is supporting evidence only.')],
 },
 'why-space-no-gravity-float': {
  # NASA 页面写的是「zero gravity (0g), or more accurately microgravity」，没有说这个叫法「容易引起误会」；
  # 末句的「……并不是……」也是要避开的句式。
  ('zh','detail'): [('术语上，NASA 把这种状态叫作「零重力」（0g）或者更准确的「微重力」，同时说「零重力」这个叫法容易引起误会。所以更准确的说法是「失重」或「微重力」；失重说的是人感觉不到重量，并不是那里没有引力。', '术语上，NASA 的页面写道：舱内的东西看上去飘着，这种状态被叫作「零重力」（0g），而更准确的说法是「微重力」。所以描述这件事时用「失重」或「微重力」更稳妥：它们说的是人感觉不到重量，而引力本身依旧在那里。')],
 },
 'quote-luke-i-am-your-father': {
  # 「I 要重读」出自维基语录的斜体标记，不是卢卡斯影业那页说的；「最少人听过的一句」是研究员的推论。
  ('zh','detail'): [('片中的台词是 “No, I am your father”，（维基语录的排版把 I 标为重读）。', '片中的台词是 “No, I am your father”（维基语录的排版把 I 标成斜体，表示重读）。'),
   ('马克·哈米尔在开拍前不久才得知真相', '马克·哈米尔在拍这场戏前一刻才得知真相'),
   ('，配音的詹姆斯·厄尔·琼斯则把它留在录音棚里。所以这句话在拍摄时就是整部片子里最少人听过的一句。', '，配音的詹姆斯·厄尔·琼斯则把它留在录音棚里。')],
  ('en','detail'): [("The line in the film is “No, I am your father”, (Wikiquote's layout italicises the I).", "The line in the film is “No, I am your father” (Wikiquote sets the I in italics to mark the stress)."),
   ('Mark Hamill learned the truth shortly before shooting', 'Mark Hamill learned the truth moments before the scene was shot'),
   (' and James Earl Jones kept it inside his recording booth. In effect it was the least-heard line in the whole production.', ' and James Earl Jones kept it inside his recording booth.')],
 },
 'quote-beam-me-up-scotty': {
  # 《The Savage Curtain》的中文片名不是《最后的战场》；另补上维基百科提到的那个例外（非正史有声书）。
  ('zh','detail'): [('《最后的战场》（The Savage Curtain）', '《野蛮的帷幕》（The Savage Curtain）')],
  ('zh','truth'): [('最接近的是「Scotty, beam us up」「Beam us up, Scotty」，以及电影四里的「Scotty, beam me up」。', '最接近的是剧集里的「Scotty, beam us up」、动画版里的「Beam us up, Scotty」，以及电影四里的「Scotty, beam me up」。')],
  ('en','truth'): [('The nearest lines are “Scotty, beam us up” and “Beam us up, Scotty” (animated series), and “Scotty, beam me up” in Star Trek IV.', 'The nearest lines are “Scotty, beam us up” in the live-action series, “Beam us up, Scotty” in the animated series, and “Scotty, beam me up” in Star Trek IV.')],
 },
 'coconut-oil-superfood': {
  # 出处里列了 AHA 2017 的声明却没有在正文里用到；补一句，让每条出处都对应到正文。
  ('zh','detail'): [('这些综述汇总的是血脂、体重等风险指标，没有涉及心脏病发作或中风等结局。', '这些综述汇总的是血脂、体重等风险指标，没有涉及心脏病发作或中风等结局。至于把饱和脂肪换成不饱和脂肪这件事本身，美国心脏协会 2017 年的主席声明给出的结论是：随机试验里用多不饱和植物油替换饱和脂肪，心血管疾病下降约 30%。')],
  ('en','detail'): [('These reviews pooled risk markers such as blood lipids and body measures, and did not look at heart attacks or strokes.', 'These reviews pooled risk markers such as blood lipids and body measures, and did not look at heart attacks or strokes. On the wider question of swapping saturated fat for unsaturated fat, the American Heart Association’s 2017 presidential advisory concluded that randomised trials which lowered saturated fat and replaced it with polyunsaturated vegetable oil reduced cardiovascular disease by about 30%.')],
 },
})
# 场景按 12-18 定的禁令收紧：不出现桌面、地面、工作台、托盘、标签、刻度、商标与任何可辨认的影视造型。
EXTRA_SCENES = {
 'film-knight-armour-cannot-get-up': 'a plain steel helmet and a pair of articulated steel gauntlets floating side by side, no markings',
 'film-medieval-sword-heavy-iron-bar': 'a plain cruciform steel sword floating beside a thick dark iron bar of similar length',
 'why-sword-blood-groove-fuller': 'a polished steel blade floating flat, a long central groove running down it, no markings',
 'why-space-no-gravity-float': 'a small blue globe with an apple and a pencil floating above it',
 'quote-luke-i-am-your-father': 'a plain black fencing mask and a coiled film reel floating side by side',
 'quote-beam-me-up-scotty': 'a plain silver saucer-shaped toy craft floating above a soft glowing ring of light',
 'quote-me-tarzan-you-jane': 'a coiled jungle vine and a single broad palm leaf floating side by side',
 'origin-pizza-margherita-queen': 'a single basil sprig, a ball of white mozzarella and one small red tomato with a small paper crown',
 'sea-salt-healthier-than-table-salt': 'two small plain bowls floating, one of coarse white crystals and one of fine white crystals',
 'coconut-oil-superfood': 'a halved coconut beside a plain unlabelled glass jar of solid white oil and a plain olive oil bottle',
 'brown-eggs-more-nutritious': 'one brown egg and one white egg floating side by side with a small plain bowl',
}
# 已打开出处逐条复核的编辑覆盖；保留原始研究稿便于追溯。
from pathlib import Path
REVIEWED = json.loads((Path(__file__).parent / 'review-2026-10-06.json').read_text())
EXTRA = {
 # 本条讲的是「已经感染了该怎么办」并列了就医指征，属于医疗参考类。
 # Play 个人开发者账号不能发布含医疗功能的应用（HANDOVER 第 13 节），Android 包排除 urgent/body，
 # 所以归到 body，先不随远程内容进 Play 版。网站与 iOS 不受影响；Paul 要放回 life 随时可改。
 'cranberry-juice-uti': {'category': 'body'},
}
EXTRA.update({k: {'scene': v} for k, v in EXTRA_SCENES.items()})
SKIP = {'film-drowning-loud-splash',  # 与现有 drowning-silent 重复
        # 2026-12-18：研究扎实但本轮不合并，理由见 daily-2026-12-18.log.md，留稿等 Paul 定。
        'origin-rule-of-thumb-wife-beating',  # 词源考据本身可靠，但卡片正面要摆出「丈夫可以打老婆」的旧传闻，
                                              # 和频道「正面、不恶心、会被做成 Shorts」的调性不合，交 Paul 判断。
        'warm-bath-before-bed',               # Haghayegh 2019 摘要开头自称「睡前热水澡常被推荐用来改善睡眠」，
                                              # 也就是说常见说法本来就是「助眠」，卡片正面那句「会让人精神」查无出处。
        'word-shangxia-qishou',               # 2026-12-18 复核：教育部《國語辭典簡編本》第二义收了「對人做肢體上的碰觸、騷擾。」，
                                              # 《成語典》也收了「或形容帶有邪念，不禮貌地觸摸他人身體。」——
                                              # 也就是说辞书已经收了那个「误用」，和 万人空巷 同一种情形，留稿。
        'word-wanren-kongxiang',        # 2026-12-17：教育部修訂本收了宽式释义，放进「这个词你用错了」站不住。
        'quote-me-tarzan-you-jane'}      # 2026-12-19：两个出处都是二手转述（ERBzine 转载的 1973 年 Gallery 杂志文章、
                                      # This Day in Quotes 转述的 1932 年 6 月《Photoplay》采访），《Photoplay》原文没见到，
                                      # 也没有更权威的页面。研究员自己也建议整条弃用。留稿待 Paul 定。
URL_FIX = {'https://www.hsph.harvard.edu/nutritionsource/salt-and-sodium/': 'https://nutritionsource.hsph.harvard.edu/salt-and-sodium/',
           'http://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail': 'https://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail'}
LABEL_FIX = {}  # id -> {url: (zh_label, en_label)}，2026-12-23 加
ADD_URL = {}   # id -> {label 开头: url}，2026-12-25 加：给只有 label、没有 url 的出处补上链接
DROP_SOURCES = {'luxun-coffee-genius': 'http://taozhi.cn/a/96.htm', 'word-qiyue-liuhuo': 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E4%B8%83%E6%9C%88%E6%B5%81%E7%81%AB',
                # 2026-12-18：pub4 已被 2020 年的 pub5 取代，换成最新一版（见 PATCHES 里的说明）。
                'omega3-fish-oil-heart': 'https://pubmed.ncbi.nlm.nih.gov/30521670/'}
ADD_SOURCES = {
 # 2026-12-19：本条 origin 里的起重机追溯链全部出自这篇论文（本次会话已打开核对），必须登记为出处。
 'film-knight-armour-cannot-get-up': ('Robert C. Woosnam-Savage（皇家军械博物馆）, Of knights and winches, cranes and hoists… The myths of how knights mounted their horses, 载 Middle Ages without borders（2021）—— 「起重机吊骑士上马」说法的来源追溯', 'Robert C. Woosnam-Savage (Royal Armouries), Of knights and winches, cranes and hoists… The myths of how knights mounted their horses, in Middle Ages without borders (2021) — tracing the origin of the crane story', 'https://books.openedition.org/efr/28460'),
 'omega3-fish-oil-heart': ('Abdelhamid et al., Cochrane Database Syst Rev 2020;3:CD003177 pub5 —— 用于心血管疾病一级和二级预防的 omega-3 脂肪酸（2020 年更新版，取代 2018 年那一版）', 'Abdelhamid et al., Cochrane Database Syst Rev 2020;3:CD003177 pub5 — omega-3 fatty acids for the primary and secondary prevention of cardiovascular disease (2020 update, superseding the 2018 version)', 'https://pubmed.ncbi.nlm.nih.gov/32114706/'),
 'film-space-sound': ('史密森尼国家航空航天博物馆 —— How Things Fly：声音在太空里怎么传播', 'Smithsonian National Air and Space Museum — How Things Fly: how does sound travel in space?', 'https://howthingsfly.si.edu/ask-an-explainer/how-does-sound-travel-space'),
}

# ============ 2026-12-21 审稿改动 ============
PATCHES.update({
 'film-eagle-scream-red-tailed-hawk': {
  # Buteo jamaicensis 的中文名是「红尾鵟」；「鹭」是鹭科（白鹭、苍鹭），两者不是一类鸟。
  ('zh','truth'): [('红尾鹭', '红尾鵟')],
  ('en','detail'): [('Neither source says which film first used the swap, and this entry does not guess.', 'Neither source says which film first used the swap, and no reliable record of that has been found.')],
  ('zh','detail'): [('红尾鹭', '红尾鵟'),
   # PLAN 10-06 第 5 条：「本条…」仍属研究员口吻。
   ('两家机构都没有给出是哪一部影片最先这样配音的，本条也不做这方面的判断。', '两家机构都没有给出是哪一部影片最先这样配音的。')],
  ('zh','origin'): [('红尾鹭', '红尾鵟')],
  ('zh','instead'): [('红尾鹭', '红尾鵟')],
 },
 'why-airplane-wing-curved-top-equal-transit': {
  # NASA 原文是 one of the most widely circulated, incorrect explanations，truth 里漏了「之一」。
  ('zh','truth'): [('NASA 把这套「等时间到达」说法列为流传最广的错误解释：', 'NASA 把这套「等时间到达」说法列为流传最广的错误解释之一：')],

  ('zh','origin'): [('这一说法为何如此流行，页面没有交代，本条也查不到它最早出现在哪本书。', '这一说法为何如此流行，页面没有交代；它最早出现在哪本书，目前也没有可靠记载。')],
  ('en','origin'): [('It does not say why it spread so well, and no first appearance in print has been found for this entry.', 'It does not say why it spread so well, and its first appearance in print is not on record.')],
 },
 'origin-tomato-courthouse-johnson': {
  # 翻旧报纸的是史密斯一个人，不是「历史学家」这个群体。
  ('zh','truth'): [('历史学家翻遍塞勒姆的旧报纸和文献，没有发现这件事', '一位食物史学者翻遍塞勒姆的旧报纸和文献，没有发现这件事')],
  # 《国家地理》说最早见于西克勒 1937 年那本书；维基只说怀尔兹 1940 年把它写进《The Delaware》，
  # 并没有说 1940 年是最早——原稿那句「两处对最早一篇的年份说法不一」是不存在的冲突。
  ('zh','detail'): [('英文维基则说西克勒讲给作家怀尔兹（Harry Emerson Wildes），后者 1940 年写进《The Delaware》，1946 年霍尔布鲁克（Stewart Holbrook）的《Lost Men of American History》又加上了对白，1949 年 CBS 广播节目《You Are There》再现了这一幕。两处对最早一篇的年份说法不一，所以这里只说三四十年代。',
                    '英文维基接着写出后面的链条：西克勒把这段轶事讲给作家怀尔兹（Harry Emerson Wildes），后者 1940 年写进《The Delaware》；1946 年霍尔布鲁克（Stewart Holbrook）的《Lost Men of American History》又加上了对白；1949 年 CBS 广播节目《You Are There》在西克勒担任顾问下再现了这一幕。')],
  ('en','detail'): [("English Wikipedia says Sickler told it to the writer Harry Emerson Wildes, who published it in The Delaware in 1940; Stewart Holbrook added dialogue in Lost Men of American History in 1946, and CBS radio's You Are There re-enacted it in 1949. The two sources differ on the earliest year, so this card says only the 1930s and 1940s.", "English Wikipedia carries the chain on from there: Sickler told it to the writer Harry Emerson Wildes, who published it in The Delaware in 1940; Stewart Holbrook added dialogue in Lost Men of American History in 1946, and CBS radio's You Are There re-enacted it in 1949 with Sickler as consultant.")],
 },
 'frozen-vegetables-less-nutritious': {
  # PubMed 摘要把菠菜同时列进「β-胡萝卜素偏低」和「无显著差异」两边，是摘要本身的笔误，不引菠菜。
  # 补了资助方之后变成三点，标题那句要跟着改。
  ('zh','detail'): [('要留余地的有两点。', '要留余地的有三点。'),
   ('豌豆、胡萝卜、菠菜冷冻后偏低，有的降幅很大', '豌豆和胡萝卜冷冻后偏低，有的降幅很大'),
   # 资助方必须写明（NPR 2018 年那篇报道里巴雷特本人确认）。
   ('第二，这是一项实验室研究，只看了这 8 种蔬果和部分营养素', '第二，这项研究由美国冷冻食品基金会（Frozen Food Foundation，美国冷冻食品协会下属）资助；主持人巴雷特对 NPR 说，基金会没有干预研究设计，试验方案、分析方法和结果解读都由她决定。读者可以自行掂量这一层。第三，这是一项实验室研究，只看了这 8 种蔬果和部分营养素')],
  ('en','detail'): [('Two caveats matter.', 'Three caveats matter.'),
   ('peas, carrots and spinach were lower after freezing', 'peas and carrots were lower after freezing'),
   ('And this is a laboratory study of eight crops and a set of nutrients', 'The work was funded by the Frozen Food Foundation, part of the American Frozen Food Institute; Barrett, who led it, told NPR that the foundation did not dictate the study, and that she designed it, chose the analytical methods and interpreted the results. Readers can weigh that for themselves. And this is a laboratory study of eight crops and a set of nutrients')],
 },
 'origin-nobel-no-math-prize-affair': {
  # 「从未结婚」只能确切推翻「妻子」那个版本；「未婚妻／情人」版本只能说查无证据，
  # 所以卡片正面收窄到流传最广的「妻子」版，detail 里照样写出其余版本。
  ('zh','belief'): [('他的妻子（或未婚妻）和数学家有了私情', '他的妻子和数学家有了私情')],
  ('en','belief'): [('his wife (or fiancée) had an affair', 'his wife had an affair')],
  ('zh','origin'): [('到底是谁最先编出来的，本站没有查到可靠记录。', '到底是谁最先编出来的，目前没有可靠记录。')],
  ('en','origin'): [("Who first made it up is not recorded in any reliable source this site found.", 'Who first made it up is not on record in any reliable source.')],
 },
 'post-exercise-stretch-soreness': {
  # 站内 lactic-acid 写着「按摩和拉伸能缓解主观不适」。两边讲的其实是两件事：
  # 当场舒服，和之后一两天量出来的酸痛分数。写清楚，免得站内自相矛盾。
  ('zh','detail'): [('拉伸本身还有改善关节活动度等别的用处，这里只讨论「防酸痛」这一件事。',
                    '要说清的是，这些试验量的是运动之后半天到三天里的酸痛评分，不是拉伸当下的感觉——拉的时候觉得舒服、放松，和第二天酸不酸是两件事。拉伸本身还有改善关节活动度等别的用处，这里只讨论「防酸痛」这一件事。')],
  ('en','detail'): [('Stretching has other uses, such as joint range of motion', 'One thing worth separating: these trials measured soreness ratings over the half day to three days after exercise, not how a stretch feels at the time. Feeling loose and comfortable during a stretch is a different thing from how sore the next day is. Stretching has other uses, such as improving range of motion'),
   ('improving range of motion; this entry covers only the claim that it prevents soreness.', 'improving range of motion; only the soreness claim is at issue here.')],
 },
})
EXTRA_SCENES.update({
 'snooze-button-bad-for-everyone': 'a plain blank-faced alarm clock with one small red button beside a folded pillow',
 'why-shuttle-tank-not-always-orange': 'two plain rocket tanks side by side, one white one orange, one red bolt',
 # 诺贝尔奖章上有诺贝尔本人的侧面像，必须明确要求素面，避免画出真实人物。
 'origin-nobel-no-math-prize-affair': 'a plain blank gold medallion with no portrait and no engraving, floating above five blank envelopes, one with a tiny red seal',
 # 跑鞋容易被画上商标。
 'post-exercise-stretch-soreness': 'plain unbranded running shoes with no logos and a rolled exercise mat beside a small red towel',
 'film-asteroid-belt-dodging': 'three small grey rocks drifting far apart with one tiny red pebble',
 'film-eagle-scream-red-tailed-hawk': 'a furry-windscreen microphone floating beside one brown feather and a tiny red button',
 'why-airplane-wing-curved-top-equal-transit': 'a pale wooden wing cross-section beside a folded paper plane with a red wingtip',
 'origin-tomato-courthouse-johnson': 'single small red tomato floating beside a plain silver fork and green leaves',
 'quote-wilde-be-yourself-everyone-else-taken': 'empty oval picture frame with a single tiny red ribbon bow, floating',
 'frozen-vegetables-less-nutritious': 'a frosty plain glass bowl of green peas with one small red cherry',
})
EXTRA.update({k: {'scene': v} for k, v in EXTRA_SCENES.items()})
# 2026-12-21：本轮两条留稿最后都按 Paul 的意思改角度上线了，所以 12-21 没有新增 SKIP：
# 1) 原稿的卡片正面是「那橙色是刷上去的涂料」，找不到能打开的页面证明有人这样以为，先留稿；
#    当天 Paul 回复「改角度上线」，已按 JPL 教学页自己的框架（「Most people will recognize the external tank as the
#    giant orange structure … But the tanks weren't always orange.」）改写成「一直都是橙的」这个角度，
#    换了新 id why-shuttle-tank-not-always-orange，所以这里不再 SKIP 旧 id（旧 id 已不存在于合并稿里）。
# 2) 原稿把贪睡键当辟谣条做（正面「贪睡有害」、反面「没有证实有害」），证据没有指向常见说法的反面，
#    先留了稿；当天 Paul 回复「改两面角度做」，已改写成「按贪睡键对谁都不好」这个一刀切说法的两面条目，
#    新 id snooze-button-bad-for-everyone，所以这里不再 SKIP 旧 id（旧 id 已不存在于合并稿里）。
ADD_SOURCES.update({
 # 冷冻蔬果那条的资助方只有这一页能打开并写明（巴雷特本人回应也在同一页）。
 'frozen-vegetables-less-nutritious': ('Allison Aubrey, NPR The Salt, 2018-05-17 —— 冷冻蔬果与新鲜同样有营养（文中写明该研究由冷冻食品基金会资助，以及巴雷特对此的回应）', 'Allison Aubrey, NPR The Salt, 2018-05-17 — frozen produce is as healthy as fresh (states that the study was funded by the Frozen Food Foundation, with Barrett’s response)', 'https://www.npr.org/sections/thesalt/2018/05/17/611693137/frozen-food-fan-as-sales-rise-studies-show-frozen-produce-is-as-healthy-as-fresh'),
})

# —— 2026-12-23 批次（复核后的改动，理由见 daily-2026-12-23.log.md）——
# 爱迪生那条原稿写「1929年他对记者讲自己的发明」，这个年份在 Quote Investigator 的 genius-ratio 页
# 和英文维基语录的 Thomas Edison 条目上都查不到。能查到的是 1927 年那封信（维基语录引，
# 原话 "it is quite true I once made the statement that genius is one percent inspiration and
# 99 percent perspiration, and I am still of the same opinion"），改用这一条。
# 另把「指责教材删改」收成中性转述：那是 2005 年那篇转载帖自己的说法，本条只记录，不跟着下判断。
PATCHES.update({
 'world-edison-inspiration-second-half': {
  ('zh','detail'): [
    ('1929年他对记者讲自己的发明，说法也是一遍遍试验，归结起来是1%的灵感加99%的汗水。两处都没有接着说灵感更重要。',
     '1927年他在一封信里写道，自己确实说过「天才是百分之一的灵感，百分之九十九的汗水」，而且至今仍是这个看法。两处都没有接着说灵感更重要。'),
    ('帖子指责教材删改了名言，原始出处没有给出。', '帖子称教材删掉了后半句，原始出处没有给出。'),
  ],
  ('en','detail'): [
    ('In 1929 Edison described his inventing to the press the same way: trial after trial, boiling down to 1% and 99%. Neither goes on to rank inspiration higher.',
     'In a letter of 1927 he wrote that he had indeed made the statement that genius is one percent inspiration and 99 percent perspiration, and that he was still of the same opinion. Neither goes on to rank inspiration higher.'),
    ('a 2005 reposted forum thread accusing textbooks of cutting the quote, with no original source given.',
     'a 2005 reposted forum thread which said textbooks had cut the second half, with no original source given.'),
  ],
 },
 # Paul 的规矩：画面与正文都不要让人倒胃口（观众可能正在吃饭）。原稿「反酸、呕吐」改成中性说法。
 'swim-after-eating': {
  ('zh','detail'): [('潜水等动作还可能引起反酸、呕吐。', '潜水等动作还可能引起反酸、胃里不舒服。')],
  ('en','detail'): [('movements such as diving may cause reflux or vomiting', 'movements such as diving may cause reflux or an unsettled stomach')],
 },
})

# 出处标签的年份修正（按 url 命中，中英分别换）。
LABEL_FIX.update({
 'world-edison-inspiration-second-half': {
  'https://en.wikiquote.org/wiki/Thomas_Edison': (
    'Wikiquote —— Thomas Edison（1927 年信件与 1932 年《哈泼斯》的记录）',
    'Wikiquote — Thomas Edison (the 1927 letter and the 1932 Harper\'s record)'),
 },
})

# 12-23 的 scene：在研究员稿子的基础上逐条收紧，补上 BRIEF-SUPPLEMENT 第三节的禁令
# （无桌面地面地平线边框、无文字字母数字商标、无人脸手、只有一处小红点缀、主体居中）。
EXTRA_SCENES.update({
 # 旅鼠是动物不是人，可画；胶片卷必须素面，不得出现任何片名或齿孔以外的标记。
 'film-lemming-mass-suicide': 'a small brown lemming floating beside a blank film reel and one small red berry',
 'film-tumbleweed-russian-immigrant': 'a round dry tumbleweed floating beside a plain cowboy hat with a red band, no logos',
 # 头骨是化石标本，不要画成电影里的造型，也不要画眼珠（会显得凶）。红色点缀放在别处。
 'film-t-rex-motion-vision': 'a pale fossil tyrannosaur skull floating beside one small red magnifying glass, museum specimen look, empty eye socket',
 'why-marathon-distance-42195': 'a plain running shoe with no logos and no stripes floating beside a small gold crown with one red jewel',
 'why-golf-18-holes': 'a white golf ball floating beside a tiny red flag on a plain pin',
 # 达尔文那条不画人像；贝壳与雀鸟都是中性物件。
 'world-darwin-most-adaptable': 'a small finch floating beside a pale spiral fossil shell with one red feather',
 # 线装书与印石必须完全素面，书页上不得出现任何文字或笔画。
 'zh-tianxia-xingwang-gu-yanwu': 'an old thread-bound book with completely blank pages floating beside a small red seal stone',
 'world-edison-inspiration-second-half': 'a plain glowing bare light bulb floating beside one small red water droplet',
 'world-ford-faster-horses': 'a wooden toy horse floating beside a plain spoked wheel with a red hub',
 # 竹简同样要素面，不得出现任何汉字。
 'world-franklin-tell-me-involve-me': 'a blank bamboo slip scroll with no writing, a plain paper kite and a small red spool of thread, floating',
 # 生鸡腿要画成扁平插画的淡色造型，不要血水、不要写实，免得倒胃口。
 'raw-chicken-washing': 'one pale raw chicken drumstick in flat stylised illustration, a few water droplets and a tiny red chilli, no blood',
 'handwashing-hot-water': 'a plain chrome tap floating with a blank bar of soap, a few bubbles and one tiny red dot',
 # 牙膏管与牙刷柄必须素面，不得出现品牌、文字或刻度。
 'rinse-after-brushing': 'a plain toothbrush with a small red tip and a pea of toothpaste, no tube, no text, floating',
 'swim-after-eating': 'floating swim goggles, a plain bread roll and one tiny red cherry',
})
EXTRA.update({k: {'scene': v} for k, v in EXTRA_SCENES.items()})

ADD_SOURCES.update({
 # 「儿童只吐不漱」这句出自《改善口腔健康》第 8 章（口腔卫生），不在原稿引的第 9 章里，补登记。
 'rinse-after-brushing': ('英国政府《改善口腔健康》指南第 8 章 —— 口腔卫生（写明儿童应吐掉多余牙膏、刷后不用清水漱口）', 'UK government, Delivering Better Oral Health, chapter 8 — oral hygiene (children should spit out excess toothpaste and not rinse with water after brushing)', 'https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-8-oral-hygiene'),
})


import re
VOICE_ZH = [
 (r'我把', '本站把'), (r'我在《', '本站在《'), (r'我没有', '本站没有'), (r'我没能', '本站没能'), (r'我没找到', '本站没找到'),
 (r'我能找到的', '能找到的'), (r'我能核实到的是', '能核实到的是'), (r'我只能', '只能'), (r'我找不到', '找不到'),
 (r'我这里只', '这里只'), (r'我对这一条只', '这一条只'), (r'我查到的', '本站查到的'), (r'我在维基', '本站在维基'), (r'我用本地的', '本站用'), (r'我把本地的', '本站把'), (r'我也没有', '本站也没有'), (r'我对「', '本站对「'), (r'我没查到', '本站没查到'),
]
VOICE_EN = [
 (r"(?<![\'\"“‘])\bI (could not|did not|have not|searched|found|verified|checked|could|can only|can say|only)\b", r'We \1'),
 (r"\bso I can only\b", 'so we can only'), (r"\bWe can say\b", 'All we can say'), (r"\bI am only\b", 'we are only'),
 (r"\bI do not present\b", 'we do not present'), (r"\bI couldn't\b", "we couldn't"), (r'document I read', 'document reviewed'),
]
CJK = '\u4e00-\u9fff'
def fullwidth(t):
    t = re.sub(r'(?<=[%s」』）》”])\s*,\s*(?=\S)' % CJK, '，', t)
    t = re.sub(r'(?<=[%s」』）》”]):(?!//)' % CJK, '：', t)
    t = re.sub(r'(?<=[%s」』）》”]);' % CJK, '；', t)
    t = re.sub(r'(?<=[%s」』）》”])\?' % CJK, '？', t)
    t = re.sub(r'(?<=[%s」』）》”])!' % CJK, '！', t)
    t = re.sub(r'\(([^()]*[%s][^()]*)\)' % CJK, r'（\1）', t)
    return t

def voice(e):
    for k in ('belief','truth','detail','origin','instead'):
        e[k] = fullwidth(fullwidth(e[k]))
    for s_ in e['sources']:
        s_['label'] = fullwidth(s_['label'])
    for k in ('belief','truth','detail','origin','instead'):
        # 引文里的「我…」是原话，只改引号外的研究员口吻
        parts = re.split(r'(「[^」]*」|『[^』]*』|“[^”]*”)', e[k])
        for i in range(0, len(parts), 2):
            for pat, rep in VOICE_ZH: parts[i] = re.sub(pat, rep, parts[i])
        e[k] = ''.join(parts)
        for pat, rep in VOICE_EN: e['en'][k] = re.sub(pat, rep, e['en'][k])
    return e

def apply(e):
    p = PATCHES.get(e['id'], {})
    for (lang, field), subs in p.items():
        tgt = e if lang == 'zh' else e['en']
        for old, new in subs:
            if old not in tgt[field]:
                raise SystemExit(f"补丁未命中 {e['id']} {lang}.{field}: {old[:30]}…")
            tgt[field] = tgt[field].replace(old, new)
    e.update(EXTRA.get(e['id'], {}))
    reviewed = REVIEWED.get(e['id'], {})
    e.update(reviewed.get('zh', {}))
    e['en'].update(reviewed.get('en', {}))
    voice(e)
    for lst in (e['sources'], e['en']['sources']):
        for x in lst:
            if x.get('url') in URL_FIX: x['url'] = URL_FIX[x['url']]
    if e['id'] in LABEL_FIX:
        for lst, idx in ((e['sources'], 0), (e['en']['sources'], 1)):
            for x in lst:
                if x.get('url') in LABEL_FIX[e['id']]:
                    x['label'] = LABEL_FIX[e['id']][x['url']][idx]
    if e['id'] in ADD_URL:
        for lst in (e['sources'], e['en']['sources']):
            for x in lst:
                if x.get('url'):
                    continue
                for pre, u in ADD_URL[e['id']].items():
                    if pre in x['label']:
                        x['url'] = u
    if e['id'] in DROP_SOURCES:
        u = DROP_SOURCES[e['id']]
        e['sources'] = [x for x in e['sources'] if x.get('url') != u]; e['en']['sources'] = [x for x in e['en']['sources'] if x.get('url') != u]
    if e['id'] in ADD_SOURCES:
        zl, el, u = ADD_SOURCES[e['id']]
        e['sources'].insert(0, {'label': zl, 'url': u}); e['en']['sources'].insert(0, {'label': el, 'url': u})
    return e

# ============ 2026-12-24 审稿改动 ============
# 1) film-snakebite-cut-and-suck：美国红十字会那一页本次复核时整站在维护，返回
#    "Our site is currently undergoing maintenance"（两次都是），按红线「打不开的页面不能当出处」撤掉该出处，
#    正文里对它的引述一并去掉。MedlinePlus、healthdirect、德州公园与野生动物部与两项 PubMed 研究足以支撑结论。
#    origin 里「红十字会 1978 年指南」这一句的出处是德州公园与野生动物部的文章（原话已复核），保留不动。
# 2) yawn-brain-oxygen：原稿只引了 2022 年综述「主要作用仍无共识」那半句。按「有争议要留余地」的规矩，
#    把该综述自己提出、尚未验证的假说（哈欠可能通过撑开气道帮助长期供氧）也写进去，中英同改。
DROP_SOURCES.update({
 'film-snakebite-cut-and-suck': 'https://www.redcross.org/take-a-class/resources/learn-first-aid/venomous-snake-bites',
})
PATCHES.update({
 'film-snakebite-cut-and-suck': {
  ('zh','detail'): [('美国红十字会和澳大利亚的 healthdirect 也都把划开、吸吮列为不该做的事。', '澳大利亚的 healthdirect 同样把划开、吸吮列为不该做的事。')],
  ('en','detail'): [("The American Red Cross and Australia's healthdirect also list cutting and suction as things to avoid.", "Australia's healthdirect likewise lists cutting and suction as things to avoid.")],
 },
 'yawn-brain-oxygen': {
  ('zh','detail'): [('2022 年一篇综述指出，打哈欠的主要作用到现在仍没有共识。', '2022 年一篇综述指出，打哈欠的主要作用到现在仍没有共识；那篇综述自己提出的假说是，哈欠也许靠调整肌肉、撑开气道来帮助长期供氧，这个想法还没有得到验证。')],
  ('en','detail'): [('A 2022 review notes that there is still no agreement on what yawning is mainly for.', 'A 2022 review notes that there is still no agreement on what yawning is mainly for; that review puts forward its own hypothesis, that yawning may help long-term oxygenation by repositioning muscles and widening the airway, and that idea remains untested.')],
 },
})

# 3) film-missing-person-24-hours：
#    (a) 中文 detail 点了公安部打拐办那位主任的名字。BRIEF 的红线写着「不涉及当代在世政治人物」，
#        这位是在任的执法官员，边界不清；英文版本来就只写职务不写名字，所以中文改成同样只写职务，
#        既合规也和英文一致，事实没有损失（出处链接照旧，页面上写的是「公安部刑侦局打拐办主任陈士渠」）。
#    (b) 澎湃号那条出处的标签补准：文章结尾写「来源：中央广电总台中国之声」，但页面上挂的账号是多彩贵州网，
#        点进去看到的是后者，标签把两边都写出来。
PATCHES.setdefault('film-missing-person-24-hours', {})[('zh','detail')] = [
  ('2014 年公安部打拐办主任陈士渠公开澄清过', '2014 年公安部刑侦局打拐办负责人公开澄清过'),
]
LABEL_FIX.update({
 'film-missing-person-24-hours': {
   'https://m.thepaper.cn/newsDetail_forward_11434942': (
     '中央广电总台中国之声 2021 —— 千万记住！这事不要等24小时！（多彩贵州网转发于澎湃号）',
     'China National Radio, 2021 — Remember: don\'t wait 24 hours for this (reposted on The Paper by Duocai Guizhou, in Chinese)'),
 },
})

# ============ 2026-12-25 审稿改动 ============
# 1) why-chameleons-change-colour：原稿有两条出处只写了 label 和 PMID，没有 url。两篇都用 NCBI E-utilities
#    取过摘要核对（25757068「chameleons shift colour through active tuning of a lattice of guanine nanocrystals」、
#    18492645「Bradypodion taeniabronchum exhibits different colour responses to two predators」，均无 "Update in"），
#    所以把 PubMed 链接补上，和本站其它健康条目的做法一致，读者可以自己查。
# 2) spinach-tofu-stones：正文写了 Taylor & Curhan 2007 里「常吃菠菜的男性和年长女性结石风险略高」，
#    但没写这篇作者自己的总结句。按「有争议要留余地、两边都写」的规矩补上一句，中英同改。
ADD_URL.update({
 'why-chameleons-change-colour': {
   'Teyssier': 'https://pubmed.ncbi.nlm.nih.gov/25757068/',
   'Stuart-Fox et al., Biology Letters': 'https://pubmed.ncbi.nlm.nih.gov/18492645/',
 },
})
PATCHES.setdefault('spinach-tofu-stones', {})[('zh','detail')] = [
  ('年轻女性没有看到这种关联。',
   '年轻女性没有看到这种关联；该研究的作者同时写明，这些数据并不足以把膳食草酸认定为肾结石的主要风险因素。'),
]
PATCHES.setdefault('spinach-tofu-stones', {})[('en','detail')] = [
  ('with no such link in younger women.',
   'with no such link in younger women. The authors also state that their data do not implicate dietary oxalate as a major risk factor for stones.'),
]

# ============ 2026-12-29 审稿改动 ============
PATCHES.update({
 'origin-greek-statues-pure-white': {
  ('zh','detail'): [('德国考古学家文岑茨·布林克曼', '考古学家文岑茨·布林克曼')],
 },
 'film-piranha-instant-skeleton': {
  ('zh','belief'): [('转眼啃得只剩骨头', '转眼就把人啃光')],
  ('en','belief'): [('swarmed and stripped to a skeleton in moments', 'swarmed and eaten up in moments')],
  # 「咬伤游泳者」在打开过的页面里没有依据；Scientific American 写的是摘鱼钩的渔民。
  ('zh','detail'): [('现实中出现过咬伤游泳者的事件。胆小归胆小，下水仍要听当地人的提醒。', '被咬得最多的是从鱼钩上取鱼的渔民。胆小归胆小，下水仍要听当地人的提醒。')],
  ('en','detail'): [('and there are real cases of swimmers being bitten, so local advice about swimming still matters.', 'and the people most often bitten are fishermen taking them off the hook. Local advice about swimming still matters.')],
 },
 'zh-mencius-shiren-not-siren': {
  # 张立敏同一篇文章由 1982 年教辅推断 1981 年教材用「斯人」，与人教社回应有出入，两边都写。
  ('zh','detail'): [('历套教材都是「是人」。', '历套教材都是「是人」。学者张立敏则根据 1982 年的一本教辅推断，1981 年使用的初中课本里写的是「斯人」。两边说法不一，《孟子》原书的文字是清楚的。')],
  ('en','detail'): [('in every series since the piece was first included in 1961.', 'in every series since the piece was first included in 1961. The scholar Zhang Limin, working from a 1982 study guide, infers that the junior-high textbook in use in 1981 did print 斯人. The two accounts differ; the text of Mencius itself is clear.')],
 },
 'world-money-root-of-all-evil': {
  ('zh','origin'): [('整句话在口口相传中缩短了，「贪爱」两个字掉了，剩下的主角就从人心变成了钱。', '常听到的版本少了「贪」字，主角就从人心变成了钱。这个缩短版从什么时候开始流传，上面几份出处没有交代。')],
  ('en','origin'): [('As the line passed from mouth to mouth it got shorter. "The love of" dropped off, and the leading role moved from the human heart to money itself.', 'The popular version drops "the love of", so the leading role moves from the human heart to money itself. The sources here do not say when the shorter form began to circulate.')],
 },
})
ADD_SOURCES.update({
 'world-money-root-of-all-evil': ('《圣经》英王钦定本（KJV）——《提摩太前书》6:10（作 the root of all evil）', 'King James Version — 1 Timothy 6:10 ("the root of all evil")', 'https://www.biblegateway.com/passage/?search=1+Timothy+6%3A10&version=KJV'),
})
EXTRA_SCENES.update({
 'origin-greek-statues-pure-white': 'a small carved marble column capital with faded blue paint beside a red-tipped paintbrush',
 'film-ninja-black-outfit': 'folded indigo and brown cotton clothes beside woven straw sandals with one red cord',
 'film-piranha-instant-skeleton': 'a small friendly-looking silver piranha beside two green water leaves and one red berry',
 'zh-mencius-shiren-not-siren': 'a closed thread-bound blue book with blank cover beside a brush with red tassel and inkstone',
 'world-money-root-of-all-evil': 'a small cloth pouch tied with red string beside a few plain blank round discs',
 'why-lightning-strikes-twice': 'a slender metal lightning rod floating under a small grey cloud with one small red bolt',
 'window-sun-vitamin-d': 'a small wooden window frame with clear glass beside a golden sun disc and red curtain tie',
 'older-adults-strength-training': 'two plain unmarked dumbbells beside a blue resistance band and a tiny red ribbon',
 'head-heat-loss-winter': 'a knitted wool beanie with red pompom beside two knitted mittens',
 'houseplants-remove-formaldehyde': 'a trailing green pothos in a plain white pot with one tiny red ladybird',
})
EXTRA.update({k: {'scene': v} for k, v in EXTRA_SCENES.items()})
# 斗牛红布：事实扎实，但斗牛题材合不合「正能量」要 Paul 定，留稿。
SKIP.add('why-matador-red-cape')

# ============ 2026-12-30 审稿改动 ============
# why-menthol 原稿的分段是字面上的反斜杠 n，换成真正的换行。
for _e in json.load(open('daily-2026-12-30-b.json')):
    if _e['id'] == 'why-menthol-feels-cold':
        REVIEWED[_e['id']] = {lang: {'detail': t['detail'].replace(chr(92) + 'n', chr(10))}
                              for lang, t in (('zh', _e), ('en', _e['en']))}
EXTRA.update({k: {'scene': v} for k, v in {'why-sunflower-mature-faces-east': 'three tall sunflowers all facing the same way, one tiny red ladybird', 'why-woodpecker-head-stiff-hammer': 'a black and white woodpecker with a small red cap perched on a short floating log', 'why-swiss-cheese-hole-starting-points': 'a pale yellow Swiss cheese wedge with round holes beside a few dry hay stalks and one tiny red berry', 'film-barrel-cactus-water': 'a round green barrel cactus with one tiny red flower beside a plain metal canteen', 'origin-chocolate-chip-cookie-accident': 'two chocolate chip cookies beside a plain unwrapped chocolate bar and one small red cherry', 'light-weights-build-muscle': 'two small light dumbbells beside a plain unlabelled water bottle with a small red cap', 'wet-phone-rice': 'a dark blank-screen smartphone with a few water droplets lying on a folded beige towel beside one small red clothes peg', 'waking-at-night-normal': 'a crescent moon above a soft white pillow and one small red marble', 'protein-30g-per-meal': 'a tall glass of milk beside a wooden hourglass and one small red bead', 'zh-shaonian-yi-lao-not-zhu-xi': 'a writing brush beside a closed thread-bound book with a blank cover and one small red fallen leaf', 'world-twain-twenty-years-disappointed': 'a small wooden sailboat with a small red pennant leaving a short wooden dock on calm water', 'why-menthol-feels-cold': 'a round white mint candy half unwrapped from a plain red wrapper beside fresh green mint leaves'}.items()})

# 薄荷清凉：受体机制有出处，但卡片正面那句「大众说法」是研究员改写的，没有页面证明有人这么认为，先留稿。
# 上线办法：删掉下一行，重跑 approve（b 批）和 merge-staging；插画与分享图已做好。
SKIP.add('why-menthol-feels-cold')

# ============ 2026-12-31 审稿改动 ============
EXTRA.update({k: {'scene': v} for k, v in {'why-old-window-glass-thicker-bottom': 'a wavy hand-spun glass disc beside one small leaded window pane', 'why-moon-phases-not-earth-shadow': 'a half-lit moon ball circling a small glowing lamp, one red string', 'film-desert-all-sand-dunes': 'a small sand dune, a rocky outcrop and an iceberg floating together', 'film-penguins-polar-bears-neighbours': 'a toy penguin and toy polar bear floating beside opposite globe poles', 'origin-baseball-doubleday': 'a plain leather ball and worn wooden bat with one red stitch', 'world-plant-tree-best-time': 'a young sapling with bare roots beside a small red watering can', 'world-plato-be-kind-hard-battle': 'two small paper lanterns glowing softly, one with a red tassel', 'why-summer-closer-to-sun': 'a tilted blank globe floating beside a small glowing red-orange sun', 'why-bats-not-blind': 'a small brown bat with bright eyes beside a red crescent moon', 'word-wangqi-xiangbei': 'two plain unbranded running shoes, one close behind the other, red lace', 'running-shoes-foot-type': 'a pair of plain unbranded running shoes floating, one tiny red lace tip', 'shrimp-vitamin-c-arsenic': 'one small cooked shrimp beside a pale lemon slice, floating', 'plant-protein-combine-each-meal': 'a small pile of dried beans and grains floating, one red bean', 'lifting-straight-back-bent-knees': 'a plain cardboard box floating with a small red ribbon'}.items()})
# 搬运姿势：2026 年有系统综述持相反意见，又牵涉搬重物安全，先留稿给 Paul 看。
SKIP.add('lifting-straight-back-bent-knees')

# 沙漠：卡片说的是「电影里」，出处没谈电影，先留稿。补到电影出处后删掉下一行即可。
SKIP.add('film-desert-all-sand-dunes')

# 2027-01-01：以下 5 条已交稿，本轮名额已满，留作下轮（上线办法：删掉对应 SKIP，重跑 approve 和 merge，并补插画）
for _i in ('why-flamingo-pink-from-food', 'why-sink-drain-hemisphere', 'quote-watson-five-computers',
           'metabolism-not-slow-at-thirty', 'hard-toothbrush-cleans-better'):
    SKIP.add(_i)

# ============ 2027-01-02 审稿改动 ============
# 昨天留稿的 5 条本轮上线（出处 01-02 重开核对过）。Baez 的页面两次连接超时，按红线撤掉，改引 1965 年《自然》原文页。
SKIP.difference_update({'why-flamingo-pink-from-food', 'why-sink-drain-hemisphere', 'quote-watson-five-computers',
                        'metabolism-not-slow-at-thirty', 'hard-toothbrush-cleans-better'})
DROP_SOURCES['why-sink-drain-hemisphere'] = 'https://math.ucr.edu/home/baez/physics/General/bathtub.html'
ADD_SOURCES['why-sink-drain-hemisphere'] = ('Trefethen 等, Nature 207, 1965 —— 南半球的浴缸漩涡实验', 'Trefethen et al., Nature 207, 1965 — The Bath-Tub Vortex in the Southern Hemisphere', 'https://www.nature.com/articles/2071084a0')
PATCHES.setdefault('why-sink-drain-hemisphere', {})[('zh','detail')] = [('转速大约是地球自转的一万倍', '转得比地球自转快上万倍')]
PATCHES['why-sink-drain-hemisphere'][('en','detail')] = [('about ten thousand times faster than Earth turns', 'more than ten thousand times faster than Earth turns')]

# 2027-01-02：名额已满留两条下轮用（上线办法同上）。烫碗只有指引和科普文章；「发明完了」与同日上线的沃森五台电脑是同一类题。
SKIP.update({'hot-water-rinse-tableware', 'quote-duell-everything-invented'})

for name in sys.argv[1:]:
    data = [apply(e) for e in json.load(open(f'{name}.json')) if e['id'] not in SKIP]
    drop = ('verification',)
    for e in data:
        for k in drop: e.pop(k, None)
    json.dump(data, open(f'approved/{name}.json', 'w'), ensure_ascii=False, indent=2)
    print(name, len(data))
