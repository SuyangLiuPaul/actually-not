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
# 已打开出处逐条复核的编辑覆盖；保留原始研究稿便于追溯。
from pathlib import Path
REVIEWED = json.loads((Path(__file__).parent / 'review-2026-10-06.json').read_text())
EXTRA = {
 # 本条讲的是「已经感染了该怎么办」并列了就医指征，属于医疗参考类。
 # Play 个人开发者账号不能发布含医疗功能的应用（HANDOVER 第 13 节），Android 包排除 urgent/body，
 # 所以归到 body，先不随远程内容进 Play 版。网站与 iOS 不受影响；Paul 要放回 life 随时可改。
 'cranberry-juice-uti': {'category': 'body'},
}
SKIP = {'film-drowning-loud-splash',  # 与现有 drowning-silent 重复
        'word-wanren-kongxiang'}      # 2026-12-17：教育部修訂本收了宽式释义「形容擁擠、熱鬧的盛況」，
                                      # 正文自己也承认「用到一般的拥挤场面，也有辞书依据」，
                                      # 放进「这个词你用错了」站不住（同 登堂入室 的弃用理由）。留稿待 Paul 定。
URL_FIX = {'http://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail': 'https://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail'}
DROP_SOURCES = {'luxun-coffee-genius': 'http://taozhi.cn/a/96.htm', 'word-qiyue-liuhuo': 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E4%B8%83%E6%9C%88%E6%B5%81%E7%81%AB'}
ADD_SOURCES = {
 'film-space-sound': ('史密森尼国家航空航天博物馆 —— How Things Fly：声音在太空里怎么传播', 'Smithsonian National Air and Space Museum — How Things Fly: how does sound travel in space?', 'https://howthingsfly.si.edu/ask-an-explainer/how-does-sound-travel-space'),
}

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
    if e['id'] in DROP_SOURCES:
        u = DROP_SOURCES[e['id']]
        e['sources'] = [x for x in e['sources'] if x.get('url') != u]; e['en']['sources'] = [x for x in e['en']['sources'] if x.get('url') != u]
    if e['id'] in ADD_SOURCES:
        zl, el, u = ADD_SOURCES[e['id']]
        e['sources'].insert(0, {'label': zl, 'url': u}); e['en']['sources'].insert(0, {'label': el, 'url': u})
    return e

for name in sys.argv[1:]:
    data = [apply(e) for e in json.load(open(f'{name}.json')) if e['id'] not in SKIP]
    drop = ('verification',)
    for e in data:
        for k in drop: e.pop(k, None)
    json.dump(data, open(f'approved/{name}.json', 'w'), ensure_ascii=False, indent=2)
    print(name, len(data))
