/**
 * 新板块（名言没说过 / 电影骗了你 / 起源是编的）的中文条目。
 * 由 scripts/merge-staging.mjs 从 content-staging/approved/ 生成，别手改；改源 JSON 后重跑。
 */
import type { Myth } from '../types'

export const MYTHS_EXTRA: Myth[] = [
  {
    "id": "film-elevator-cable-snap-freefall",
    "category": "film",
    "belief": "电影里电梯钢缆一断，轿厢就自由落体，直直砸到井底",
    "truth": "现代电梯用多根钢缆悬挂，根数远多于载重所需，每根还留着很大的安全余量；井道里另有限速器和安全钳，一旦超速或钢缆断开，就把轿厢夹在导轨上。",
    "detail": "奥的斯（Otis）官网的高层电梯安全系统页面写得很具体：高层电梯用的悬挂钢缆远多于载满轿厢实际需要的数量。机房里有一个测速的限速器，通过一根限速器绳与轿厢相连；轿厢一旦超速，限速器就抓住这根绳，绳停下来就会触发安全钳，把轿厢夹死在井道导轨上。页面说，这套安全钳是 1852 年伊莱沙·奥的斯原创制动装置的现代版——最初的设计正是为了在提升绳断掉时让轿厢掉不下去：绳一松，弹簧就释放，卡进导轨上的齿槽。\n\n法规层面也有硬性要求。以美国加利福尼亚州《电梯安全规程》（Title 8）为例：第 3042 条规定曳引式电梯至少要有三根起重钢缆（鼓式电梯至少两根），并且钢缆的安全系数有下限，比如速度每分钟 500 英尺的客梯，下限是 10.25；第 3035 条规定每部用钢丝绳悬挂的电梯，轿厢必须装有经认可的安全钳，由独立的限速器触发，低速电梯的瞬时式安全钳在钢缆断开时还要立刻动作，不依赖限速器测到的速度。这里只引了一个地区的条文，其他国家和地区各有自己的标准。\n\n需要说一句公道话：没有任何机械系统能保证绝对不出事，维护不到位或多个环节同时失效，仍然可能发生事故。但电影里那种「一根缆断了，人就尖叫着往下掉」的画面，和现行设计思路正好相反——整套系统就是围绕「缆断了也要停住」来做的。",
    "origin": "坠落的电梯是一个很好用的悬念：画面直观，倒计时感强，观众不需要任何背景知识就能紧张起来。这里只能说是一种合理推断：我们没有查到某一部电影是这个画面的源头。",
    "instead": "看电影时，把电梯坠落当作戏剧手法。日常坐电梯如果中途停住，按轿厢里的呼叫按钮等待救援就好，轿厢是被安全装置夹住的，不要自己去撬门。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Otis, High-rise safety systems —— 悬挂钢缆、限速器与安全钳的工作方式",
        "url": "https://www.otis.com/tools-resources/high-rise-safety-systems"
      },
      {
        "label": "California Code of Regulations, Title 8, §3042 Hoisting Ropes and Their Connections —— 起重钢缆最少根数与安全系数",
        "url": "https://www.dir.ca.gov/Title8/3042.html"
      },
      {
        "label": "California Code of Regulations, Title 8, §3035 Car and Counterweight Safeties —— 轿厢安全钳与限速器",
        "url": "https://www.dir.ca.gov/Title8/3035.html"
      }
    ]
  },
  {
    "id": "film-tranquilliser-dart-instant",
    "category": "film",
    "belief": "麻醉枪一打中，目标几秒钟就软倒在地",
    "truth": "真实的麻醉飞镖要过几分钟才起效，被打中的动物常常先跑出几百米，研究人员还得追踪着去找。",
    "detail": "瑞典农业科学大学等机构的研究者 2015 年在《野生动物疾病杂志》上报告：他们给 50 头野生黇鹿（2006–2011 年，瑞典）打麻醉镖，并测量从中镖地点到找到被麻醉动物之间的时间与距离。结果是，用 30 毫米针头的镖，平均要 51 分钟才找到动物，距离中镖点平均 519 米；换成 40 毫米的长针头后，平均 29 分钟、294 米。作者写道，诱导时间大概是远程给药时最重要的因素，应当尽量缩短，以减少动物的压力和受伤风险。\n\n其他研究给出了类似的时间尺度：1987 年 Kock 和 Berger 在美国荒地国家公园（Badlands）给 26 头野牛用卡芬太尼加赛拉嗪，平均诱导时间 14.2 分钟（中位数 8 分钟），5 头需要两剂或更多才被制服；2005 年 Walter 等人在 14 头野生麋鹿身上试验，打镖距离 14–46 米，麋鹿最后在离中镖点 37–274 米处被找到，他们还给镖装了无线电发射器，才能在密林里定位。怀俄明州狩猎与渔业局手册里也有类似的时间概念：动物倒下但没完全麻醉时，要等 10–15 分钟才考虑补药；如果 20 分钟还看不到任何药效，才推断它大概没吃到多少药。\n\n需要注意范围：以上全是野生动物数据，药物、剂量和体型因物种而异，我们没有查到针对人类的同类研究，所以这一条只讲动物，不对「人被打中会怎样」下结论。",
    "origin": "影视里要的是节奏：一镜头打中，下一镜头倒地，故事才不拖。这里只能说是一种合理推断：目前查不到哪一部影片最早这样拍。",
    "instead": "看电影时，把「秒倒」当作剪辑效果。现实中，野生动物麻醉由兽医开处方、按体重精确计算剂量，镖打出去之后，团队要等待、观察、追踪，往往是一场耐心活。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Bergvall UA 等，Journal of Wildlife Diseases 2015;51(2):484–487 —— Chemical immobilization of free-ranging fallow deer: effect of needle length on induction time（PubMed 摘要）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25588014/"
      },
      {
        "label": "Kock MD, Berger J, Journal of Wildlife Diseases 1987;23(4):625–633 —— Chemical immobilization of free-ranging North American bison in Badlands National Park（PubMed 摘要）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3682089/"
      },
      {
        "label": "Walter WD 等，Journal of Wildlife Diseases 2005;41(2):395–400 —— Efficacy of immobilizing free-ranging elk with Telazol and xylazine using transmitter-equipped darts（PubMed 摘要）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16107675/"
      },
      {
        "label": "Wyoming Game and Fish Department, Wildlife Biotechniques Handbook, A08 Immobilization（摘自 Kreeger《Handbook of Wildlife Chemical Immobilization》）",
        "url": "https://wgfd.wyo.gov/sites/default/files/content/PDF/Wildlife/Handbook-BioTechniques/A08-Immobilization.pdf"
      }
    ]
  },
  {
    "id": "why-tape-measure-loose-hook",
    "category": "why",
    "belief": "卷尺头上那个金属钩松松垮垮地晃，一定是做工差、铆钉没铆紧",
    "truth": "钩子是故意留出活动量的：它能滑动的距离正好等于自身的厚度（常见约 1/16 英寸），这样内量和外量都能读准。",
    "detail": "卷尺的刻度零点并不在钩子的最外沿，而是从钩子的厚度之后开始算。量外尺寸时，钩子勾住物体边缘，拉紧后钩子滑出去，它的厚度就不会被算进读数；量内尺寸时，钩子顶住内壁，被推回到尺壳一侧，它的厚度恰好补上读数。Make 杂志和Mental Floss的科普文章都给出了同一个数字：钩子厚约 1/16 英寸，刻度也因此从离尺端 1/16 英寸处起算。具体数值因型号而异。\n\n这一点在专利里有明文。美国专利 US 5,010,657（Cooper Industries，1991 年授权）描述钩子「浮」在尺带上，铆钉穿过长圆形孔，钩子沿尺带方向最多能移动的距离等于其厚度，使钩子的内面或外面抵住基准面时读数都准确。史丹利（The Stanley Works）的专利 US 4,466,194（1984 年授权，发明人 Rutty，名为「真零点卷尺钩」）用的是另一种思路——可以翻转的铰接钩，但目标相同：不管钩住边缘还是顶住内壁，都得到真正的零点。\n\n留一点余地：钩子被摔弯、铆钉长期撞击磨松，确实会带来误差，这时的晃动是损坏。",
    "origin": "没有说明书的人拿起卷尺，看到的就是一个会晃的钩子，自然会往「做工差」上想。这里只能说是一种合理推断：我们没有查到这种看法最早出自何处。",
    "instead": "下次拿起卷尺，注意晃动幅度很小、拉紧后钩子被拉到最外端，就说明它在正常工作。量外尺寸时要把尺带拉紧，让钩子完全伸出；钩子被摔弯或明显松脱了，再考虑换尺。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "US Patent 5,010,657（Cooper Industries，1991）—— Tape measure end hook（铆钉长圆孔，移动距离等于钩厚）",
        "url": "https://patents.google.com/patent/US5010657"
      },
      {
        "label": "US Patent 4,466,194（The Stanley Works，1984）—— True zero tape hook（内量外量都得到真零点）",
        "url": "https://patents.google.com/patent/US4466194A/en"
      },
      {
        "label": "Make: —— 5 cool things you may not know about your tape measure（钩子厚 1/16 英寸、可滑动）",
        "url": "https://makezine.com/article/workshop/5-cool-things-you-may-not-know-about-your-tape-measure"
      },
      {
        "label": "Mental Floss —— Why are the ends of measuring tapes so loose?",
        "url": "https://www.mentalfloss.com/culture/design/why-are-ends-of-measuring-tapes-loose"
      }
    ]
  },
  {
    "id": "why-phillips-screw-cam-out",
    "category": "why",
    "belief": "十字螺丝（Phillips 头）是特意设计成拧到一定力度就「打滑」的，免得机器把螺丝拧过头",
    "truth": "专利记下的设计目标是自动对中、不掉钉；「故意打滑」没有明确证据，专家说法不一：打滑更像是工厂后来接受甚至利用的特性。",
    "detail": "美国专利 US 2,046,837（发明人 Henry F. Phillips，1934 年申请，1936 年授权）列出的目标是：螺丝能挂在起子头上不掉落、起动和拧入时自动对中、起子头与凹槽楔紧、可反复拧入拧出而不伤钉头、减少所需的起子型号。专利里提到的问题，恰恰是动力起子在高速工作时从一字槽里脱出来；它没有把「到一定力度就打滑」当作目标写出来。《发明与技术》（Invention & Technology）杂志 2001 年秋季号介绍说，一字槽在流水线上对准很费时间，又特别不适合电动工具，十字槽自对中，因此被通用汽车 1936 年款凯迪拉克采用，到 1940 年几乎所有美国车厂都改用。\n\n另一边也有说法。起子在阻力大时弹出凹槽，叫做「滑脱」（cam-out）。维基百科的相关词条写道：尽管流传很广，但没有明确证据表明这是有意的设计；不过它后来被发现对早期扭矩离合器不可靠的动力工具有好处，能保护螺丝、螺纹和起子头免受过大扭矩（词条引用 Rybczynski 2000 年的《One Good Turn》）。《发明与技术》也说，对制造商来说，它减少了拧过头的情况。而百得（Black & Decker）1989 年申请的专利 CA 2002162 写着，原始的 Phillips 头设计「意在使起子滑出而不损伤钉头」；iFixit 2018 年的文章也持类似说法。这类后来的说法并没有给出 1930 年代的原始文献。\n\n综合起来：有文献可查的是「自动对中」的目标，「滑脱」是一个真实存在的特性，是不是设计初衷，目前看不出定论。",
    "origin": "这个说法在工具书、工具爱好者文章和互联网上反复出现。版本里常常是一句话：「他故意让它打滑」。最早是谁说的，我们没有查到；上面提到的都是后来的专利和文章里的转述，查不到 1930 年代的原始记录。",
    "instead": "遇到十字螺丝，按专利自己说的做法：选对型号的起子头，向下压紧再拧，让它楔进槽里，有助于减少滑脱。对「它是故意设计成会打滑的」这类说法，留一份余地，等看到原始资料再下结论。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "US Patent 2,046,837（Henry F. Phillips，1934 年申请，1936 年授权）—— Screw",
        "url": "https://patents.google.com/patent/US2046837"
      },
      {
        "label": "Curt Wohleber, Invention & Technology, Fall 2001 —— Henry Phillips's Screwy Invention",
        "url": "https://www.inventionandtech.com/node/86175"
      },
      {
        "label": "Wikipedia —— Cam out（引用 Rybczynski, One Good Turn, 2000）",
        "url": "https://en.wikipedia.org/wiki/Cam_out"
      },
      {
        "label": "Black & Decker, Canadian Patent CA 2002162 —— Screwdriver bit for Phillips-head fasteners（称原始设计意在使起子滑出）",
        "url": "https://patents.google.com/patent/CA2002162C/en"
      },
      {
        "label": "iFixit, 2018 —— Bit History: The Phillips",
        "url": "https://www.ifixit.com/News/bit-history-the-phillips"
      }
    ]
  },
  {
    "id": "origin-tip-to-insure-promptness",
    "category": "origin",
    "belief": "「小费 tip」是 To Insure Promptness（确保服务迅速）的缩写",
    "truth": "迄今查不到这个缩写故事的可靠出处；能查到的是，tip 作为「给」的俚语动词，早在1610年的黑话词典里就有，18世纪中叶出现「给仆人小费」的用法。",
    "detail": "流传的说法是：伦敦的酒馆里，客人把钱放进一个写着 To Insure Promptness 的盒子，首字母缩成了 TIP。听起来很有条理，可是一个常见词的来历若是首字母缩写，十有八九是后来附会的。词源学者 Liberman 在牛津大学出版社的博客里称这个故事是「胡编的」，并指出把普通词当作缩写来解释，按他的经验总是错的；Wordorigins 站点也说这种缩写来源「完全错误」，并提醒大多数缩写词源故事都不可信。\n\n文献这边，Wordorigins 引用的最早动词用例是1610年Samuel Rid 的黑话词典《Martin Mark-All》，后来1677年、1699年的黑话词典也有收录；表示「给仆人小费」的名词用法，在1755年5月29日《Connoisseur》杂志的一封读者来信里已经出现。也就是说，这个词比任何缩写故事都早得多。\n\n至于 tip 为什么会有「给」的意思，词源学者并没有定论：Wordorigins 说原因不明，Liberman 则倾向于从「轻触、塞钱」到「给」的演变，并承认还缺一环。所以最稳妥的说法是：它是一个来自俚语的老词，具体出处尚无定论。",
    "origin": "这个缩写故事听起来像是英语里一个有趣的小掌故，所以被旅游指南、餐厅文章不断转述。它属于事后为一个常见词补上的缩写解释一类。这一故事最早是谁讲的，目前查不到。",
    "instead": "想讲 tip 的来历时，可以说：它是17世纪初黑话里表示「给」的词，18世纪才用来指给仆人的小费，具体原因尚无定论；不必引用缩写故事。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wordorigins.org —— tip",
        "url": "https://www.wordorigins.org/big-list-entries/tip"
      },
      {
        "label": "Anatoly Liberman，《Oxford University Press 博客》2009 —— Tip and top",
        "url": "https://blog.oup.com/2009/03/tiptop/"
      }
    ]
  },
  {
    "id": "origin-ring-a-ring-o-roses-plague",
    "category": "origin",
    "belief": "童谣「Ring a Ring o' Roses」讲的是黑死病",
    "truth": "这个解读到20世纪中叶才出现；迄今查不到可靠证据证明童谣与瘟疫有关，最早能查到的印刷版本是1796年的一首德国童谣，英文版则见于19世纪。",
    "detail": "流行的说法是：「玫瑰圈」指皮疹，「口袋里的花束」是用来驱味的香草，「喷嚏」是症状，「大家倒下」就是死亡。可是民俗学者检视后发现，这个对应缺乏文献支持。美国国会图书馆的民俗博客写道，瘟疫解读出现在20世纪中叶：最早把这个说法记录下来并加以质疑的，是1951年的 Iona 和 Peter Opie；民俗学者 Steve Roud 2010年称这个起源「完全是胡说」；19世纪和20世纪初记录过这首童谣的民俗学者，没有一人提到瘟疫。\n\n文献这边，维基百科汇总的早期记录包括：1796年德国印行的一首童谣，与英文版第一节相似，孩子们的动作是坐下；1855年 Ann S. Stephens 小说里的一个版本；1881年 Kate Greenaway 的《鹅妈妈》；1883年 Newell 和 Burne 收录的版本。Opie 夫妇在1985年还指出，在最早的七份英国记录里，只有四份有打喷嚏。国会图书馆的文章同时说，Newell 称1790年在马萨诸塞州就有这首歌，但没有证据留存。\n\n所以准确的说法是：童谣的来历不明，各个版本差异很大，更像是一首传唱已久的游戏歌；「瘟疫」是后人给它加上的一种解释，目前没有证据。",
    "origin": "瘟疫说明显是二战以后才流行的：国会图书馆的文章把1951年 Opie 夫妇的记录视为第一次直接提到它，维基百科也说在二战前的各种解读里没有提到瘟疫。症状和童谣动作一一对应的说法，应该来自现代英文版本里固定出现的打喷嚏和倒下。",
    "instead": "讲这首童谣时，可以说：它是传唱了一百多年的游戏歌，早期版本里是屈膝或坐下，来历没有定论；把它和瘟疫联系起来，是20世纪中叶才出现的猜想，没有文献支持。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国国会图书馆民俗生活中心博客，2014 —— Ring Around the Rosie: Metafolklore, Rhyme and Reason",
        "url": "https://blogs.loc.gov/folklife/2014/07/ring-around-the-rosie-metafolklore-rhyme-and-reason/"
      },
      {
        "label": "维基百科 —— Ring a Ring o' Roses",
        "url": "https://en.wikipedia.org/wiki/Ring_a_Ring_o%27_Roses"
      }
    ]
  },
  {
    "id": "word-meikuang-yuxia",
    "category": "word",
    "belief": "「每况愈下」是庄子说的成语，本来就是「情况越来越差」",
    "truth": "成语的源头是《庄子·知北游》里的「每下愈况」，原意是越往下面查，越能看清真相，说的是识道，与情况变坏无关；后来字序对调，才成了「每况愈下」。",
    "detail": "出处在《庄子·知北游》。东郭子问「道」在哪里，庄子回答说到处都有，连蝼蚁、稗草、瓦甓、屎溺里也有。接着他举了一个例子：「正获之问于监市履狶也，每下愈况。」负责市场的官员（监市）要判断一头猪肥不肥，会去踩它的小腿，因为小腿最不容易长肉，那里都有肉，整头猪必定肥。庄子用这个例子说明：越是往低处、细处去看，道越显明。\n\n教育部《重编国语辞典修订本》对「每下愈况」的解释正是这样：本指要知道猪的肥瘦，要从最下部不易长肉的小腿部分去试，比喻从低微之处去看道，道就越明显；并注明此义后世罕用，或混同「每况愈下」，比喻情况愈来愈坏，所举例句也用了「经济情形每下愈况」。可见今天人们说的「变坏」，辞书是认账的，只是它已经偏离了庄子的原话。\n\n因此，「每况愈下」与「每下愈况」是同一句话的两种形态，意思却几乎相反：前者通行于今天的书面语，后者保存着《庄子》的原意。",
    "origin": "字序一对调，「况」就被读成「情况」，「愈下」自然成了「越来越差」。这类望文生义的改写在口语里很自然，久而久之，新形式盖过了原句，原意反而少有人知。",
    "instead": "日常说情况越来越糟，用「每况愈下」没有问题，辞书已经收录。若想引《庄子》的本义，就写原句「每下愈况」并加一句解释，如「从最低微处看，道最分明」；想避免歧义，也可以换成「江河日下」「日渐衰落」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《庄子·知北游》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90/%E7%9F%A5%E5%8C%97%E9%81%8A"
      },
      {
        "label": "教育部《重编国语辞典修订本》——每下愈况",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=28917"
      }
    ]
  },
  {
    "id": "word-candan-jingying",
    "category": "word",
    "belief": "「惨淡经营」是说生意冷清、勉强维持",
    "truth": "「惨淡经营」原指费尽心思去构思、筹划，杜甫用它写画家作画前的苦心；今天形容生意不景气，是后来的转用。",
    "detail": "这个词的早期用例见于杜甫《丹青引赠曹将军霸》。诗里写到皇帝下诏，请曹将军铺开绢素作画，接着一句「意匠惨淡经营中」，说画家在落笔之前心里反复构思布局。「意匠」是构思，「惨淡」在这里是苦心、尽心的意思，并没有「萧条」的含义。\n\n教育部《重编国语辞典修订本》对「惨澹经营」的释义是：「尽心规划。多用以形容开创事业时的艰苦。」所引的宋代楼钥《宅山堰》诗，也是用来形容规划山川、苦心经营。所以辞书保留的核心是「费心筹划」，其中带有创业艰辛的色彩，却没有写成「经营不善」。\n\n今天报章里常见「某企业惨淡经营多年」，指的是生意不好。这种用法是由「艰苦」一层继续滑向「惨」字字面的结果，这一层含义在上面那部辞书里没有单独立目，因此只能说它是新的、常见的用法，与最早的「苦心筹划」有距离。",
    "origin": "「惨」「淡」两个字单看都带萧瑟的意味，读者很容易把「惨淡」当成「景象冷清」，再接上「经营」，就成了「生意冷清」。再加上创业艰苦的语感，词义便慢慢滑到了生意难做上。",
    "instead": "想写「苦心筹划」时，可用「惨淡经营」本义，如「他惨淡经营，终于把小店开了起来」，上下文要带出「用心」；想说生意不景气，用「经营困难」「勉强维持」「生意清淡」更不易被误读。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "杜甫《丹青引赠曹将军霸》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E4%B8%B9%E9%9D%92%E5%BC%95%E8%B4%88%E6%9B%B9%E5%B0%87%E8%BB%8D%E9%9C%B8"
      },
      {
        "label": "教育部《重编国语辞典修订本》——惨澹经营",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=141897"
      }
    ]
  },
  {
    "id": "mattress-firm-bed",
    "category": "sleep",
    "belief": "腰不好就要睡硬板床，床越硬对腰越好",
    "truth": "对慢性腰痛的人，随机试验里中等硬度的床垫表现优于偏硬的床垫；「越硬越好」缺乏证据支持。",
    "detail": "最常被引用的是 2003 年发表在《柳叶刀》的双盲随机对照试验：313 名患慢性非特异性腰痛的成年人，被随机分到偏硬床垫（欧洲标准化委员会硬度量表 2.3）或中等硬度床垫（5.6），90 天后，睡中等硬度床垫的人在「躺在床上时的疼痛」和「功能障碍」两项上明显更好，「起床时疼痛」的差异则接近临界、不算稳固。论文开头自己就写到：偏硬床垫对腰痛有益是个常见的看法，但支持这个建议的证据一直缺乏。\n\n后来的系统综述方向一致。2015 年一篇纳入 24 项对照试验的综述认为，中等硬度、可自行调节的床垫对睡眠舒适度、睡眠质量和脊柱对齐最有利；2021 年纳入 39 篇文献的综述同样得出中等硬度更好的结论。\n\n要留余地：这些研究按硬度量表给床垫分档，主要对象是慢性腰痛人群，试验数量不多，每个人对软硬的感受也不同。研究没有专门比较过一块木板，也没有说「越软越好」。比较稳妥的说法是：证据不支持「硬到极点」，多数人更适合中间档。",
    "origin": "「床硬脊柱才直」听上去合乎直觉，长辈和一些门诊建议也长期这样说。上面那篇《柳叶刀》论文开头就承认，这个看法流传很广，却一直缺少试验证据；它是第一批用随机双盲方式正面检验的研究之一。",
    "instead": "挑一张你躺下后腰部有支撑、早上起床感觉舒服的床垫，通常是中等硬度。床垫是否合适看个人感受，如果腰痛持续或加重，应该去找医生检查原因，床垫只是其中一个因素。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Kovacs et al., The Lancet 2003 —— 床垫硬度与慢性非特异性腰痛的随机双盲对照试验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14630439/"
      },
      {
        "label": "Radwan et al., Sleep Health 2015 —— 不同床垫设计与睡眠质量、疼痛、脊柱对齐的系统综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29073401/"
      },
      {
        "label": "Caggiari et al., J Orthop Traumatol 2021 —— 选什么床垫防腰痛、改善睡眠：文献系统综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34878594/"
      }
    ]
  },
  {
    "id": "soy-breast-cancer",
    "category": "eat",
    "belief": "豆浆、豆制品喝多了雌激素过高，会增加乳腺癌风险",
    "truth": "常规饮食里的大豆食品没有被发现会升高乳腺癌风险，澳大利亚癌症委员会也写明不需要回避，包括乳腺癌康复者。",
    "detail": "2011 年一项汇总 18 项前瞻性队列研究的荟萃分析发现：大豆异黄酮摄入多的女性，乳腺癌发病风险略低（相对风险 0.89，95% 区间 0.79–0.99）；分地区看，亚洲人群里风险降低（0.76），西方人群里没有关联（0.97）；同时与复发风险较低有关（0.84）。2014 年纳入 35 项研究的荟萃分析，结果也是亚洲女性（绝经前后都是）风险较低，西方女性则看不出关联。\n\n对已经确诊的患者，2019 年一篇纳入 12 篇文献、共 3.7 万多名乳腺癌女性的系统综述发现：确诊后吃大豆与总生存和乳腺癌特异生存之间没有显著关联，吃大豆与复发风险较低有关；作者自己也说，证据有限。\n\n澳大利亚癌症委员会的资料页把话说得很平实：现有证据不足以就「吃含异黄酮的食物能防癌」给出建议，但现有证据也不显示这些食物需要回避，包括乳腺癌康复者；同一页同时写明，该机构不推荐用大豆蛋白分离物、异黄酮胶囊一类补充剂来防癌，用盐腌渍的传统发酵豆制品（酱油、纳豆、味噌）则建议少吃，因为东亚式盐渍蔬菜与胃癌风险之间有可能的关联。\n\n要留余地：这些几乎都是观察性研究，只能说「没有看到伤害的信号」，证明不了大豆是保护因素；研究针对的是日常饮食里的大豆食品，不能直接推到高剂量的异黄酮保健品；个体情况（尤其是正在治疗的患者）应听医生的。",
    "origin": "大豆里的异黄酮常被叫作「植物雌激素」，名字里带着「雌激素」，而乳腺癌与雌激素有关，于是很容易推出「多吃豆制品会雌激素超标」。这种推理停在名字上，并没有在人群研究里得到印证。",
    "instead": "把豆浆、豆腐、豆制品当作普通食物看待，吃多吃少按口味和整体饮食搭配。如果你有乳腺疾病史或正在接受治疗，具体吃法问自己的医生；高剂量异黄酮补充剂是另一个问题，不在这些研究的范围内。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "Dong & Qin, Breast Cancer Res Treat 2011 —— 大豆异黄酮摄入与乳腺癌发病、复发风险：前瞻性研究荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21113655/"
      },
      {
        "label": "Chen et al., PLoS One 2014 —— 大豆异黄酮摄入与绝经前后女性乳腺癌风险：流行病学研究荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24586662/"
      },
      {
        "label": "Qiu & Jiang, Eur J Nutr 2019 —— 大豆与异黄酮摄入和乳腺癌生存、复发：系统综述与荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30382332/"
      },
      {
        "label": "澳大利亚癌症委员会 —— 资料页：大豆与异黄酮（现有证据不显示需要回避，包括乳腺癌康复者；不推荐异黄酮补充剂）",
        "url": "https://www.cancer.org.au/about-us/policy-and-advocacy/prevention/obesity/related-resources/information-sheet-soy--isoflavones"
      }
    ]
  },
  {
    "id": "protein-kidney",
    "category": "eat",
    "belief": "蛋白质吃多了会伤肾",
    "truth": "在没有肾病的健康成年人里，试验汇总没有发现多吃蛋白质会损害肾功能；但证据多为短期，且不适用于已有肾病的人。",
    "detail": "2018 年发表在《营养学杂志》的系统综述与荟萃分析，汇总了 28 项随机对照试验、共 1358 名没有肾病的成年人，比较高蛋白饮食（每公斤体重 1.5 克以上、或占能量 20% 以上、或每天 100 克以上）和普通或较低蛋白饮食。结果：只比较试验结束时的肾小球滤过率（GFR）时，高蛋白组略高；但比较「相对基线的变化」时两组没有差别。作者的结论是，高蛋白摄入不会对健康成年人的肾功能产生不良影响。\n\n另一篇 2018 年《营养学进展》的系统综述纳入 26 项研究，也发现高蛋白时 GFR 常常更高，但仍在正常范围内；血液里的肾功能指标几乎没有变化；至于肾结石，证据有限且前后不一致。\n\n要留余地：这些研究大多短于六个月，纳入试验的偏倚风险不低，作者自己把证据质量评为低到很低；对「吃很多年」会怎样，数据不足。已经患有肾病的人完全是另一回事，这两篇综述都把他们排除在外。",
    "origin": "肾脏要处理蛋白质代谢产生的废物，肾病患者又常被医生要求控制蛋白摄入，这条针对患者的叮嘱很可能被一路推广成「谁多吃都伤肾」。健身圈里蛋白粉越来越流行，这个担心也随之被反复提起。",
    "instead": "对没有肾病的健康人，目前的汇总证据没有显示蛋白质多一些会伤肾。蛋白质吃多少合适，取决于年龄、活动量和健康状况；有肾病、糖尿病或其他慢性病的人，应该听医生或营养师的。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Devries et al., J Nutr 2018 —— 健康成年人高蛋白与普通/低蛋白饮食的肾功能变化：系统综述与荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30383278/"
      },
      {
        "label": "Van Elswyk et al., Adv Nutr 2018 —— 健康人蛋白质摄入高于美国推荐量与肾脏健康：随机试验与观察性研究的系统综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30032227/"
      }
    ]
  },
  {
    "id": "milk-mucus",
    "category": "eat",
    "belief": "感冒咳嗽别喝牛奶，喝了会多痰",
    "truth": "现有研究没有发现喝牛奶会让呼吸道多产痰；那种嗓子发黏的感觉，更可能出自牛奶在口腔里的质地。",
    "detail": "最直接的一项试验来自澳大利亚阿德莱德：60 名志愿者被接种鼻病毒（引发感冒），连续 10 天记录每天喝多少牛奶和乳制品（0 到 11 杯不等，平均 2.7 杯），并称量用过的纸巾以测鼻分泌物重量。51 人的数据、共 510 人日的观察显示，牛奶和乳制品摄入量与鼻塞症状、分泌物重量都没有显著关联。有意思的是，相信「牛奶生痰」的人报告的咳嗽和鼻塞更多，但分泌物重量并没有更高。\n\n伦敦皇家布朗普顿医院的儿科呼吸科医生 Balfour-Lynn 在《儿童疾病档案》发表过一篇综述（2018 年在线发表，刊期 2019 年），梳理了历年研究，认为没有证据表明牛奶会增加呼吸道黏液，并提醒这个误解可能让孩子少喝牛奶、少摄入钙和热量。他提出的一种解释是：唾液与牛奶乳液混合后，在嘴里残留的小颗粒让人觉得嗓子「糊」，这属于口感上的错觉，痰量并没有增加。\n\n要留余地：直接的人体试验很少，上面那项是 1990 年的小样本，对象是健康成年人，没有专门看儿童或哮喘人群。研究没有排除个别人喝了确实觉得不舒服，只是没有发现整体上的因果关系。",
    "origin": "「牛奶生痰」的说法流传很久，科普报道转述 Balfour-Lynn 的梳理说，12 世纪的医生兼哲学家迈蒙尼德很早就这样讲过；20 世纪斯波克医生 1946 年那本销量极大的育儿书，又让它传得更广。喝完牛奶嘴里发黏的真实感受，让这个说法一直显得有道理。",
    "instead": "感冒时想不想喝牛奶，按自己的感受来；觉得嗓子发黏不舒服，改喝别的也无妨。目前的研究给不出理由，让人为了「怕生痰」而长期不给孩子喝牛奶；有过敏、乳糖不耐受或哮喘的人，按医生的建议办。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Pinnock et al., Am Rev Respir Dis 1990 —— 鼻病毒感染的成年志愿者：牛奶摄入量与黏液分泌",
        "url": "https://pubmed.ncbi.nlm.nih.gov/2154152/"
      },
      {
        "label": "Balfour-Lynn, Arch Dis Child 2019 —— Milk, mucus and myths（综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30190283/"
      },
      {
        "label": "ScienceAlert —— 专家驳斥「喝牛奶会产生更多痰」的说法（对 Balfour-Lynn 综述的报道）",
        "url": "https://www.sciencealert.com/experts-bust-myth-that-drinking-milk-produces-more-phlegm-mucus"
      }
    ]
  },
  {
    "id": "film-car-explodes-crash",
    "category": "film",
    "belief": "电影里汽车一撞上东西，立刻「轰」地变成火球爆炸",
    "truth": "真实撞车后起火本身就很少见（致命事故中约 2.5%–2.8%），而且起火要靠燃油漏出来；封闭油箱里的汽油蒸气浓度太高，反而点不着。",
    "detail": "美国国家公路交通安全管理局（NHTSA）在 2014 年的一份评估报告里写道：1991 至 2001 年，涉及致命事故的乘用车和轻型车辆中，有 2.5% 到 2.8% 发生了撞后起火，并称这类事件「罕见」。这是致命事故，也就是最严重的一类撞车；报告没有给出全部撞车里的起火比例。\n\n起火的原因主要是燃油溢出：同一份报告说，联邦标准 FMVSS 301（燃油系统完整性）的目的就是减少由撞车期间和之后「燃油泄漏」造成的撞后起火。至于油箱，华盛顿大学车辆火灾调查资料引用 NFPA 921 的燃烧限定概念指出，封闭油箱里的汽油蒸气浓度高于可燃上限（太浓），所以不会被点燃。液体汽油要先挥发成蒸气，与空气以合适比例混合才会燃烧。\n\n需要留余地：有燃油泄漏就可能起火，起火后也可能很猛；电动车的电池热失控是另一回事。这里讲的只是：电影里「撞一下就爆成火球」的桥段与真实统计不符。",
    "origin": "爆炸的画面便宜又刺激，好莱坞数十年来把「车=炸弹」当作视觉标点。观众从小看到大，便默认汽车一撞就炸。真实的事故报告里，撞后起火是少数情况，需要燃油泄漏加点火源。",
    "instead": "可以说：撞车后确实有少数会起火，主要是漏出来的燃油被点着；封闭油箱里的汽油蒸气太浓，自己不容易点燃。所以电影里的火球属于特效。遇到真实事故，最稳妥的做法是尽快离车并远离泄漏的燃油。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Jia-Ern Pai, NHTSA, 2014 (DOT HS 812 038) —— Evaluation of FMVSS No. 301, Fuel System Integrity, as Upgraded in 2005 to 2009",
        "url": "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/812038"
      },
      {
        "label": "University of Washington, Vehicle Fire Investigation —— Flammability Characteristics of Vehicle Fluids: Detailed Definitions",
        "url": "https://depts.washington.edu/vehfire/fuels/definitions.html"
      }
    ]
  },
  {
    "id": "why-airliner-window-bleed-hole",
    "category": "why",
    "belief": "飞机舷窗下方那个小孔是排水孔，或者是没做好的瑕疵",
    "truth": "那是「泄压孔」：让客舱气压只压在最外层那块玻璃上，中间那层留作后备，顺带还能防起雾。",
    "detail": "客机的舷窗通常是多层结构：最外层玻璃承担机舱内外的压差，里面还有一层起后备作用的玻璃。空客的专利文献写得很直白：窗组中的外层玻璃只承受机舱内外压差造成的载荷；外层出问题时，由内层继续维持客舱压力。要让这套分工成立，两层玻璃之间的空隙就不能是一个密闭的气室。\n\n小孔就是为这个设的。GKN 航空（生产客机舷窗的厂家）的技术总监 Marlowe Moncur 对媒体说，中间层上的小泄压孔让客舱与两层玻璃间的空气层压力平衡，使飞行中的客舱压力只作用在外层玻璃上。空客的另一份专利（门窗专利 US 6592077）也写明：中间层上的孔保证它两侧两个空腔的压力补偿，避免中间层受力弯曲。\n\n它还有第二个用途。空客早年的防雾窗专利（US 5884865）把内层玻璃底部的通气孔描述为现有做法：客舱里潮湿的空气经过它进入夹层，水汽可能在外层玻璃内表面凝结起雾，专利要解决的就是这个问题。所以小孔的作用比单一的「透气」更丰富，具体位置（中间层还是内层）随机型和窗的设计而异。",
    "origin": "这个小孔太不起眼，乘客只能凭直觉猜：像排水孔，像钻歪了，像给耳朵减压。厂家和专利文献里的说法散落在维修手册和技术文件中，很少进入乘务员的口头解释，于是各种猜测在旅行网站和社交媒体上反复流传。",
    "instead": "下次看到舷窗底部的小孔，可以说：它让夹层空气与客舱压力相通，使外层玻璃独自承受压差，中间层待命；顺便把水汽带走，减少起雾。它是设计出来的，不用担心。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Marlowe Moncur（GKN Aerospace）在 ScienceAlert 报道中的原话 —— 泄压孔的作用",
        "url": "https://www.sciencealert.com/here-s-why-there-s-a-tiny-hole-in-airplane-windows"
      },
      {
        "label": "US 8245975 B2（Airbus Operations GmbH，2012 授权）—— Load-supporting and damage-tolerant laminated aircraft window",
        "url": "https://patents.google.com/patent/US8245975B2/en"
      },
      {
        "label": "US 6592077 B2（Airbus，2003 授权）—— Windows with a lens for an aircraft door",
        "url": "https://patents.google.com/patent/US6592077B2/en"
      },
      {
        "label": "US 5884865 A（Airbus 前身，1999 授权）—— Non-fogging aircraft window arrangement",
        "url": "https://patents.google.com/patent/US5884865A/en"
      }
    ]
  },
  {
    "id": "why-beverage-can-domed-bottom",
    "category": "why",
    "belief": "易拉罐底部往里凹，是省材料偷工减料，或者只是为了好看",
    "truth": "那个凹进去的圆顶是承压结构：它让很薄的铝罐底扛得住碳酸饮料的内压，同时省下金属。",
    "detail": "饮料罐里的碳酸气体会向各个方向顶。罐底如果是平的，薄铝板很容易被顶得外凸，罐子就立不稳。向内凹的圆顶和桥拱是同一个道理：压力把它往外推时，它主要靠形状来顶住。美国机械工程师学会（ASME）的一篇介绍写道：罐底用凸模压出向内的凹陷，圆顶化显著减少了制罐用的金属量，同时提高了内容物所能承受的最大内压。\n\n专利文献把这件事量化得更细。波尔公司（Ball Corp）1998 年授权的专利 US 5836473 指出，在不增加金属厚度的前提下可以提高罐底「圆顶反转压力」（罐底被内压顶翻时的压力）；并且指出每一罐哪怕减薄千分之零点五英寸，在庞大的产量下也意味着材料成本的大幅下降。凯撒铝业 1976 年的专利 US 3979009 则给出一个对比：12 盎司铝罐的罐底标称厚度可以做到 0.014 英寸，传统设计为 0.016 英寸。\n\n所以说，凹底是铝罐能做到这么薄的原因之一。具体几何形状各厂不同，这里说的是共同的原理。",
    "origin": "人们看到罐底凹进去会联想到瓶底，猜它是为了稳、为了叠放，或者少装一点饮料。工程上的原因写在制罐专利和行业技术文章里，很少印在罐子上，于是「凹底=偷工减料」的说法就流传开来。",
    "instead": "可以这样说：罐底做成圆顶，是用形状换强度，让几十微米厚的铝壁也扛得住内压。罐底的凹陷是结构设计，与罐内装多少没有关系。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Michael MacRae, ASME, 2018 —— The Comeback of the Aluminum Can, Part 2",
        "url": "https://www.asme.org/topics-resources/content/comeback-aluminum-can-part-2"
      },
      {
        "label": "US 5836473 A（Ball Corp，1998 授权）—— Beverage container with increased bottom strength",
        "url": "https://patents.google.com/patent/US5836473"
      },
      {
        "label": "US 3979009 A（Kaiser Aluminum and Chemical Corp，1976 授权）—— Container bottom structure",
        "url": "https://patents.google.com/patent/US3979009"
      }
    ]
  },
  {
    "id": "why-train-wheels-conical",
    "category": "why",
    "belief": "火车车轮是平直的圆柱，全靠内侧那圈凸起的轮缘卡住铁轨才不脱轨",
    "truth": "火车车轮的踏面是微微锥形的（常见约 1:20）；这个斜度让轮对自己居中、顺畅过弯，轮缘只是侧向导向。",
    "detail": "车轮踏面做成锥形，轮对（两个车轮加一根车轴）在直线上偏向一侧时，那一侧的车轮会骑在直径更大的部位，滚得更快，把轮对拉回中间，所以它会自己居中。Practical Engineering（韦斯利·克伦普）的文章把这个称为锥形车轮的「自我对中」，并说明美国的一种标准采用 1:20 的比例：踏面主要部分外缘的直径比内缘小约 6 毫米。\n\n弯道上这个设计更有用。弯道外侧的钢轨比内侧长，两个轮子固定在同一根车轴上转得一样快，如果是圆柱车轮就必然有一侧要打滑。锥形车轮让外侧车轮骑在直径较大的部位、内侧车轮骑在较小的部位，等于一个小「差速器」。轮缘则是伸到钢轨内侧的凸边，起侧向引导作用。\n\n锥度并非越大越好。南非发明发展公司的专利 US 4294482 写道，常规铁路车辆采用「约 1:20 的直线锥度踏面」，是一种折中方案；同时指出锥度增大会让导致蛇行（hunting）的蠕滑力增加，从而降低车辆的临界速度。各国铁路的具体锥度和踏面形状不同，1:20 只是常见的数量级。",
    "origin": "我们熟悉的火车轮截面图里，轮缘特别显眼，而踏面那几毫米的斜度肉眼几乎看不出来。于是「平轮加挡边」的直觉很自然，工程上的真相藏在轮轨接触的几何里。",
    "instead": "可以说：火车轮踏面有约 1:20 的斜度，靠它自己居中和过弯，轮缘管侧向导向。下次看到火车轮的照片，留意踏面是不是微微向外变小。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wesley Crump, Practical Engineering, 2023 —— Why Are Rails Shaped Like That?",
        "url": "https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that"
      },
      {
        "label": "US 4294482 A（South African Inventions Development Corp，1981 授权）—— Railway wheel tread profile",
        "url": "https://patents.google.com/patent/US4294482"
      }
    ]
  },
  {
    "id": "origin-fortune-cookie-chinese",
    "category": "origin",
    "belief": "签语饼（幸运饼干）是中国的传统点心",
    "truth": "签语饼在中国没有传统可循，现有最强线索指向日本，在 20 世纪初的美国加州定型。",
    "detail": "《史密森尼》杂志写道：签语饼最可能源自日本。日本研究者中町泰子在京都一座神社附近的几家老字号小作坊里，找到了仍在制作的「辻占煎饼」（tsujiura senbei），芝麻和味噌口味，比美国的更大更褐，小纸签夹在饼的「臂弯」外面；还有一幅 1878 年的日本木版画，画着有人用同样的手摇饼模烤煎饼。\n\n到了美国，故事分叉。史密森尼文章说，美国的华人和日本移民群体都声称饼是自己人发明的，1983 年旧金山一场历史复核法庭上，法官判定现代签语饼诞生于一战之前的旧金山，但没有裁定归属哪一国人。维基百科则记载，据称旧金山日本茶园的萩原真（Makoto Hagiwara）在 1900 年代初已经供应；洛杉矶的 David Jung 等人也各自声称是自己发明。这一段谁先谁后没有定论。\n\n没有争议的部分是：这种饼在中国不是传统食品。维基百科称它「不是中国起源」，1992 年美国的签语饼厂商尝试进军中国市场，因为被认为「太美式」而放弃。",
    "origin": "19 世纪的日本、20 世纪初的加州，加上二战期间日裔美国人被送入拘留营，饼的生产逐渐转到华裔企业手里，并随着美国的中餐馆普及。于是它成了「中餐的结尾」，被误认为带着东方传统。",
    "instead": "可以说它是「美式中餐」里的一道点心，渊源很可能在日本。别人问起时，说「最可能源自日本，在加州定型，谁最先做出来有争议」比一口咬定要稳妥。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Smithsonian Magazine, 2011 —— Cracking Open the History of Fortune Cookies",
        "url": "https://www.smithsonianmag.com/arts-culture/cracking-open-the-history-of-fortune-cookies-28538557/"
      },
      {
        "label": "History.com —— Fortune cookies: Chinese or Japanese?",
        "url": "https://www.history.com/articles/fortune-cookies-invented-chinese-japanese"
      },
      {
        "label": "Wikipedia —— Fortune cookie",
        "url": "https://en.wikipedia.org/wiki/Fortune_cookie"
      }
    ]
  },
  {
    "id": "origin-dst-farmers",
    "category": "origin",
    "belief": "夏令时（拨快时钟）是为了让农民多干一小时农活而发明的",
    "truth": "夏令时最早是战时为省煤省电推行的，农民恰恰是长期反对它的一方。",
    "detail": "英文维基百科写明，德意志帝国和奥匈帝国在 1916 年 4 月 30 日率先在全国实行夏令时，目的是战时节约煤炭；美国 1918 年的《标准时间法》也把它定为一战期间七个月的战时措施。同一条目称，「夏令时最初是为农民利益而实行」是美国常见的误传，农民自夏令时开始实施以来一直是反对它最强的游说群体之一，比如奶农，因为奶牛的挤奶时间不会跟着钟表走。\n\n《大众科学》转述美国国会图书馆的说法：农业作息跟着日出日落走，不是跟着钟表走；一战期间，农民是主要的反对者。美国农场局联合会的一位传播总监在《Farm Progress》上写道：农业界 1919 年带头反对继续实行，并且赢了；永久性的夏令时直到 1966 年《统一时间法》才确立。\n\n倡议这件事的人也不是农民。维基百科说，富兰克林 1784 年只是建议巴黎人早起省蜡烛，并没有提出改时钟；维基百科称，现代夏令时最早由哈德森（1895）提出，威利特（1907）也独立想到过。",
    "origin": "「为农民」的说法流传很广，Farm Progress 那篇文章自己也写道，这个误传从哪里来「不清楚」。它听上去合理：农业靠天吃饭，似乎应该多给他们一点日照。可实际作息跟着太阳走，把钟拨快对农场只有麻烦。",
    "instead": "想说清楚，就讲「战时节能起步，后来各国自行决定要不要实行」。如果是和农场主聊天，可以直接问问他们怎么看，大多数人不买账。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Daylight saving time（1916 德国、1918 美国、农民反对）",
        "url": "https://en.wikipedia.org/wiki/Daylight_saving_time"
      },
      {
        "label": "Popular Science —— 3 things you might not know about daylight saving time",
        "url": "https://www.popsci.com/science/myths-about-daylight-saving-time/"
      },
      {
        "label": "Farm Progress, 2024 —— Saving daylight didn't start with farmers",
        "url": "https://www.farmprogress.com/farm-life/saving-daylight-didn-t-start-with-farmers"
      }
    ]
  },
  {
    "id": "quote-play-it-again-sam",
    "category": "quote",
    "belief": "「再弹一遍，山姆。」（Play it again, Sam.）——《卡萨布兰卡》里鲍嘉的经典台词",
    "truth": "《卡萨布兰卡》的台词里没有「Play it again, Sam」这句话，也不是鲍嘉说的。",
    "detail": "电影里请钢琴师山姆弹琴的是英格丽·褒曼饰演的伊尔莎，她的原话是「Play it once, Sam, for old times' sake」，山姆装糊涂之后她又说：「Play it, Sam. Play As Time Goes By。」影迷整理台词的维基语录页写明：电影里有「Play it」和「Play it, Sam」，「Play it again, Sam」从未出现。\n\n美国电影频道 TCM 的文章同样写到，鲍嘉从没在《卡萨布兰卡》里说过这句话，鲍嘉主演的其他影片里也没有。\n\n这句「改写版」之所以家喻户晓，一个很可能的推手是伍迪·艾伦的舞台剧《Play It Again, Sam》，1969 年 2 月 12 日在百老汇的 Broadhurst 剧院开演，剧中主角把电影最后一场的台词当成自己的人生指南。把剧名当成电影台词，也就顺理成章了。",
    "origin": "《卡萨布兰卡》1942 年上映，之后几十年里被无数次模仿、致敬和戏仿。「again」这个词很顺口，在转述中被加了进去；1969 年的百老汇剧名又让这个版本广为人知。本站没有找到这句改写的最早出处。",
    "instead": "想引原话，就说「Play it, Sam. Play As Time Goes By」，并注明是伊尔莎说的。如果是在玩梗，用「Play it again, Sam」没有问题，只是别说它是电影原文。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikiquote —— Casablanca (film)（台词：Play it once, Sam / Play it, Sam）",
        "url": "https://en.wikiquote.org/wiki/Casablanca_(film)"
      },
      {
        "label": "TCM —— Play it again, Sam（Bogart never actually said it）",
        "url": "https://www.tcm.com/articles/90473/play-it-again-sam"
      },
      {
        "label": "Wikipedia —— Play It Again, Sam (play)（1969 年 2 月 12 日 Broadhurst 剧院开演）",
        "url": "https://en.wikipedia.org/wiki/Play_It_Again,_Sam_(play)"
      }
    ]
  },
  {
    "id": "word-shizuo-yongzhe",
    "category": "word",
    "belief": "「始作俑者」就是最先动手做某件事的人，可以用来称呼开创者",
    "truth": "「始作俑者」带着明确的贬义，专指最先开了坏头的人。",
    "detail": "《重编国语辞典修订本》的释义是：最初制作人俑来殉葬的人；后世用以比喻首创恶例的人。词典还引了《镜花缘》的例句，说的是一个让初学者弄出大毛病的坏用法，抱怨的口气很明显。\n\n出处在《孟子·梁惠王上》。孟子劝梁惠王，国君厨房里有肥肉、马厩里有肥马，百姓却面有饥色，这等于带着野兽去吃人。他随后引孔子的话：「始作俑者，其无后乎？」意思是：最先造出人形陪葬品的人，大概要断子绝孙吧。后面还给了理由：因为那东西像人，却被拿去陪葬。\n\n所以这个词的分量来自那句诅咒式的评价。夸一个人是某项好事的开创者，可以说「开创者」「奠基人」「首倡者」；「始作俑者」留给那些带了坏头的人。",
    "origin": "俑是陪葬用的人形偶像，孟子借孔子对「最先造俑」的批评，来比喻国君的失政。这句话后来凝成成语，意思固定为「首创恶例的人」。现代文章里偶尔会把它读成「最先动手的人」，字面上确实容易这样理解。",
    "instead": "说好事的开端用「开创者」「首倡者」「奠基人」；说某个坏风气、坏做法的源头，才用「始作俑者」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "教育部《重编国语辞典修订本》—— 始作俑者",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=128248"
      },
      {
        "label": "维基文库 —— 《孟子·梁惠王上》（仲尼曰：始作俑者，其无后乎）",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E6%A2%81%E6%83%A0%E7%8E%8B%E4%B8%8A"
      }
    ]
  },
  {
    "id": "ice-water-hurts-stomach",
    "category": "eat",
    "belief": "喝冰水伤胃，凉的东西下肚会把胃「冻坏」",
    "truth": "冰水会让胃和食管的动作暂时变慢一点，但目前查不到它会「伤」健康人胃的证据。",
    "detail": "小型对照实验确实测到了冷水的短期效应：11 名健康年轻男性在 5 分钟内喝下 500 毫升水，2 °C 那一组在随后 1 小时里胃收缩的频率比 60 °C 那一组低，随后的一顿饱餐也吃得少了约 19%（对比 37 °C 组）。另一项 10 人的交叉试验发现，4 °C 的液体餐之后，胃电节律的暂时性变慢更明显、持续更久（约 16 分钟，对比 37 °C 的约 12 分钟）。这些都是几十分钟内的、可恢复的生理反应，没有任何一项测到胃黏膜损伤。\n\n另一端的证据也值得说清：一项 12 名跑者在 35 °C 高温下跑 2 小时的随机交叉试验里，喝 0.4 °C 冰水、7 °C 凉水和 22 °C 常温水，肠道损伤标志物和胃肠症状没有显著差异，冰水组体温上升反而更少。有研究发现，冷水会降低食管的收缩力（健康人与非梗阻性吞咽困难者都是），失弛缓症患者则无此反应，也有医学科普提到失弛缓症患者喝冷水可能加重不适。\n\n留余地的地方：2024 年有一篇论文提出「长期喝冰水可能与胃癌有关」，作者自己把它标为「假说」，依据是日韩与中国的地区差异，没有提供新的人群数据；这类地区比较有太多混杂因素，不能当作证据。还没有系统综述或长期随访研究回答过「天天喝冰水会不会伤胃」，所以本站只能说：没有看到伤害的信号，也不能说长期影响已被证明无害。",
    "origin": "「冷则寒、寒伤脾胃」来自中医传统的寒热观念，在中文语境里世代口传，演变成「冰的东西伤胃」。它描述的往往是一种体感：冷饮下肚腹部不适、空腹喝冰水胃里一紧。这种体感有真实的生理对应（胃动力暂时变慢），但从「暂时不舒服」到「伤了胃」，目前没有研究把这一步连起来。",
    "instead": "健康人喝冰水不必担心「冻坏胃」；如果你喝冷饮就肚子不适，换成常温的就好，这很合理。已经有食管动力异常（如失弛缓症）、反复胃痛或吞咽困难的人，按医嘱，不在本条讨论范围内。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Fujihira et al., Eur J Nutr 2020;59(1):103-109 —— 不同水温对健康年轻男性胃动力与能量摄入的影响（11 人随机交叉）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30617417/"
      },
      {
        "label": "Verhagen et al., Neurogastroenterol Motil 1998;10(2):175-181 —— 餐食温度对胃电活动频率的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9614676/"
      },
      {
        "label": "Snipe & Costa, J Sci Med Sport 2018;21(8):771-776 —— 运动热应激中饮水温度对胃肠损伤与症状的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29371075/"
      },
      {
        "label": "Elvevi et al., J Neurogastroenterol Motil 2014;20(1):79-86 —— 冷水对失弛缓症与非梗阻性吞咽困难患者食管动力的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24466448/"
      },
      {
        "label": "Taghizadeh-Hesary, Oncol Ther 2024;12(4):629-646 —— 长期喝冰水是否为胃癌风险因素（作者自称「假说」）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39231856/"
      },
      {
        "label": "Healthline（经医学审核，2026 年 5 月更新）—— 喝冷水对你不好吗",
        "url": "https://www.healthline.com/health/is-drinking-cold-water-bad-for-you"
      }
    ]
  },
  {
    "id": "free-range-egg-more-nutritious",
    "category": "eat",
    "belief": "土鸡蛋（柴鸡蛋）比洋鸡蛋更有营养，蛋黄越黄越补",
    "truth": "同一品种的鸡，放养与笼养蛋的蛋白质、胆固醇接近；饲养越粗放，部分脂肪酸、类胡萝卜素和维生素 A/E 倾向略高，但差异小、取决于饲料。查不到本地土鸡种的专项比较，蛋黄颜色也说明不了营养。",
    "detail": "最直接的对照来自美国北卡罗来纳州立大学的试验：500 只同一批孵出的 Hy-Line 褐壳蛋鸡，饲养、疫苗、光照和饲料完全一样，只有「能不能上草场」不同。结果放养组鸡蛋的胆固醇与笼养组几乎相同（每 50 克蛋约 165 与 163 毫克），维生素 A、E 也没有差别；放养蛋的总脂肪和多不饱和脂肪略多，n-3 脂肪酸 0.17% 对 0.14%。加拿大新斯科舍省的一项小规模比较（一家农场对一家超市）发现，家庭农场放养蛋与超市笼养蛋的蛋白质含量没有显著差异（10.6% 对 9.7%，P=0.3），放养蛋的蛋黄胆固醇略低（每个特大号蛋黄约 253 对 263 毫克）。\n\n2024 年的英国零售鸡蛋研究（笼养、放养、有机、粗放有机四类）发现，生产强度越高，部分脂肪酸、类胡萝卜素和维生素 A、E 越低，这在一定程度上支持民间说法，不过笼养与放养之间多数指标没有显著差异，维生素 D3、B2、B9 则不受饲养方式影响；2018 年美国农业部的矿物质研究也认为，不同饲养方式下鸡蛋的矿物质差异很小，不太可能对人的营养有实质影响。蛋黄颜色可以靠饲料里的色素来源调出来：中国农科院饲料所 2026 年的试验提到，万寿菊来源的叶黄素被广泛用于增强蛋黄着色，所以颜色深浅说明不了营养多少。\n\n还要补一句安全面：同一地区内，放养蛋的重金属含量可能更高。2026 年一项覆盖中国五个城市和三个矿区的研究发现，同一地区内放养蛋的重金属含量高于商品蛋，但所有样本都符合中国国家食品安全标准；作者提醒的是污染地区的散养需要关注。这些研究多是单次取样的比较，没有系统综述，品种（如本地鸡种）、饲料和产地各不相同，所以「土鸡蛋」整体上有多少营养差别，目前没有一个可靠的统一数字。",
    "origin": "过去农村散养的鸡吃虫子、青草和杂粮，蛋黄颜色深、味道浓，和工业饲料喂出的蛋对比鲜明；加上土鸡蛋价格高、数量少，「贵的就是补的」慢慢变成了常识。蛋黄的颜色可以靠饲料里添加的色素来源（如万寿菊提取的叶黄素）调出来，所以深黄不等于营养多。",
    "instead": "买鸡蛋可以按口味、价格、动物福利和产地来选，这些都是正当理由；如果图的是「蛋白质更多」「更补」，本站看到的证据并不支持。无论哪种鸡蛋，一般做法是煮熟或炒熟、冷藏保存。这是人群层面的一般规律，不是个人医疗建议。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Anderson KE, Poult Sci 2011;90(7):1600-1608 —— 笼养与放养蛋鸡鸡蛋的脂肪酸、胆固醇、维生素 A 和 E 比较",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21673178/"
      },
      {
        "label": "English MM, PeerJ 2021;9:e11357 —— 新斯科舍省放养与常规笼养鸡蛋的化学成分",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33987025/"
      },
      {
        "label": "Chatzidimitriou et al., Food Chem 2024;454:139783 —— 英国零售鸡蛋营养质量的差异",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38795627/"
      },
      {
        "label": "Heflin et al., Poult Sci 2018;97(5):1605-1613 —— 鸡蛋矿物质含量与品系、日龄和饲养环境",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29471499/"
      },
      {
        "label": "Li et al., PeerJ 2026;14:e20896 —— 中国城市与矿区鸡蛋的重金属浓度",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41836168/"
      },
      {
        "label": "Gao et al., Poult Sci 2026;105(12):107777 —— 饲料中万寿菊叶黄素对蛋黄着色与沉积的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42767188/"
      }
    ],
    "related": [
      "brown-eggs-more-nutritious"
    ]
  },
  {
    "id": "washing-hair-often-hair-loss",
    "category": "life",
    "belief": "头发洗得太勤会脱发，一洗一大把就是洗坏了",
    "truth": "皮肤科机构没有把洗头列为掉发原因；排水口那一团毛发，多半是本来就到期要掉的头发。",
    "detail": "头发有生长、退行、休止三个阶段，休止期的头发迟早要脱落。美国皮肤病学会说，每天掉 50 到 100 根属于正常；英国 NHS 同样写着人每天可以掉 50 到 100 根头发，常常毫无察觉。洗头时手指的动作和水流会把这些已经松动的头发带下来，于是集中出现在手心和地漏里。克利夫兰诊所援引皮肤科医生的说法，洗澡时掉发是正常的常规脱落；洗得少的人，洗头那天看到的掉发反而会显得更多，因为几天积下来的脱发一次出现。\n\n真正会导致掉发增多的原因，皮肤病学会列出的是体重大幅下降、生孩子、强烈压力、高烧、手术、大病初愈和停用避孕药等，NHS 列出的是疾病、压力、癌症治疗、体重下降和缺铁，还有遗传性的男女型脱发。皮肤病学会谈到洗发相关的头发损伤时，说的是把洗发水用力揉进发丝、梳头时拉扯，并提醒过度拉扯可能导致掉发，没有把洗头次数列为原因。克利夫兰诊所则提醒：如果你已经每天洗、又掉得异常多，可以先减少洗发和护发的次数。\n\n证据的局限要说明白：本站没有找到比较不同洗头频率与脱发的随机对照试验，也没有系统综述，上面主要是机构的科普说明。一项 2026 年阿根廷的病例对照研究（115 名额头发际线后移的前额纤维化脱发患者对 112 名对照）发现每天洗头者的患病几率更低（调整后 OR 0.31），洗得少者更高；它是观察性研究、针对一种少见的特定脱发，作者也强调因果未明。所以本站只能说：没有看到「洗得勤会掉发」的信号，但也不能说洗得越勤越好。",
    "origin": "头发在手里一团团出现，视觉冲击很强，很容易归咎于刚做的那件事（洗头）。再叠加「油脂是头发的营养」「少洗头养发」的老观念，以及商家宣传的「防脱洗发水」，就把一个每天都在发生的正常脱落，读成了洗头造成的损伤。",
    "instead": "按头皮出油和个人舒适来决定洗头频率，洗发时用指腹揉头皮、让泡沫自然冲过发丝，不要用力抓扯。如果脱发突然明显增多、出现一块一块的秃斑，或持续数月不见好转，可以去看皮肤科或全科医生，找出真正原因。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国皮肤病学会（AAD）—— Do you have hair loss or hair shedding?（每天掉 50–100 根属正常；脱发增多的常见诱因）",
        "url": "https://www.aad.org/public/diseases/hair-loss/insider/shedding"
      },
      {
        "label": "美国皮肤病学会（AAD）—— How to stop damaging your hair（洗发手法与头发损伤）",
        "url": "https://www.aad.org/public/diseases/hair-loss/insider/stop-damage"
      },
      {
        "label": "英国 NHS —— Hair loss（每天掉 50–100 根；脱发的常见原因）",
        "url": "https://www.nhs.uk/conditions/hair-loss/"
      },
      {
        "label": "Cleveland Clinic —— How Much Hair Is Normal To Lose in the Shower?",
        "url": "https://health.clevelandclinic.org/how-much-hair-is-normal-to-lose-in-the-shower"
      },
      {
        "label": "Ko et al., Skin Appendage Disord 2026;12(2):142-147 —— 护发习惯与前额纤维化脱发的病例对照研究（观察性）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41409529/"
      }
    ]
  },
  {
    "id": "evening-exercise-ruins-sleep",
    "category": "move",
    "belief": "晚上运动会让人兴奋，晚上练完就睡不着觉",
    "truth": "系统综述发现，晚上运动整体上没有拖垮睡眠；但睡前一小时内的剧烈运动，以及晚间中高强度运动，可能影响入睡、总睡眠时间或睡眠的连续性。",
    "detail": "2019 年瑞士苏黎世联邦理工学院的系统综述与 meta 分析纳入 23 项研究，比较健康成年人单次晚间运动与不运动的睡眠。结果晚间运动者的快速眼动睡眠潜伏期延长约 7.7 分钟，深睡（慢波睡眠）增加约 1.3 个百分点，浅睡 1 期减少约 0.9 个百分点；作者的结论是，现有研究不支持「晚间运动不利于睡眠」的假设，反而略有相反的迹象。\n\n但作者同时指出两个前提：运动强度相对本人平时活动量越高，睡眠效率越低、夜间醒着的时间越多；剧烈运动在睡前 1 小时内结束时，入睡时间、总睡眠时间和睡眠效率可能受损。2026 年的另一项系统综述与 meta 分析（16 项随机试验）比较上午与晚间运动，发现多数睡眠指标没有明确的上午优势，但晚间运动者夜间醒着的时间略多（SMD −0.51），作者提醒存在小研究效应，且差异在强度更高时更明显，认为晚间的中高强度运动可能影响睡眠连续性。\n\n所以证据的整体图景是：时间点本身影响有限，强度和离睡觉的距离才是关键。这些试验大多数是健康成年人、实验室短期观察，对失眠患者或有睡眠障碍的人，结论不一定适用。",
    "origin": "运动会升高心率、体温和肾上腺素，所以「晚上练会兴奋得睡不着」听起来顺理成章，长期也确实写进了很多睡眠卫生建议里。真正的变量其实是剧烈程度和离睡觉多近，而这在传播中被压缩成了「晚上别运动」。",
    "instead": "想在晚上运动，多数健康成年人不必放弃，运动本身对睡眠的好处通常比挑时间更重要。更稳妥的做法是：把大强度训练安排在睡前一小时以前，睡前改做散步、拉伸等轻松活动；如果你发现晚上练完明显睡不好，就往前挪时间。有失眠或睡眠障碍的人，按医嘱。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Stutz, Eiholzer & Spengler, Sports Med 2019;49(2):269-287 —— 晚间运动对健康人睡眠影响的系统综述与 meta 分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30374942/"
      },
      {
        "label": "Souabni et al., Sleep Med Rev 2026;90:102358 —— 上午与晚间运动对睡眠影响的系统综述与随机试验 meta 分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42632303/"
      },
      {
        "label": "Pajareya et al., Sleep Breath 2025;29(5):304 —— 晚间运动对体型指标、代谢与睡眠健康影响的系统综述与 meta 分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41032147/"
      },
      {
        "label": "Sleep Foundation —— Exercise and Sleep: How Working Out Affects Sleep（2026 年 11 月更新）",
        "url": "https://www.sleepfoundation.org/physical-activity/exercise-and-sleep"
      }
    ]
  },
  {
    "id": "why-lego-brick-hollow-tubes",
    "category": "why",
    "belief": "乐高砖底下那几根空心圆柱，只是为了省塑料",
    "truth": "在 1961 年授权的乐高砖专利里，这些圆管是连接件：每根正好卡在四个凸点围成的方格中央，与凸点互相夹紧，砖才能以各种错位方式拼在一起。",
    "detail": "这项专利是美国专利 US 3,005,282《玩具积木》，发明人是丹麦的戈弗雷德·基尔克·克里斯蒂安森（Godtfred Kirk Christiansen），申请日 1958 年 7 月 28 日，1961 年 10 月 24 日授权，丹麦优先权日是 1958 年 1 月 28 日。说明书开头写明主要目的：提供改进的连接方式，把积木以任何想要的相对位置夹在一起，从而拼出种类繁多的组合。\n\n结构上，砖顶是一排凸点（专利称「主要凸起」），砖内部是空腔，腔里立着「次要凸起」，也就是那些圆管。圆管的位置有讲究：它们与四个凸点围成的正方形的中心同轴，截面刚好与这四个凸点的截面相切。说明书还说，此前已知的空心砖虽然也有内部凸起，但内部凸起与外面的凸点同轴；新设计与之不同。拼合时，一根圆管被相邻那块砖的四个凸点夹住，或者一对凸点被一根圆管与侧壁夹住。圆管上还可以开纵向的细缝，说明书说这样能增强夹紧效果。\n\n说明一下范围：这里引的是 1958 年的专利文本，量产产品的细节后来可能有改进。专利正文没有提到省料这个理由，它给出的设计理由是夹紧和拼法多样。",
    "origin": "砖底是空的，里面立着一排圆柱，看上去很像注塑件为了省料而掏空。这是一种合理推断，没有查到明确的最早说法。",
    "instead": "下次把乐高砖翻过来，看看中间那些圆管：它们是砖与砖之间的「夹子」，和上面的凸点配对工作。想知道一个小零件为什么长这样，翻专利往往比猜更快。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Christiansen / Interlego A.G., 美国专利 US 3,005,282《Toy Building Brick》 1961 —— 凸点与内部圆管的夹紧结构",
        "url": "https://patents.google.com/patent/US3005282A/en"
      }
    ]
  },
  {
    "id": "why-convex-mirror-closer-warning",
    "category": "why",
    "belief": "右侧后视镜上那行「物体比看起来更近」，只是厂家免责的套话",
    "truth": "在美国联邦机动车安全标准里，用凸面镜当副驾侧后视镜就必须刻这句话。凸面镜换来更宽的视野，代价是影像缩小，看着比实际更远，所以才要提醒。",
    "detail": "美国联邦机动车安全标准第 111 号（FMVSS 111，联邦法规 49 CFR 571.111）规定，乘用车副驾侧的外后视镜可以用等倍镜，也可以用凸面镜。凡是用凸面镜满足这一要求的，镜面下缘必须永久、不可擦除地标出「Objects in Mirror Are Closer Than They Appear」，字高在 4.8 到 6.4 毫米之间；标准还规定凸面镜的平均曲率半径要在 889 到 1,651 毫米之间。\n\n光学上的原因不神秘。凸面镜成的是正立、缩小的虚像。《Plus》杂志的科普文章提到，一面普通平面外后视镜的视野只有大约 15 到 20 度宽；做成凸面就能把更多后方景物挤进同样大小的镜子，景物自然变小，镜中的东西看上去就比实际更远；文章把失真和距离难以判断列为凸面镜的代价。物理学教材《Geometric Optics》的「The Driving Mirror」一节也写到，副驾侧镜通常是凸面镜，成的是正立、缩小的虚像，镜上刻着这行警告。\n\n这里引的是美国的联邦标准，其他国家和地区的后视镜规定各有不同，不一定要求同样的文字。",
    "origin": "这行字确实长得像各种产品上的「小心烫伤」式免责声明，所以不少人顺手这样理解。但它的内容是一条光学事实，并且在美国由标准明文要求。",
    "instead": "开车前先把副驾侧镜调好，并记住：凸面镜给的是宽视野，距离感要自己多留余量。变道前除了看镜子，再扫一眼盲区和转头确认，是更稳妥的习惯。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "U.S. eCFR, 49 CFR 571.111 (FMVSS 111) —— 副驾侧镜可用凸面镜；凸面镜须标注警告语、曲率半径范围",
        "url": "https://www.ecfr.gov/current/title-49/section-571.111"
      },
      {
        "label": "Marianne Freiberger, Plus magazine 2012 —— Watch out, it's behind you!（平面镜视野仅 15–20 度；凸面镜视野更宽但影像更小）",
        "url": "https://plus.maths.org/content/watch-out-its-behind-you"
      },
      {
        "label": "Jeremy Tatum, Geometric Optics, Physics LibreTexts —— 3.1 The Driving Mirror",
        "url": "https://phys.libretexts.org/Bookshelves/Optics/Geometric_Optics_(Tatum)/03%3A_Optical_Instruments/3.01%3A_The_Driving_Mirror"
      }
    ]
  },
  {
    "id": "film-meteorite-lands-red-hot",
    "category": "film",
    "belief": "电影里陨石砸落地面时通红滚烫，冒着烟，谁碰谁被烫伤",
    "truth": "陨石落地时通常是冷的，最多略温。穿过大气时只熔化最外面薄薄一层，热量来不及传进岩石内部，有些刚落下的陨石表面甚至结过霜。",
    "detail": "华盛顿大学圣路易斯分校的陨石学者伦迪·科罗泰夫（Randy Korotev）在他的陨石信息网站上写得很直接：陨石落地时是冷的，或者稍微有点温，但不会烫。原因有几条：陨石来自寒冷的太空；穿过大气时外表面确实熔化（亚利桑那大学月球与行星实验室的页面说外层温度可达约 1000 摄氏度），但熔化的物质不断被吹走，热量难以深入；岩石本身又是热的不良导体；陨石在离地面大约 7 英里（约 11 公里）高处就不再发光，之后穿过的空气并不热。他还提到，有些刚落下的陨石外表曾被报告结霜。\n\n国际陨石学会的网页同样提醒：陨石不会发光，摸上去也不会异常发热，并说这与电影和小说里流传的形象相反。西得克萨斯农工大学的物理学副教授克里斯托弗·贝尔德（Christopher Baird）引用陨石学教材的说法：穿越大气只需大约一分钟，而石头甚至铁的热传导要慢得多，所以大气加热不会显著影响陨石内部。\n\n需要留余地：熔壳本身可能短暂偏温，科罗泰夫记录过一例，发现者觉得内部冰凉，带熔壳的侧面略温，温度很快就消退。这里讨论的是可以捡起来的陨石；足以砸出大型撞击坑的巨大天体是另一回事，不在此列。",
    "origin": "流星划过天空时的火球画面太醒目，影视作品顺势把它延伸到落地之后：红光、浓烟、焦土。没有查到某一部电影是这个画面的源头，这是一种合理推断。",
    "instead": "看电影时可以记一句：天上燃烧的火球，落到地上的往往是一块冰凉的黑石头，外面裹着一层薄薄的、像玻璃一样发亮的黑色熔壳。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Randy L. Korotev, Washington University in St. Louis, Some Meteorite Information —— Hot rock",
        "url": "https://sites.wustl.edu/meteoritesite/items/hot-rock"
      },
      {
        "label": "The Meteoritical Society —— Meteorites（不会发光，摸上去也不会异常发热）",
        "url": "https://meteoritical.org/meteorites"
      },
      {
        "label": "Christopher S. Baird, Science Questions with Surprising Answers 2012 —— What makes meteorites so hot that you can't touch them?",
        "url": "https://wtamu.edu/~cbaird/sq/2012/12/13/what-makes-meteorites-so-hot-that-you-cant-touch-them/"
      },
      {
        "label": "University of Arizona Lunar and Planetary Laboratory —— Meteorite Physical Characteristics（熔壳的形成）",
        "url": "https://lpl.arizona.edu/outreach/meteorites/meteorite-physical-characteristics"
      }
    ],
    "related": [
      "film-asteroid-belt-dodging"
    ]
  },
  {
    "id": "film-jurassic-park-raptor-real-velociraptor",
    "category": "film",
    "belief": "《侏罗纪公园》里那种大个头、满身鳞片的迅猛龙，就是真实的迅猛龙",
    "truth": "真实的迅猛龙大约火鸡大小，前臂骨上有羽毛附着的痕迹；电影里的那种体型，更接近它的近亲恐爪龙（Deinonychus）。",
    "detail": "伦敦自然史博物馆（NHM）的资料说，真实的迅猛龙大小与一只火鸡差不多，电影里的明星更像近亲恐爪龙。美国自然历史博物馆 2007 年提供给 ScienceDaily 的材料给出的数字是：体长约 5 英尺（约 1.5 米），体重约 30 磅（约 14 公斤），不同研究的估计会有出入。\n\n羽毛方面有直接的化石证据。2007 年，特纳（Alan Turner）、马科维茨基（Peter Makovicky）和诺雷尔（Mark Norell）在《科学》杂志报告：蒙古迅猛龙（Velociraptor mongoliensis）的前臂骨上有羽茎瘤（quill knobs），这是次级飞羽附着的位置，是羽毛存在的直接证据，而它是一种不会飞的恐龙。自然史博物馆的恐龙专家苏茜·梅德门特（Susie Maidment）博士说，1993 年人们确实以为迅猛龙和恐爪龙是裸露的样子，但此后发现了大量带羽毛的恐龙，现在可以肯定它们身上覆盖着羽毛。要留一点余地：羽茎瘤直接证明的是前臂有羽毛，全身覆羽的程度是根据这一证据和有完整羽毛化石的近亲推出来的。\n\n电影的原型来自一个当年的少数派观点。科普作者达伦·诺什（Darren Naish）在《科学美国人》博客里写道，小说作者克莱顿采用了格雷戈里·保罗（Greg Paul）1988 年书中的意见，把恐爪龙归并进迅猛龙属，所以影片里的「迅猛龙」其实是稍微放大的恐爪龙。他同时指出，片中没有羽毛符合当年的主流观点。",
    "origin": "1990 年的小说和 1993 年的电影让「迅猛龙」这个名字家喻户晓，片中动物的体型取自当年的一个少数派分类意见；一身鳞片的外形则来自当时对恐龙的主流想象。此后二十多年的化石发现改写了这幅图景，但银幕形象已深入人心。",
    "instead": "下次听到「迅猛龙」，可以想象一只火鸡大小、前肢披着长羽毛的动物。电影里那种更大的猎手，对应的是恐爪龙，而且按今天的认识，它也很可能是有羽毛的。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Natural History Museum, London —— Velociraptor facts（火鸡大小，有羽毛）",
        "url": "https://www.nhm.ac.uk/discover/velociraptor-facts.html"
      },
      {
        "label": "Natural History Museum, London —— Debunking dinosaur myths and movie misconceptions",
        "url": "https://www.nhm.ac.uk/discover/debunking-dinosaur-myths-and-movie-misconceptions.html"
      },
      {
        "label": "Turner, Makovicky & Norell, Science 2007 —— Feather quill knobs in the dinosaur Velociraptor（PubMed 摘要）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17885130/"
      },
      {
        "label": "Darren Naish, Scientific American Tetrapod Zoology —— 25 Years after Jurassic Park, Part 1",
        "url": "https://www.scientificamerican.com/blog/tetrapod-zoology/25-years-after-jurassic-park-part-1/"
      },
      {
        "label": "ScienceDaily 2007 —— Velociraptor had feathers（体长与体重）",
        "url": "https://www.sciencedaily.com/releases/2007/09/070920145402.htm"
      }
    ]
  },
  {
    "id": "quote-elementary-my-dear-watson",
    "category": "quote",
    "belief": "「很简单，我亲爱的华生。」（Elementary, my dear Watson）——夏洛克·福尔摩斯",
    "truth": "在柯南·道尔写的 56 篇短篇和 4 部长篇里，福尔摩斯从没有完整地说过这句话；它是后人把原著里的两个说法拼到一起，再经报刊、小说和电影传开的。",
    "detail": "最接近的一处在《弯腰人》（1893 年 7 月刊于《海滨杂志》）里。福尔摩斯深夜来访，猜中华生当天很忙，华生惊叹「太棒了」，福尔摩斯回的只有一个词：「Elementary」，随后解释推理过程。「my dear Watson」出现在上一段他的话里，两个说法隔着一段对话，顺序也是反的。另一处常被联想的是《巴斯克维尔的猎犬》（1901 年），福尔摩斯说的是「Interesting, though elementary」。\n\n完整的一句话要晚得多才在印刷品里露面。语源查证网站 Quote Investigator 追到的最早完全吻合的用例，是 1908 年 2 月 27 日伦敦《环球报》；1909 至 1911 年间美国报纸已把它当成一句现成的俏皮话使用。伍德豪斯的小说《Psmith, Journalist》第 19 章里，主角 Psmith 嘟囔「Elementary, my dear Watson, elementary」，该书 1909 年 10 月至 1910 年 2 月在杂志上连载，1915 年出书。维基语录记载，1929 年的影片《福尔摩斯归来》——第一部福尔摩斯有声片——结尾处让福尔摩斯说了这句话，此后它与福尔摩斯的形象牢牢绑在一起。\n\n谁最先把两句话拼在一起，目前查不出来，所以这里只能说「最早能查到」的是哪一年，不能断言是某个人发明的。",
    "origin": "福尔摩斯确实常把自己的结论称为「elementary」，也常称呼华生为「my dear Watson」，读者记忆里这两个习惯很容易合成一句。20 世纪初的报刊戏仿把它写成现成句子，1915 年前后的小说、后来的电影再把它固定下来。Quote Investigator 的判断是，这句话由读者对原著的记忆演变而来，造句的人没有查到。",
    "instead": "引用时可以说「这是后人概括的福尔摩斯口头禅」。想引原著，就引《弯腰人》里那个单独的「Elementary」，并注明出处；也可以直接写「福尔摩斯式的名句」，让读者知道它出自流行文化，道尔的原文里没有。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Project Gutenberg, Arthur Conan Doyle, The Memoirs of Sherlock Holmes（含《弯腰人》全文）",
        "url": "https://gutenberg.org/cache/epub/834/pg834-images.html"
      },
      {
        "label": "Quote Investigator, 2016 —— Elementary, My Dear Watson（最早用例时间线）",
        "url": "https://quoteinvestigator.com/2016/07/14/watson/"
      },
      {
        "label": "Wikiquote —— Sherlock Holmes 条目（原著中没有完整句，伍德豪斯与 1929 年影片）",
        "url": "https://en.wikiquote.org/wiki/Sherlock_Holmes"
      },
      {
        "label": "Project Gutenberg, P. G. Wodehouse, Psmith, Journalist（第 19 章）",
        "url": "https://gutenberg.org/cache/epub/2607/pg2607-images.html"
      },
      {
        "label": "Wikipedia —— Psmith, Journalist（连载与出版时间）",
        "url": "https://en.wikipedia.org/wiki/Psmith,_Journalist"
      }
    ]
  },
  {
    "id": "quote-houston-we-have-a-problem",
    "category": "quote",
    "belief": "「休斯敦，我们有麻烦了。」（Houston, we have a problem）——阿波罗 13 号宇航员",
    "truth": "飞船上的真实通话是过去完成式的「Houston, we've had a problem here」，意思是「我们刚遇到了问题」；现在时的「we have a problem」是 1995 年电影的台词。",
    "detail": "美国国家航空航天局（NASA）的历史页面记载，阿波罗 13 号飞行约 55 小时时，氧气罐发生故障，指令舱驾驶员杰克·斯威格特（Jack Swigert）先向地面报告：「Okay, Houston, we've had a problem here。」地面通信员杰克·洛斯马（Jack Lousma）请他们重复一遍，指令长吉姆·洛弗尔（Jim Lovell）接着补充：飞船出了问题，是主 B 母线欠压（Main B Bus Undervolt）。洛弗尔在 NASA 出版的《阿波罗登月之旅》第 13 章里也把这章命名为「Houston, We've Had a Problem」。\n\n维基百科的条目指出，1995 年朗·霍华德执导的电影《阿波罗 13 号》把台词缩成了「Houston, we have a problem」；片中的洛弗尔由汤姆·汉克斯饰演。据条目转述，编剧威廉·布罗伊尔斯认为原话的过去完成式听起来不够紧张，似乎事情已经过去，现在时则让人感到危机正在发生。\n\n两种说法意思相差不大，在日常口语里怎么说都行。值得知道的只是：电影为了戏剧效果改过台词，真实通话要平静得多。",
    "origin": "电影台词比原话更短、更有冲击力，上映后广为引用，并逐渐取代了真实记录里的说法。维基百科还提到，现在时的改写在电影之前已经零星出现过，所以电影更像是把它推到了最广的受众面前。",
    "instead": "引用真实通话，可以写「Houston, we've had a problem」，中文译成「休斯敦，我们刚遇到了问题」。如果说的是电影里的那一句，就标明「电影《阿波罗 13 号》台词」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA, 2020 —— 50 Years Ago: “Houston, We’ve Had a Problem”",
        "url": "https://www.nasa.gov/history/houston-weve-had-a-problem/"
      },
      {
        "label": "NASA SP-350, James A. Lovell, Apollo Expeditions to the Moon, 第 13 章 —— Houston, We've Had a Problem",
        "url": "https://www.nasa.gov/wp-content/uploads/static/history/SP-350/ch-13-1.html"
      },
      {
        "label": "Wikipedia —— Houston, we have a problem（原话与电影台词的差别）",
        "url": "https://en.wikipedia.org/wiki/Houston,_we_have_a_problem"
      }
    ]
  },
  {
    "id": "origin-cinco-de-mayo-independence-day",
    "category": "origin",
    "belief": "5 月 5 日的 Cinco de Mayo 是墨西哥的独立日",
    "truth": "Cinco de Mayo 纪念的是 1862 年 5 月 5 日的普埃布拉战役，墨西哥军队击败了入侵的法国军队；墨西哥独立日是 9 月 16 日。",
    "detail": "据 History.com，5 月 5 日纪念的是 1862 年的普埃布拉战役：由出生在得克萨斯的伊格纳西奥·萨拉戈萨将军率领的墨西哥军队，打败了装备更好的法军。墨军人数估计在 2000 到 5000 之间，学界对数字有争议，法军约 6000 人；法军阵亡近 500 人，墨军不到 100 人。墨西哥独立日则在 9 月 16 日，纪念 1810 年米格尔·伊达尔戈发出反抗西班牙殖民统治的号召，比普埃布拉战役早了 50 多年。\n\n在墨西哥国内，这一天主要在普埃布拉州庆祝，有阅兵和战役重演，并不是全国性的法定假日，不少墨西哥人把它当作普通的一天。国家地理的文章称它在墨西哥只是零星庆祝，主要在普埃布拉和少数大城市。\n\n美国的情况大不相同。据国家地理，这个节日在 20 世纪 50 至 60 年代逐渐流行，部分得益于美国当时的睦邻政策；60 年代奇卡诺运动的参与者把它当作增强墨西哥裔自豪感的节日；到 80 年代商业推广兴起，企业瞄准日益壮大的拉美裔年轻消费群，它又成了许多人聚会的日子。",
    "origin": "这一天在美国比在墨西哥热闹得多，名字又只写着日期，而墨西哥最大的节日在外人看来自然是独立日，两件事就很容易被合并。这一点是合理推断，没有哪份资料专门考证过误传的起点。",
    "instead": "说「Cinco de Mayo 纪念 1862 年的普埃布拉战役」；说到墨西哥独立日，写 9 月 16 日。向墨西哥朋友问候时，也可以先问问他们家乡怎么过这一天，往往会得到比节日派对更有意思的答案。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "History.com —— Cinco de Mayo",
        "url": "https://www.history.com/topics/holidays/cinco-de-mayo"
      },
      {
        "label": "National Geographic —— Why Cinco de Mayo is celebrated more in the U.S. than Mexico",
        "url": "https://www.nationalgeographic.com/history/article/cinco-de-mayo-history"
      }
    ]
  },
  {
    "id": "cranberry-juice-uti",
    "category": "body",
    "belief": "得了膀胱炎，赶紧喝蔓越莓汁就能好",
    "truth": "迄今没有找到检验「蔓越莓治疗尿路感染」的随机试验；它的证据在预防，而且只限于部分人群。",
    "detail": "2023 年 12 月发表的 Cochrane 综述专门评价「蔓越莓用于治疗尿路感染」：检索到 2023 年 8 月 1 日，没有找到一项符合纳入标准的随机对照试验（7 项研究因设计不符、混合干预或没有相关结局而排除，另有 1 项进行中、状态不明）。作者的结论是，目前没有高质量证据表明它对治疗有效。这是「证据空白」，并不等于「试过了，没用」。\n\n预防是另一半故事。2023 年 11 月更新的 Cochrane 综述纳入 50 项研究、8857 名受试者。其中 26 项（6211 人）可以合并，蔓越莓制品使有症状且经培养确认的尿路感染风险降低（RR 0.70，95% 区间 0.58–0.84，中等确定性，但研究间差异较大，I² = 69%）。分人群看：反复发作尿路感染的女性 RR 0.74（0.55–0.99；8 项，1555 人），儿童 RR 0.46（0.32–0.68；5 项，504 人），因医疗操作而容易感染的人 RR 0.47（0.37–0.61；6 项，1434 人）。\n\n同一篇综述里也有没看到好处的人群：养老机构的老年人（RR 0.93，0.67–1.30；3 项，1489 人）、孕妇（RR 1.06，0.75–1.50；3 项，765 人）、因神经源性膀胱而排尿不尽的成年人（RR 0.97，0.78–1.19；3 项，464 人，低确定性）。与抗生素直接比较的 2 项研究（385 人）没有看出差别（RR 1.03，0.80–1.33）；果汁与片剂、不同剂量之间哪个更好，证据确定性很低，说不清。胃肠道不适与对照组相比可能没有差别（RR 1.33，1.00–1.77）。\n\n要留余地：这些结论针对「预防再次感染」，对象是特定人群，不能反过来推成「已经感染了喝一喝就好」。英国国民保健署（NHS）的页面也写明：蔓越莓制品可能帮助经常复发的人预防膀胱感染，但没有证据表明它能缓解症状或治疗已经开始的感染。",
    "origin": "Cochrane 综述的背景部分写到：蔓越莓含原花青素（PAC），可抑制某类大肠杆菌黏附在膀胱内壁的上皮细胞；蔓越莓制品已被广泛用于预防（和治疗）尿路感染几十年。「预防有一些证据」这半句，传着传着很容易滑成「得了就喝」。",
    "instead": "出现尿路感染症状时，别把蔓越莓汁当成治疗。NHS 列出应尽快联系医生或 111 的情形：男性、65 岁以上、15 岁以下儿童、孕妇、糖尿病患者、使用导尿管者或免疫功能低下者，发热或打寒战，下腹痛或肋骨下方背痛，尿里有血，经常复发，或症状迅速加重、48 小时内没有好转。如果是反复发作、想把蔓越莓当预防手段，可以和医生商量；它含糖可能较多，NHS 还提到孕期要先问医生，服用华法林的人应避免。",
    "stakes": "risky",
    "confidence": "limited",
    "sources": [
      {
        "label": "Jepson, Mihaljevic & Craig, Cochrane Database Syst Rev 2023;12:CD001322 —— 蔓越莓治疗尿路感染（没有找到符合条件的随机试验）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38096261/"
      },
      {
        "label": "Williams et al., Cochrane Database Syst Rev 2023;11:CD001321 —— 蔓越莓预防尿路感染（50 项研究，8857 人）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37947276/"
      },
      {
        "label": "英国国民保健署 NHS —— 尿路感染（UTI）：何时就医；蔓越莓制品",
        "url": "https://www.nhs.uk/conditions/urinary-tract-infections-utis/"
      }
    ]
  },
  {
    "id": "bed-rest-back-pain",
    "category": "move",
    "belief": "腰扭了、闪到腰，最好在床上躺几天",
    "truth": "对急性腰痛，随机试验里「建议卧床」并不比「建议保持活动」好，后者还略占优势；坐骨神经痛两者差不多。",
    "detail": "Cochrane 综述 2010 年发表（检索至 2009 年 5 月），汇总 10 项随机试验，比较「建议卧床休息」和「建议保持活动」。急性腰痛方面，2 项试验（共 401 人）显示建议保持活动在疼痛缓解（标准化均数差 0.22，95% 区间 0.02–0.41）和功能状态（0.29，0.09–0.49）上有小幅优势。坐骨神经痛方面，中等质量证据显示两种建议在疼痛（-0.03，-0.24–0.18）和功能（0.19，-0.02–0.41）上差别不大。与做运动或理疗相比，低质量证据（急性腰痛 3 项试验共 931 人；坐骨神经痛 1 项试验 250 人）也没有看出明显差别。\n\n所以准确的说法是：卧床没有显示出好处，保持活动略好一点，幅度不大。另一方面，这篇综述对急性腰痛的优势只有中等质量证据，作者自己写明「进一步研究很可能改变我们对效果估计的信心」。比较的对象是医生给的「建议」，「保持活动」指尽量照常做日常的事，没有说要硬撑着练。\n\n这些研究针对的是急性腰痛和坐骨神经痛，不能推到骨折、感染、肿瘤等原因引起的背痛。英国 NHS 的页面同样建议尽量继续日常活动、不要长时间卧床，并列出了需要立即就医的情形：双腿疼痛、刺痛、无力或麻木，生殖器或肛门周围失去感觉，大小便出现变化（如排尿困难），胸痛，严重意外之后出现的背痛；背痛同时觉得发热、发冷、浑身不适，或疼痛突然加剧、迅速加重，也要尽快联系医生。在家处理几周没有好转、影响日常事务、夜里更重、伴有不明原因的体重下降或背部出现肿块的，应约诊。",
    "origin": "一动就痛，身体本能地想躺下不动，这个反应很自然。Cochrane 综述的背景部分提到，急性腰痛是全科门诊的常见原因，「卧床」和「保持活动」哪种建议更好，长期有争论，这也是它被拿来做随机试验的原因。",
    "instead": "腰痛发作的头几天，累了躺一会儿没问题，研究提示的是别把「长时间卧床」当成治疗；能走动就照常做些日常的事，幅度以不加重疼痛为度。如果出现双腿麻木无力、会阴部发麻、大小便异常、发热不适、受过重伤，或者疼痛几周不见好、夜里加重，就属于要去看医生的情形，别在家硬扛。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Dahm, Brurberg, Jamtvedt & Hagen, Cochrane Database Syst Rev 2010;(6):CD007612 —— 急性腰痛和坐骨神经痛：建议卧床 vs 建议保持活动",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20556780/"
      },
      {
        "label": "英国国民保健署 NHS —— 背痛：保持活动、何时就医",
        "url": "https://www.nhs.uk/conditions/back-pain/"
      }
    ]
  },
  {
    "id": "multivitamin-insurance",
    "category": "eat",
    "belief": "每天一粒复合维生素，等于给健康上了一份保险",
    "truth": "对没有缺乏症的健康成年人，维生素和矿物质补充剂在预防心血管病、癌症和死亡上基本看不到益处；复合维生素本身，美国预防服务工作组评的是「证据不足，无法判断」。",
    "detail": "2022 年发表的、为美国预防服务工作组（USPSTF）做的证据综述，纳入 84 项研究（共 73.98 万人），对象是没有已知维生素或矿物质缺乏、也没有心血管病或癌症的成年人。复合维生素在 4 项随机试验（48,859 人）里与较低的任何癌症发病率相关（OR 0.93，95% 区间 0.87–0.99；证据充分的试验里绝对风险差约 -0.2% 到 -1.2%），在 2 项试验（36,052 人）里与较低的肺癌发病率相关（OR 0.75，0.58–0.95）；但作者强调这些证据有重要局限。\n\n单一补充剂的结果更明确。β-胡萝卜素（含或不含维生素 A）在 4 项试验（94,830 人）里与肺癌风险升高相关（OR 1.20，1.01–1.42），在 5 项试验（94,506 人）里与心血管死亡升高相关（OR 1.10，1.02–1.19），在肺癌高危人群中尤其值得警惕。维生素 D 与全因死亡（OR 0.96，0.91–1.02；27 项试验，117,082 人）、心血管事件和癌症都没有显著关联；维生素 E 也没有（全因死亡 OR 1.02，0.97–1.07；9 项试验，107,772 人）。有限的证据提示，一些补充剂可能带来更高的严重风险（维生素 A 与髋部骨折、维生素 E 与出血性卒中、维生素 C 和钙与肾结石）。\n\nUSPSTF 据此在同年的推荐声明里建议不要用 β-胡萝卜素或维生素 E 预防心血管病和癌症（D 级），对复合维生素则表示「证据不足以判断利弊」（I 声明）。「证据不足」和「已证明无效」是两回事：这里没有说复合维生素有害，只是没有可靠证据说明它能带来好处。\n\n要留余地：声明针对的是社区居住的非孕期成年人，看的结局是心血管病、癌症和死亡。已被诊断出缺乏某种营养素的人、孕期人群、医生因为具体情况开了补充剂的人，不在这些结论范围内。",
    "origin": "USPSTF 声明引用美国调查数据：52% 的成年人在过去 30 天用过至少一种膳食补充剂，31% 用过复合维生素矿物质；最常见的理由是增进整体健康、填补饮食里的营养缺口。炎症和氧化应激在心血管病和癌症里确实起作用，补充剂也被设想有抗炎、抗氧化的作用，于是「吃了总比不吃强」听起来很合理。",
    "instead": "想靠一粒复合维生素预防心脏病或癌症，目前找不到可靠的收益证据，也就谈不上「保险」。证据最明确的是少数几种大剂量单品：β-胡萝卜素和维生素 E 被 USPSTF 建议不要用于预防，吸烟者等肺癌高危人群尤其要避开 β-胡萝卜素。如果已经确诊缺乏、正在孕期，或者医生因病情建议补充，就按医生的方案来，上面的结论不适用于这些情形。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "O'Connor et al., JAMA 2022;327(23):2334-2347 —— 维生素和矿物质补充剂用于心血管病与癌症一级预防：为 USPSTF 做的更新证据综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35727272/"
      },
      {
        "label": "US Preventive Services Task Force, JAMA 2022;327(23):2326-2333 —— 维生素、矿物质和复合维生素补充剂预防心血管病与癌症：推荐声明",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35727271/"
      }
    ]
  },
  {
    "id": "why-tyre-grooves-water-not-dry-grip",
    "category": "why",
    "belief": "轮胎上的花纹沟槽，是为了在路面上抓得更牢",
    "truth": "沟槽的主要工作是把水从轮胎和路面之间排走。路面干燥时，没有沟槽的光面胎反而能让更多橡胶接触路面，赛车和 MotoGP 都用这种胎。",
    "detail": "摩托车赛事 MotoGP 的官方文章说，赛道上用的光面胎没有任何花纹和沟槽；干燥路面上，花纹会减少橡胶与路面的接触面积，从而减少抓地力，光面胎则让尽可能多的橡胶贴在路面上。文章还说，沟槽的「唯一用途」是把水引离接触区，防止漂水（水滑）；光面胎在湿路上很危险，因为光滑的表面没有办法排开水膜。倍耐力（Pirelli）的 F1 技术文章也写到：光面胎没有花纹，目的是让橡胶与路面有最佳接触，但它们排不走水；雨胎和半雨胎上的纹路则负责疏水。该文给出的数字是，300 公里/时下，一条半雨胎每秒能排开约 35 至 40 升水。\n\n普通家用车的情形不同，也不能照搬赛车。大陆（Continental）轮胎的页面说，花纹的首要作用是排水：新胎在时速 50 英里（约 80 公里）下每秒可排水最多约 30 升；该公司的制动测试里，花纹磨到 1.6 毫米的法定下限时，相比 8 毫米的全新花纹，制动距离多出 6.8 米，磨到 3 毫米时只多 2.2 米，并指出过了那一点之后水滑的风险会急剧上升。所以这一条的意思是：花纹的价值主要在下雨天，不是说磨光的旧胎在干路上没问题。\n\n还要留一点余地：抓地力并不只由接触面积决定，橡胶配方、胎温、路面材质都有份，这一点上面几份出处都没有展开。以上说法限于铺装路面和这些公开资料所写的范围。",
    "origin": "花纹看上去像鞋底的防滑纹，人们顺手类比，就以为沟槽越深越能咬住地面。这是一种自然的联想，我们没有查到这个说法最早出自何处。",
    "instead": "看到轮胎花纹，可以想成一套排水系统：下雨天要靠它把水挤出去，磨到接近法定下限，雨天的制动距离就明显变长。检查胎纹深度，请按车辆手册和当地规定来。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "MotoGP.com, Why Do MotoGP Bikes Use Slick Tyres? The Science Behind Racing Rubber —— 光面胎无沟槽、沟槽只用于排水",
        "url": "https://www.motogp.com/en/blog-articles/why-do-motogp-bikes-use-slick-tyres-the-science-behind-racing-rubber/1089039"
      },
      {
        "label": "Pirelli, When it's time to change from slick to wet tyres in Formula 1 —— 光面胎的接触与半雨胎的排水量",
        "url": "https://www.pirelli.com/global/en-ww/race/racingspot/formula-1/when-it-s-time-to-change-from-slick-to-wet-tyres-in-formula-1-52943/"
      },
      {
        "label": "Continental Tyres UK, Aquaplaning —— 花纹深度与排水、制动距离测试",
        "url": "https://www.continental-tyres.co.uk/b2c/tyre-knowledge/aquaplaning/"
      },
      {
        "label": "Tyresafe, Wet Traction —— 湿地抓地依赖沟槽把水排出接触区",
        "url": "https://www.tyresafe.org/tyre-testing/wet-traction/"
      }
    ]
  },
  {
    "id": "why-left-pedal-reverse-thread",
    "category": "why",
    "belief": "自行车左脚踏板是反牙的，因为踏板一直在轴上转，轴承的摩擦会把正牙的踏板带松，所以反过来拧",
    "truth": "左踏板反牙，是为了对抗「进动」。按工程师 Jobst Brandt 的解释，蹬车的下压力绕着踏板轴旋转，会把正牙的左踏板慢慢拧松；按 Sheldon Brown 的页面，轴承摩擦同样会把这样的反牙踏板拧松，所以它解释不了反牙的由来。",
    "detail": "这个解释来自美国工程师 Jobst Brandt 的文章《Left Hand Threads》，收在 Sheldon Brown 的自行车网站上，维基百科的「进动（机械）」词条也引用它。文章说，左踏板用左旋螺纹，是因为踏板轴随曲柄转动时，主要向下的蹬踏力相对踏板轴不断「转圈」，螺纹连接处在受力下会产生微小形变，足以让零件发生微动，效果像一个圆形物体在圆环内滚动，这种现象叫进动。他写道，进动的力大到连螺纹胶都挡不住，除非焊死。\n\nSheldon Brown 的踏板页面则专门点出了常见的误会：右踏板是正常螺纹，左踏板是左旋（反牙）螺纹，而按他的说法，轴承摩擦其实反过来会倾向于把这样的反牙踏板拧松；真正让踏板自己松开的，要看进动。也就是说，凭直觉把原因归给「踏板转动带来的拖拽」，方向就想反了。\n\n补充两点：Brandt 同一篇文章里说，左旋螺纹在自行车上主要用在三个地方，即左踏板、右侧中轴轴承碗和飞轮的锥形轴承件；他还说，如果采用汽车轮毂那样的锥形座，左踏板本来可以不需要左旋螺纹，而锥形的轴端和曲柄孔更主要是为了对付踏板孔的微动磨损——他认为那才是比松脱更严重的问题。这里依据的是两位自行车工程领域的专家文章，不是同行评议的论文。",
    "origin": "人们看到踏板在转，很自然地认为转动把它「甩松」或「拧松」，于是反牙显得是为了对着转向来抵消。我们没有查到这种说法最早是谁讲的，只知道 Sheldon Brown 的页面明确在纠正这个直觉。",
    "instead": "装自行车踏板时记住：右踏板按常规方向拧紧，左踏板方向相反。这个设计是工程上的对策，不是品牌随意的做法。想知道一颗螺丝为什么这样旋，先问「它受的力是什么样的」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Jobst Brandt, Left Hand Threads —— 进动让左踏板松动，故用左旋螺纹（Sheldon Brown 网站）",
        "url": "https://www.sheldonbrown.com/brandt/left.html"
      },
      {
        "label": "Sheldon Brown, Bicycle Pedals —— 轴承摩擦并非踏板自松的原因，进动才是",
        "url": "https://www.sheldonbrown.com/pedals.html"
      },
      {
        "label": "Wikipedia, Precession (mechanical) —— 踏板作为进动的实例，并引用 Brandt",
        "url": "https://en.wikipedia.org/wiki/Precession_(mechanical)"
      }
    ]
  },
  {
    "id": "film-avalanche-shout",
    "category": "film",
    "belief": "电影里，一声大喊或一声枪响，就能引发雪崩",
    "truth": "瑞士雪崩研究所 SLF 研究者的结论是：喊叫或普通的大声响产生的压力，比已知有效的触发因素低大约两个数量级，声音可以排除为触发原因。",
    "detail": "这个结论出自 Benjamin Reuter 和 Jürg Schweizer（瑞士联邦雪与雪崩研究所 SLF，达沃斯）2009 年国际雪科学研讨会（ISSW）论文《Avalanche Triggering by Sound: Myth and Truth》。摘要开头写道，「雪崩可以被噪声触发」仍是一个流行的迷思。他们把声音、低空军机造成的音爆和炸药放在一起比较；炸药产生高压和高的加速度。结论是：喊叫或大声响的压力幅度只有几帕斯卡，比已知有效的触发因素至少小两个数量级，所以声音可以排除为触发方式。\n\n瑞士登山向导杂志 Powderguide 整理这项研究时给了具体数字：响亮的尖叫约 2 帕，喷气式飞机约 20 帕；而滑雪者对雪面造成的动态压力约 200 到 1200 帕。也就是说，人踩上去的力，比你喊出来的声音大得多。同一篇文章说，计算爆破的影响范围时，一般按至少约 1500 帕来取值。\n\n留一点余地：音爆（超音速飞行）的情形有过零星试验，1972 年的一项研究里，模拟音爆的炸药在 4 次中触发了 3 次，但压力远高于 500 帕；另一些飞行试验里，20 次飞行只有 1 次出现了一些小的松雪雪崩。Powderguide 称，据其所知，没有确认的由音爆触发雪崩的案例。无论如何，人的喊叫差得很远。雪面承受的压力才是关键，滑雪者自己的重量就是常见的触发来源。",
    "origin": "影视和漫画里常用「一声喊叫引发雪崩」制造紧张气氛。我们没有逐部核查具体是哪部作品最早这样演，能确认的是，2009 年的论文把它称作仍然流行的迷思。",
    "instead": "在雪山里，真正要留意的是雪层本身的稳定性、坡度和自己的重量，大声说话并不会让雪坡塌下来。出发前看当地雪崩预报，这比压低声音有用得多。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Reuter & Schweizer (SLF), Avalanche Triggering by Sound: Myth and Truth, ISSW 2009 Proceedings pp. 330-333（Montana State University 馆藏页）",
        "url": "https://arc.lib.montana.edu/snow-science/item/252"
      },
      {
        "label": "Powderguide, World of science: avalanche discharge by sound —— 各类压力数值的对比",
        "url": "https://powderguide.com/en/magazine/bergwissen/world-of-science-avalanche-discharge-by-sound"
      }
    ]
  },
  {
    "id": "film-chloroform-handkerchief-knockout",
    "category": "film",
    "belief": "电影里，用浸了氯仿的手帕捂一下口鼻，几秒钟就能把人迷晕",
    "truth": "麻醉史上的记录与此不符：19 世纪的医生约翰·斯诺就指出，氯仿气味刺鼻、人可以屏住呼吸反抗；《大英百科全书》1911 年版写的临床诱导麻醉也要两分钟或更久。",
    "detail": "约翰·斯诺（John Snow）是英国最早系统研究乙醚和氯仿麻醉的医生。1850 年，他在《伦敦医学公报》上写文章，针对当时报上说「窃贼用氯仿迷晕受害者」的两起抢劫案提出反驳，文章后来转载于美国《Medical Examiner》（费城），可在 PubMed Central 查到。他写道：这两起案子并没有真正的证据，却被报纸大肆宣传，甚至让对被告的判决更重。他指出，氯仿的蒸气浓到足以起作用时，鼻腔和咽喉的刺激感又强又特别，没有人能吸一口气而不察觉自己吸入了异常的东西；人可以屏住呼吸，拼命反抗，而一口气能跑完 150 码，足够挣扎到引来路人围观。\n\n另一方面，临床资料也不支持「几秒钟」。《大英百科全书》1911 年版「Anaesthesia」词条写道，氯仿麻醉的诱导是缓慢的，需要两分钟或更久，而且给药时要保证空气自由混入，蒸气浓度是逐步提高的。惠康收藏馆（Wellcome Collection）2020 年的文章也说，氯仿让人失去知觉需要的时间比几秒钟长，还提到福尔摩斯小说《最后一鞠躬》里用浸氯仿的布捂住对方嘴巴的情节，被文章称为不太可信。\n\n要留意范围：我们读到的是 1850 年的评论、1911 年的百科条目和一篇科普文章，没有找到一项现代的对照实验给出「多少分钟」这类具体的数字，所以不写具体几分钟。这条不代表氯仿无害，它毒性很强，也不应被拿来尝试。",
    "origin": "斯诺 1850 年的文章已经在反驳「窃贼用氯仿迷晕受害者」的报纸传闻，惠康收藏馆的文章也谈到氯仿在侦探小说里被当作剧情道具，可见这个印象由来已久。后来的影视是否沿用，我们没有逐部核查。",
    "instead": "再看到「手帕一捂就倒」的镜头，可以当作剧情需要。现实里的麻醉要靠医生控制浓度，并监测呼吸，这也是它在手术室之外不能随便用的原因。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "John Snow, The Alleged Employment of Chloroform by Thieves, Medical Examiner (Philadelphia) 1850（转载自 London Medical Gazette）",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10309840/"
      },
      {
        "label": "Encyclopaedia Britannica 11th ed. (1911), vol. 1, 词条 Anaesthesia —— 氯仿诱导需两分钟或更久（维基文库页）",
        "url": "https://en.wikisource.org/wiki/Page:EB1911_-_Volume_01.djvu/961"
      },
      {
        "label": "David Jesudason, How chloroform shaped the murder mystery, Wellcome Collection 2020",
        "url": "https://content.www.wellcomecollection.org/stories/how-chloroform-shaped-the-murder-mystery"
      }
    ]
  },
  {
    "id": "word-junzi-yuan-paochu",
    "category": "word",
    "belief": "「君子远庖厨」：真正的君子不下厨房，做饭是女人（或下人）的事",
    "truth": "《孟子》这句话讲的是不忍心：君子见过牲畜活着的样子，就不忍看它被杀，所以离杀牲的地方远一点。教育部《重编国语辞典修订本》把它解释为「比喻君子有仁心」，没有一个字在谈谁该做饭。",
    "detail": "原文在《孟子·梁惠王上》。齐宣王看见有人牵着一头牛去宰了祭钟，牛吓得发抖，他不忍心，吩咐用羊代替。孟子听说后指出，这份不忍就是推行仁政的根子。他接着说：「君子之于禽兽也，见其生，不忍见其死；闻其声，不忍食其肉。是以君子远庖厨也。」前一句讲的是人对眼前生命的恻隐之心，后一句的「是以」把「远庖厨」接成这份恻隐的结果。\n\n教育部《重编国语辞典修订本》收了「君子远庖厨」，释义只有一句「比喻君子有仁心」，并引了上面这段《孟子》。整条里没有性别，也没有「体面人不干家务」的意思。北京日报客户端 2025 年 10 月 25 日《被曲解误用的「君子远庖厨」》一文同样指出，这句话「如今常被当作『男性不必做家务』『君子应脱离体力劳动』的理论依据」；文章把本意概括为「不忍杀生」，并引了朱熹《四书章句集注》里所录的这段《孟子》原文。\n\n还要说一句：孟子本人没有谈过「家务该谁做」，所以不能反过来说他「提倡男人下厨」。这条只能证明，拿「君子远庖厨」当挡箭牌的人，引的是一句本来讲仁心的话。",
    "origin": "这句话单独摘出来，字面上只剩「君子」「远」「庖厨」三个词，上文那头牛和那只羊都被丢掉了。后世把「庖厨」读成「做饭的地方」，把「远」读成「不屑于」，于是它变成了一句替「男人不下厨」撑腰的格言。具体从哪个年代开始这样用，本站没有查到可靠的记录，这里不下断语。",
    "instead": "引用时带上前半句「见其生，不忍见其死」，意思才完整。想说「男人不必做家务」，这句话帮不上忙。想说「君子有恻隐之心」，倒可以放心用。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《孟子·梁惠王上》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E6%A2%81%E6%83%A0%E7%8E%8B%E4%B8%8A"
      },
      {
        "label": "教育部《重编国语辞典修订本》—— 君子远庖厨",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%90%9B%E5%AD%90%E9%81%A0%E5%BA%96%E5%BB%9A"
      },
      {
        "label": "北京日报客户端，《咬文嚼字》栏目 2025-10-25 —— 被曲解误用的“君子远庖厨”",
        "url": "https://news.bjd.com.cn/2025/10/25/11369884.shtml"
      }
    ]
  },
  {
    "id": "quote-churchill-five-minute-average-voter",
    "category": "quote",
    "belief": "「反对民主最好的论据，是和普通选民聊五分钟。」——丘吉尔",
    "truth": "丘吉尔著作和演讲里查不到这句话。目前能找到的最早文字记录是 1992 年 8 月网络新闻组里的一个帖子，当时就把它算在丘吉尔头上，没有给出处；丘吉尔 1965 年就去世了。",
    "detail": "引语考据网站 Quote Investigator 2026 年 7 月的专文梳理了这句话：最早与之完全吻合的文字，是 1992 年 8 月 13 日 Michael A. Chary 在 Usenet 的 rec.arts.comics.misc 版发的帖子（用的是「talk」），帖子把它归给丘吉尔，没有给出处；1993 年 2 月又有人在另一个版发了「conversation」的版本，同样标丘吉尔。它按年代列出的印刷用例里，有 1997 年 Gary W. Tooze 的《Insights, Insults and Insanity》，同样署丘吉尔。更早的 1906 年到 1938 年之间，美国的报纸、书和期刊上有过讽刺选民无知的段子，主题相近，但那些文字都不是这句话。\n\n英文维基语录的「丘吉尔」条把它收在「误归」一节，并写明 Langworth 的《Churchill By Himself》已经推翻了这个归属；Quote Investigator 引的该书原话是「常被引用，但没有出处」。Langworth 是希尔斯代尔学院丘吉尔项目的资深研究员。他在自己网站 2015 年 4 月的文章里把这句话称作「丘吉尔根本没说过」的老套误引，并摘了丘吉尔 1944 年 10 月 31 日在下议院说的一句话，开头是：「一切对民主的颂词背后，是那个小人物……」，说明丘吉尔对普通选民的态度比这句话要复杂得多。\n\n要说明的是，这里能证明的只是「查不到出处，最早的记录离他去世近三十年」，不能证明他一辈子没有对谁这么嘀咕过。所以这条标「研究有限」。",
    "origin": "这句话的味道和「民主制度的缺点」这类老话很像，读起来像丘吉尔的风格：短、刻薄、带点英式幽默。Quote Investigator 追到的最早版本已经带着丘吉尔的名字，而且是在网络论坛上传开的，传的人没有给出处，后来者把它抄进名言集（如 1997 年那本），又一路传到 2015 年英国大选前夕的报纸上。",
    "instead": "想引用，写成「有句常见的话说……」，别署名丘吉尔。想引丘吉尔谈民主，可以引 Langworth 文中摘出的 1944 年下议院发言开头，或者查他的演讲原文再引。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2026 —— The Best Argument Against Democracy Is a Five-Minute Talk with the Average Voter",
        "url": "https://quoteinvestigator.com/2026/07/10/democracy-five/"
      },
      {
        "label": "Richard M. Langworth, 2015 —— Churchill's Average Voter",
        "url": "https://richardlangworth.com/voter"
      },
      {
        "label": "Wikiquote —— Winston Churchill（Misattributed 部分）",
        "url": "https://en.wikiquote.org/wiki/Winston_Churchill"
      }
    ]
  },
  {
    "id": "omega3-fish-oil-heart",
    "category": "body",
    "belief": "每天吃鱼油胶囊，能保护心脏、预防心脏病",
    "truth": "对一般人群，汇总大型随机试验的最新 Cochrane 综述看不出鱼油补充剂能降低全因死亡率或总的心血管事件；它另外报告了冠心病事件与冠心病死亡的小幅下降，但把这两项的证据等级定为「低」。",
    "detail": "最新的一版是 2020 年 2 月更新的 Cochrane 综述（第五版，取代了 2018 年那一版），汇总了 86 项随机对照试验、162,796 名受试者（检索到 2019 年 2 月，试验持续 12 至 88 个月，多数是胶囊补充剂）。结果显示，增加 EPA 和 DHA（鱼油里的长链 omega-3）对全因死亡率几乎没有影响（RR 0.97，95% 区间 0.93–1.01，高确定性证据），对总的心血管事件也几乎没有影响（RR 0.96，0.92–1.01，高确定性证据），对中风（RR 1.02，0.94–1.12）和心律失常（RR 0.99，0.92–1.06）同样看不出差别。另一方面，这一版报告冠心病死亡「可能略有下降」（RR 0.90，0.81–1.00）、冠心病事件也略有下降（RR 0.91，0.85–0.97）——但作者把这两项都标为低确定性证据，并算出平均要给 334 人和 167 人用药，才多一个人受益。\n\n争论并没有完全结束。2019 年发表的另一项荟萃分析纳入 13 项试验、127,477 名受试者，认为即使排除了 REDUCE-IT，海洋来源 omega-3 补充仍与心肌梗死（RR 0.92，0.86–0.99）、冠心病死亡（RR 0.92，0.86–0.98）和总心血管疾病（RR 0.97，0.94–0.99）的小幅降低有关。两边在冠心病这一块其实是靠拢的，分歧在于把话说到多满：Cochrane 把那两项的证据等级定为「低」，这篇则直接写成「能降低风险」。所以这条标为「学界有分歧」。能确定的是，效果即使存在也很小，而全因死亡率和总的心血管事件这两项，谁也没看出差别。\n\nREDUCE-IT 是常被引用的例外：8179 名已在服用他汀、甘油三酯偏高、并有心血管病或糖尿病合并其他危险因素的患者，每天服用 4 克高纯度处方药 icosapent ethyl，主要终点事件发生率为 17.2%，安慰剂组为 22.0%（HR 0.75，0.68–0.83）；同时因心房颤动或扑动住院的比例更高（3.1% 对 2.1%）。这是处方药、特定人群、大剂量，结果不能直接推给在药店买普通鱼油胶囊的健康人（该试验由药厂 Amarin 资助）。\n\n另外要区分两件事：本条说的是胶囊补充剂。英国 NHS 的建议仍是每周吃 2 份鱼、其中 1 份是富含油脂的鱼，并指出油性鱼里的长链 omega-3「可能有助于预防心脏病」。这是对整体饮食的建议，与补充剂的试验结果是两个问题——顺带一提，同一篇 Cochrane 也写明，关于「吃鱼」本身的证据很少。",
    "origin": "鱼油的名声来自早年的观察研究和一些早期试验。Cochrane 综述的背景部分写到，指南曾推荐多吃富含 omega-3 的食物、有时也推荐补充剂，但「近期的试验没有证实」。从「吃鱼的人心脏好」到「吃胶囊的人心脏好」，中间那一步后来在大型试验里没有得到支持。",
    "instead": "把「吃鱼」和「吃鱼油胶囊」分开看：一般人群的饮食建议仍包括每周吃鱼（NHS：2 份，含 1 份油性鱼）。胶囊补充剂没有可靠证据表明能明显保护心脏，花钱前可以想清楚预期。已经有心脏病、甘油三酯很高或正在服药的人，是否用处方级制剂、用多大剂量，需要由医生根据个人情况决定，这里讲的只是人群层面的结果。",
    "stakes": "wasteful",
    "confidence": "debated",
    "sources": [
      {
        "label": "Abdelhamid et al., Cochrane Database Syst Rev 2020;3:CD003177 pub5 —— 用于心血管疾病一级和二级预防的 omega-3 脂肪酸（2020 年更新版，取代 2018 年那一版）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32114706/"
      },
      {
        "label": "Hu et al., J Am Heart Assoc 2019;8(19):e013543 —— 海洋来源 omega-3 补充与心血管疾病：13 项随机对照试验的更新荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31567003/"
      },
      {
        "label": "Bhatt et al. (REDUCE-IT), N Engl J Med 2019;380(1):11-22 —— Icosapent ethyl 降低高甘油三酯血症患者的心血管风险",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30415628/"
      },
      {
        "label": "英国国民保健署 NHS —— 鱼和贝类（Fish and shellfish）",
        "url": "https://www.nhs.uk/live-well/eat-well/food-types/fish-and-shellfish-nutrition/"
      }
    ]
  },
  {
    "id": "organic-more-nutritious",
    "category": "eat",
    "belief": "有机食品比普通食品营养更丰富、更健康",
    "truth": "多项综述对「更有营养」没有一致结论，对健康结局没有查到差别；比较一致的只有农药残留检出率更低，而这并不等于已被证明对健康更有益。",
    "detail": "2012 年发表在《内科学年鉴》的系统综述汇总了 17 项人体研究和 223 项食品成分研究。其中只有 3 项人体研究看临床结局，在过敏（湿疹、喘息、致敏）和有症状的弯曲菌感染上，有机与普通饮食人群没有显著差别；成年人血清、尿液、母乳、精液中的营养与生物标志物也没有出现有临床意义的差别。作者的结论是：没有强有力的证据表明有机食品营养明显更高。多数营养素的差异估计彼此高度不一致，唯一稳定的是磷含量更高，但差异没有临床意义。\n\n另一面：同一篇综述发现，有机蔬果检出农药残留的风险更低（风险差 30%，区间 -37% 至 -23%），但超过法定最高限量的风险差异很小；有机鸡肉和猪肉里分离到耐三种以上抗生素细菌的风险也更低（风险差 33%，21% 至 45%）。作者同时承认研究数量有限、差异大，可能存在发表偏倚。\n\n有分歧的是营养本身。2014 年《英国营养学杂志》的荟萃分析（343 项已发表研究）报告，有机作物的多酚类抗氧化物更高（酚酸约高 19%，其他几类多酚约高 26%–69%），含毒性金属镉更少，农药残留检出频率约为普通作物的四分之一。该研究的资助方 Sheepdrove 信托支持有机与可持续农业研究，论文声明资助方没有影响研究，作者之一同时拥有按有机方式管理的小农场。重要的是，这些成分差异能否转化为人的健康差异，在这篇论文里没有被检验。\n\n澳大利亚维多利亚州政府的 Better Health Channel 总结得很克制：多数研究显示关键维生素和矿物质含量没有显著差异，有的有机食品硝酸盐更低、维生素 C 和部分矿物质略高；有机食品的残留「明显更低」，但并非完全没有化学物。",
    "origin": "「有机 = 自然 = 更好」这个联想很顺：没有合成农药和化肥，听上去当然更干净、更有营养。Better Health Channel 写到，人们买有机多半是担心农药、添加剂、抗生素，并相信它更健康；环保和动物福利也是常见理由。这些理由里，有的有证据支持（残留更低），有的是价值判断（环保、动物福利），而「营养更多」这一条证据最弱。",
    "instead": "把有机的几个理由拆开看：想少摄入农药残留，有证据说有机检出更少（但普通蔬果的残留多数也在法定限量以内）；在意环保和动物福利，是价值选择，不需要营养作后盾；单说「营养更高」，现有研究没有给出可靠结论，也没有人体研究显示它改善健康结局。预算有限时，买不买有机可以按自己在意的理由和价格来定。",
    "stakes": "wasteful",
    "confidence": "debated",
    "sources": [
      {
        "label": "Smith-Spangler et al., Ann Intern Med 2012;157(5):348-366 —— 有机食品比普通食品更安全或更健康吗？系统综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22944875/"
      },
      {
        "label": "Barański et al., Br J Nutr 2014;112(5):794-811 —— 有机作物抗氧化物更高、镉更低、农药残留更少：系统文献综述与荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24968103/"
      },
      {
        "label": "Better Health Channel（澳大利亚维多利亚州政府）—— 有机食品",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/organic-food"
      }
    ],
    "related": [
      "brown-eggs-more-nutritious",
      "frozen-vegetables-less-nutritious"
    ]
  },
  {
    "id": "film-knight-armour-cannot-get-up",
    "category": "film",
    "belief": "穿全副盔甲的骑士几乎动弹不得，一摔倒就爬不起来",
    "truth": "战场用的全副盔甲通常只有 20–25 千克，由活动的小甲片连成，博物馆专家说「摔倒就起不来」这一说法没有根据；穿着它确实很费力，只是人能动、能起身、能自己上马。",
    "detail": "纽约大都会艺术博物馆武器与盔甲部的 Dirk Breiding 在 2004 年的专文里，把「穿盔甲的人几乎动不了，摔倒后无法再站起来」直接列为没有根据的说法。他给出的数字是：战场用的全副盔甲通常重 20–25 千克，其中头盔 2–4 千克，比消防员带氧气装备的负重还轻，也比 19 世纪以来多数现代士兵上战场的负重轻；而且合身盔甲的重量分散在全身，不像现代装备主要挂在肩和腰上。板甲每段肢体各由一组甲片和小板构成，用活动铆钉和皮带相连，几乎不妨碍任何动作。\n\nBreiding 还写到：15 世纪法国骑士布西科（Boucicaut）据史料记载能穿着全甲只靠双手爬梯子的底面；中世纪和文艺复兴的图画里有穿全甲的人不靠梯子和吊车自己上马；用真品和精确复制品做的现代试验表明，没受过训练的人穿上合身盔甲，也能上下马、坐下或躺下再起来、奔跑，四肢活动自如。2016 年发表在《Historical Methods》上的一项研究（据《史密森尼杂志》报道，由 Daniel Jaquet 主持）让一名志愿者穿 15 世纪式样的复制盔甲，在跑步机上做三维步态分析，结果他保留了大部分关节活动范围；配套视频里他还爬梯子、跳上鞍马模拟上马。那篇报道没有提到「从地上起身」这一项。\n\n但穿盔甲并不轻松。2012 年《英国皇家学会会刊 B》的一项研究请皇家军械库（Royal Armouries）的 4 位展演人员穿平均约 35 千克的 15 世纪式复制盔甲走和跑：同样速度下，走路的代谢消耗是不穿时的 2.1–2.3 倍，跑步是 1.9 倍，作者认为这对中世纪士兵的战场表现有明显限制。这项研究只测能耗、步幅和呼吸，没有测起身。Breiding 也承认有例外：某些比武专用盔甲极重，几乎把人锁在一个姿势里，只在特定场合短时间穿戴，穿的人要靠侍从或小踏台才能上马。所以更准确的画面是：能动、能起身，但很累。",
    "origin": "Breiding 认为这类传说大多来自对真品和历史背景缺乏了解。展厅里的盔甲孤零零摆着，让人觉得又笨又硬，影视里再把骑士拍成要被人扶起来的样子，观感就固定下来。和它同源的还有「骑士得用起重机吊上马」这一说：皇家军械博物馆的伍斯南-萨维奇查到，最早的记录是 1843 年 11 月 23 日《Punch》杂志对伦敦市长就职日游行的讽刺报道（「给骑士们吊上马鞍的起重机费用」），1898 年莫兰德的漫画《历史的幽默》把画面定了型，1931 年的电影《康州美国佬》第一次把它拍出来，当笑料用；大都会那篇文章则说，1944 年奥利弗版《亨利五世》让这个画面深入人心。顺带一提，伍斯南-萨维奇在 1900 到 2006 年间九百多部「中世纪电影」里只找到六部有起重机吊骑士的场景，所以他认为起重机这一说其实没有人们讲的那么常见——盔甲本身动不了、爬不起来那一说，大都会那篇文章则明确称为「广为流传」。",
    "instead": "看到电影里的盔甲骑士像乌龟翻身一样，可以当成戏剧效果。想估计穿盔甲的实际难度，记住两个数：全副战场盔甲大约相当于一个大号登山包的重量，但分散在全身；动作本身不受阻，累是真的累。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Robert C. Woosnam-Savage（皇家军械博物馆）, Of knights and winches, cranes and hoists… The myths of how knights mounted their horses, 载 Middle Ages without borders（2021）—— 「起重机吊骑士上马」说法的来源追溯",
        "url": "https://books.openedition.org/efr/28460"
      },
      {
        "label": "Dirk H. Breiding（大都会艺术博物馆武器与盔甲部），Heilbrunn Timeline of Art History 2004 —— Arms and Armor: Common Misconceptions and Frequently Asked Questions",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "Askew GN, Formenti F, Minetti AE, Proc R Soc B 2012;279:640–644 —— Limitations imposed by wearing armour on Medieval soldiers' locomotor performance（PMC 全文）",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3248716"
      },
      {
        "label": "Smithsonian Magazine 2016 —— Study Shows Knights Were Pretty Spry in Their Suits of Armor（报道 Jaquet 等人的复制盔甲实验）",
        "url": "https://www.smithsonianmag.com/smart-news/study-shows-knights-were-pretty-spry-their-suits-armor-180959699/"
      }
    ],
    "related": [
      "film-medieval-sword-heavy-iron-bar"
    ]
  },
  {
    "id": "film-medieval-sword-heavy-iron-bar",
    "category": "film",
    "belief": "中世纪的剑又粗又笨、重得像铁棒，要用蛮力才抡得动",
    "truth": "存世的中世纪和文艺复兴单手剑平均大约 0.9–1.8 千克；即便是战争用的大剑，各家资料给的上限也只在 3–4.5 千克左右，而且剑身靠剑首配重，拿在手里很灵巧。",
    "detail": "大都会艺术博物馆的 Dirk Breiding 在 2004 年的专文里专门有一条「剑又重又粗糙」，并判定这是错的。他的数字是：单手剑平均约 2–4 磅（约 0.9–1.8 千克），14 到 16 世纪那种两手握的「战争大剑」也很少超过 10 磅（约 4.5 千克）；剑身靠剑首（配重）平衡，轻巧而精致，有的还有精美装饰。他还解释了这个印象的来源：真品传世很少，普通人几乎没拿过；而且几乎所有存世的剑都是出土品，锈蚀后看上去粗糙，就像烧毁的汽车，早已失去当年的精细。\n\n另一份汇编来自历史剑术爱好者团体 ARMA 的 J. Clements（约 2000 年代初的文章），它转引了多位研究者和博物馆的称重：华莱士收藏馆（Wallace Collection，伦敦）的图录里难得找到超过 4 磅的剑；剑史学者 Ewart Oakeshott 给出的常规尺寸剑平均 2.5–3.5 磅；Timothy Dawson 查三个博物馆藏品（含佛罗伦萨斯蒂贝特博物馆）的结论是单手剑没有超过 3.5 磅的、大剑没有超过 6 磅的；并转述皇家军械库的 Keith Ducklin 的私人通信：战斗用剑单手大约 2 磅、双手约 4.5 磅。这些是二手转述，出自爱好者团体，博物馆自己的出版物里没有直接核对；该文还点名批评过电视上「40 磅」那种说法，以及「10 磅、15 磅甚至更重」的讲法。\n\n需要留意：各来源对「大剑」上限说法不一（大都会写「很少超过 10 磅」，ARMA 汇编里更低），所以最稳妥的说法是：战斗用的剑绝大多数在 2 千克以内，大剑也远没到铁棒那种程度。表演用、仪仗用的剑和后来的重型处决剑另当别论，这里讲的是战斗用剑。",
    "origin": "Breiding 的解释是：真品稀少，大多数人没有机会上手，而出土的锈剑看着粗糙，影视和道具里又常拍成靠蛮力挥砍的样子，于是「剑很重」的印象代代相传。具体哪一部影视作品让这个画面流行，没有查到可靠记载。",
    "instead": "想象中世纪单手剑，可以对照一瓶 1.5 升的矿泉水——大多数单手剑就在这个重量上下；剑手靠的是技巧和平衡，臂力只是其中一项。对「某某剑重达几十磅」这类说法，可以先问一句：有没有称重记录和馆藏编号。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Dirk H. Breiding（大都会艺术博物馆武器与盔甲部），Heilbrunn Timeline of Art History 2004 —— Arms and Armor: Common Misconceptions and Frequently Asked Questions（第 16 条「剑又重又粗糙」）",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "J. Clements（ARMA，历史剑术爱好者团体）—— What did Historical Swords Weigh?（汇编多个博物馆与研究者的称重数据，二手转述）",
        "url": "https://thearma.org/essays/weights.htm"
      }
    ],
    "related": [
      "film-knight-armour-cannot-get-up",
      "why-sword-blood-groove-fuller"
    ]
  },
  {
    "id": "why-sword-blood-groove-fuller",
    "category": "why",
    "belief": "剑身中间那道凹槽叫「血槽」，是为了放血、好让剑从身体里拔出来",
    "truth": "那道槽的作用是减轻剑身重量而不削弱它的强度，博物馆的说法是它与放血或拔刀都无关；正式叫法是「剑槽」（fuller）。",
    "detail": "大都会艺术博物馆的 Dirk Breiding 在 2004 年的专文里谈到这个说法。他写道，欧洲、伊斯兰和亚洲的剑与部分匕首常有一道或几道沿剑身的凹槽，被误称为「血槽」；常见的说法是它能加速流血，或能破除吸附、让拔刀更容易。他的结论很直接：这类带点猎奇色彩的理论再有趣，凹槽的真正功能只是减轻剑身质量，同时不削弱剑身强度，也不降低它的弹性，所以更恰当的叫法是 groove 或 fuller。\n\n英国 Tastes of History（一个普及中世纪历史的网站）的一篇文章也给出同样看法：凹槽是一种巧妙的锻造工艺，用来减轻剑身，剑越长越能起到加强刚度的作用；文章说没有证据显示传说里的吸附真的会发生，并直接写道：刀刃既然能切进去，也就能同样切出来，有没有凹槽都一样。这是一篇科普文章，没有点名具体的实验者，所以只作为旁证。\n\n还有一个细节：有些剑的凹槽里还有镂空的小孔，也被说成是装毒药用的。Breiding 的解释同样朴素：这些孔也是为了减重，而且常排成装饰图案，多数位于靠近护手的位置，如果真要装毒，不会放在那里。",
    "origin": "「血槽」这个名字是它流传的主要原因：名字本身就像一个现成的解释。词典式的英文名 fuller 对多数人很陌生，「blood groove」更容易记；Breiding 认为这类误解的源头大多是对真品和历史背景缺乏了解。具体哪个年代、哪本书把「血槽」说法固定下来，没有查到可靠记载。",
    "instead": "下次看到刀剑上的长凹槽，可以把它想成工字钢：用更少的钢材换同样的刚度。叫它「剑槽」或 fuller，信息量比「血槽」更准确。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Dirk H. Breiding（大都会艺术博物馆武器与盔甲部），Heilbrunn Timeline of Art History 2004 —— Arms and Armor: Common Misconceptions and Frequently Asked Questions（第 17 条「血槽与毒刃」）",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "Tastes of History —— Dispelling Some Myths: Blood Grooves（科普文章，作旁证）",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-blood-grooves"
      }
    ],
    "related": [
      "film-medieval-sword-heavy-iron-bar"
    ]
  },
  {
    "id": "why-space-no-gravity-float",
    "category": "why",
    "belief": "宇航员在空间站里飘起来，是因为太空里没有重力",
    "truth": "空间站所在高度的重力仍有地面的九成左右；宇航员飘起来，是因为他们和空间站一起一直在绕着地球自由下落。",
    "detail": "NASA 的科普页面专门提到：很多人误以为太空里没有重力。该页给的数字是，在大约 250 英里（约 400 千米）高度，地球引力场是地面强度的 88.8%；NASA 的学生材料则写，国际空间站轨道高度在 200 到 250 英里之间，那里的重力大约是地面的 90%。重力仍然强到足以把空间站牢牢拴在轨道上。\n\n宇航员飘起来，是因为自由落体。NASA 说，只要物体处于自由落体或轨道运动，就会出现微重力，物体也就「失重」；空间站、宇航员和舱里的所有东西都在朝着地球下落，同时又以很快的水平速度绕着地球转，所以一直落、一直落不到地面。因为所有东西以同样的加速度下落，彼此之间没有相互挤压，也就没有「重量」的感觉。欧洲航天局（ESA）的宇航员 Tim Peake 在常见问题里也写得很直白：「我们不是在漂浮，其实是在下落」，并把「太空没有重力」称为非常常见的误解，用月球被重力拴着绕地球转来说明。\n\n术语上，NASA 的页面写道：舱内的东西看上去飘着，这种状态被叫作「零重力」（0g），而更准确的说法是「微重力」。所以描述这件事时用「失重」或「微重力」更稳妥：它们说的是人感觉不到重量，而引力本身依旧在那里。",
    "origin": "这个误解很自然：画面里的人飘着，字面上又叫「零重力」「失重」，就容易被理解成「重力为零」。NASA 自己的页面也承认「零重力」是通行的叫法，并说更准确的是微重力。具体哪一年、哪一部影片把这个说法推广开，没有查到可靠记载。",
    "instead": "说起太空时，可以用「失重」或「微重力」，意思是人感觉不到重量，引力其实还在；飘浮的感觉，就是和空间站一起下落的感觉。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA —— What Is Microgravity?（说明微重力来自自由落体，以及约 250 英里高度的引力为地面的 88.8%）",
        "url": "https://www.nasa.gov/general/what-is-microgravity/"
      },
      {
        "label": "NASA 学生材料 —— What Is Microgravity?（5–8 年级版：空间站高度 200–250 英里，重力约为地面 90%，宇航员因自由落体而飘浮）",
        "url": "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/"
      },
      {
        "label": "ESA, Tim Peake 博客 2016 —— Frequently Asked Questions（称「太空没有重力」是常见误解，宇航员其实在下落）",
        "url": "https://blogs.esa.int/tim-peake/2016/03/27/frequently-asked-questions/"
      }
    ],
    "related": [
      "film-asteroid-belt-dodging",
      "why-shuttle-tank-not-always-orange"
    ]
  },
  {
    "id": "quote-luke-i-am-your-father",
    "category": "quote",
    "belief": "「Luke, I am your father.」——达斯·维德，《星球大战5：帝国反击战》",
    "truth": "影片里维德没有喊过卢克的名字，也没说过这整句。他说的是「No. I am your father.」，开头那个 No 是在回答卢克刚刚说出口的指控。",
    "detail": "卢卡斯影业官网的「Defining Moments」专题直接写明：流行版本「Luke, I am your father」是错的，片中的台词是 “No, I am your father”（维基语录的排版把 I 标成斜体，表示重读）。上下文是这样的：维德说欧比旺从没告诉过卢克他父亲出了什么事；卢克回答说，他告诉我够多了，他说是你杀了他；维德接着说：No. I am your father。维基语录（Wikiquote）的「常被误引的话」一栏把这段对话完整列了出来，并标明流行版本不是原台词。\n\n这句台词当年保密到什么程度，卢卡斯影业那篇文章也提到了：导演柯什纳直到前期筹备进行了几个月才知道这个反转，穿维德战服的演员大卫·普劳斯被告知的只是一段占位台词，马克·哈米尔在拍这场戏前一刻才得知真相，配音的詹姆斯·厄尔·琼斯则把它留在录音棚里。\n\n这里说的是英文原片。各语言字幕和译本对这句话的处理各有不同，本条只对照英文原版台词。",
    "origin": "Film Threat 在 2020 年 4 月刊出一篇随笔，作者凭自己 9 岁时的电视记忆说，这个误引的“流行文化诞生地”是 1981 年除夕 HBO 特辑《第六届年度青年喜剧演员》里里克·奥弗顿（Rick Overton）的星战模仿段子。这是一个人的回忆，没有第二个独立来源佐证，只能当一条线索。后来的喜剧、广告和网络模仿不断重复这个简化版，它也就取代了原台词。",
    "instead": "引用时写原句：「No. I am your father.」。想表达“维德揭露身世”，可以直接这样说，不必加引号。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Lucasfilm, Defining Moments: “I Am Your Father” —— 官方页面写明正确台词与误引",
        "url": "https://www.lucasfilm.com/news/defining-moments-i-am-your-father/"
      },
      {
        "label": "Wikiquote, Misquotations —— “Luke, I am Your Father” 条目，列出完整对话",
        "url": "https://en.wikiquote.org/wiki/Misquotations"
      },
      {
        "label": "Film Threat, The Secret Origin of “Luke, I am your father.” (2020) —— 作者个人回忆中的一种来历说法",
        "url": "https://filmthreat.com/features/the-secret-origin-of-luke-i-am-your-father/"
      }
    ],
    "related": [
      "quote-beam-me-up-scotty"
    ]
  },
  {
    "id": "quote-beam-me-up-scotty",
    "category": "quote",
    "belief": "「Beam me up, Scotty!」——柯克船长，《星际迷航》",
    "truth": "在《星际迷航》原版电视剧里，柯克从没说过这整句。最接近的是剧集里的「Scotty, beam us up」、动画版里的「Beam us up, Scotty」，以及电影四里的「Scotty, beam me up」。",
    "detail": "维基百科的条目写得很明确：「Beam me up, Scotty」这句话从未在任何一集《星际迷航》电视剧或任何一部电影里原样出现过。它列出了最接近的几处：原版剧集《特里斯凯隆的赌徒》和《野蛮的帷幕》（The Savage Curtain）里柯克说「Scotty, beam us up」；《天堂的这一边》里是「Beam me up」；《云端居民》里是「Mr. Scott, beam us up」；动画版《海妖信号》和《无限的瓦肯人》里则是「Beam us up, Scotty」；电影《星际迷航4》里是「Scotty, beam me up」。\n\n维基语录（Wikiquote）的说法与此一致：原版剧集里有「Energize」「Beam me aboard」「Two to beam up」等多种说法，但完整的「Beam me up, Scotty」从未出现。威廉·夏特纳曾在其非正史小说《Ashes of Eden》的有声版里说过完整的一句，但那不属于剧集或电影。扮演斯科特的詹姆斯·杜汉（James Doohan）后来用这句话做了自己 1996 年自传的书名。\n\n需要说明：这个结论依赖对全部剧集和电影台词的整理，两个来源口径一致，我们没有找到相反的记录；但“从来没说过”这类结论在原则上只能说目前没人找到。",
    "origin": "这句话是几句相近台词压缩成的顺口版本，后来又被扩写成保险杠贴纸和T恤上的「Beam me up, Scotty, there's no intelligent life down here!」，这些都不是剧中台词。维基百科引用的较早印刷用例出现在 1970 年代中期英国皇家航空学会的期刊上，距剧集首播约十年，但没有人能确定它是最早的出处。",
    "instead": "想引用就用剧里真有的版本，比如「Scotty, beam us up」。如果只是借这句话开玩笑，可以放心用，只要不把它说成是柯克的原台词。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia, Beam me up, Scotty —— 从未原样出现；列出最接近的各集与电影",
        "url": "https://en.wikipedia.org/wiki/Beam_me_up,_Scotty"
      },
      {
        "label": "Wikiquote, Misquotations —— “Beam me up, Scotty” 条目",
        "url": "https://en.wikiquote.org/wiki/Misquotations"
      }
    ],
    "related": [
      "quote-luke-i-am-your-father"
    ]
  },
  {
    "id": "origin-pizza-margherita-queen",
    "category": "origin",
    "belief": "玛格丽特比萨是 1889 年那不勒斯的比萨师傅为玛格丽特王后发明的，红白绿三色象征意大利国旗，名字也是献给她的",
    "truth": "这个故事缺少同时代的记录，那封据说来自王室的感谢信也有疑点；番茄加马苏里拉的比萨在 19 世纪中叶的文献里就有了，“Margherita”这个名字被大力推广要到 20 世纪 30 至 40 年代。",
    "detail": "《国家地理》历史频道的文章先把传说讲了一遍：1889 年，翁贝托国王和玛格丽特王后在那不勒斯，主厨拉斐尔·埃斯波西托（Raffaele Esposito）进宫做了三种比萨，其中番茄、马苏里拉和罗勒的红白绿那一款最受王后喜爱，他便以她命名；他店里至今陈列着据说是宫廷总管卡米洛·加利（Camillo Galli）写的感谢信。\n\n同一篇文章列出了质疑：19 世纪中叶，艾马努埃莱·罗科（Emanuele Rocco）在文字里已经写到加了罗勒、马苏里拉和番茄的比萨（《国家地理》写作 1853 年，维基百科写作 1849 年，两处年份不一，这里只说 19 世纪中叶）。官方的《意大利王国公报》（Gazette of the Kingdom of Italy）报道王室动态，却没有这次拜访和这封信；也没有找到任何同时代的当地记录。加利留下的笔迹样本与信上的签名不符，收信人写成“Raffaele Esposito Brandi”，而埃斯波西托妻子娘家姓布兰迪，她的两个侄子 1932 年接手这家店，有一种推测认为信是后来为招揽生意伪造的。另外，1880 年《Il Bersagliere》报上已有一个类似的“王后夸赞比萨师傅”的故事。\n\n不过也有可以确认的部分：1889 年王室确实在那不勒斯，埃斯波西托在 1889 年的六年前就把店名改成了“意大利王后比萨店”。维基百科提到，后来的研究认为故事和 Margherita 这个名字是在 1930 至 1940 年代才被推广开的，但没有给出更具体的年份。所以结论只能是：故事很可能是后来的营销传说，但王后到底有没有吃过这款比萨，没有人能证明。",
    "origin": "最早把这个故事写成文字的时间，我们没有查到。能确认的线索有三条：1880 年《Il Bersagliere》报上已有类似的“王后夸赞比萨师傅”故事；埃斯波西托在 1889 年之前六年就把店名改成“意大利王后比萨店”；后来的研究认为故事和 Margherita 这个名字在 20 世纪 30 至 40 年代才被推广开。",
    "instead": "可以说“据传是为玛格丽特王后做的”，别把它说成已证实的历史。这款比萨的红白绿配色、番茄加马苏里拉的组合，本身倒是在那之前就存在了。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "National Geographic, Pizza Margherita may be fit for a queen, but was it really named after one? —— 传说与质疑：公报、笔迹、信的收件人、早期文献",
        "url": "https://www.nationalgeographic.com/history/history-magazine/article/pizza-margherita-may-be-fit-for-a-queen-but-was-it-named-after-one"
      },
      {
        "label": "Wikipedia, Pizza Margherita —— 传说、更早的番茄与马苏里拉比萨、故事与名字的推广年代",
        "url": "https://en.wikipedia.org/wiki/Pizza_Margherita"
      }
    ],
    "related": [
      "origin-tomato-courthouse-johnson"
    ]
  },
  {
    "id": "sea-salt-healthier-than-table-salt",
    "category": "eat",
    "belief": "海盐、岩盐、喜马拉雅粉盐含矿物质，比普通食盐更健康",
    "truth": "它们的主要成分都是氯化钠，微量矿物质的量太小，改变不了钠摄入过多这件事。",
    "detail": "维多利亚州政府的 Better Health Channel 在盐的专页里专门提到：有人认为海盐比普通食盐更健康，但两者都由氯化钠构成。澳大利亚的 Healthdirect 也写道，有些品牌的盐宣称含额外矿物质，但这些矿物质可能只有极少量，日常饮食里的其他食物就足以提供。哈佛公共卫生学院的营养专页同样说，海盐主要成分是氯化钠，视产地不同，偶尔含少量钾、锌、铁。\n\n一项意大利研究用质谱仪分析了 10 种市售特色盐（含大西洋灰盐、盖朗德盐、喜马拉雅粉盐等），发现各种盐的微量元素含量随品种和产地差别很大；摘要同时提到，这 10 个样品的铅含量都超过了该研究采用的最高限值，作者建议对特色盐的矿物成分做更多监测。摘要没有给出按一餐用量折算的摄入量，所以这一点只能说明「未精制」不等于「更干净」，至于日常用量下有无风险，无从判断。\n\n还有一个容易被忽略的细节：哈佛的表格显示，每茶匙的钠含量会因颗粒粗细而不同（细海盐约 2,120 毫克，粗海盐约 1,560 毫克，细碘盐约 2,300 毫克）。这是颗粒大小造成的体积差异，同样重量的氯化钠含钠量一样。需要提醒的是：目前没有对比不同种类盐的健康结局试验，以上结论来自成分分析和卫生机构的综合意见。",
    "origin": "海盐和岩盐常被描述为「天然、未精制、含几十种矿物质」，与「精制、化学」的普通食盐对照，很符合人们对加工食品的警惕。包装上的矿物质清单和粉红色的外观，又加强了这种印象。澳大利亚和维多利亚州的卫生机构专门在网页里回应这个说法，说明它相当普遍。",
    "instead": "买哪种盐看口味和口感：粗盐撒在成品上颗粒感明显，细盐更适合烹调。减少的重点是总的钠摄入量，包括加工食品里的隐形盐。有高血压等情况的人，请听医生和营养师的建议。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "Better Health Channel (Victoria, Australia) —— Salt",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/salt"
      },
      {
        "label": "Healthdirect Australia —— Salt (last reviewed October 2025)",
        "url": "https://www.healthdirect.gov.au/salt"
      },
      {
        "label": "Harvard T.H. Chan School of Public Health, The Nutrition Source —— Salt and Sodium",
        "url": "https://nutritionsource.hsph.harvard.edu/salt-and-sodium/"
      },
      {
        "label": "Di Salvo et al., Toxics 2023 —— Gourmet Table Salts: The Mineral Composition Showdown",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37624210/"
      }
    ]
  },
  {
    "id": "coconut-oil-superfood",
    "category": "eat",
    "belief": "椰子油是「超级食物」，比其他食用油都更健康",
    "truth": "和橄榄油、菜籽油等非热带植物油相比，试验里椰子油会让 LDL 胆固醇更高；「超级食物」的说法目前没有可靠的试验支持。",
    "detail": "哈佛营养专页引用的一项调查显示，72% 的美国人认为椰子油「健康」，只有 37% 的营养专家同意。椰子油约 80–90% 是饱和脂肪，澳大利亚心脏基金会（Heart Foundation）2025 年 5 月的专文写道：椰子油含约 90% 饱和脂肪，虽然其中某些饱和脂肪的表现不同，它仍然会升高 LDL 胆固醇，因此建议改用富含不饱和脂肪的油。\n\n试验层面的证据要分开看。Neelakantan 等人 2020 年发表在《Circulation》的系统综述纳入 16 项临床试验（检索到 2019 年 6 月），与非热带植物油相比，椰子油使 LDL 胆固醇升高 10.47 mg/dL（95% CI 3.01–17.94，I² = 84%），HDL 胆固醇升高 4.00 mg/dL（2.26–5.73），对血糖、炎症和体脂指标没有显著影响。\n\n结论并非完全一边倒。Duarte 等人 2022 年的综述（7 项随机试验，515 人，检索到 2022 年 4 月，对照物种类不一）发现椰子油对 LDL 没有显著改变（−1.67 mg/dL，95% CI −6.93 至 3.59），体重也没有明显变化（−0.24 kg，95% CI −0.83 至 0.34），只有 HDL 小幅上升（3.28 mg/dL），但作者评估这批证据偏倚风险高、确定性极低。2025 年底一篇针对初榨椰子油的综述（14 项随机试验，1,049 人）发现甘油三酯下降 12.12 mg/dL（95% CI −23.14 至 −1.09），HDL 上升 7.91 mg/dL（4.41–11.40），其他血脂指标没有显著变化，作者称需要更大、更长的试验。这些综述汇总的是血脂、体重等风险指标，没有涉及心脏病发作或中风等结局。至于把饱和脂肪换成不饱和脂肪这件事本身，美国心脏协会 2017 年的主席声明给出的结论是：随机试验里用多不饱和植物油替换饱和脂肪，心血管疾病下降约 30%。所以更稳妥的说法是：证据有分歧，但没有哪项研究支持「超级食物」。",
    "origin": "许多关于椰子油的好处，源自一种专门制成的中链甘油三酯（MCT）油的研究；哈佛指出，普通椰子油的主要成分月桂酸并不属于 MCT，代谢方式更接近其他长链脂肪酸，所以那些结果不能直接套用。此外，一些传统饮食以整颗椰子（果肉、椰浆）为主，同时还有大量鱼、蔬果，心血管疾病率低可能有许多别的原因。名人推荐和生酮、原始人饮食的流行把这个说法放大了。",
    "instead": "椰子油的风味独特，做咖喱、甜点时用一点没有问题。如果想把它当作日常主力用油，现有的综述和澳大利亚心脏基金会的建议都指向橄榄油、菜籽油等富含不饱和脂肪的油。有血脂问题的人请遵医嘱。",
    "stakes": "wasteful",
    "confidence": "debated",
    "sources": [
      {
        "label": "Neelakantan, Seah & van Dam, Circulation 2020 —— The Effect of Coconut Oil Consumption on Cardiovascular Risk Factors: A Systematic Review and Meta-Analysis of Clinical Trials",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31928080/"
      },
      {
        "label": "Duarte et al., Lipids in Health and Disease 2022 —— The effects of coconut oil on the cardiometabolic profile: a systematic review and meta-analysis of randomized clinical trials",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36045407/"
      },
      {
        "label": "Zhang et al., Diabetology & Metabolic Syndrome 2025 —— The effect of virgin coconut oil on cardiovascular disease risk factors: a systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41444640/"
      },
      {
        "label": "Heart Foundation (Australia), 2025 —— Sorting fact from fiction: seed oils and coconut oil",
        "url": "https://www.heartfoundation.org.au/blog/seed-oils-coconut-oil"
      },
      {
        "label": "Harvard T.H. Chan School of Public Health, The Nutrition Source —— Coconut Oil",
        "url": "https://nutritionsource.hsph.harvard.edu/food-features/coconut-oil"
      },
      {
        "label": "Sacks et al., Circulation 2017 —— Dietary Fats and Cardiovascular Disease: A Presidential Advisory From the American Heart Association",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28620111/"
      }
    ]
  },
  {
    "id": "brown-eggs-more-nutritious",
    "category": "eat",
    "belief": "红皮（棕壳）鸡蛋比白皮鸡蛋更有营养",
    "truth": "蛋壳颜色由母鸡的品种决定，营养上的差别很小，方向也不一致，没有哪一种更胜一筹。",
    "detail": "英国 RSPCA Assured（一个农场动物福利认证机构）的科普文章把「棕壳蛋更健康吗」称为最常见的鸡蛋误区之一，并写道：蛋壳颜色对营养价值没有影响，所有鸡蛋的蛋白质、维生素、矿物质、脂肪和热量都相近；决定蛋色的主要是母鸡品种的遗传。\n\n美国北卡罗来纳州立大学的 Anderson 2013 年在《Poultry Science》发表的对照研究，比较了 4 个商业品系（两个棕壳、两个白壳）的笼养鸡蛋，每个样本由 12 个蛋混合后测定。结果有差别，但很小，方向也不一：白壳蛋的总脂肪高 0.70%，维生素 A 更高；棕壳蛋的维生素 E 更高；同样是棕壳或白壳，不同品系之间也有差别。作者的结论是，品系和换羽等因素会影响鸡蛋的营养成分。这提示差别与品种有关，壳色本身并不能预测营养。\n\n需要留余地的是：这只是单项研究加上机构的科普意见，没有找到针对「壳色与营养」的系统综述；也不能由此推论所有品种的鸡蛋营养都一样。",
    "origin": "棕壳蛋颜色更深，看起来更「天然」、更「土」，容易被联想成更有营养。RSPCA Assured 指出，壳色只是反映母鸡的品种；近年一些生产者还因为白壳品种更高效、耗料更少而改养白壳鸡，所以超市里两种颜色并存。把颜色当成品质的信号，是这个误解延续的常见路径。",
    "instead": "挑鸡蛋时看新鲜程度、保存条件和产地信息，比看壳色可靠。想买贵一点的蛋，也可以先查查标签上的饲养方式。壳色选哪一种，按个人喜好和价格即可。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "RSPCA Assured —— Why are eggs different colours?",
        "url": "https://www.rspcaassured.org.uk/blog/eggs-different-colours"
      },
      {
        "label": "Anderson, Poultry Science 2013 —— Comparison of fatty acid, cholesterol, vitamin A and E composition, and trans fats in eggs from brown and white egg strains that were molted or nonmolted",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24235237/"
      }
    ],
    "related": [
      "free-range-egg-more-nutritious",
      "organic-more-nutritious",
      "frozen-vegetables-less-nutritious"
    ]
  },
  {
    "id": "film-asteroid-belt-dodging",
    "category": "film",
    "belief": "科幻电影里的小行星带密密麻麻全是石块，飞船只能左躲右闪才能穿过去",
    "truth": "NASA 的说法是小行星带大部分是空的：直径 1 英里以上的小行星，平均间距约 190 万英里（约 306 万公里）；已有多艘探测器穿过它，没有一艘撞上过小行星。",
    "detail": "NASA 黎明号（Dawn）任务的常见问答里，有一条专门回答「小行星之间平均相距多远」。答案是：直径 1 英里或更大的小行星，平均间距约 190 万英里，小行星带大部分是空的，小行星基本上各自孤立地绕太阳运行，彼此相遇很少见。同一页还提到，科幻作品里的小行星带常被画成大小不一的巨石，但实际间距要大得多。\n\nNASA 太阳系基础教材的第一章列出了穿越主小行星带的探测器：先驱者 10 号和 11 号、旅行者 1 号和 2 号、尤利西斯、伽利略（穿过两次）、卡西尼、新视野号和朱诺。页面还写道，这些探测器没有一艘因为撞上小行星而「发现」了小行星。\n\n190 万英里是针对 1 英里以上天体的平均间距估算，实际分布并不均匀。这里要纠正的是电影里那种「每秒钟都有石头擦着舷窗飞过」的画面。小行星带里确实有大量天体，只是空间太大了。",
    "origin": "NASA 黎明号问答指出，小行星带在科幻作品里常被描绘成一片大小不等的巨石。银幕上要有惊险的飞行追逐，就得把石头挤到眼前；这类画面看多了，人们自然以为真实的小行星带就是那样。",
    "instead": "看到电影里的飞船在小行星阵里穿梭，可以当成为了戏剧效果而压缩的空间。想想真实尺度：相邻两块 1 英里以上的石头平均隔着约 190 万英里，探测器穿过小行星带，更像在空旷的太空里赶路。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA Science, Dawn FAQ —— What is the average distance between individual asteroids?（2010 年问答，页面 2024 年更新）",
        "url": "https://science.nasa.gov/mission/dawn/faq/"
      },
      {
        "label": "NASA Science, Basics of Space Flight, Chapter 1: The Solar System —— 穿越主小行星带的探测器名单",
        "url": "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-3/"
      }
    ],
    "related": [
      "why-space-no-gravity-float",
      "film-space-sound",
      "film-meteorite-lands-red-hot",
      "why-shuttle-tank-not-always-orange"
    ]
  },
  {
    "id": "film-eagle-scream-red-tailed-hawk",
    "category": "film",
    "belief": "白头海雕在空中会发出电影里那样高亢嘹亮的尖啸",
    "truth": "影视里配给白头海雕的那声尖啸，通常是红尾鵟的叫声。白头海雕自己的声音更高、更轻，听起来像一串短促的轻笑。",
    "detail": "美国国家奥杜邦学会（Audubon）的专栏作者 Nicholas Lund 在 2016 年写道：几乎每次银幕上出现白头海雕，配的都是红尾鵟那声令人心头一紧的尖叫，而白头海雕自己的叫声有点像憨憨的轻笑。\n\n美国密苏里州自然保护厅（MDC）2022 年的一篇科普也说：白头海雕的声音更轻、更高，所以好莱坞的剪辑师倾向于选红尾鵟更有力的叫声。结果是很多人对白头海雕到底怎么叫形成了错误印象。\n\n这并不意味着影视音效有什么恶意：它是一种常见的创作处理，只是观众容易当真。两家机构都没有给出是哪一部影片最先这样配音的。",
    "origin": "据 MDC 的说法，是剪辑师觉得红尾鵟的叫声比真正的海雕更有气势，于是在画面里用它顶替；Audubon 则说这几乎成了银幕上的惯例。至于最早是哪一部作品开始这样配，目前没有查到可靠记载。",
    "instead": "下次看到雄鹰盘旋配尖啸，可以想到那多半是红尾鵟的声音。想听白头海雕的真声，可以看保护机构公布的野外录音，比如 MDC 那篇文章里附的录音。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Nicholas Lund, Audubon, 2016-12-29 —— Birdist Rule #50: Learn to Live with Bird Errors in TV and Movies",
        "url": "https://audubon.org/news/birdist-rule-50-learn-live-bird-errors-tv-and-movies"
      },
      {
        "label": "Peg Craft, Missouri Department of Conservation, 2022-02-07 —— Hollywood's Voice of Choice",
        "url": "https://mdc.mo.gov/blogs/discover-nature-notes/hollywoods-voice-choice-0"
      }
    ]
  },
  {
    "id": "why-airplane-wing-curved-top-equal-transit",
    "category": "why",
    "belief": "机翼上面鼓、下面平，空气要和下面的气流同时到达后缘，所以上面走得更远、跑得更快，飞机就被托起来了",
    "truth": "NASA 把这套「等时间到达」说法列为流传最广的错误解释之一：上下表面一样长的机翼同样产生大量升力，倒着飞也能飞；升力来自机翼把空气向下偏转。",
    "detail": "这个说法常被写进教科书和科普文：机翼上表面比下表面长，两股气流必须在后缘同时会合，所以上面的空气更快，压强更低。NASA 格伦研究中心的《航空入门指南》逐条指出它的问题：莱特兄弟用的翼型是薄的弯曲板，上下表面的距离完全相同，却能产生大量升力，所以「等时间」理论必然是错的；对称翼型同样产生大量升力，上表面与下表面一样长；这个理论也解释不了飞机为什么能倒飞；它预测的升力远小于实际观测到的升力。NASA 还写明，这是最广为流传的错误解释之一。\n\nNASA 给出的正面说法是牛顿第三定律：流过机翼的空气被机翼的形状和运动向下偏转，这是牛顿第三定律里的作用与反作用：机翼把空气往下推，空气把机翼往上托。\n\n需要说清楚的是，被否定的只是「上下必须同时到达」这一条推理。机翼的形状和运动当然起作用，NASA 的页面本身就说空气是被机翼的形状和运动偏转的。",
    "origin": "NASA 格伦的页面把它称为「较长路径」理论或「等时间」理论，并说它是流传最广的错误解释之一。这一说法为何如此流行，页面没有交代；它最早出现在哪本书，目前也没有可靠记载。",
    "instead": "想解释机翼为什么能托起飞机，可以说：机翼把迎面而来的空气向下推开，空气给机翼一个向上的反作用力。遇到「上面更长所以更快」的说法，可以想想莱特兄弟的薄弯板翼，上下一样长，一样能飞。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA Glenn, Beginner's Guide to Aeronautics —— Lift（含莱特兄弟翼型与「equal transit 必然错误」）",
        "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-3"
      },
      {
        "label": "NASA Beginner's Guide to Aeronautics —— Equal Transit Theory Interactive",
        "url": "https://www.nasa.gov/aeronautics/aeronautics-stem/bga/equal-transit-theory-interactive/"
      },
      {
        "label": "NASA Beginner's Guide to Aeronautics —— Application of Newton's Third Law: Action and Reaction",
        "url": "https://www.nasa.gov/aeronautics/aeronautics-stem/bga/application-of-newtons-third-law/"
      }
    ],
    "related": [
      "why-comet-round-windows"
    ]
  },
  {
    "id": "why-shuttle-tank-not-always-orange",
    "category": "why",
    "belief": "航天飞机侧面那个巨大的橙色外储箱，从第一次发射起就一直是那个橙色",
    "truth": "头两次发射它是白的。那两次储箱刷了白漆挡紫外线；从第三次起不再刷漆，露出喷涂隔热泡沫本来的颜色，还省下约 600 磅重量。",
    "detail": "NASA 喷气推进实验室（JPL）的一份教学材料是这样开头的：大多数人认识的外储箱，就是航天飞机旁边那个巨大的橙色结构——「但储箱并不是一直都是橙色的」。最初几次任务，工程师担心太阳紫外线会损伤隔热泡沫，所以把储箱刷成白色；白色乳胶漆要盖住那么大一片面积，光是漆就给本已很重的储箱加了 600 磅。\n\nNASA 2023 年的历史文章把时间点写得很清楚：第一个外储箱随 1981 年 4 月 12 日的首飞升空，头两次发射工人都把它刷成白色，用来在航天飞机可能要在发射台上停好几个月的情况下挡住紫外线；后来管理层认为，随着处理速度加快，储箱不再需要白色涂层。从 STS-3（ET-4）起，工人不再刷白漆，储箱露出的是喷涂隔热泡沫的橙色——那是第一个橙色的储箱。JPL 那份材料补充说，工程师发现阳光只是让泡沫从原本的浅黄褐色变成人们熟悉的深橙色，并不会伤到结构，于是停用白漆，省下的 600 磅让后续任务可以多带同等重量的科学实验。\n\n所以「一直是橙的」这个印象并不奇怪：按 JPL 给出的数字，一共有 135 个外储箱真正飞上过天，白色的只占最前面两个。这里只讲颜色这一件事，后来泡沫脱落之类的问题不在其内。",
    "origin": "航天飞机飞了三十年，留下的照片、模型和纪念品几乎清一色是橙色储箱那个造型——按 JPL 的数字，135 次飞行里只有最前面两次是白的，而且都在 1981 年。见得多的那一版自然就成了「本来的样子」，前两次的白色反倒成了冷知识。",
    "instead": "下次看航天飞机的老照片，可以留意储箱的颜色：白色的只有 1981 年的 STS-1 和 STS-2 两次，之后全是橙的。那个橙色是隔热泡沫本身的颜色，晒过太阳之后变深；不刷漆既省了 600 磅，也让后面的任务多带了这么多实验上天。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA History, 2023-08-16 —— 50 Years Ago: NASA Selects Contractor for Space Shuttle External Tank",
        "url": "https://www.nasa.gov/history/50-years-ago-nasa-selects-contractor-for-space-shuttle-external-tank/"
      },
      {
        "label": "NASA JPL Education, 2025 更新 —— Street Math, Space Shuttle Style",
        "url": "https://www.jpl.nasa.gov/edu/resources/lesson-plan/street-math-space-shuttle-style/"
      }
    ],
    "related": [
      "why-space-no-gravity-float",
      "film-asteroid-belt-dodging",
      "why-black-box-orange"
    ]
  },
  {
    "id": "origin-nobel-no-math-prize-affair",
    "category": "origin",
    "belief": "诺贝尔没设数学奖，是因为他的妻子和数学家有了私情",
    "truth": "这个桃色故事找不到任何证据，诺贝尔一生未婚；遗嘱没有解释为什么没设数学奖，较可信的推测是他不看重数学的实用价值。",
    "detail": "故事有好几个版本：诺贝尔的妻子、情人或被拒绝的求婚对象，和瑞典数学家米塔-列夫勒（Gösta Mittag-Leffler）有了私情，诺贝尔一怒之下不给数学设奖；有的版本把女主角换成女数学家柯瓦列夫斯卡娅（Sofia Kovalevskaya）。滑铁卢大学的数学常见问题集把这类说法称为「最常见而且没有根据的理由」，并写明：没有历史证据支持这个故事，因为诺贝尔从未结婚；他确实有过一位维也纳的情人，名叫索菲·赫斯（Sophie Hess）。英文维基的「诺贝尔奖争议」条目同样写道，配偶出轨的说法已被驳斥，「诺贝尔从未结婚」。\n\n那为什么没有数学奖？遗嘱没有说明理由，能找到的只是推测。滑铁卢大学的常见问题集提出两点：诺贝尔不太在意数学，而且当时数学被看作不能直接造福人类的学问（遗嘱要求奖励「对人类贡献最大」的成就）；另外，瑞典国王奥斯卡二世此前已设立过面向数学家的奖，维基的条目也把这一点列为原因之一。德国的 Spektrum 科学博客还提到，诺贝尔和米塔-列夫勒彼此并不投缘，在柯瓦列夫斯卡娅教授职位的争执中有过不愉快，所以个人恩怨也是被人讨论的因素之一，但这仍属推测。\n\n数学界后来有了自己的最高荣誉：菲尔兹奖和 2003 年起颁发的阿贝尔奖。",
    "origin": "这个故事流传出妻子、情人、求婚被拒、女数学家等多个版本，Spektrum 的博客说法国版把矛头指向「诺贝尔的妻子」。到底是谁最先编出来的，目前没有可靠记录。",
    "instead": "可以说：「诺贝尔遗嘱没有解释为什么没设数学奖，流行的桃色传闻找不到证据，他本人也从未结婚；常见的推测是他不看重数学的实用价值，而且瑞典已有国王设的数学奖。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "University of Waterloo (A. López-Ortiz), Math FAQ —— Why is there no Nobel in mathematics?（诺贝尔从未结婚；情人 Sophie Hess；奥斯卡二世的数学奖）",
        "url": "https://cs.uwaterloo.ca/~alopez-o/math-faq/mathtext/node21.html"
      },
      {
        "label": "Wikipedia —— Nobel Prize controversies（配偶出轨说已被驳斥；较可能的原因）",
        "url": "https://en.wikipedia.org/wiki/Nobel_Prize_controversies"
      },
      {
        "label": "Spektrum SciLogs（Heidelberg Laureate Forum）—— No Nobel Prize for Mathematics? Is it Kovalevskaya’s Fault?",
        "url": "https://scilogs.spektrum.de/hlf/?p=2912"
      }
    ]
  },
  {
    "id": "origin-tomato-courthouse-johnson",
    "category": "origin",
    "belief": "1820 年，约翰逊上校在新泽西塞勒姆的法院台阶上当众吃下番茄，证明它无毒，美国人这才敢吃",
    "truth": "这场当众吃番茄的壮举找不到同时代的记录；一位食物史学者翻遍塞勒姆的旧报纸和文献，没有发现这件事，故事最早见于 20 世纪三四十年代的文字。",
    "detail": "食物史学者安德鲁·史密斯（Andrew F. Smith）1982 年读到这个故事时，发现它出现在百科全书、书籍、学术期刊乃至《科学美国人》里，细节各有不同，却没有一个给出一手资料。他随后去塞勒姆查了旧报纸、19 世纪的本地著作、数百篇杂志和农业期刊文章、回忆录和书信。他写道：罗伯特·吉本·约翰逊确实是当地名人，留下了大量文字，但「没有发现任何这类番茄事件的证据」。\n\n故事的传播链也能看出痕迹。《国家地理》的文章说它在 1937 年由当地邮政局长西克勒（Joseph Sickler）写进一本塞勒姆郡历史书；英文维基接着写出后面的链条：西克勒把这段轶事讲给作家怀尔兹（Harry Emerson Wildes），后者 1940 年写进《The Delaware》；1946 年霍尔布鲁克（Stewart Holbrook）的《Lost Men of American History》又加上了对白；1949 年 CBS 广播节目《You Are There》在西克勒担任顾问下再现了这一幕。\n\n需要留余地的地方：约翰逊确实种番茄，史密斯也承认他的种植可能影响过邻居。番茄在欧洲和中南美洲早就被当作食物，也有许多别处的类似「吃给大家看」的故事。这里的结论是「没有证据」，比「证明那天什么都没发生」弱；塞勒姆郡历史学会的负责人也只说故事「可能有不少半真半假的成分」。",
    "origin": "故事在 20 世纪中叶经地方史书、作家的书和 1949 年的广播剧重演而广为人知，此后的百科和报刊不断转抄，史密斯把这种现象称为「fakelore」（伪民俗）经反复转述变成全国性传说。",
    "instead": "可以说：「有个流传很广的故事，说约翰逊 1820 年在法院台阶上吃番茄，但没有同时代的记录，最早的文字出现在一个多世纪之后。」讲番茄被误以为有毒的历史，可以另找有出处的记载。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Andrew F. Smith, University of Illinois Press 博客 —— Following a Hunch about Tomatoes（亲述查证经过：没有发现任何这类事件的证据）",
        "url": "https://www.press.uillinois.edu/wordpress/following-a-hunch-about-tomatoes-by-andrew-f-smith/"
      },
      {
        "label": "National Geographic —— Sinful. Poisonous. Stinky? How tomatoes overcame their wicked reputation（无记录；1937 年首见；1949 广播）",
        "url": "https://www.nationalgeographic.com/history/article/tomato-history-salem-new-jersey"
      },
      {
        "label": "Wikipedia —— Robert Gibbon Johnson（西克勒、怀尔兹 1940、霍尔布鲁克 1946、CBS 1949）",
        "url": "https://en.wikipedia.org/wiki/Robert_Gibbon_Johnson"
      }
    ],
    "related": [
      "origin-pizza-margherita-queen",
      "origin-marco-polo-pasta"
    ]
  },
  {
    "id": "quote-wilde-be-yourself-everyone-else-taken",
    "category": "quote",
    "belief": "「做你自己，因为别人都已经有人做了。」——奥斯卡·王尔德",
    "truth": "找不到王尔德说过这句话的证据；Quote Investigator 查到的最早逐字吻合的记录，是 1999 年 12 月网络新闻组里一条没有署名的帖子。",
    "detail": "这句话（英文：Be yourself; everyone else is already taken）在海报、贺卡和社交网络上几乎都署着王尔德的名字。Quote Investigator 的结论是：没有实质证据表明王尔德说过；它也不在拉尔夫·凯斯（Ralph Keyes）编的王尔德语录集《The Wit & Wisdom of Oscar Wilde》里。\n\n能查到的时间线要晚得多：1999 年 12 月 27 日，一个新闻组帖子的末尾附着这句话，加了引号，没有署名，这是目前找到的最早逐字吻合；2000 年 9 月，美国一家连锁五金店 Menards 的广告插页在多家报纸上印出了这句话（措辞略有不同），同样没有署名；2000 年 9 月的一个网页和 2001 年 4 月的另一条新闻组帖子，把它归给一位名叫 Gilbert Perreira 的人，网页的日期不易核实；后来又有版本被安在别的名人名下。维基语录（Wikiquote）也把它放在王尔德的「误引」栏。\n\n王尔德自己写过的相关想法，方向几乎相反。《道林·格雷的画像》（1890）里亨利勋爵说：「Being natural is simply a pose, and the most irritating pose I know」（做自然的自己不过是一种姿态，而且是我所知最令人恼火的姿态）。他在狱中写的《狱中记》（1905 年出版）里有一句：「Most people are other people」。这里的结论是「查无出处」，不排除有人在更早的资料里找到，所以证据强度只能标为有限。",
    "origin": "目前能找到的最早逐字记录出现在 1999—2001 年的网络帖子和广告插页里，都没有提到王尔德；后来才被署上他的名字。署名王尔德究竟始于何时，上述资料没有给出确切年份。",
    "instead": "引用时可以写「网上流传的一句话」，不署名。想引王尔德本人的话，可以用《狱中记》里那句「Most people are other people」，并注明出处。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator —— Quote Origin: Be Yourself. Everyone Else Is Already Taken",
        "url": "https://quoteinvestigator.com/2014/01/20/be-yourself/"
      },
      {
        "label": "Wikiquote —— Oscar Wilde（「Misattributed」栏）",
        "url": "https://en.wikiquote.org/wiki/Oscar_Wilde"
      }
    ],
    "related": [
      "world-einstein-insanity-definition",
      "world-twain-death-exaggerated"
    ]
  },
  {
    "id": "post-exercise-stretch-soreness",
    "category": "move",
    "belief": "运动完一定要拉伸、放松一下，不然第二天肯定更酸",
    "truth": "随机试验的汇总结果显示，运动前后拉伸都没有带来有临床意义的酸痛减轻；整理活动对酸痛的帮助同样有限。",
    "detail": "运动后一两天出现的肌肉酸痛，学名叫延迟性肌肉酸痛（DOMS）。Cochrane 系统综述汇总了 12 项随机或半随机研究：运动后拉伸在运动后一天平均只把酸痛减轻约 1 分（满分 100 分，95% 置信区间 -6.88 到 4.79，跨过了零，也就是看不出差别）。唯一一项 2377 人的大型现场试验里，运动前后都拉伸，一周内最高酸痛平均低 4 分，统计上显著，但作者认为这个幅度非常小。作者的结论是，不论在运动前、后还是前后都做，拉伸都没有带来有临床意义的酸痛减轻。\n\n2021 年的另一篇系统综述与荟萃分析只收运动后拉伸的随机对照试验：10 项研究、229 名参与者，与静坐休息相比，24、48、72 小时的酸痛都没有可检出的差异。作者同时提醒，研究样本小、约七成存在较高偏倚风险，证据可信度很低，所以结论只能说「没有证据支持」，还不能说「已经证明无效」。\n\n关于「慢走、慢骑」之类的整理活动，2018 年一篇叙述性综述的结论是：大多数证据显示它不会明显减轻肌肉酸痛，也没有显示能预防损伤，但对心率、呼吸恢复可能有些好处。要说清的是，这些试验量的是运动之后半天到三天里的酸痛评分，不是拉伸当下的感觉——拉的时候觉得舒服、放松，和第二天酸不酸是两件事。拉伸本身还有改善关节活动度等别的用处，这里只讨论「防酸痛」这一件事。",
    "origin": "体育课和健身房几十年的收操习惯，加上一个顺口的直觉：肌肉用狠了，就该把它「拉开、揉松」，乳酸别堆着。这些做法让人运动后感觉舒服，于是人们把「感觉舒服」当成了「真的在预防酸痛」。",
    "instead": "想拉伸、想慢走几分钟，可以照常做，它们让人放松，也有别的用处；只是别指望它能决定第二天酸不酸。酸痛多来自不习惯的动作或强度，循序渐进地加量更靠谱。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Herbert RD, de Noronha M, Kamper SJ, Cochrane Database Syst Rev 2011 —— Stretching to prevent or reduce muscle soreness after exercise",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21735398/"
      },
      {
        "label": "Afonso J et al., Front Physiol 2021 —— 运动后拉伸对力量、活动度与延迟性肌肉酸痛恢复的系统综述与荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34025459/"
      },
      {
        "label": "Van Hooren B, Peake JM, Sports Med 2018 —— Do We Need a Cool-Down After Exercise?（叙述性综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29663142/"
      }
    ]
  },
  {
    "id": "frozen-vegetables-less-nutritious",
    "category": "eat",
    "belief": "冷冻蔬菜早就没营养了，只有新鲜的才算数",
    "truth": "在对比实验里，冷冻蔬果的维生素和矿物质与新鲜的大体相当，有些指标冷冻的还更高。",
    "detail": "美国加州大学戴维斯分校的研究者挑了玉米、胡萝卜、西兰花、菠菜、青豌豆、四季豆、草莓和蓝莓 8 种蔬果，同一批收获后一半冷冻、一半冷藏保鲜，各在三个储存时间点测定。维生素方面：维生素 C 在 8 种里有 5 种没有显著差异，其余 3 种冷冻的更高；核黄素多数没有差异；α-生育酚 3 种冷冻的更高，其余没有差异。作者的总结是冷冻品的维生素含量与新鲜品相当，偶尔更高。矿物质、膳食纤维和总酚方面，多数品种冷冻与新鲜没有显著差异。\n\n要留余地的有三点。第一，β-胡萝卜素并非全部保住，豌豆和胡萝卜冷冻后偏低，有的降幅很大。第二，这项研究由美国冷冻食品基金会（Frozen Food Foundation，美国冷冻食品协会下属）资助；主持人巴雷特对 NPR 说，基金会没有干预研究设计，试验方案、分析方法和结果解读都由她决定。读者可以自行掂量这一层。第三，这是一项实验室研究，只看了这 8 种蔬果和部分营养素，不等于所有冷冻食品都一样；另外，加了酱料、盐或糖的冷冻混合品，要另当别论。\n\n英国心脏基金会的营养师也表示，冷冻蔬果与新鲜的差别很小，有时冷冻的甚至更有营养，原因是采收后很快就冷冻保存；英国 NHS 也把冷冻蔬果算进「每天 5 份」。",
    "origin": "「新鲜的才是好的」是一条很自然的直觉：冷冻听起来像是加工、保存、放了很久。再加上超市里「新鲜」摆在最显眼的位置，人们便默认冷冻是退而求其次的选择。",
    "instead": "冷冻蔬果可以放心当日常选择，买时挑没有额外加盐、加糖、加酱料的。烹调方式（比如煮得太久）对营养的影响，对新鲜和冷冻的蔬菜都一样。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Allison Aubrey, NPR The Salt, 2018-05-17 —— 冷冻蔬果与新鲜同样有营养（文中写明该研究由冷冻食品基金会资助，以及巴雷特对此的回应）",
        "url": "https://www.npr.org/sections/thesalt/2018/05/17/611693137/frozen-food-fan-as-sales-rise-studies-show-frozen-produce-is-as-healthy-as-fresh"
      },
      {
        "label": "Bouzari A, Holstege D, Barrett DM, J Agric Food Chem 2015 —— Vitamin retention in eight fruits and vegetables: a comparison of refrigerated and frozen storage",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25526594/"
      },
      {
        "label": "Bouzari A, Holstege D, Barrett DM, J Agric Food Chem 2015 —— Mineral, fiber, and total phenolic retention in eight fruits and vegetables",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25525668/"
      },
      {
        "label": "British Heart Foundation（营养师 Tracy Parker）—— Frozen fruit and veg",
        "url": "https://www.bhf.org.uk/informationsupport/heart-matters-magazine/nutrition/ask-the-expert/frozen-fruit-and-veg"
      },
      {
        "label": "NHS —— 5 A Day: what counts",
        "url": "https://www.nhs.uk/live-well/eat-well/5-a-day/5-a-day-what-counts/"
      }
    ],
    "related": [
      "organic-more-nutritious",
      "brown-eggs-more-nutritious"
    ]
  },
  {
    "id": "snooze-button-bad-for-everyone",
    "category": "sleep",
    "belief": "按贪睡键对谁都不好，闹钟一响就该爬起来",
    "truth": "这要看人。对睡够了、没有睡眠问题的人，实验里没看出明显坏处；但贪睡确实会拉长刚醒来那阵昏沉，缺觉、上夜班、夜里要起来照顾人的人另当别论。",
    "detail": "犹他大学健康中心 2024 年初的一篇科普把两边都摆了出来：睡眠专家一向建议别按贪睡键，因为过去认为这样有害睡眠健康；但一项新研究显示，对睡眠健康、没有睡眠障碍病史的人来说，早上稍微赖一会儿也许并没有那么糟。那项研究出自斯德哥尔摩大学：先调查了 1732 人，爱按贪睡键的人更常觉得早上昏沉、睡得也更短——这只是相关，分不清谁是原因；接着在实验室做了带多导睡眠监测的对照，31 位习惯贪睡的人，对比「30 分钟里反复贪睡」和「一次闹钟直接起床」，起床后的认知测试结果持平或更好，贪睡大约损失 6 分钟睡眠，同时避免了在深睡期被叫醒，皮质醇、早晨困倦度、情绪和整晚睡眠结构都没有明显变化。\n\n另一边也有依据。日本广岛大学的一项更小的实验里，10 名大学生用贪睡闹钟时，最后 20 分钟的清醒和浅睡 N1 期都变长了，作者的结论是贪睡闹钟会**拉长睡眠惰性**——也就是刚醒来那阵脑袋发懵、反应变慢的状态。犹他大学那一页自己也写着同一句：贪睡会拉长睡眠惰性。所以「越赖越懵」这个抱怨，并不是没有道理。\n\n两项实验都很小（31 人和 10 人），主要是年轻人，测的都是醒来后短时间内的表现，没有追踪长期健康，也没有系统综述。站不住的是「对谁都不好」这个一刀切的说法；「贪睡有益」同样证据不足。犹他大学那一页还列了几类人不适合贪睡：有睡眠呼吸暂停等睡眠障碍的人、上夜班或作息不规律的人、夜里要起来照顾孩子或家人的人，以及因其他健康状况夜里会醒的人。",
    "origin": "睡眠科普里「碎片化的睡眠质量差」这条讲得很顺，推到贪睡键上就成了「每一小段回笼觉都是在糟蹋睡眠」。犹他大学那一页也写明，专家一向是这样建议的——直到近几年才有人真拿贪睡键做实验。",
    "instead": "按犹他大学那一页的说法：根据自己的情况和需要来决定用不用贪睡键，哪怕结论是干脆别用；但如果你本来就睡得不错，只是还不想离开被窝，按一两下不必有负罪感。如果醒来昏沉得厉害，该页引述的临床心理学家给的办法是让自己见见光、去冲个澡、喝一点咖啡因，给大脑一点「开机时间」。要是每天都离不开贪睡键，更值得想想的是晚上有没有睡够、起睡时间是否规律。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "University of Utah Health, 2024-01-02 —— The Snooze Button: Is It Really All That Bad?（专家一向建议别按；新研究显示健康睡眠者未必有害；不适合贪睡的几类人；睡眠惰性的应对）",
        "url": "https://healthcare.utah.edu/healthfeed/2024/01/snooze-button-it-really-all-bad"
      },
      {
        "label": "Sundelin T, Landry S, Axelsson J, J Sleep Res 2024;33(3):e14054 —— Is snoozing losing?（1732 人问卷 ＋ 31 人多导睡眠监测对照）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37849039/"
      },
      {
        "label": "Ogawa K, Kaizuma-Ueyama E, Hayashi M, J Physiol Anthropol 2022;41(1):43 —— 贪睡闹钟对睡眠惰性的影响（10 人实验室研究）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36587230/"
      }
    ]
  },
  {
    "id": "film-lemming-mass-suicide",
    "category": "film",
    "belief": "旅鼠会成群结队跳下悬崖，集体自杀",
    "truth": "旅鼠不会集体自杀。让全世界记住的那段跳崖镜头，是摄制组摆拍的。",
    "detail": "1958 年的迪士尼自然纪录片《白色荒野》里有一段名场面：一群旅鼠涌到崖边，接连跳进水里。阿拉斯加鱼类与野生动物部的介绍写得很直接：旅鼠不会集体自杀。加拿大广播公司制片人 Brian Vallee 1983 年的调查发现，这段画面是造出来的，跳崖的旅鼠是被拍摄人员扔下去的；浩浩荡荡的「大迁徙」则是几十只旅鼠在铺了雪的转盘上跑，靠剪辑和取景拼成的。\n\n连外景地也对不上。影片在加拿大内陆的艾伯塔省拍摄，当地没有旅鼠，剧组是从曼尼托巴省的因纽特孩子手里买来的。\n\n传说也有一点真实的影子：旅鼠数量多起来、食物不够时会向外扩散，途中会游过水面，有些会淹死。这是搬家路上的意外，和寻死是两回事。",
    "origin": "阿拉斯加州的一位野生动物学家认为，迪士尼很可能把旅鼠向外扩散当成了大迁徙，再把一点事实放大成戏剧。画面又实在太有冲击力，看过的人很难忘掉。",
    "instead": "看到自然纪录片里特别「有剧情」的一幕，可以多问一句：这是跟拍到的，还是搭出来的？形容盲从时不妨换个比方，旅鼠担不起这个名声。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "阿拉斯加鱼类与野生动物部（ADF&G），Riley Woodford 2003 —— Lemming Suicide Myth",
        "url": "https://www.adfg.alaska.gov/index.cfm?adfg=wildlifenews.view_article&articles_id=56"
      },
      {
        "label": "Live Science —— 旅鼠真的会跳崖吗",
        "url": "https://www.livescience.com/animals/land-mammals/do-lemmings-actually-jump-off-of-cliffs"
      }
    ]
  },
  {
    "id": "film-tumbleweed-russian-immigrant",
    "category": "film",
    "belief": "西部片里满地打滚的风滚草，是美国西部土生土长的老住户",
    "truth": "最常见的那种风滚草来自欧亚草原，1870 年代才混在亚麻籽里进了美国。",
    "detail": "决斗前的空街、呼啸的风、一团滚过的枯草，风滚草几乎是西部片的标配。可我们脑子里那一团，多半是俄罗斯蓟（学名 Salsola tragus，属于苋科），原产于欧亚大陆的干旱草原。一般认为它在 1873 年前后随俄国移民带来的亚麻籽抵达南达科他州，种子里掺了它。\n\n它扩散得极快。长成以后整株干枯、从根部断开，被风推着走，一路撒种，一株能撒大约 25 万粒。到 1900 年，它已经滚到了加利福尼亚。\n\n西部的一些老城建镇比它来得早：道奇城 1872 年建镇，拉勒米、夏延在 1860 年代就有了，那时街上还没有俄罗斯蓟可滚。",
    "origin": "拍西部片需要一个一眼就懂的「荒凉」符号，风滚草会动、好认，一部接一部地用下来，就和牛仔帽一样成了西部的象征。等观众记住它的时候，它在当地也确实到处都是了，于是很少有人想到它是外来的。",
    "instead": "看西部片时可以留意故事发生在哪一年。想说「地道的美国西部植物」，仙人掌和蒿丛更稳妥；风滚草算是一位后来的移民。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "英国自然历史博物馆，Emily Osterloff —— 风滚草：美国史上最快的植物入侵之一",
        "url": "https://www.nhm.ac.uk/discover/tumbleweeds-fastest-plant-invasion-in-usa-history.html"
      },
      {
        "label": "科罗拉多大学博尔德分校文理学院杂志 2018 —— Tumbleweeds, despised icons of the West",
        "url": "https://www.colorado.edu/asmagazine/2018/02/09/tumbleweeds-despised-icons-west"
      },
      {
        "label": "TodayIFoundOut 2023 —— 风滚草到底是什么，怎么成了西部的象征",
        "url": "https://www.todayifoundout.com/index.php/2023/03/so-what-actually-is-a-tumbleweed-anyway-and-how-did-it-become-associated-with-the-american-west/"
      }
    ]
  },
  {
    "id": "film-t-rex-motion-vision",
    "category": "film",
    "belief": "碰上霸王龙只要一动不动，它就看不见你",
    "truth": "按化石头骨复原推算，霸王龙视力很好，「不动就看不见」在化石上找不到依据。",
    "detail": "《侏罗纪公园》里有个经典场面：暴雨中霸王龙逼近吉普车，古生物学家压低声音叫大家别动，说不动它就看不见。\n\n俄勒冈大学的 Kent Stevens 用按化石做的头部复原模型，测量了几种兽脚类恐龙两只眼睛能同时看到的范围，2006 年发表在《古脊椎动物学杂志》上。霸王龙等类群的双眼重叠视野宽约 45–60 度，和现代猛禽相近；到暴龙类这一支，甚至比现代的鹰还宽。双眼视野越宽，越容易判断距离、分辨静止的东西。研究对它视觉清晰度的最乐观估计，是人类的 13 倍。\n\n这些数字来自复原模型和现存近亲动物的推算，没有人能给活的霸王龙验光。不过现有证据都指向视力出色，「看不见不动的东西」在化石上找不到依据。",
    "origin": "这个设定随 1993 年的电影传遍全球。那场雨夜戏太紧张、太好记，很多人从此把一句台词当成了恐龙知识。",
    "instead": "把它当成一场精彩的电影设计就好。想知道恐龙能看见什么，可以留意古生物学家怎样从头骨和眼眶去推算。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Stevens KA. Journal of Vertebrate Paleontology 2006;26(2):321–330 —— Binocular vision in theropod dinosaurs"
      },
      {
        "label": "俄勒冈大学 Kent Stevens 项目页 —— 兽脚类恐龙的双眼视觉",
        "url": "https://ix.cs.uoregon.edu/~kent/paleontology/binocularVision/index.html"
      },
      {
        "label": "JSTOR Daily —— 关于霸王龙你多半弄错的五件事",
        "url": "https://daily.jstor.org/five-things-you-probably-have-wrong-about-the-t-rex/"
      },
      {
        "label": "TodayIFoundOut 2014 —— 不动霸王龙就看不见你吗",
        "url": "https://www.todayifoundout.com/index.php/2014/05/true-t-rex-couldnt-see-didnt-move/"
      }
    ]
  },
  {
    "id": "why-marathon-distance-42195",
    "category": "why",
    "belief": "马拉松跑 42.195 公里，是因为当年报信的希腊士兵就跑了这么远",
    "truth": "零头来自 1908 年伦敦奥运会的路线：起点在温莎城堡，终点在王室包厢前。",
    "detail": "传说里，希腊士兵从马拉松跑回雅典报捷，说完就倒下了。1896 年第一届现代奥运会照着这个故事设了长跑，距离大约 40 公里。此后几届的长度各不相同，大致在 40 到 42 公里多一点之间。\n\n定下今天这个数字的是 1908 年伦敦奥运会。主办方把起点放在温莎城堡的东草坪，终点设在白城体育场的王室包厢正前方，全程是 26 英里 385 码，换算过来正好 42.195 公里。流传很广的一个细节是：起点这样安排，方便王室的孩子从育婴室窗口观看。\n\n那场比赛的结尾极富戏剧性，领先的意大利选手皮耶特里几次跌倒，被人扶过终点后取消了成绩。随后几年的复赛沿用了同一距离，到 1920 年代它被正式定为标准。",
    "origin": "赛事名字叫「马拉松」，纪念的又是那位报信人，大家自然以为距离也是照他量的。其实连传说本身，历史学界也有疑问。",
    "instead": "跑完全马可以这样讲：故事来自古希腊，多出来的 2.195 公里要算在 1908 年的伦敦头上。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "World Athletics —— 马拉松项目介绍",
        "url": "https://www.worldathletics.org/en/disciplines/road-running/marathon"
      },
      {
        "label": "国际奥委会奥林匹克研究中心通讯 —— 1908 年马拉松秩序册",
        "url": "https://oscnewsletter.olympics.com/article/34/hidden-treasures_lang=en.html"
      },
      {
        "label": "AIMS（国际马拉松和路跑协会），Hugh Jones 2008 —— Going the distance",
        "url": "https://aims-worldrunning.org/articles/678.html"
      }
    ]
  },
  {
    "id": "why-golf-18-holes",
    "category": "why",
    "belief": "高尔夫打 18 洞，是因为一瓶威士忌刚好能倒 18 小杯",
    "truth": "18 这个数来自圣安德鲁斯球场 1764 年的一次并洞：22 洞改成了 18 洞。",
    "detail": "酒瓶版本很有画面：苏格兰球手每洞喝一口，18 口喝完一瓶，球局也就结束了。能查到的记录讲的是另一回事。\n\n1764 年以前，圣安德鲁斯球场沿海岸排着 12 个洞，打出去再折返，其中 10 个洞要打两遍，一轮共 22 洞。1764 年 10 月 4 日，当地球会开会，会议记录写着：在场会员认为，把最前面四个洞并成两个，会让球场更好。因为去程和回程共用这些洞，一轮就从 22 洞变成了 18 洞。留下来的这句记录，给出的理由是让球场更好。\n\n18 洞也没有立刻通行。当时各地球场洞数五花八门，5 洞、7 洞、12 洞都有，过了大约一百年，别的球场才陆续跟进。圣安德鲁斯的球会后来就是皇家古老高尔夫球会（R&A），它的影响力帮这个数字成了标准。",
    "origin": "威士忌故事作为高尔夫老传说一直在口头和球场趣闻里流传，数字对得上、又好笑，比一条两百多年前的会议记录好记得多。",
    "instead": "讲给球友时可以两个都讲：酒瓶那个当笑话，1764 年并洞那个当答案。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Golf Business News —— 2014 年圣安德鲁斯 18 洞 250 周年（附 1764 年会议记录原句）",
        "url": "https://golfbusinessnews.com/news/management-topics/st-andrews-links-celebrates-250th-anniversary-of-18-holes-at-the-old-course/"
      },
      {
        "label": "Scottish Golf History —— 18 Hole Round",
        "url": "https://www.scottishgolfhistory.org/origin-of-golf-terms/18-hole-round/"
      },
      {
        "label": "Your Golf Travel —— 18 杯与 18 洞的老传说",
        "url": "https://www.yourgolftravel.com/19th-hole/18-shots-for-18-holes/"
      }
    ]
  },
  {
    "id": "world-darwin-most-adaptable",
    "category": "quote",
    "belief": "「能活下来的不是最强的物种，也不是最聪明的，而是最能适应变化的。」——达尔文",
    "truth": "达尔文从没写过这句话，它出自1963年一位美国管理学教授对达尔文思想的概括。",
    "detail": "剑桥大学的达尔文书信项目整理过一份「达尔文没说过的话」，这句排在第一条。《物种起源》里也找不到它。\n\n目前能查到的最早源头，是路易斯安那州立大学管理学教授莱昂·麦金森（Leon C. Megginson）1963年的一篇演讲。他用自己的话转述：按照《物种起源》，存活下来的，是最能适应和应对环境变化的物种。他当时没有加引号。\n\n1964年他在一本石油管理刊物上又写了一遍，句末带了一句「达尔文在《物种起源》里这么说」。此后几十年，句子被越磨越短，引号也加上了，署名只剩达尔文。",
    "origin": "这句话在管理学书籍和培训课里特别流行，常用来讲企业要拥抱变化。它还一度被刻在加州科学院大楼的石地板上，署名后来去掉了。",
    "instead": "想用这个意思，可以说「管理学者麦金森这样概括达尔文」。要引达尔文本人，就从《物种起源》原书里摘句子。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "剑桥大学达尔文书信项目 —— 达尔文没说过的六句话",
        "url": "https://www.darwinproject.ac.uk/people/about-darwin/six-things-darwin-never-said"
      },
      {
        "label": "达尔文书信项目 —— 一句误引的演变",
        "url": "https://www.darwinproject.ac.uk/people/about-darwin/six-things-darwin-never-said/evolution-misquotation"
      },
      {
        "label": "Quote Investigator, 2014 —— 这句「适应变化」名言的来历",
        "url": "https://quoteinvestigator.com/2014/05/04/adapt/"
      }
    ]
  },
  {
    "id": "zh-tianxia-xingwang-gu-yanwu",
    "category": "quote",
    "belief": "「天下兴亡，匹夫有责。」——顾炎武原话",
    "truth": "顾炎武写的是「保天下者，匹夫之贱与有责焉耳矣」，八个字是后人压缩成的。",
    "detail": "这段话出自《日知录》。顾炎武先分清两件事：「有亡国，有亡天下。」改朝换代叫亡国；仁义被堵塞、人与人相残，叫亡天下。\n\n接着他说：「保国者，其君其臣，肉食者谋之。保天下者，匹夫之贱与有责焉耳矣。」在他这里，「国」指一家一姓的王朝，由君臣去操心；普通人都有份的，是守住「天下」，也就是做人的道义。\n\n清末章太炎讲到这段时认为，顾炎武说的「国」相当于一姓皇室，他说的「天下」，到了当时应当理解为国家。所以今天用这句话讲爱国，有它的来路；顾炎武落笔时，着眼点在道义风俗。",
    "origin": "梁启超1897年为女学堂写的启事里就用过，1915年的《痛定罪言》更明确写作顾亭林（顾炎武）所说。后来大家便把这八个字当成了顾炎武的原文。",
    "instead": "引原文可以说「保天下者，匹夫之贱与有责焉耳矣」。用八个字时，说「语本顾炎武《日知录》」就很稳妥。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "顾炎武《日知录》「正始」条（维基文库点校本）",
        "url": "https://zh.wikisource.org/wiki/%E6%97%A5%E7%9F%A5%E9%8C%84_(%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC)/%E5%8D%B717"
      },
      {
        "label": "梁启超《倡设女学堂启》，1897（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%80%A1%E8%A8%AD%E5%A5%B3%E5%AD%B8%E5%A0%82%E5%95%9F"
      },
      {
        "label": "梁启超《痛定罪言》，1915（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E7%97%9B%E5%AE%9A%E7%BD%AA%E8%A8%80"
      },
      {
        "label": "章太炎《革命道德说》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%A4%AA%E7%82%8E%E6%96%87%E9%8C%84%E5%88%9D%E7%B7%A8/%E9%9D%A9%E5%91%BD%E9%81%93%E5%BE%B7%E8%AA%AC"
      }
    ]
  },
  {
    "id": "world-edison-inspiration-second-half",
    "category": "quote",
    "belief": "爱迪生那句名言还有后半句：「但那1%的灵感是最重要的，甚至比99%的汗水都重要。」",
    "truth": "爱迪生可查到的说法里没有这后半句，他留下的话一直把分量压在汗水上。",
    "detail": "通行的前半句有可靠记录：1932年《哈泼》杂志上，曾在他实验室工作的罗萨诺夫记下他的话：「天才是百分之一的灵感，百分之九十九的汗水。」1927年他在一封信里写道，自己确实说过「天才是百分之一的灵感，百分之九十九的汗水」，而且至今仍是这个看法。两处都没有接着说灵感更重要。\n\n他别的说法方向也一样。1898年一本美国杂志记他的话：「灵感就是汗水。」1910年出版的传记里，有人夸他是天才，他回答说天才就是苦干、坚持和常识。\n\n这后半句主要在中文网络流传。有网友追查过，找到的较早版本是2005年天涯论坛上的一篇转载帖，帖子称教材删掉了后半句，原始出处没有给出。",
    "origin": "「名言被课本砍掉了后半句」这种说法很有吸引力，读者会觉得自己发现了被藏起来的真相。爱迪生这句因此常和另外几句「后半句」一起打包转发。",
    "instead": "引用时停在「百分之九十九的汗水」就好。想说灵感也重要，当作自己的看法讲出来就行。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2012 ——「1%灵感、99%汗水」的来历",
        "url": "https://quoteinvestigator.com/2012/12/14/genius-ratio/"
      },
      {
        "label": "Wikiquote —— Thomas Edison（1927 年信件与 1932 年《哈泼斯》的记录）",
        "url": "https://en.wikiquote.org/wiki/Thomas_Edison"
      },
      {
        "label": "搜狐号 2017 —— 爱迪生什么时候说过1%的灵感更重要（记录流传的后半句）",
        "url": "https://www.sohu.com/a/203020355_99933273"
      },
      {
        "label": "新浪博客 —— 爱迪生名言是否有后半句的调查",
        "url": "https://blog.sina.com.cn/s/blog_627f41230100oaot.html"
      }
    ]
  },
  {
    "id": "world-ford-faster-horses",
    "category": "quote",
    "belief": "「如果我当初问顾客想要什么，他们会说要一匹更快的马。」——亨利·福特",
    "truth": "查不到福特说过这话的可靠记录，把它安到福特头上的文字要到他去世几十年后才出现。",
    "detail": "福特1947年去世。研究名言出处的网站 Quote Investigator 查到，最早把这个意思和福特连在一起的，是1999年一本邮轮业刊物：一位邮轮设计师打比方说，假如福特去问大家要不要造汽车，人家大概会说想要更快的马。他是在推测，没有说福特讲过。\n\n直接署福特名字的最早例子，是2001年英国《Marketing Week》上的一封读者来信。2006年福特的曾孙比尔·福特也引用过，并当成曾祖父的话，依据是什么并不清楚。\n\n「靠改良马匹得不到新发明」这个比方本身出现得更早，1930年的一本生物学刊物就用过类似说法。",
    "origin": "这句话太适合讲创新了：一位家喻户晓的汽车大王，一个生动的画面，于是在商业书、发布会和培训课里一传再传。",
    "instead": "可以说「有句常被归给福特的话」。讨论要不要听用户意见时，拿具体案例来讲更有说服力。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2011 ——「更快的马」的来历",
        "url": "https://quoteinvestigator.com/2011/07/28/ford-faster-horse/"
      },
      {
        "label": "Wikiquote —— Henry Ford（列在 Misattributed 栏）",
        "url": "https://en.wikiquote.org/wiki/Henry_Ford"
      }
    ]
  },
  {
    "id": "world-franklin-tell-me-involve-me",
    "category": "quote",
    "belief": "「告诉我，我会忘记；教给我，我会记住；让我参与，我才能学会。」——富兰克林",
    "truth": "没有可靠证据说明富兰克林说过这话，意思相近的文字在两千多年前的《荀子》里就有。",
    "detail": "这句英文常署富兰克林，也有人署孔子。Quote Investigator 的结论是：找不到富兰克林写过它的实据，到1980年代，它已经挂在富兰克林名下。\n\n目前查到的最早近似文字在《荀子·儒效》：「不闻不若闻之，闻之不若见之，见之不若知之，知之不若行之，学至于行之而止矣。」意思是听到胜过没听到，看见胜过听到，懂得胜过看见，做到胜过懂得，学到能实行才算到头。\n\n两者并不是逐字对应。荀子讲的是修身求道要落到行动上，现代这三句讲教学要让人动手参与。Quote Investigator 认为荀子这段很可能是后来各种版本的种子。",
    "origin": "20世纪中叶起，英语世界里流传着几种「中国谚语」版本：听过就忘，看过记得，做过才懂。句子几经改写，后来换上了富兰克林的名字，又随教学和培训材料传回中文世界。",
    "instead": "讲「做中学」时，直接引《荀子》原句最稳：「闻之不若见之，见之不若知之，知之不若行之。」要用三句版，就说「一句流行的教育格言」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2019 ——「告诉我，我会忘记」的来历",
        "url": "https://quoteinvestigator.com/2019/02/27/tell/"
      },
      {
        "label": "《荀子·儒效》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E8%8D%80%E5%AD%90/%E5%84%92%E6%95%88%E7%AF%87"
      }
    ]
  },
  {
    "id": "raw-chicken-washing",
    "category": "eat",
    "belief": "生鸡肉下锅前要先洗一洗才干净",
    "truth": "生鸡肉不用洗。水一冲，细菌会跟着水花溅开；把肉彻底煮熟才能杀死它们。",
    "detail": "生鸡肉上可能带有弯曲菌、沙门氏菌等致病菌。美国疾控中心的说法很直接：生鸡肉可以直接下锅，不需要先洗。英国食品标准局提醒，清洗生鸡肉会把弯曲菌溅到手上、台面、衣服和厨具上，而这种菌只要很少的数量就能让人生病。\n\n洗完把水槽擦一遍，也未必就干净了。美国疾控中心引用美国农业部的一项研究：洗过鸡肉又清洁了水槽的人里，每 7 个就有 1 个水槽里仍然有细菌。荷兰国家公共卫生与环境研究所 2008 年的实验也发现，家常的洗手、洗砧板方式一般挡不住弯曲菌从生鸡肉转移到沙拉里。\n\n真正起作用的是加热。高温能把这些细菌杀死，清水做不到。",
    "origin": "洗菜、淘米、洗肉，是很多家庭下锅前的习惯动作。肉表面的血水和黏液看着不清爽，冲一冲感觉放心，可细菌用肉眼看不见，水冲过之后去了哪里也看不见。",
    "instead": "生鸡肉从包装里拿出来直接下锅。碰过生肉的手、刀和砧板用热水加清洁剂洗干净，生熟分开。鸡肉要热透：最厚处切开没有粉红色、肉汁清亮；有食物温度计的话，中心达到 74°C。实在想洗，就把水开小、减少飞溅，洗完马上清洁并消毒水槽和周围。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国疾控中心 (CDC) —— 鸡肉与食物中毒",
        "url": "https://www.cdc.gov/food-safety/foods/chicken.html"
      },
      {
        "label": "英国食品标准局 (FSA) —— Campylobacter",
        "url": "https://www.gov.uk/government/publications/campylobacter/campylobacter"
      },
      {
        "label": "de Jong 等，Journal of Applied Microbiology 2008 —— 厨房里的交叉污染",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18341559/"
      }
    ]
  },
  {
    "id": "handwashing-hot-water",
    "category": "life",
    "belief": "洗手要用热水，才能把细菌洗掉",
    "truth": "冷水和温水洗掉的细菌一样多。起作用的是肥皂、搓洗和流水冲净。",
    "detail": "美国疾控中心的常见问题里写得很清楚：冷水温水随你喜欢，两者从手上去掉的细菌数量相同。水本身一般杀不了菌，要热到能杀菌，手早就烫伤了。水温偏高反而更容易刺激皮肤，也更费能源。\n\n实验结果也一致。美国罗格斯大学 2017 年让 20 名志愿者先在手上沾上一种不致病的大肠杆菌再洗手，15°C 到 38°C 的水温对去菌效果没有显著影响。这项研究规模不大，部分作者来自洗手液厂商 GOJO，结论与疾控中心的说法方向一致。",
    "origin": "热水能烫碗、煮沸能消毒，很容易让人以为洗手也是越热越好。不少政府和健康机构的宣传材料也长期建议用温水或热水。2013 年一项对 510 名美国成年人的调查里，大约 69% 的人认为水温高一些洗得更干净。",
    "instead": "挑一个自己舒服的水温。打湿双手，抹上肥皂，手心、手背、指缝、指甲缝都搓到，至少 20 秒，再用流水冲净、擦干。冬天嫌冷可以用温水，图的是舒服，好让自己愿意多搓一会儿。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国疾控中心 (CDC) —— 手卫生常见问题",
        "url": "https://www.cdc.gov/clean-hands/faq/index.html"
      },
      {
        "label": "美国疾控中心 (CDC) —— 手部清洁：事实与数据",
        "url": "https://www.cdc.gov/clean-hands/data-research/facts-stats/index.html"
      },
      {
        "label": "Jensen 等，Journal of Food Protection 2017 —— 水温、皂量、搓洗时间与去菌效果",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28504614/"
      },
      {
        "label": "Carrico 等，International Journal of Consumer Studies 2013 —— 公众对洗手水温的看法",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23814480/"
      }
    ]
  },
  {
    "id": "rinse-after-brushing",
    "category": "life",
    "belief": "刷完牙要多漱几口，把牙膏漱干净",
    "truth": "把多余的牙膏吐掉就好，别马上用清水漱口，让含氟牙膏在牙上多留一会儿。",
    "detail": "英国国民保健署（NHS）的建议是：刷完吐掉多余的牙膏，不要紧接着漱口，因为清水会冲走残留牙膏里浓度较高的氟，削弱防蛀效果。英国官方的口腔预防指南强调要让氟留在嘴里、别被冲掉，并明确建议儿童只吐不漱。\n\n证据的分量要说清楚。指南的措辞是，用含氟量较高的牙膏、每天刷两次、刷后不漱口这一组习惯，看起来与青少年蛀牙增长较少有关。其中一项常被引用的研究跟踪了 3005 名苏格兰学童三年，用杯子漱口的孩子新增蛀牙较多；这是对习惯的观察，研究者来自牙膏生产商联合利华。另有两项为期两年的随机试验（分别在沙特成年人和瑞典研究团队的矫牙患者中做），把不漱口和其他几个步骤打包在一起，蛀牙更少，但分不出其中多少归功于不漱口。\n\n2026 年泰国一项 18 名 6 岁儿童的交叉试验发现，不漱口时口腔里的氟起初明显更高，从第 5 分钟起两种做法就差不多了，同时不漱口的孩子吞进的氟略多一些。所以这条建议有道理、成本几乎为零，单独能少蛀多少牙还没有很硬的数据。",
    "origin": "漱口漱到没有泡沫、嘴里清清爽爽，才像是“洗干净了”。很多人从小就是一手牙刷一手漱口杯这样学的，衣服要漂净、碗要冲净，牙齿似乎也该如此。",
    "instead": "每天两次、每次约两分钟，用含氟牙膏；刷完吐掉泡沫，不接着漱。想用漱口水，换个时间用，例如午饭后。小孩子牙膏用量要少（3 岁以下薄薄一层，3 到 6 岁豌豆大小），由大人看着，教他们吐出来、不要吞。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "英国政府《改善口腔健康》指南第 8 章 —— 口腔卫生（写明儿童应吐掉多余牙膏、刷后不用清水漱口）",
        "url": "https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-8-oral-hygiene"
      },
      {
        "label": "英国 NHS —— 如何保持牙齿清洁",
        "url": "https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/"
      },
      {
        "label": "英国政府《改善口腔健康》指南第 9 章 —— 氟化物",
        "url": "https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-9-fluoride"
      },
      {
        "label": "Chesters 等，Caries Research 1992 —— 青少年口腔护理习惯与龋齿",
        "url": "https://pubmed.ncbi.nlm.nih.gov/1423447/"
      },
      {
        "label": "Sitthisettapong 等，International Journal of Paediatric Dentistry 2026 —— 漱口与不漱口的唾液氟浓度",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42104582/"
      },
      {
        "label": "Sonbul 等，Community Dental Health 2011 —— 改良含氟牙膏用法的 2 年试验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22320068/"
      },
      {
        "label": "Al Mulla 等，Am J Orthod Dentofacial Orthop 2010 —— 矫牙患者的 2 年试验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20816297/"
      }
    ]
  },
  {
    "id": "swim-after-eating",
    "category": "move",
    "belief": "刚吃完饭不能下水游泳，会抽筋溺水",
    "truth": "没有有力证据支持“饭后要等很久才能下水”。吃撑了猛游可能不舒服，溺水更该防的是酒和不会游。",
    "detail": "哈佛健康出版社 2023 年的文章说，医学文献里找不到有力证据支持饭后长时间等待，不过也没有研究明确推翻它。就算因为刚吃完而出事，也很罕见。\n\n担心是有来由的：饭后血液会更多流向肠胃，剧烈运动时可能出现岔气一类的腹痛，潜水等动作还可能引起反酸、胃里不舒服。澳大利亚格里菲斯大学的 Milburn 教授认为，人体的血量足够同时照应消化和四肢；他在 2012 年指出，澳大利亚救生协会近几年的溺水报告里没有提到因进食导致的死亡。\n\n也要留余地：溺水记录里通常没有写明最后一餐是什么时候吃的，所以只能说没看到风险的证据，还不能说已经证明完全没有风险。",
    "origin": "常见的解释听上去很顺：刚吃完饭，血液都跑去胃里消化了，手脚供血不足就会抽筋，在水里一抽筋就危险。家长让孩子饭后等半小时、一小时再下水，也就一代代传了下来。",
    "instead": "小吃一点就下水，一般不用掐着表。大餐之后想游得猛，歇一会儿会舒服些；游的时候肚子疼、抽筋或特别乏力，就先上岸。更要紧的几件事：喝了酒别下水，不会游的人穿好救生衣，在有人看护的地方游，孩子下水大人眼睛别离开。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "哈佛健康出版社 (Harvard Health) —— 吃东西与游泳的真相 2023",
        "url": "https://www.harvardhealth.org/column/the-truth-about-eating-and-swimming"
      },
      {
        "label": "Peter Milburn, The Conversation 2012 —— 饭后要等 30 分钟才能游泳吗",
        "url": "https://theconversation.com/mondays-medical-myth-wait-30-minutes-after-eating-before-you-swim-10653"
      }
    ]
  },
  {
    "id": "film-missing-person-24-hours",
    "category": "film",
    "belief": "人失踪了，要等满 24 小时才能报警",
    "truth": "不用等。一发现人找不到、又担心对方的安全，马上就可以报警。",
    "detail": "澳大利亚维多利亚州警方写得很直白：发现有人失踪就立即报案，不必等 24 小时，也没有任何时间门槛。澳大利亚联邦警察的说法一样：只要你担心对方的安全或处境，又不知道人在哪里，就去当地警署报案。\n\n在中国，2014 年公安部刑侦局打拐办负责人公开澄清过：儿童、少女失踪或走失，监护人应立即报案，警方接报后第一时间立案调查，不需要等 24 小时。\n\n这句话在现实里确实有过影子。当年有评论指出，一些基层单位长期按「满 24 小时才立案」办事，公安部等部门 2009、2011 年多次要求儿童失踪必须立即立案后，执行上仍有参差。所以听过这个说法的人并不奇怪，只是它早就不该拦住任何人报警。",
    "origin": "影视剧常拿这 24 小时制造紧张感。2014 年电影《亲爱的》里一句「失踪超过 24 小时，警方才会立案」引起热议，公安部随即出面澄清。美国田纳西州一位办理失踪案的警探受访时也认为，好莱坞让这个说法一传再传。当时的报道还提到，银川一位母亲在 6 岁女儿走失后，听信这个说法，等了 24 小时才报警。",
    "instead": "担心就报，当下就报（中国拨 110）。带上近照，说清最后一次见到人的时间、地点、衣着和可能去的地方。失踪的是孩子、老人或身体、精神状况需要照护的人，更要抓紧。如果对方当场表示要等，可以明确说明情况紧急并要求登记。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Victoria Police —— Report a missing person",
        "url": "https://www.police.vic.gov.au/report-missing-person"
      },
      {
        "label": "澳大利亚联邦警察（AFP）—— Missing persons",
        "url": "https://afp.gov.au/our-services/national-policing-services/missing-persons"
      },
      {
        "label": "中新网转载《新京报》2014 ——「24小时才立案」，误解仍待消除",
        "url": "https://www.chinanews.com.cn/fz/2014/10-06/6651016.shtml"
      },
      {
        "label": "中央广电总台中国之声 2021 —— 千万记住！这事不要等24小时！（多彩贵州网转发于澎湃号）",
        "url": "https://m.thepaper.cn/newsDetail_forward_11434942"
      },
      {
        "label": "Police Magazine —— No Waiting: Detective Busts Missing Persons Myth",
        "url": "https://www.policemag.com/digital-cover-features/no-waiting-detective-busts-missing-persons-myth"
      }
    ]
  },
  {
    "id": "film-snakebite-cut-and-suck",
    "category": "film",
    "belief": "被毒蛇咬了，赶紧划开伤口把毒吸出来",
    "truth": "别划也别吸。先打急救电话，让伤者保持安静、尽量别动，等专业救治。",
    "detail": "美国国家医学图书馆的 MedlinePlus 明确写着：不要用刀片划开蛇咬伤口，不要用嘴吸毒。澳大利亚的 healthdirect 同样把划开、吸吮列为不该做的事。\n\n连专门的吸毒器械也不灵。2004 年一项研究给 8 名志愿者的小腿注入带放射标记的「模拟蛇毒」，用一款常见的吸毒泵抽了 15 分钟，抽出来的量只有注入量的约 0.04%。另一项用猪做的实验也没看到肿胀减轻，个别吸过的部位还出现了皮肤坏死。\n\n划一刀只会多添一个伤口。",
    "origin": "这招曾经是正经的急救建议。据德州公园与野生动物部的文章，到 19 世纪 50 年代，切开吸毒已是美国最常见的蛇咬处理法，带刀片和吸杯的蛇伤急救包卖出成千上万；美国红十字会 1978 年的指南里还写着严重时应立即切开抽吸。后来研究推翻了它，老西部片里的那一幕却一直留在人们脑子里。",
    "instead": "先打急救电话（中国 120，澳大利亚 000，美国 911）。离开蛇的活动范围，让伤者冷静、躺着或坐着别走动。不划、不吸、不冰敷、不扎止血带，也不要去抓蛇。包扎固定的方法各地指南不一，按接线员和当地指南的指示做。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "MedlinePlus（美国国家医学图书馆）—— Snake bites",
        "url": "https://medlineplus.gov/ency/article/000031.htm"
      },
      {
        "label": "healthdirect（澳大利亚）—— Snake bites",
        "url": "https://www.healthdirect.gov.au/accidents-and-injuries/bites-and-stings/snake-bites"
      },
      {
        "label": "Alberts et al., Annals of Emergency Medicine 2004 —— 吸毒泵抽取「模拟蛇毒」实验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14747805/"
      },
      {
        "label": "Bush et al., Wilderness & Environmental Medicine 2000 —— 吸毒器的猪模型实验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11055564/"
      },
      {
        "label": "Texas Parks & Wildlife —— Snake Bit!（1995，2008 修订）",
        "url": "https://tpwd.texas.gov/education/resources/texas-junior-naturalists/snakes-alive/snake-bit"
      },
      {
        "label": "Mental Floss —— Can You Actually Suck the Poison Out of a Snakebite?",
        "url": "https://www.mentalfloss.com/columns/survival-tactics/can-you-suck-poison-out-snakebite"
      }
    ]
  },
  {
    "id": "why-camel-hump-fat",
    "category": "why",
    "belief": "骆驼背上的驼峰是个水囊，里面存着水",
    "truth": "驼峰里装的是脂肪，一滴水也没存。",
    "detail": "英国自然历史博物馆说得很清楚：骆驼不在驼峰里储水，驼峰由脂肪组成。在食物和水都稀缺的地方，这份脂肪储备可以转化成能量，帮它撑过去。\n\n为什么脂肪要堆在背上？哺乳动物常把脂肪铺在身体各处，像裹了层毯子。骆驼把大部分脂肪集中到驼峰里，身体其他部位就更容易散热，适合炎热的环境。\n\n骆驼耐渴另有本事：尿很浓稠，粪便很干，很少出汗，体温还能随气温上下浮动。它能承受相当于体重三成的水分流失。喝起水来又快又多，喝下去的水进入消化和循环系统，用来补足身体缺掉的部分。",
    "origin": "驼峰常让人联想到骆驼长时间不喝水的本领，于是「里面装着水」听上去顺理成章。西德州农工大学一位物理学副教授的科普文章推测，骆驼能在很短时间内喝下大量的水，这可能也是误会的来源。",
    "instead": "看到驼峰，可以把它想成随身带的干粮袋。单峰驼一个袋子，双峰驼两个。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "英国自然历史博物馆 —— How do camels survive in deserts?",
        "url": "https://www.nhm.ac.uk/discover/how-do-camels-survive-in-deserts.html"
      },
      {
        "label": "Christopher S. Baird（West Texas A&M University）—— How much water can a camel store in its hump?",
        "url": "https://www.wtamu.edu/~cbaird/sq/2013/09/18/how-much-water-can-a-camel-store-in-its-hump/"
      }
    ]
  },
  {
    "id": "why-zebra-stripes-flies",
    "category": "why",
    "belief": "斑马的条纹是保护色，专门用来躲狮子",
    "truth": "条纹很难帮斑马瞒过狮子。目前证据最扎实的用处，是让吸血的马蝇难以落脚。",
    "detail": "2016 年，一组研究者把斑马照片处理成狮子和鬣狗眼中的样子。结果是：白天超过约 50 米、黄昏超过约 30 米，这些猎手就很难分辨出条纹，人眼却看得出。在斑马常待的开阔草地上，狮子认出它和认出个头相近的其他食草动物一样清楚。作者认为条纹极不可能是躲避天敌的伪装。\n\n苍蝇这边的证据就热闹多了。2019 年英国一个农场的观察里，落在斑马身上的马蝇比落在纯色马身上的明显更少；给马披上条纹布衣，身上被马蝇碰触和降落的次数大减，露在外面的头部则没有差别。录像显示，马蝇靠近条纹时没有减速，常常撞一下就走。\n\n谜还没有完全解开。2025 年一篇综述认为防虫说支持最强，但解释不了条纹的全部特点；2026 年也有研究提出，臀部的宽条纹可能仍和应付天敌有关。",
    "origin": "「条纹帮斑马藏身、躲过猎手」的想法流传了一百多年，听着很合理：黑白条纹好像能把身形打散，混进草丛树影。可人的眼睛比狮子分辨得细，人看到的花纹，狮子在远处未必看得见。",
    "instead": "想象一只马蝇正要降落，眼前黑白交错，刹车没踩好。讲给孩子听时可以补一句：科学家还在研究条纹的其他用处。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Melin et al., PLOS ONE 2016 —— 天敌、斑马和人眼中的斑马条纹",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0145679"
      },
      {
        "label": "Caro et al., PLOS ONE 2019 —— 马蝇在斑马与家马身边的行为",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210831"
      },
      {
        "label": "Ireland & Ruxton, Biological Reviews 2025 —— 斑马条纹各种假说的综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40745963/"
      },
      {
        "label": "Muhl-Richardson et al., Perception 2026 —— 臀部条纹与天敌视觉",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41295970/"
      }
    ]
  },
  {
    "id": "origin-nero-fiddle",
    "category": "origin",
    "belief": "罗马大火时，暴君尼禄一边看着火海一边拉小提琴",
    "truth": "小提琴要到大约一千五百年后的 16 世纪才在意大利出现。古代史家留下的说法是他「唱歌」，连这件事也有两种讲法。",
    "detail": "罗马大火发生在公元 64 年。小提琴最早在 16 世纪初的意大利制作出来，尼禄手里不可能有这件乐器。\n\n史家塔西佗写道，起火时尼禄在海滨城市安提乌姆，直到火势逼近自己的宫宅才返回罗马。他回来后开放战神广场和自家园林安置灾民，运来粮食、压低粮价。可是城里仍流传一个谣言：大火正烧着的时候，皇帝登上自己的私人舞台，吟唱特洛伊的陷落。塔西佗是把它当作谣言记下的。\n\n另一位史家苏埃托尼乌斯说得很肯定：尼禄在梅塞纳斯塔上观火，穿着演出服唱完了整部《伊利昂的陷落》。所以「唱歌」一事，古书里有分歧；「拉小提琴」则完全对不上年代。",
    "origin": "尼禄爱登台演唱，在古代记载里名声很差，「城在烧，皇帝在表演」的画面很早就有了。旧传说里他弹的是里拉琴一类的古乐器；英语成语 fiddle while Rome burns（大难当前却不理正事）让「拉琴」的画面深入人心。",
    "instead": "成语照样可以用，当作比喻就好。讲历史时可以说：「传说尼禄在大火中吟唱特洛伊的陷落，塔西佗记为谣言，苏埃托尼乌斯则信以为真。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "塔西佗《编年史》第 15 卷（英译，维基文库）",
        "url": "https://en.wikisource.org/wiki/The_Annals_(Tacitus)/Book_15"
      },
      {
        "label": "苏埃托尼乌斯《罗马十二帝王传·尼禄传》第 38 章（英译，维基文库）",
        "url": "https://en.wikisource.org/wiki/The_Lives_of_the_Twelve_Caesars/Nero"
      },
      {
        "label": "Wikipedia —— History of the violin（小提琴的出现年代）",
        "url": "https://en.wikipedia.org/wiki/History_of_the_violin"
      },
      {
        "label": "Wikipedia —— Great Fire of Rome（大火年代）",
        "url": "https://en.wikipedia.org/wiki/Great_Fire_of_Rome"
      },
      {
        "label": "Wiktionary —— fiddle while Rome burns（成语来历）",
        "url": "https://en.wiktionary.org/wiki/fiddle_while_Rome_burns"
      }
    ]
  },
  {
    "id": "origin-croissant-vienna-siege",
    "category": "origin",
    "belief": "可颂是 1683 年维也纳面包师为庆祝打退奥斯曼军队而发明的",
    "truth": "可颂的前身是弯月形的奥地利面点 kipferl，13 世纪就有记载，比维也纳之围早四百多年。",
    "detail": "可颂的造型来自奥地利的 kipferl。这种弯月形面点至少从 13 世纪起就出现在奥地利，记载可追到 1227 年，那时离 1683 年的维也纳之围还很远。\n\n流行的故事说，面包师天不亮干活时听见敌军挖地道，及时报了警，事后照着敌旗上的新月做出这款面包。有个版本连面包师的名字都有：彼得·文德勒（Peter Wendler）。奥地利农业部门的传统食品名录指出，这位师傅在 1680 年就去世了，没赶上三年后的围城。\n\n今天层层起酥的可颂出现得晚得多：19 世纪 30 年代末，奥地利军官奥古斯特·张（August Zang）在巴黎开了一家维也纳面包房；到 20 世纪初，法国面包师把 kipferl 的面团换成了加酵母的起酥面团。",
    "origin": "弯月形状很容易让人联想到旗帜上的新月，再配上一个半夜救城的面包师，一口点心就有了英雄故事。这类传说从 19 世纪起流传。",
    "instead": "可以说：「可颂的祖先是奥地利的 kipferl，在法国变成了今天的样子。」围城的故事当作传说来讲就好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "奥地利农业主管部门传统食品名录 —— Kipfel（德文）",
        "url": "https://www.bmluk.gv.at/themen/lebensmittel/trad-lebensmittel/backerzeugnisse/kipfel.html"
      },
      {
        "label": "Wikipedia —— Croissant（起源与传说一节）",
        "url": "https://en.wikipedia.org/wiki/Croissant"
      },
      {
        "label": "Wikipedia —— Kipferl",
        "url": "https://en.wikipedia.org/wiki/Kipferl"
      }
    ]
  },
  {
    "id": "zh-hegel-existence-is-reasonable",
    "category": "quote",
    "belief": "「存在即合理。」——黑格尔",
    "truth": "黑格尔的原话讲的是「合乎理性」与「现实」。他还特意说明，偶然存在的东西配不上「现实」这个称呼。",
    "detail": "这句话出自黑格尔《法哲学原理》序言，通行中译是：「凡是合乎理性的东西都是现实的，凡是现实的东西都是合乎理性的。」\n\n关键在「现实」二字。黑格尔后来在《小逻辑》导言里专门回应过批评：存在的东西有一部分只是现象，日常生活里人们随口把任何谬误、罪恶和转瞬即逝的事物都叫作现实，可偶然的存在担不起这个名称。\n\n这句话也确实有肯定现状的一面：恩格斯指出，每个历史阶段对它发生的时代和条件来说，都有它存在的理由。可条件一变，理由也会消失。按他的解释，现实性只属于那些同时具有必然性的东西；1789 年的法国君主制已经丧失必然性，革命就成了现实的一方。他由此推出一个反过来的命题：凡是现存的，都是应当灭亡的。",
    "origin": "原句在当年就引起争议，听上去像在替现状背书。进入中文后，「现实」容易被读成「存在」，「合乎理性」缩成「合理」，几经简化就成了五个字，常被用来劝人接受眼前的一切。",
    "instead": "引用时写全：「凡是合乎理性的东西都是现实的，凡是现实的东西都是合乎理性的。」想表达「事情发生总有原因」，直接这么说就好，不必请黑格尔作证。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "恩格斯《路德维希·费尔巴哈和德国古典哲学的终结》（中文马克思主义文库）",
        "url": "https://www.marxists.org/chinese/marx-engels/21/020.htm"
      },
      {
        "label": "黑格尔《小逻辑》导言 §6（英译，marxists.org）",
        "url": "https://www.marxists.org/reference/archive/hegel/works/sl/slintro.htm"
      },
      {
        "label": "赵妙法《「存在即合理」吗？》（爱思想）",
        "url": "https://www.aisixiang.com/data/28905.html"
      }
    ]
  },
  {
    "id": "world-galileo-and-yet-it-moves",
    "category": "quote",
    "belief": "伽利略被迫认错后低声说：「可是地球还是在转动啊。」",
    "truth": "迄今查不到可靠出处，最早能查到的是 1757 年巴雷蒂的《意大利书库》，距伽利略去世已一百多年。",
    "detail": "科学史家安东尼奥·法瓦罗（Antonio Favaro）花了几十年研究伽利略，他考订出这句话最早见于意大利作家朱塞佩·巴雷蒂（Giuseppe Baretti）1757 年在伦敦出版的《意大利书库》。书里的场面很生动：伽利略一获自由，抬头望天、低头看地，跺着脚说出了这句话。\n\n天体物理学家马里奥·利维奥（Mario Livio）在《科学美国人》撰文指出，当着审判者的面说这种话会极其危险。后来比利时出现过一幅带有这句格言的画，据称作于 1640 年代，可它的年代一直无法证实，还有一幅几乎一样的画作于 1837 年。\n\n他的结论是：这句话很可能是后人附会的。私下里有没有说过，没人能断定。",
    "origin": "巴雷蒂的故事短小有力，一个跺脚的动作就把不屈的科学家立了起来，此后被传记、课本和画作一再复述。",
    "instead": "可以说：「相传伽利略说过『可是它仍在转动』，这个说法到 18 世纪中叶才见于记载。」",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Mario Livio, Scientific American 2020 —— Did Galileo Truly Say, 'And Yet It Moves'?",
        "url": "https://www.scientificamerican.com/blog/observations/did-galileo-truly-say-and-yet-it-moves-a-modern-detective-story/"
      },
      {
        "label": "Wikiquote —— Galileo Galilei（Misattributed 一节）",
        "url": "https://en.wikiquote.org/wiki/Galileo_Galilei"
      }
    ]
  },
  {
    "id": "coffee-sobers-you-up",
    "category": "life",
    "belief": "喝多了，灌杯浓咖啡、冲个澡就醒酒了",
    "truth": "咖啡能赶走一点困意，判断力和协调性照样受酒精影响。醒酒靠时间。",
    "detail": "美国国家酒精滥用与酒精中毒研究所（NIAAA）把「喝咖啡能醒酒」直接列为误区：咖啡因也许能让人没那么困，对酒精造成的决策和协调问题没有帮助。身体需要时间把酒精代谢掉。\n\n实验室里看到的情况也类似。2001 年一项小型双盲试验让 15 名成年人饮酒后做模拟驾驶等测试：咖啡因让刹车反应快回来一部分，仍然比没喝酒时慢；另一项反应时间测试和身体摇晃程度则没有改善。\n\nNIAAA 还写道，没有办法让人醒得更快，只有时间管用，洗个澡也一样要等。对酒精过量的人，NIAAA 明确写着：冷水澡、热咖啡和散步都逆转不了酒精的作用，还可能让情况更糟。",
    "origin": "咖啡提神是实实在在的感受。人一精神起来，很容易以为自己也清醒了。影视剧里「灌咖啡、冲冷水」的桥段又让这套做法显得理所当然。",
    "instead": "喝了酒就别开车，喝完咖啡也一样，提前安排好代驾或公共交通。如果身边的人叫不醒、呼吸很慢或不规律、抽搐：先打急救电话，然后守在旁边，躺着的帮对方侧过身。别等所有危险信号都出现。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家酒精滥用与酒精中毒研究所（NIAAA）—— 节日饮酒真相（2025 年 12 月更新）",
        "url": "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/truth-about-holiday-spirits"
      },
      {
        "label": "NIAAA —— 识别酒精过量的危险信号",
        "url": "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose"
      },
      {
        "label": "Liguori & Robinson, Drug and Alcohol Dependence 2001 —— 咖啡因与酒后模拟驾驶",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11376916/"
      }
    ]
  },
  {
    "id": "kids-strength-training-height",
    "category": "move",
    "belief": "小孩子练力量会压得长不高",
    "truth": "有人指导、方法得当的力量训练，研究里没有看到它影响孩子长个子。",
    "detail": "2006 年一篇证据综述汇总了 22 份针对青春期前和青春早期孩子的力量训练研究：参加训练并没有影响身高和体重的增长，力气则明显变大。结论是，在有人监督、每个教练带的孩子不多的情况下，用重量和器械训练相对安全，对生长发育没有负面影响。\n\n这里的前提很要紧。这些研究里的训练多数只持续 8 到 12 周，又都有人看着。美国儿科学会同样提醒：没人指导地乱练，可能伤到脊柱的椎间盘和生长板，甚至有重物砸胸致死的个案。",
    "origin": "孩子骨头两端有还在生长的软骨（生长板），家长担心重物会把它压坏。没人指导时受伤的风险确实存在，这份担心慢慢被说成了「练了就长不高」。",
    "instead": "找合格的教练，保证有人看护，先学动作，再一点点加重量，用较轻的重量、较多的次数。骨骼成熟以前不要试最大重量，疼了就停。孩子有高血压、癫痫、心脏病等情况的，开始前先问医生。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Malina, Clinical Journal of Sport Medicine 2006 —— 青少年力量训练与生长发育的证据综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17119361/"
      },
      {
        "label": "美国儿科学会（AAP）HealthyChildren.org —— 力量训练问答（2011）",
        "url": "https://www.healthychildren.org/English/healthy-living/sports/Pages/Strength-Training.aspx"
      }
    ]
  },
  {
    "id": "yawn-brain-oxygen",
    "category": "sleep",
    "belief": "打哈欠是因为大脑缺氧",
    "truth": "实验里给人吸纯氧，哈欠并没有变少。「缺氧才打哈欠」在实验里没有得到支持。",
    "detail": "1987 年，心理学家 Provine 等人专门检验了这个说法：让大学年龄的受试者分别吸普通压缩空气、纯氧，以及二氧化碳含量偏高（3% 或 5%）的气体。如果缺氧或二氧化碳太多会引出哈欠，次数应该跟着变。结果纯氧和高二氧化碳都没有带来明显差别，呼吸频率倒是变快了。\n\n他们又让人运动到呼吸频率翻倍，打哈欠还是没有受影响。\n\n这是一项规模不大的老实验。2022 年一篇综述指出，打哈欠的主要作用到现在仍没有共识；那篇综述自己提出的假说是，哈欠也许靠调整肌肉、撑开气道来帮助长期供氧，这个想法还没有得到验证。",
    "origin": "打哈欠看上去就是一次又长又深的吸气，很像身体在「补气」。这个解释顺口又好懂，在被实验检验之前就已经流传很广。",
    "instead": "把哈欠当成一个普通的身体动作就好。犯困了就歇一歇，晚上睡够。开窗透气照常开，只是别指望靠多吸几口气把哈欠止住。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Provine 等，Behavioral and Neural Biology 1987 —— 吸入氧气、二氧化碳与运动对打哈欠的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3120687/"
      },
      {
        "label": "Doelman & Rijken, Sleep and Breathing 2022 —— 打哈欠与气道生理的范围综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35122606/"
      }
    ]
  },
  {
    "id": "film-pirates-walk-the-plank",
    "category": "film",
    "belief": "海盗抓到俘虏，最爱逼人蒙着眼走跳板掉进海里",
    "truth": "海盗的黄金时代（到 1730 年前后）里找不到走跳板的记录，这一幕主要是小说、戏剧和电影带火的。",
    "detail": "英国皇家格林尼治博物馆的说法很干脆：海盗没有让受害者走过跳板，他们要处置人，就直接扔下海，或者丢在荒岛上。把人放逐到无人小岛，也是船长维持纪律的一种惩罚。\n\n翻历史记录，能找到的走跳板事例很少，而且都发生在黄金时代结束很久以后，比如 1822 年和 1829 年的几桩记载。所以更稳妥的说法是：偶尔有人这么干过的记载，但它从来算不上海盗的招牌手段。",
    "origin": "英语里「走跳板」这个说法，18 世纪下半叶已经见于文字。后来史蒂文森的小说《金银岛》几次提到它，巴里的《彼得·潘》又让铁钩船长把它演成了重头戏，再往后的海盗片一部接一部地照着拍。",
    "instead": "看海盗片时尽管享受这场戏，把它当作故事里的经典桥段。想知道真实的海盗怎么惩罚人，可以去查「放逐荒岛」的记载，1704 年被留在孤岛上的水手塞尔柯克就是《鲁滨逊漂流记》的灵感来源（他当时是私掠船船员）。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "英国皇家格林尼治博物馆 —— Pirates: fact or fiction?",
        "url": "https://www.rmg.co.uk/stories/topics/pirates-fact-or-fiction"
      },
      {
        "label": "维基百科（英文）—— Walking the plank",
        "url": "https://en.wikipedia.org/wiki/Walking_the_plank"
      }
    ]
  },
  {
    "id": "film-gladiator-thumbs-down",
    "category": "film",
    "belief": "古罗马角斗场上，观众拇指朝下，就是要处死输掉的角斗士",
    "truth": "古罗马人到底怎么比这个手势，史料没讲清楚；「朝下处死、朝上饶命」这套主要是被一幅 19 世纪油画带红的。",
    "detail": "拉丁文里留下的说法是「pollice verso」，字面意思只是「转动拇指」，往哪边转、怎么转，并没有交代。后人从文献和文物里推测，拇指朝上、朝下、横放、握进拳头里，几种可能都有人提。\n\n一种解读是情况和今天的印象相反：拇指按在握拳的食指上表示饶命，竖起拇指才是要命。古典学者科贝尔持这种看法，1880 年的一部拉丁语词典也这样释义，但学界仍无定论。老普林尼还记过一句俗语：表示赞许时要「按下拇指」。古罗马诗人马提亚尔还提到过，观众为角斗士求情时会挥手帕或大声呼喊。",
    "origin": "1872 年，法国画家热罗姆画了《Pollice Verso》（常译《拇指朝下》），画中观众席上的女祭司把拇指向下一指。画作广为流传，这个手势也跟着定型。2000 年的电影《角斗士》受这幅画启发，片中皇帝用拇指朝上表示饶命。",
    "instead": "看到影视里的拇指手势，可以当作现代人通用的视觉语言。要向人介绍古罗马，说「他们用拇指表态，具体手势至今有争议」就够准确。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "James Grout, Encyclopaedia Romana（芝加哥大学网站）—— The Gladiator and the Thumb",
        "url": "https://penelope.uchicago.edu/~grout/encyclopaedia_romana/gladiators/polliceverso.html"
      },
      {
        "label": "维基百科（英文）—— Pollice verso",
        "url": "https://en.wikipedia.org/wiki/Pollice_verso"
      }
    ]
  },
  {
    "id": "why-moths-circle-lights",
    "category": "why",
    "belief": "飞蛾扑火，是因为它喜欢光，看见亮处就直冲过去",
    "truth": "拍摄发现，飞虫在灯边主要是把后背转向亮处，结果绕着灯打转，脱不了身。",
    "detail": "2024 年，一个研究团队在实验室用动作捕捉、在哥斯达黎加野外用立体摄像，记录了蛾、蜻蜓等昆虫在灯光周围的三维飞行轨迹。它们并没有对准灯直飞，常见的动作是侧身绕圈、向上爬到失速，或者飞到灯上方时翻个身栽下来。共同点是后背总朝着灯。\n\n这和昆虫认方向的老办法有关：自然环境里最亮的一面通常是天空，让后背对着亮处，就能分清上下。一盏近处的灯冒充了天空，身体跟着它校正，飞行路线就乱了。\n\n研究者认为这是目前最说得通的解释。仍有没弄清的地方，比如有一种夹竹桃天蛾在实验室里几乎不受影响；灯在远处能起多大作用，也还需要更多数据。",
    "origin": "「飞蛾扑火」是流传很久的成语。关于原因，过去常见的猜想有：飞虫把灯当月亮导航、想从亮处逃出去、被灯的热量吸引，或被强光晃瞎。过去很难在暗处追踪小虫的飞行姿态，这些说法一直缺少直接检验。",
    "instead": "想少招飞虫、也少困住它们，可以关掉不必要的灯，给灯加罩让光只照向下方，避免朝天打光，也少让地面反光。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Fabian et al., Nature Communications 2024 —— Why flying insects gather at artificial light（NSF 公共存档全文）",
        "url": "https://par.nsf.gov/servlets/purl/10503365"
      },
      {
        "label": "帝国理工学院新闻 2024 —— Flying insects become disorientated and trapped by artificial light",
        "url": "https://www.imperial.ac.uk/news/251217/"
      }
    ]
  },
  {
    "id": "why-chameleons-change-colour",
    "category": "why",
    "belief": "变色龙练出大幅变色的本事，是为了跟着背景换颜色、藏起来",
    "truth": "比较研究发现，这身大幅变色的本事，主要是为了给同类发信号演化出来的。",
    "detail": "雄性之间对峙、向雌性求偶时，变色龙常换上很扎眼的颜色。一项针对南非侏儒变色龙的比较研究发现，变色本领越强的种类，亮出来的信号在同类眼里跟环境反差越大；研究者没有找到证据说明这种本领是为了适应各种背景而演化出来的。\n\n体温也有份：变成深色可以多吸收光和热，变浅则多反射一些。\n\n伪装当然也有。有一种侏儒变色龙面对鸟和蛇时会做出不同的颜色反应。只是大幅度换色的主要用途，通常在交流上。\n\n至于怎么变，日内瓦大学团队在豹变色龙身上发现，皮肤里有一层排列整齐的微小晶体，调整晶体间距，反射出的颜色就跟着变。",
    "origin": "变色龙和章鱼这类动物的变色本领，从亚里士多德的《动物志》起就常出现在传说和大众文化里。2008 年那项研究的作者也写明，大家普遍以为这种本领是为伪装而来的。",
    "instead": "看到一只变色龙突然变得鲜艳，可以猜它多半在跟同类打交道，比如示威或求偶；也可能跟体温有关。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Stuart-Fox & Moussalli, PLoS Biology 2008 —— Selection for social signalling drives the evolution of chameleon colour change",
        "url": "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.0060025"
      },
      {
        "label": "Teyssier et al., Nature Communications 2015 —— Photonic crystals cause active colour change in chameleons（PMID 25757068）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25757068/"
      },
      {
        "label": "Stuart-Fox et al., Biology Letters 2008 —— Predator-specific camouflage in chameleons（PMID 18492645）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18492645/"
      },
      {
        "label": "维基百科（英文）—— Chameleon",
        "url": "https://en.wikipedia.org/wiki/Chameleon"
      }
    ]
  },
  {
    "id": "origin-salary-salt-soldiers",
    "category": "origin",
    "belief": "古罗马士兵的军饷是用盐发的，英文 salary（薪水）就是这么来的",
    "truth": "古代文献里找不到罗马军队用盐发饷的记载。salary 确实跟拉丁语的「盐」沾亲，两者怎么连上的，至今没有定论。",
    "detail": "先说对的一半：英文 salary 来自拉丁语 salarium，意思是按期发给人的一笔钱；这个词又和「盐」（sal）有关。\n\n常被搬出来作证的是老普林尼《博物志》第 31 卷。他说盐也牵连到官职和军务，salarium 一词由此得名。关于薪水，他只交代了这一点，没有说士兵领到手的是盐，也没有说这笔钱是拿去买盐的。\n\n「买盐钱」是后来的词典编者给出的推测，拉丁文里设想中的 salarium argentum（盐银）这个说法，在古代文献中并没有出现过。推测可以成立，只是还缺证据；「直接发盐」就走得更远了。",
    "origin": "古典学者 Peter Gainsford 梳理过这条线：18、19 世纪的拉丁语词典为了解释词源，推想 salarium 原本是给士兵买盐的钱；据他用 Google Books 做的检索，「士兵拿盐当工资」的讲法大约从 1860 年代开始见于书刊，之后越传越具体。",
    "instead": "可以这样讲：「salary 来自拉丁语 salarium，和盐有关，具体缘由已经说不清了。」听到「罗马人发盐当工资」，当作一个流传很广的故事就好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Peter Gainsford (Kiwi Hellenist), 2017 —— 罗马士兵领盐当工资吗",
        "url": "https://kiwihellenist.blogspot.com/2017/01/salt-and-salary.html"
      },
      {
        "label": "老普林尼《博物志》第 31 卷第 89 节（拉丁原文，维基文库）",
        "url": "https://la.wikisource.org/wiki/Naturalis_Historia/Liber_XXXI"
      },
      {
        "label": "Wiktionary —— salary 词源",
        "url": "https://en.wiktionary.org/wiki/salary"
      }
    ]
  },
  {
    "id": "origin-kangaroo-i-dont-understand",
    "category": "origin",
    "belief": "袋鼠的英文 kangaroo，在原住民语言里的意思是「我听不懂」",
    "truth": "kangaroo 就是当地 Guugu Yimidhirr 语里一种大袋鼠的名字，库克一行记下来的词没有记错。",
    "detail": "流传的版本很生动：1770 年库克船长的队伍在澳大利亚东北部靠岸，指着一只蹦跳的动物问当地人那叫什么，对方回答「kangaroo」，意思是「我听不懂你说什么」，英国人就当成了名字。\n\n库克的日记里写着，当地人把这种动物叫 Kangooroo 或 Kanguru。语言学家后来在当地做调查，确认 Guugu Yimidhirr 语里的 gangurru 指一种体型大的袋鼠。《麦考瑞词典》的文章也说，这个词指某一类黑色或灰色大袋鼠的雄性，当地语言对不同的袋鼠分得很细。",
    "origin": "疑问起于 1820 年前后。航海家菲利普·金到同一地区记录词汇，别的词都和库克的记录对得上，唯独袋鼠他记到的是另一个词 menuah，可能是泛指「能吃的动物」的 minha。两份记录对不上，人们就开始猜库克当年是不是听岔了，「我听不懂」的故事由此有了生长的空间。这个说法到 1970 年代被语言研究推翻，至今仍在流传。",
    "instead": "讲词源时可以说：「kangaroo 来自澳大利亚东北部 Guugu Yimidhirr 语的 gangurru。」也值得记住这个词的主人：当地的原住民和他们的语言。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《麦考瑞词典》博客 2019 —— kangaroo 词源辨误",
        "url": "https://www.macquariedictionary.com.au/the-origin-of-kangaroo-getting-to-the-bottom-of-an-australian-furphy/"
      },
      {
        "label": "《库克船长第一次环球航行日记》（古登堡计划全文）",
        "url": "https://www.gutenberg.org/cache/epub/8106/pg8106.txt"
      },
      {
        "label": "Wikipedia —— Kangaroo（词源一节）",
        "url": "https://en.wikipedia.org/wiki/Kangaroo"
      }
    ]
  },
  {
    "id": "world-lincoln-sharpen-the-axe",
    "category": "quote",
    "belief": "「给我六个小时砍树，我会用前四个小时磨斧头。」——林肯",
    "truth": "迄今查不到林肯说过这话的可靠出处；最早能查到的是 1944 年一位牧师引用的无名伐木工的话。",
    "detail": "林肯 1865 年去世。目前能查到的最早版本出现在 1944 年 12 月：美国俄克拉何马城的牧师 W. H. Alexander 讲「准备」的重要，引了一位无名伐木工的话，时间单位还是分钟。此后一些年里，它仍以无名樵夫、伐木人的名义流传。\n\n「磨斧头花的时间值得」这个意思更早就有。1901 年 Josiah Strong 在一本写给青年的书里说过：花在磨斧头上的时间，大可以从挥斧头的时间里省出来。那里同样没有提到林肯。",
    "origin": "现在查到的第一次署名林肯，是 1960 年一份行业刊物上的钻探设备广告，说的是几分钟。后来分钟变成了小时，1983 年的励志书里已经是「小时」版本，林肯的名字也就一路跟着。",
    "instead": "想用就用这个道理：「有句老话说，动手前先把斧头磨快。」不必署名。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2014 —— 磨斧头名言考",
        "url": "https://quoteinvestigator.com/2014/03/29/sharp-axe/"
      },
      {
        "label": "Abraham Lincoln Research Site（Roger J. Norton）—— 未经证实的林肯语录",
        "url": "https://rogerjnorton.com/Lincoln56.html"
      },
      {
        "label": "Josiah Strong《The Times and Young Men》1901（Internet Archive 全文）",
        "url": "https://archive.org/download/timesyoungmen00stroiala/timesyoungmen00stroiala_djvu.txt"
      }
    ]
  },
  {
    "id": "world-churchill-going-through-hell",
    "category": "quote",
    "belief": "「如果你正在穿越地狱，那就继续走。」——丘吉尔",
    "truth": "迄今查不到丘吉尔说过或写过这句话；目前最早能查到的版本出现在 1943 年，没有署任何名人。",
    "detail": "研究丘吉尔的机构态度很清楚。国际丘吉尔学会把它列在误传名言里，指出丘吉尔的著述和讲话中找不到这句话；《Finest Hour》丘吉尔研究刊物 2009 年也写道，在他本人以及关于他的约五千万词出版文字里无法核实。\n\n目前能查到的最早版本，是 1943 年 10 月《基督教科学箴言》周刊（Christian Science Sentinel）上的一段对话，说话的是没有姓名的人。1969 年同一刊物又出现过一次，仍然没有署名。",
    "origin": "1990 年代它以「别停下」「继续走」几种样子在报刊和书里流传。现在查到的第一次和丘吉尔挂钩，是 1995 年美国一家报纸对某公司股东会的报道，那时丘吉尔已去世三十年。",
    "instead": "喜欢这句话可以照用，说「有句话讲」就好。要引丘吉尔，请引能在他讲话或著作里查到篇目的句子。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "国际丘吉尔学会 —— 误归于丘吉尔的名言",
        "url": "https://winstonchurchill.org/resources/quotes/quotes-falsely-attributed/"
      },
      {
        "label": "Quote Investigator, 2014 —— 「继续走」名言考",
        "url": "https://quoteinvestigator.com/2014/09/14/keep-going/"
      }
    ]
  },
  {
    "id": "spinach-tofu-stones",
    "category": "eat",
    "belief": "菠菜和豆腐不能一起吃，会长结石",
    "truth": "钙和草酸在肠道里先结合，身体吸收的草酸反而变少。含钙的豆腐配菠菜，这道菜可以放心做。",
    "detail": "菠菜的草酸确实多，豆腐常常含钙，两样碰在一起会结合成草酸钙。担心的人想到的是这一步，关键在于它发生在哪里：在肠道里结合的草酸钙不容易被吸收，大部分随粪便排出去。\n\n人体试验支持这一点。1997 年一项研究让受试者喝下草酸，同时补钙，草酸的吸收率从单喝草酸时的约 18% 降到 7%～8%。2003 年另一项 10 人的试验里，菠菜配上酸奶油和加钙牛奶吃，尿里排出的草酸比单吃菠菜少。这些试验用的是钙剂和奶制品，直接拿豆腐做的人体试验迄今没有找到，对豆腐的判断是按钙的作用推出来的。2004 年一项德国研究还测到，每天吃进的钙在 200 到 1200 毫克之间时，钙越多，草酸吸收得越少。\n\n代价在钙这一头：和草酸结合掉的那部分钙，身体也很难吸收。所以别把这道菜当成补钙的主力。\n\n菠菜本身倒值得留意。一项跟踪二十多万人的研究发现，经常吃菠菜的男性和年长女性，肾结石风险高一些，年轻女性没有看到这种关联；该研究的作者同时写明，这些数据并不足以把膳食草酸认定为肾结石的主要风险因素。豆制品自身也带草酸，不同产品差别很大。得过结石的人，吃多少要听医生或营养师的。",
    "origin": "菠菜涩口，涩味和草酸有关；草酸遇钙生成草酸钙，而草酸钙正是常见肾结石的主要成分。几步一连，就成了「这两样同吃会长结石」。",
    "instead": "照常吃。菠菜可以先下开水煮一下、把水倒掉：对多种蔬菜的测定显示，水煮能减少可溶性草酸。补钙另靠牛奶、酸奶这类食物。得过草酸钙结石的人，菠菜本身就要少吃，具体问医生。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Liebman & Chai, Am J Clin Nutr 1997 —— 同时摄入钙对草酸吸收的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9129476/"
      },
      {
        "label": "Brogren & Savage, Asia Pac J Clin Nutr 2003 —— 菠菜配奶制品时草酸的吸收",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12810415/"
      },
      {
        "label": "Taylor & Curhan, J Am Soc Nephrol 2007 —— 草酸摄入与肾结石风险",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17538185/"
      },
      {
        "label": "von Unruh et al., J Am Soc Nephrol 2004 —— 草酸吸收与每日钙摄入量的关系",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15153567/"
      },
      {
        "label": "Chai & Liebman, J Agric Food Chem 2005 —— 烹调方式与蔬菜草酸含量",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15826055/"
      },
      {
        "label": "Massey et al., J Agric Food Chem 2001 —— 大豆与豆制品的草酸含量",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11559120/"
      },
      {
        "label": "美国国家糖尿病、消化与肾病研究所（NIDDK）—— 肾结石的饮食",
        "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition"
      },
      {
        "label": "英国国民保健署（NHS）—— 纯素饮食中的钙来源",
        "url": "https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/the-vegan-diet/"
      }
    ]
  },
  {
    "id": "strength-training-makes-stiff",
    "category": "move",
    "belief": "练力量会把人练僵硬，肌肉越练柔韧性越差",
    "truth": "对照研究里，做力量训练的人关节活动范围平均变大了。",
    "detail": "2023 年一项汇总了 55 项研究的分析发现，长期做力量训练能增加关节活动范围，平时不运动的人进步更明显。和专门做拉伸相比，两者没有看出差别。\n\n2025 年另一项汇总 36 项研究、约 1500 名健康成年人的分析，方向一致。它同时提醒：纳入的研究质量普遍不理想，结果差异也大，还不能把话说死。\n\n还有两个限定。只用自身体重做动作的训练，在 2023 年那项分析里没有带来明显改善，加了器械或重量的才有。这些研究考察的是一段时间的普通训练，健美选手那种极大的肌肉量不在结论范围里。",
    "origin": "大块头看上去动作受限，刚练完的酸胀和发紧也很像「变僵了」。两种印象叠在一起，力量和柔韧就被当成了此消彼长的两头。",
    "instead": "想练力量就练，动作在舒服可控的范围内尽量做完整。舞蹈、体操这类需要很大柔韧度的项目，照常保留专门的拉伸。关节有伤或做某个动作会痛，先找医生或物理治疗师看看。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Alizadeh et al., Sports Medicine 2023 —— 力量训练与关节活动范围的系统综述和荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36622555/"
      },
      {
        "label": "Favro et al., Journal of Strength and Conditioning Research 2025 —— 力量训练对健康成年人柔韧性的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39787531/"
      },
      {
        "label": "Afonso et al., Healthcare 2021 —— 力量训练与拉伸改善活动范围的比较",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33917036/"
      }
    ]
  },
  {
    "id": "coffee-stunts-growth",
    "category": "eat",
    "belief": "小孩子喝咖啡会长不高",
    "truth": "没有可靠证据说咖啡让人长不高。孩子少碰咖啡因仍然有道理，理由在别处。",
    "detail": "哈佛医学院旗下的健康网站写得很直接：没有科学上站得住的证据表明咖啡会妨碍长个子。身高主要取决于父母的身高，以及成长期间的饮食和整体健康。\n\n这个说法多半绕道骨质疏松而来。早年有研究发现喝咖啡的人骨质疏松风险偏高，后来看，更可能的原因是这些人牛奶和钙摄入得少。一项跟踪 81 名少女从 12 岁到 18 岁的研究也发现，咖啡因摄入量和骨量增长没有关联。这项研究里的人喝得都不多，大量饮用的情况它回答不了。MedlinePlus 也提醒，大量咖啡因可能妨碍钙吸收、让骨头变薄。这关系到骨头健康，身高方面仍然没有证据。\n\n给孩子控制咖啡因另有原因。美国国家医学图书馆的 MedlinePlus 写到：美国儿科学会不鼓励儿童和青少年摄入咖啡因，尤其是能量饮料；含咖啡因的饮料如果顶掉了牛奶这类饮品，会影响营养；咖啡因还会压低食欲。",
    "origin": "「咖啡伤骨头」的早年印象，加上大人想让孩子少喝咖啡时需要一个孩子听得进去的理由，「会长不高」就很好用。",
    "instead": "孩子想喝提神饮料，可以直接说实话：影响睡眠和胃口，还容易挤掉牛奶。奶茶、可乐、能量饮料里也有咖啡因，一起算上。大人如果小时候喝过几口咖啡，也不必担心自己因此矮了一截。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "哈佛健康出版社（Harvard Health Publishing）—— 咖啡真的会妨碍长高吗？（2020）",
        "url": "https://www.harvardhealth.org/healthy-aging-and-longevity/can-coffee-really-stunt-your-growth"
      },
      {
        "label": "Lloyd et al., Journal of the American College of Nutrition 1998 —— 咖啡因摄入与青春期骨量增长",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9791842/"
      },
      {
        "label": "MedlinePlus（美国国家医学图书馆）—— 饮食中的咖啡因",
        "url": "https://medlineplus.gov/ency/article/002445.htm"
      }
    ]
  },
  {
    "id": "why-porcupine-cannot-shoot-quills",
    "category": "why",
    "belief": "豪猪遇到危险，会把身上的刺像箭一样射出去",
    "truth": "豪猪射不出刺。刺长得很松，别的动物一碰就可能扎在身上、从豪猪身上脱落。",
    "detail": "豪猪的刺其实是特化的毛发，主要成分是角蛋白，和我们的头发、指甲一样。每根刺的根部有肌肉，受惊时能让刺竖起来，整只动物一下子显得大了许多。美国圣迭戈动物园和纽约州立大学环境科学与林业学院的资料说得一致：它能竖刺，但不能把刺发射或抛出去。\n\n它的厉害之处在于「松」。刺和皮肤连得不牢，别的动物一碰上去，刺就留在对方身上；生活在美洲的豪猪还会甩动带刺的尾巴主动拍打。刺像毛发一样会自然脱落，抖身子的时候，松动的刺也可能飞出来一些，只是不具杀伤力。",
    "origin": "这个说法很古老。古罗马的老普林尼在《博物志》里写道，豪猪绷紧皮肤就能让刺飞出，猎犬扑上来会被扎到嘴，离得远的也射得到。纽约州立大学的资料推测了一个可能的来由：豪猪的尾巴甩到石头之类的硬物上时，刺会脱落飞起来，旁人看着就像是它在投射。",
    "instead": "把豪猪的刺理解成「一碰就掉的防身盔甲」，它需要对方靠近才起作用。在野外或动物园看到豪猪竖起刺，就是它在说「别过来」，保持距离、安静观看就好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国圣迭戈动物园 —— Porcupine",
        "url": "https://animals.sandiegozoo.org/animals/porcupine"
      },
      {
        "label": "纽约州立大学环境科学与林业学院 —— Porcupine",
        "url": "https://www.esf.edu/aec/adks/mammals/porcupine.php"
      },
      {
        "label": "老普林尼《博物志》第 8 卷第 125 节（Rackham 等英译，维基文库）",
        "url": "https://en.wikisource.org/wiki/Natural_History_(Rackham,_Jones,_%26_Eichholz)/Book_8"
      }
    ]
  },
  {
    "id": "why-ostrich-head-in-sand",
    "category": "why",
    "belief": "鸵鸟遇到危险，会把头埋进沙子里，以为这样就安全了",
    "truth": "鸵鸟不会靠埋头躲危险。它会跑；躲藏时则趴下，把头颈平贴在地上。",
    "detail": "鸵鸟腿长善跑，是跑得最快的两足动物之一，时速可以超过 70 公里。需要躲藏时，它会伏在地上，把头和脖子放平，远远看去像一个土堆；栖息地又热又干，地面蒸腾的热浪让这层伪装更难看破。头颈贴着地，也就容易让人以为脑袋钻进了土里。\n\n还有一个容易看错的场景。鸵鸟的巢是在地上刨出的浅坑，孵蛋期间亲鸟要低下头去翻蛋。美国史密森尼国家动物园认为，这个动作可能正是传言的由来。另外，鸵鸟会吞沙子和小石子帮助磨碎食物，低头啄食时也可能让人误会。",
    "origin": "古罗马的老普林尼在《博物志》里写过，鸵鸟把头颈伸进灌木丛，就以为全身都藏好了。注意他说的是灌木丛；一般认为传言很可能由此开始，而今天流传最广的版本说的是沙子。英语里的「ostrich effect」（鸵鸟效应）也由这个误会而来，指回避不想面对的信息。",
    "instead": "「鸵鸟心态」当比喻用没有问题，大家都听得懂。讲到真实的鸵鸟时，可以换一个画面：它趴低身子悄悄隐蔽，该跑的时候跑得飞快。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国史密森尼国家动物园 —— Ostrich",
        "url": "https://nationalzoo.si.edu/animals/ostrich"
      },
      {
        "label": "维基百科（英文）—— Common ostrich",
        "url": "https://en.wikipedia.org/wiki/Common_ostrich"
      },
      {
        "label": "老普林尼《博物志》第 10 卷第 1 章（Bostock 与 Riley 英译，Perseus）",
        "url": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.02.0137%3Abook%3D10%3Achapter%3D1"
      }
    ]
  },
  {
    "id": "film-hollywood-frog-ribbit",
    "category": "film",
    "belief": "电影里夜晚响起的那片蛙声，就是故事发生地的青蛙在叫",
    "truth": "未必。那声「ribbit」来自北美西海岸的几种合唱蛙，好莱坞把它配进了世界各地的夜色里。",
    "detail": "世界上的蛙叫声五花八门。英语里拟作「ribbit」的叫声，属于北美西海岸的太平洋合唱蛙和它的近亲。研究西部爬行和两栖动物的网站 California Herps 说，下加利福尼亚树蛙有一种两段式叫声，常被描述成「rib-it」；它的叫声被好莱坞电影广泛用作夜晚背景音，连故事发生地远在它分布区之外的片子也照用；另有两种近亲的叫声和它一模一样。\n\n于是银幕上常有「串场」。《高地新闻》刊登的一封读者来信举过例子：2000 年的影片《逃狱三王》中，密西西比的一只豹蛙也发出了「ribbit」。",
    "origin": "原因很实在：这些蛙在好莱坞一带很常见，录音师就近就能录到。普吉特湾大学的博物馆资料认为，电影拍得多了，这声叫唤就成了许多人心目中的标准蛙叫。据上述读者来信，斯坦福大学教授 George Myers 早在 1951 年就撰文谈过电影业怎样把这种蛙声传遍各地。",
    "instead": "看电影时可以玩个小游戏：故事发生在非洲、亚洲或美国南方，背景里却响起「ribbit」，很可能是美国西海岸的合唱蛙在客串。想认识身边的青蛙，晚上到水边听一听，本地的蛙有自己的唱法。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "California Herps —— 下加利福尼亚树蛙的叫声",
        "url": "https://www.californiaherps.com/frogs/pages/p.hypochondriaca.sounds.html"
      },
      {
        "label": "普吉特湾大学自然历史博物馆 —— Pacific Treefrog",
        "url": "https://www.pugetsound.edu/puget-sound-museum-natural-history/exhibits/terrestrial-panel/pacific-treefrog"
      },
      {
        "label": "《高地新闻》读者来信，Richard G. Zwiefel 2011 —— The “ribbit” heard ’round the world",
        "url": "https://www.hcn.org/issues/43-7/the-ribbit-heard-round-the-world/"
      },
      {
        "label": "KQED —— Michael Ellis, Hollywood Frogs",
        "url": "https://www.kqed.org/perspectives/201601135544/hollywood-frogs"
      }
    ]
  },
  {
    "id": "film-cavemen-with-dinosaurs",
    "category": "film",
    "belief": "远古时候，原始人和恐龙生活在一起，还常常和恐龙搏斗",
    "truth": "人和非鸟类恐龙从未同时生活过。它们在大约 6600 万年前就消失了，比人类出现早得多。",
    "detail": "英国自然历史博物馆的资料说，非鸟类恐龙生活在大约 2.45 亿到 6600 万年前，比最早的现代人早了许多百万年。美国地质调查局回答「人和恐龙是否同时生活过」时，第一个词就是「No」。\n\n有两点补充很有意思。恐龙时代确实已经有哺乳动物，包括个头像鼩鼱的早期灵长类，所以我们的远亲见过恐龙。另外，许多古生物学家认为鸟类是恐龙的直系后代，从这个意义上说，今天的人每天都在和恐龙的后代做邻居。",
    "origin": "让原始人和恐龙同框是电影里的老套路。1966 年的英国影片《公元前一百万年》就是代表：它翻拍自 1940 年的同类影片，恐龙由特效大师雷·哈里豪森用定格动画制作。这类影片本来就是奇幻冒险，并没有按地质年代来编排。",
    "instead": "把这类电影当奇幻故事欣赏就好。给孩子讲的时候，可以画一条时间线：恐龙在很远的一头退场，人类在最靠近今天的一小段才登场。想在现实里看恐龙的亲戚，抬头看看鸟。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国地质调查局 —— Did People and Dinosaurs Live at the Same Time?",
        "url": "https://pubs.usgs.gov/gip/dinosaurs/people.html"
      },
      {
        "label": "英国自然历史博物馆 —— When did dinosaurs live?",
        "url": "https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html"
      },
      {
        "label": "维基百科（英文）—— One Million Years B.C.",
        "url": "https://en.wikipedia.org/wiki/One_Million_Years_B.C."
      }
    ]
  },
  {
    "id": "origin-nylon-new-york-london",
    "category": "origin",
    "belief": "尼龙（nylon）这个名字，是纽约（NY）和伦敦（LON）两个地名拼起来的",
    "truth": "这种纤维是美国杜邦公司研发的，伦敦的机构没有参与；名字是公司内部从几百个候选里反复改出来的。",
    "detail": "尼龙出自美国杜邦公司的实验室。化学史专栏作者延森（William B. Jensen）2005 年在《化学教育杂志》上写道，新材料的候选名字超过 350 个，最后由公司的管理层拍板选出；「纽约加伦敦」是外界后来给它安上的解读之一。\n\n名字具体怎么改出来的，有一条杜邦方面的线索：据 1941 年时任尼龙部门经理格拉丁（Ernest Gladding）的说法，名字起初是 Nuron，倒过来拼正是 no run（不脱丝）。因为和已有商标太接近，改成 Nilon，再把 i 换成 y，免得读音含糊。\n\n细节上还有另一种说法：1940 年杜邦的一位员工解释，nyl 三个字母是随意定的，on 则仿照棉（cotton）、人造丝（rayon）的词尾。两种说法都和纽约、伦敦无关。",
    "origin": "1939 年纽约世界博览会前后，尼龙走到公众面前。据延森记述，有博览会观众以为名字来自地标尖塔 Trylon，也有人把它拆成 New York 和 London。后一种拆法字母对得上、两座城市又够有名，于是一直传到今天。",
    "instead": "介绍尼龙时可以说：「这是杜邦公司造出来的商品名，词本身没有特定含义，起名时考虑过 no run（不脱丝）这个意思。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "William B. Jensen, J. Chem. Educ. 82 (2005) 676 ——「尼龙」名称的由来",
        "url": "https://homepages.uc.edu/~jensenwb/reprints/112.%20Nylon.pdf"
      },
      {
        "label": "美国科学史研究所《Distillations》—— Nylon: A Revolution in Textiles",
        "url": "https://www.sciencehistory.org/stories/magazine/nylon-a-revolution-in-textiles/"
      },
      {
        "label": "维基百科（英文）—— Nylon（词源一节）",
        "url": "https://en.wikipedia.org/wiki/Nylon"
      }
    ]
  },
  {
    "id": "origin-chop-suey-li-hongzhang",
    "category": "origin",
    "belief": "美式中餐「杂碎」（chop suey），是 1896 年李鸿章访美时发明出来的",
    "truth": "李鸿章踏上美国之前，「炒杂碎」早已出现在美国的英文报刊上。",
    "detail": "旅美华人王清福 1884 年在《布鲁克林鹰报》介绍中餐时就提到杂碎，称它可算中国的「国菜」。1888 年他又撰文说，「炒杂碎」是中国食客的一道主菜，用鸡杂、蘑菇、笋尖、豆芽等烹成。这比李鸿章 1896 年访美早了八到十二年。\n\n历史学者于仁秋专门考证过这件事：李鸿章随行带着自己的厨师；纽约华人商会设宴那天，他因手指被车门夹伤没有出席；于仁秋查遍《纽约时报》对他访美的报道，没见到一个字提到杂碎。\n\n至于这道菜的老家，一些研究者认为它和广东台山一带的「杂碎」有渊源。李鸿章访美确实让它声名大噪，出名和发明是两回事。",
    "origin": "李鸿章 1896 年访美轰动一时。于仁秋推测，一些华人餐馆老板借这股热度，把杂碎宣传成李鸿章爱吃的菜。梁启超 1903 年游美时记下，杂碎馆的菜单上往往大书「李鸿章杂碎」。后来的讲述越添越细，连宴会地点和老厨师的急智都有了。",
    "instead": "可以这样讲这段故事：「杂碎是早期华人移民带到美国、又不断改良的菜，李鸿章访美帮它打响了名气。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "于仁秋《杂碎考》（文学城博客转载）",
        "url": "https://www.wenxuecity.com/blog/201109/7358/31006.html"
      },
      {
        "label": "维基百科（英文）—— Chop suey",
        "url": "https://en.wikipedia.org/wiki/Chop_suey"
      }
    ]
  },
  {
    "id": "world-yeats-filling-of-a-pail",
    "category": "quote",
    "belief": "「教育不是注满一桶水，而是点燃一把火。」——叶芝",
    "truth": "在叶芝那里查不到这句话；这个比喻的源头是约一千九百年前普鲁塔克的文章。",
    "detail": "名言考据网站 Quote Investigator 没有找到叶芝说过或写过这句话的实质证据。\n\n这个意思在普鲁塔克的《论听讲》里写得很清楚。1927 年洛布古典丛书的英译大意是：心智并不像瓶子那样需要灌满，它像木柴，只需要引火，激起独立思考的冲动和求真的热望。原文说的是「瓶」和「木柴」，今天流行的「桶」和「火」是后人压缩、换词的版本。\n\n普鲁塔克是公元 1 至 2 世纪的希腊语作家。这段话本是劝年轻人听课时别光等着老师喂，要自己动脑把道理接着想下去。",
    "origin": "Quote Investigator 追到一条线索：1968 年斯威尼（James Johnson Sweeney）的一本书里，一句叶芝的话和一句「桶与火」（署名普鲁塔克）紧挨着出现；1987 年《巴诺名言集》收录同样措辞时，署名变成了叶芝。相邻引文串了名字，是名言张冠李戴的常见路径。",
    "instead": "引用时写：「普鲁塔克说过类似的意思：心智不像等着灌满的瓶子，倒像等着点燃的木柴。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator, 2013 —— Quote Origin: The Mind Is Not a Vessel That Needs Filling, But Wood That Needs Igniting",
        "url": "https://quoteinvestigator.com/2013/03/28/mind-fire/"
      },
      {
        "label": "普鲁塔克《论听讲》英译（Loeb 1927），芝加哥大学 LacusCurtius",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Moralia/De_auditu*.html"
      }
    ]
  },
  {
    "id": "zh-zhaopu-half-analects",
    "category": "quote",
    "belief": "「半部《论语》治天下。」——北宋宰相赵普",
    "truth": "赵普生前及北宋的记载里查不到这句话；目前所知较早的版本，出现在他去世一百八十多年后的南宋。",
    "detail": "赵普 992 年去世。据史学家洪业考证，目前可知最早记下赵普「半部《论语》」故事的，是 1178 年成书的《乐庵语录》：有人说赵普只读《论语》，赵普回答，自己用半部辅佐太祖定天下，还有半部可以辅佐太宗。南宋罗大经的《鹤林玉露》（1252 年编成）也有大致相同的记载。另有一种看法把林駧《古今源流至论》列为最早出处，两书同属南宋。\n\n两处原话都是「用了半部，还剩半部」，「半部《论语》治天下」是后人压缩成的句子。\n\n元代官修的《宋史·赵普传》里确有赵普与《论语》的故事：他回家常关门读书，去世后家人打开书箱，里面是《论语》二十篇。传中没有「半部治天下」的话。北京大学学者蒋非非进一步认为，这个说法是南宋理学一派在论争中编出来的；这一层属于学者的推断。",
    "origin": "南宋学者推重《论语》，赵普「靠一本《论语》当好宰相」的故事随之流传。元代杂剧《遇上皇》里也出现了这个典故，后来辞书引《鹤林玉露》作出处，这句话就以赵普名言的面貌固定下来。",
    "instead": "可以说：「相传赵普有『半部《论语》治天下』之说，这个故事最早见于南宋人的记述。」想劝人读《论语》，直接引《论语》原文就很好。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "南开大学新闻网 2007—— 流传千载的一句谎言：半部《论语》治天下",
        "url": "https://news.nankai.edu.cn/rwsd/system/2007/12/05/000012685.shtml"
      },
      {
        "label": "中央纪委网站 ——「半部《论语》治天下」这句话是怎么来的？",
        "url": "https://m.ccdi.gov.cn/content/9d/c2/2585.html"
      },
      {
        "label": "《宋史》卷二百五十六·赵普传（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7256"
      }
    ]
  },
  {
    "id": "blood-type-diet",
    "category": "eat",
    "belief": "不同血型要吃不同的东西：O 型多吃肉，A 型适合吃素",
    "truth": "现有研究不支持按血型挑食物：吃法的效果好坏，看不出和血型有什么关系。",
    "detail": "2013 年《美国临床营养学杂志》的一篇系统综述检索了 1400 多条文献，没有找到任何一项研究能证明按 ABO 血型饮食对健康有好处。当时的问题是「没有人好好检验过」。\n\n后来有人做了检验。加拿大一项研究分析了 1455 人，发现饮食接近「A 型食谱」的人，体重指数、血压、血脂等指标确实更好看，可这种关联在各种血型的人身上都一样。同一团队又分析了 973 名超重成年人半年的饮食干预数据，血型和食谱「对上号」同样没有带来额外好处。另一项低脂纯素饮食试验的二次分析（68 人）也显示，各血型在体重和血脂上的变化没有显著差别。\n\n要说清楚分寸：这些多是观察性研究和二次分析，还缺少专门按血型分组、随机分配食谱的试验。所以准确的说法是，血型饮食法的核心主张至今没有证据支持，已有的检验结果也都对它不利。",
    "origin": "1996 年，P. J. D'Adamo 在《Eat Right 4 Your Type》一书中让这套说法广为流传，认为血型反映了祖先的饮食：O 型最古老，应当像猎人那样多吃肉；A 型出现在农耕时代，适合吃素。这本书后来卖出数百万册。也有遗传学研究认为 A 型才是更古老的血型。",
    "instead": "挑食物看自己的口味、身体状况和整体搭配，蔬菜、水果、全谷物多一些，对哪种血型都合适。如果照着某套血型食谱吃下来感觉不错，多半是因为它本身让人吃得更清淡均衡。有慢性病或要大幅忌口，先问医生或营养师。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Cusack 等，Am J Clin Nutr 2013 —— 血型饮食缺乏证据支持（系统综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23697707/"
      },
      {
        "label": "Wang 等，PLoS One 2014 —— ABO 基因型、「血型饮食」与心血管代谢指标",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0084749"
      },
      {
        "label": "Wang 等，J Nutr 2018 —— 超重成年人中 ABO 基因型不改变血型饮食与指标的关联",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29659952/"
      },
      {
        "label": "Barnard 等，J Acad Nutr Diet 2021 —— 血型与植物性饮食干预效果无关",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33288495/"
      }
    ]
  },
  {
    "id": "charcoal-toothpaste-whitening",
    "category": "life",
    "belief": "竹炭、活性炭牙膏能把牙齿刷白",
    "truth": "目前的证据显示，炭类牙膏、牙粉的美白效果很有限，磨得太狠还可能伤牙。",
    "detail": "2024 年一项随机对照试验让 56 人分组使用两周：活性炭牙膏和活性炭牙粉带来的牙色变化，与普通含氟牙膏差不多；含过氧化脲的美白剂效果明显好得多（使用一周后牙齿敏感的风险也升高）。\n\n安全方面，2023 年一篇汇总体外实验（用离体牙等）的系统综述认为，活性炭牙膏的美白效果不如其他方案，多数研究显示它的磨损性偏高。更早的 2017 年文献综述结论是：临床和实验室数据都不足以支持炭类牙膏宣称的功效与安全性。美国牙科协会也持相同看法。\n\n这里属于「证据不足」：炭能蹭掉一些表面色渍并非完全不可能，长期使用的临床研究也还少。可以确定的是，广告里的美白承诺远远走在了证据前面。",
    "origin": "直接用木炭或烟灰擦牙的做法在一些人群里确实存在，2017 年一篇综述就收录到 13 项相关研究。后来炭类牙膏和牙粉在网上迅速热卖，一些广告还打出抗菌、「排毒」之类缺乏依据的说法。",
    "instead": "日常选含氟牙膏，配合牙线或牙缝刷，少让咖啡、茶、红酒和烟长时间染色。想明显变白，先请牙医检查，再选经过验证的美白方式。磨料太粗、刷得太狠，反而可能让牙齿看起来更黄，因为牙釉质磨薄后会透出里面偏黄的牙本质。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Ribeiro 等，J Dent 2024 —— 活性炭产品美白效果的随机对照试验",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38316199/"
      },
      {
        "label": "Tomás 等，Ann Anat 2023 —— 活性炭美白效果与磨损性的体外研究系统综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36183933/"
      },
      {
        "label": "Brooks 等，J Am Dent Assoc 2017 —— 炭与炭类牙膏文献综述",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28599961/"
      },
      {
        "label": "美国牙科协会 —— Whitening（口腔健康专题）",
        "url": "https://www.ada.org/resources/ada-library/oral-health-topics/whitening"
      },
      {
        "label": "美国牙科协会 MouthHealthy —— 天然美白：传言与事实",
        "url": "https://www.mouthhealthy.org/all-topics-a-z/natural-teeth-whitening"
      }
    ]
  },
  {
    "id": "nuts-do-not-mean-weight-gain",
    "category": "eat",
    "belief": "坚果油多热量高，吃了一定长胖",
    "truth": "汇总研究里，吃坚果的人体重并没有因此增加；坚果热量确实高，适量、替换别的零食更合适。",
    "detail": "2021 年《肥胖综述》上的一篇荟萃分析纳入了 6 项长期随访队列（约 57 万人）和 86 项随机对照试验（5873 人）。在试验里，吃坚果组和对照组的体重相差约 0.09 公斤，可以说没有差别；在随访研究里，常吃坚果的人超重和肥胖的发生率还略低一些。前者的证据质量评为高，后者为中等。\n\n可能的原因有几个：坚果细胞壁结实，一部分脂肪没有被完全吸收；蛋白质和膳食纤维让人更有饱腹感，下一顿可能吃得少一点。\n\n也有两点要说明。这些结论来自研究里的吃法，坚果热量确实高，远超研究里的分量会怎样，要另当别论；这篇综述的部分作者接受过坚果行业机构的经费或费用，读结果时可以记着这一点。",
    "origin": "坚果脂肪多、热量密度高，营养标签上的数字很醒目，于是很自然地推出「吃了会胖」。",
    "instead": "一天一小把（约 30 克）原味坚果，用它换掉薯片、甜点这类零食，总量就不会越加越多。盐焗、糖衣、油炸的少选。对坚果过敏的人除外。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Nishi 等，Obesity Reviews 2021 —— 坚果与体重、肥胖的系统综述与荟萃分析",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34494363/"
      },
      {
        "label": "Neale、Tan、Probst, 伍伦贡大学（转载自 The Conversation）2019 —— 吃坚果会长胖吗？",
        "url": "https://www.uow.edu.au/media/2019/health-check-will-eating-nuts-make-you-gain-weight.php"
      },
      {
        "label": "哈佛健康出版社 2020 —— 吃坚果：一种控制体重的办法？",
        "url": "https://www.harvardhealth.org/staying-healthy/eating-nuts-a-strategy-for-weight-control"
      }
    ]
  },
  {
    "id": "raw-vegetables-not-always-better",
    "category": "eat",
    "belief": "蔬菜生吃一定比煮熟更有营养",
    "truth": "要看是哪种营养：有的煮熟会流失，有的煮熟后反而更容易被吸收。生熟搭着吃就好。",
    "detail": "煮菜确实有损失。维生素 C、部分 B 族维生素溶于水，用大量水久煮，容易跑到汤里。\n\n另一些营养则相反。加热让植物细胞结构变软，胡萝卜里的 β-胡萝卜素、番茄里的番茄红素更容易被身体利用。一项 8 人的小型吸收研究中，煮熟打成泥的胡萝卜，β-胡萝卜素吸收约 65%，切碎生吃的约 41%（这里面煮和打泥两个因素叠在一起）。意大利一项实验比较了胡萝卜、西葫芦和西兰花的几种做法，发现水煮和蒸对类胡萝卜素的保留比油炸好，结论是每种菜各有适合的做法。\n\n2014 年一篇汇总了 100 多篇论文的综述认为，烹调同时带来两种作用：热会破坏一部分成分，组织变软又让另一部分更容易释放出来；结果如何，要看做法、蔬菜和成分。\n\n所以没有哪一种吃法样样占优。塔夫茨大学一位营养学专家的看法很实在：比起纠结生熟，先把蔬菜吃够更重要。",
    "origin": "「加热会破坏营养」对维生素 C 这类成分是成立的，推广到所有营养，就变成了「生的一定更好」。一些生食饮食的主张也让这种印象更深。",
    "instead": "想保住水溶性维生素，用少水、短时间的做法，比如蒸、快炒、焯一下或微波。胡萝卜、番茄这类熟吃很好，配一点油有助于吸收脂溶性营养。喜欢生吃的菜照样生吃，洗干净就好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Palermo、Pellegrini、Fogliano, J Sci Food Agric 2014 —— 烹调对蔬菜植物化学成分的影响（综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24227349/"
      },
      {
        "label": "塔夫茨大学 Tufts Now 2024 —— 生吃与熟吃蔬菜各有什么好处",
        "url": "https://now.tufts.edu/2024/09/30/benefits-raw-versus-cooked-vegetables"
      },
      {
        "label": "Miglio 等，J Agric Food Chem 2008 —— 不同烹调方式对蔬菜营养与质地的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18069785/"
      },
      {
        "label": "Livny 等，Eur J Nutr 2003 —— 不同加工胡萝卜的 β-胡萝卜素生物利用度",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14673607/"
      }
    ]
  },
  {
    "id": "antibacterial-soap-no-proven-edge",
    "category": "life",
    "belief": "抗菌香皂、抗菌洗手液比普通肥皂更能防病",
    "truth": "对日常家用来说，没有足够证据显示抗菌皂比普通肥皂加清水更能预防生病。",
    "detail": "美国食品药品监督管理局（FDA）的说法很直接：目前没有足够证据表明非处方抗菌皂在预防疾病上胜过普通肥皂和清水。2016 年它发布规定，三氯生、三氯卡班等 19 种成分不得再用于消费类抗菌洗涤产品，理由是厂家没有提供足够资料证明长期每天使用安全、而且更有效。\n\n2007 年一篇系统综述看了 27 项研究，社区常用浓度的含三氯生肥皂，在减少感染症状和手上细菌数量上都没有胜过普通肥皂。一些实验室研究还提示，三氯生可能让细菌对某些抗生素更耐受。\n\n要分清范围：FDA 的这项规定不包括免洗洗手液、湿巾，也不包括医院等医疗场所使用的抗菌皂；另有三种抗菌成分当时没有纳入规定。这里说的是家里洗手、洗澡。",
    "origin": "包装上的「抗菌」两个字很让人安心。FDA 的科普页开头就描述了这种心理：人们挑这类产品，是盼着它让家人更安全。",
    "instead": "家里用普通肥皂和流动清水就够了。关键在搓洗到位：手心、手背、指缝、指尖都搓到，大约 20 秒，再冲净擦干。医疗场所按那里的规定做。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国 FDA —— 抗菌皂？可以不用，普通肥皂和水就好（2024 年 12 月版）",
        "url": "https://www.fda.gov/consumers/consumer-updates/antibacterial-soap-you-can-skip-it-use-plain-soap-and-water"
      },
      {
        "label": "Aiello、Larson、Levy, Clinical Infectious Diseases 2007 —— 消费类抗菌皂：有效，还是徒增风险？",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17683018/"
      },
      {
        "label": "英国 NHS —— 怎样洗手",
        "url": "https://www.nhs.uk/live-well/best-way-to-wash-your-hands/"
      }
    ]
  },
  {
    "id": "base-tan-does-not-prevent-sunburn",
    "category": "life",
    "belief": "先晒黑打个底，以后就不容易晒伤了",
    "truth": "晒黑能挡的紫外线很有限，大约只相当于防晒指数 3，打底的过程本身就在伤皮肤。",
    "detail": "澳大利亚维多利亚州政府的健康网站 Better Health Channel 写道，很多人误以为晒黑能保护皮肤不被晒伤，实际上这层颜色提供的保护大约只相当于 SPF 3（因肤质而异），也挡不住紫外线今后对皮肤细胞 DNA 的伤害。\n\n澳大利亚癌症委员会的立场页还指出，只靠 UVA 晒出来的颜色没有光保护作用，UVB 晒出的也只有很少保护。更麻烦的是，以为自己「打过底」的人容易在太阳下待得更久，反而更可能晒伤。\n\n晒黑本身就是皮肤受到损伤的信号。无论来自阳光还是日光浴床，都没有所谓「安全的晒黑」。",
    "origin": "皮肤晒过几次后颜色变深，看上去更「耐晒」了，于是很多人觉得先打个底就有了保护。",
    "instead": "紫外线指数达到 3 或以上时，几样一起用：能遮住皮肤的衣服、宽檐帽、太阳镜、阴凉处，露出的地方涂广谱防水的高倍防晒霜并按时补涂。喜欢小麦色的外观，可以用美黑产品上色，但它基本不防晒，防晒照做。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Better Health Channel（维多利亚州政府）—— 晒黑与皮肤癌",
        "url": "https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/skin-cancer-tanning"
      },
      {
        "label": "澳大利亚癌症委员会 —— Tanning（立场页）",
        "url": "https://www.cancer.org.au/about-us/policy-and-advocacy/prevention/uv-radiation/related-resources/tanning"
      }
    ]
  },
  {
    "id": "film-pyramids-built-by-slaves",
    "category": "film",
    "belief": "像电影里演的那样，金字塔是成群的奴隶在皮鞭下建起来的",
    "truth": "吉萨的考古发现指向另一幅画面：建造者分队协作、伙食不错，研究者认为他们并非今天意义上的奴隶。",
    "detail": "考古学家马克·莱纳在吉萨金字塔附近发掘出建造者生活的「城」。据《哈佛杂志》2003 年的报道，遗址里有大量牛骨，很多来自两岁以下的小公牛，说明这里的许多人吃得到上好的牛肉；面包房也很多。\n\n金字塔内部还留着工人队伍的涂鸦，队名有「胡夫之友」「门卡乌拉的醉汉」之类。许多埃及学家认为，建造工作由轮班的劳动队伍分组完成。\n\n这里也要说得周全些：当时的埃及确实有奴隶；劳动也很艰苦，墓地遗骸显示建金字塔有危险。莱纳认为当时几乎人人都对上级负有劳役义务，参加的人未必能自由选择，但这和影视里的奴隶群像很不一样。",
    "origin": "金字塔由奴隶建造的印象流传很广。《哈佛杂志》指出，好莱坞影片推广了这个画面，例如塞西尔·德米尔导演的《十诫》里，被掳的人群在监工的皮鞭下顶着烈日劳作。",
    "instead": "看到这类场面，可以当作电影的戏剧表现。讲真实的金字塔时，可以说：它是有组织的劳动队伍建成的，他们有队名、有住处、有面包和肉。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《哈佛杂志》，Jonathan Shaw 2003 —— Who Built the Pyramids?",
        "url": "https://www.harvardmagazine.com/2003/07/who-built-the-pyramids-html"
      },
      {
        "label": "PBS NOVA —— Who Built the Pyramids?（马克·莱纳访谈）",
        "url": "https://www.pbs.org/wgbh/nova/article/who-built-the-pyramids/"
      }
    ]
  },
  {
    "id": "film-frankenstein-is-the-monster-name",
    "category": "film",
    "belief": "弗兰肯斯坦，就是那个人造大怪物的名字",
    "truth": "在原著小说里，弗兰肯斯坦是造出它的年轻人维克多；那个被造出来的生命没有名字。",
    "detail": "玛丽·雪莱的小说《弗兰肯斯坦》1818 年问世。书里的弗兰肯斯坦是一位钻研科学的年轻人，他造出一个生命后，用「可怜虫」「怪物」等词称呼它，始终没给它起正式的名字。\n\n银幕上最有名的形象来自 1931 年环球影业的电影，由鲍里斯·卡洛夫扮演。影片同样没给它起名：片头演员表里只写「怪物」，连演员名字都用问号代替，到片尾才列出卡洛夫。\n\n语言是活的。有些研究用法的评论者认为，拿「弗兰肯斯坦」指怪物早已约定俗成，不算错。知道原著的分工，会多一层趣味。",
    "origin": "名字移到造物身上很早就开始了：小说出版后十年内，就有人用「弗兰肯斯坦」称呼它。银幕也帮了忙，1935 年的续集《弗兰肯斯坦的新娘》里，叙述者这样叫它；2004 年的《范海辛》里，主角当面喊它「弗兰肯斯坦」。",
    "instead": "想说得准确，可以叫它「弗兰肯斯坦的怪物」或「那个造物」，把「弗兰肯斯坦」留给造它的人。朋友随口叫错也无妨，正好聊聊这本书。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "玛丽·雪莱《弗兰肯斯坦》原文（古登堡计划）",
        "url": "https://www.gutenberg.org/cache/epub/84/pg84.txt"
      },
      {
        "label": "维基百科（英文）—— Frankenstein's monster",
        "url": "https://en.wikipedia.org/wiki/Frankenstein%27s_monster"
      }
    ]
  },
  {
    "id": "origin-potato-chips-angry-customer",
    "category": "origin",
    "belief": "薯片是一位厨师为了气挑剔的客人，故意把土豆切得飞薄才发明出来的",
    "truth": "这个故事设定在 1853 年，可又脆又撒盐的炸土豆片，1817 年就印在伦敦出版的烹饪书里了。",
    "detail": "英国人威廉·基奇纳的烹饪书《厨师的神谕》1817 年版里，有一道「切片炸土豆」：土豆削皮，切成两便士硬币那么厚的片，擦干、裹上面粉，下猪油炸到酥脆，沥油后撒一点盐。1822 年的版本还给了另一种切法：像削柠檬皮那样，一圈圈削下来。\n\n流行故事说，1853 年纽约州萨拉托加的一位厨师乔治·克拉姆（本名乔治·斯佩克）被客人反复退菜，一气之下切出超薄的土豆片，客人反而爱上了。史学者指出了对不上的地方，例如故事发生地那家湖畔餐馆的东家穆恩一家，到 1854 年才把它买下。\n\n斯佩克是当地一位成功的厨师，「萨拉托加薯片」也让这种吃法出了名。",
    "origin": "把发明权归给克拉姆的说法，在他去世后出现于报纸和地方史。1970 年代的全国广告让这个故事更加流行，客人是铁路富豪范德比尔特的版本也在那时传开。",
    "instead": "可以这样讲：炸土豆片早就有人做，「萨拉托加薯片」让它名声大噪。至于气客人的桥段，当传说听就好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "William Kitchiner《厨师的神谕》1817 年伦敦版扫描本（Internet Archive）",
        "url": "https://archive.org/details/b21533908"
      },
      {
        "label": "《厨师的神谕》1822 年波士顿版扫描本（Internet Archive）",
        "url": "https://archive.org/details/cooksoraclecont04kitcgoog"
      },
      {
        "label": "维基百科（英文）—— Potato chip（History 节）",
        "url": "https://en.wikipedia.org/wiki/Potato_chip"
      },
      {
        "label": "维基百科（英文）—— George Speck (Crum)",
        "url": "https://en.wikipedia.org/wiki/George_Crum"
      }
    ]
  },
  {
    "id": "origin-adidas-all-day-i-dream",
    "category": "origin",
    "belief": "adidas 是「All Day I Dream About Sports」（整天梦想着运动）的首字母缩写",
    "truth": "这个名字来自创始人阿迪·达斯勒（Adi Dassler），缩写的解释是后人倒推出来的。",
    "detail": "阿迪·达斯勒本名阿道夫，「阿迪」是他的称呼。他和兄弟鲁道夫在 1924 年注册了做鞋的公司「达斯勒兄弟鞋厂」。\n\n后来兄弟分开经营。据公司官方历史，1949 年 8 月 18 日，阿迪以「Adolf Dassler adidas」的名号登记了新的运动鞋厂，在黑措根奥拉赫小镇带着 47 名员工起步。名字里的 Adi 和 das，正好对应 Adi Dassler。\n\n鲁道夫另立门户，品牌就是后来的彪马（Puma）。",
    "origin": "英语世界流传过「首字母」解释，整天梦想运动是其中之一。这类先有名字、再凑出全称的缩写，英文叫 backronym（逆向缩写）。",
    "instead": "记住「人名拼成的牌子」就好：Adi + Das。那句英文当作一句好记的口号玩笑来听。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "adidas 集团官网 —— History",
        "url": "https://www.adidas-group.com/en/about/history"
      },
      {
        "label": "维基百科（英文）—— Adidas",
        "url": "https://en.wikipedia.org/wiki/Adidas"
      }
    ]
  },
  {
    "id": "why-ocean-blue-not-sky-mirror",
    "category": "why",
    "belief": "海水看起来是蓝的，是因为它倒映着蓝天",
    "truth": "水面确实会映出天色，但海的蓝主要来自水本身：它把偏红的光吸收掉了。",
    "detail": "阳光里混着从红到紫的各种颜色。光进入水里，波长长的颜色先被吸收，红、橙最先减弱，剩下更多蓝光。美国国家海洋和大气管理局把海洋比作一片滤光镜。\n\n伍兹霍尔海洋研究所给了一个好懂的检验：潜到水面以下，蓝色依然在，而那里并没有在照天空。\n\n倒影也有份。从岸上看，晴天的海显得深蓝，阴天发灰，日出日落时还会变粉。泥沙和藻类多的地方，海水又可能偏绿或偏红。杯子里的水看着透明，是因为量太少，那点蓝色看不出来。",
    "origin": "站在岸边，常能看到海跟着天一起变色，晴天蓝、阴天灰，很自然就以为海只是一面大镜子。这个解释说对了水面上的一部分。",
    "instead": "可以这样讲给孩子：海的蓝，一半故事在水面的倒影，更主要的一半在水自己身上。看潜水画面时留意一下，水面以下照样是蓝的。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家海洋和大气管理局 —— Why is the ocean blue?",
        "url": "https://oceanservice.noaa.gov/facts/oceanblue.html"
      },
      {
        "label": "伍兹霍尔海洋研究所 —— Why is the ocean blue?",
        "url": "https://whoi.edu/ocean-learning-hub/ocean-facts/why-is-the-ocean-blue/"
      },
      {
        "label": "西得州农工大学 Christopher S. Baird —— Science Questions with Surprising Answers, 2012",
        "url": "https://wtamu.edu/~cbaird/sq/2012/12/20/what-is-it-about-the-ocean-that-makes-it-look-blue-when-it-reflects-the-sky"
      }
    ]
  },
  {
    "id": "world-gandhi-eye-for-eye-blind",
    "category": "quote",
    "belief": "「以眼还眼，只会让全世界都瞎掉。」——甘地",
    "truth": "甘地也许说过类似的话，但迄今找不到他本人说过或写过这句的可靠记录。",
    "detail": "引语考证网站 Quote Investigator 查过这句话。《耶鲁引语词典》指出，甘地非暴力研究所表示甘地家人认为这是他的话，可是一直没有发现他实际使用的例子。\n\n已知把这个说法和甘地连在一起的最早记载，是传记作家路易斯·费希尔 1947 年的书《甘地与斯大林》。费希尔是在用自己的话解释甘地对冲突的态度，并没有写成甘地说的。\n\n更早还有近似的表达：1914 年，加拿大政治人物乔治·佩里·格雷厄姆在议会辩论中说过，若回到以眼还眼、以牙还牙的做法，在座的人大多会又瞎又没牙。",
    "origin": "Quote Investigator 推测，一些读者可能误读了费希尔的书，把他的阐释当成甘地原话。1982 年的传记电影《甘地》里，主角说出了意思相同的台词，让这个归属广为人知。",
    "instead": "可以说「常被认为出自甘地的一句话」，或者引费希尔对甘地思想的概括。话里劝人放下报复的意思，依然值得记取。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator 2010（2025 更新格式）—— An Eye for an Eye Will Make the Whole World Blind",
        "url": "https://quoteinvestigator.com/2010/12/27/eye-for-eye-blind/"
      }
    ]
  },
  {
    "id": "origin-greek-statues-pure-white",
    "category": "origin",
    "belief": "古希腊罗马的雕像本来就是洁白的大理石，素白就是古人的审美",
    "truth": "很多古代大理石雕像原本上过颜色，有的还贴了金；千百年过去，颜料大多消失了。",
    "detail": "研究者在不少古代雕像上找到过残留的颜料。即使颜料已经看不见，紫外光也能照出「颜料的影子」：不同的颜料让石头表面风化得不一样，常常可以看出原来的花纹。\n\n考古学家文岑茨·布林克曼（Vinzenz Brinkmann）等人据此做出彩色复原像，衣服上有图案，头发有颜色。《哈佛杂志》2007 年介绍这批复原像时，引用了哈佛大学艺术博物馆古代艺术策展人的话：如今一般认为，希腊大理石雕像几乎都上过色。\n\n复原也有分寸：颜色的种类有科学依据，但深浅、质感和一部分细节只能推测，看复原像时可以把它当作「尽力接近的版本」。",
    "origin": "法兰克福利比格豪斯雕塑馆指出，古代文献里有大量雕像上色的记载，这件事在意大利文艺复兴时期被压了下去，19 世纪重新被想起，20 世纪又淡出视野。《哈佛杂志》也提到，素白被当作理想，是文艺复兴以后的事。",
    "instead": "在博物馆看到白色的古代雕像，可以多问一句：它当年是什么颜色？再找找衣褶和头发上有没有残留的色痕。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《哈佛杂志》2007 —— Dazzlers（古代彩绘雕塑展报道）",
        "url": "https://www.harvardmagazine.com/2007/11/dazzlers-html"
      },
      {
        "label": "利比格豪斯雕塑馆（法兰克福）—— Gods in Color 展览介绍",
        "url": "https://www.liebieghaus.de/en/exhibitions/gods-color"
      }
    ]
  },
  {
    "id": "film-ninja-black-outfit",
    "category": "film",
    "belief": "电影里的忍者出任务，一定是一身黑衣、蒙着脸",
    "truth": "全身黑装的忍者形象主要来自江户时代的戏剧；真实的忍者讲究不显眼，穿当时常见的颜色，或者扮成普通人。",
    "detail": "忍者最要紧的是别让人认出来。日本国立国会图书馆的专题介绍说，忍者原本并没有那种特征鲜明的黑装束：一身「我就是忍者」的打扮反而惹眼。\n\n那他们穿什么？忍术书《正忍记》列出的是茶色、柿色、黑色、紺色，都是当时很普通、不起眼的颜色。黑色也在其中，只是并非唯一的选择。\n\n三重大学从 2012 年开始研究忍者。据介绍这项研究的文章，忍者平时多是农民打扮，搜集情报时还会扮成旅行艺人或僧人。",
    "origin": "舞台上没法像小说那样用文字注明「此人是忍者」，黑装束让观众一眼认出角色。国会图书馆认为它是从歌舞伎、净琉璃等戏剧传开的，后来又进入小说和绘本。三重大学广报介绍该校研究时说，黑装束配手里剑的忍者形象从 18 世纪中叶的戏剧中产生、定型。",
    "instead": "把黑衣蒙面当作忍者的「戏服」就好。想象真实的忍者时，不妨想成一个混在人群里、你看过就忘的普通人。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "日本国立国会图书馆「本の万華鏡」第 33 回 —— 忍者",
        "url": "https://www.ndl.go.jp/kaleido/entry/33/3.html"
      },
      {
        "label": "三重大学广报 X46 —— 特集：忍者形象从何而来（吉丸雄哉）",
        "url": "https://www.mie-u.ac.jp/about/pr/item/X46_5-6.pdf"
      },
      {
        "label": "PRESIDENT Online —— 三重大学忍者研究（摘自五十嵐杏南《世界のヘンな研究》）",
        "url": "https://president.jp/articles/-/65904"
      },
      {
        "label": "nippon.com —— 忍者专题文章",
        "url": "https://www.nippon.com/ja/articles/-/910"
      }
    ]
  },
  {
    "id": "film-piranha-instant-skeleton",
    "category": "film",
    "belief": "电影里人一掉进有食人鱼的河，鱼群就扑上来，转眼就把人啃光",
    "truth": "食人鱼多数时候胆子不大，吃鱼、虫和植物，也捡食腐物；成群游动很大程度上是为了自保。",
    "detail": "英国圣安德鲁斯大学的安妮·马古兰（Anne Magurran）和合作者研究亚马孙的红腹食人鱼。他们发现，鱼群越小，鱼越紧张；面对模拟的鸬鹚袭击，8 条一群比 2 条一群更快平静下来。研究者的结论是：结群有寻找掩护的作用。凯门鳄、淡水豚和大型鱼类都会捕食它们。\n\n食性上，马古兰介绍说它们其实是杂食的食腐者，主要吃鱼、植物和昆虫。\n\n也要说清楚：食人鱼牙齿很锋利，被咬得最多的是从鱼钩上取鱼的渔民。胆小归胆小，下水仍要听当地人的提醒。",
    "origin": "一个有名的推手是美国前总统西奥多·罗斯福。1913 年他到南美考察，1914 年出版的《穿越巴西荒野》里称食人鱼是世界上最凶猛的鱼，说受伤的动物一旦见血会被鱼群围攻；同一段也写到，牛下水通常并不会受到骚扰。前一半传得特别远。克利夫兰水族馆等处后来还讲过一个版本：当地人为了让贵客开眼界，事先在河里放了没喂过的食人鱼，再把一头牛扔进水里。",
    "instead": "看到银幕上沸腾的河水，可以想起那场「事先饿过鱼」的表演。真实的食人鱼，更像一群抱团壮胆、时刻提防天敌的鱼。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Queiroz & Magurran, Biology Letters 2005 —— 红腹食人鱼的结群行为",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17148153/"
      },
      {
        "label": "NBC News（路透社）2007 —— 食人鱼其实胆小",
        "url": "https://www.nbcnews.com/id/wbna19569845"
      },
      {
        "label": "大克利夫兰水族馆 —— 一位总统如何传开了食人鱼神话",
        "url": "https://www.greaterclevelandaquarium.com/how-a-president-propagated-a-piranha-myth/"
      },
      {
        "label": "西奥多·罗斯福《穿越巴西荒野》1914（古登堡计划全文）",
        "url": "https://www.gutenberg.org/cache/epub/11746/pg11746.txt"
      },
      {
        "label": "Scientific American 博客，Amy Deacon —— 食人鱼的真实行为",
        "url": "https://www.scientificamerican.com/blog/not-bad-science/disproving-hollywood-stereotypes-the-bare-bones-of-piranha-behaviour/"
      }
    ]
  },
  {
    "id": "zh-mencius-shiren-not-siren",
    "category": "quote",
    "belief": "「天将降大任于斯人也。」——孟子",
    "truth": "《孟子》原文写的是「是人」：「故天将降大任于是人也」。",
    "detail": "翻开《孟子·告子下》，这一句是「故天将降大任于是人也，必先苦其心志，劳其筋骨」。「是」在这里当「这」讲，「是人」就是这样的人。\n\n2022 年，这一个字引发过全网热议，许多人记得自己背的是「斯人」。人民教育出版社中学语文编辑部回应说，这篇课文自 1961 年收录以来，该社历套教材都是「是人」。学者张立敏则根据 1982 年的一本教辅推断，1981 年使用的初中课本里写的是「斯人」。两边说法不一，《孟子》原书的文字是清楚的。\n\n「斯」也有「这」的意思，两种写法读起来意思一样。连明代学者何孟春引这句时也写过「斯人」，记成这样很自然。引原文时，用「是人」就对了。",
    "origin": "「斯人」流传很广。学者张立敏在《中华读书报》撰文指出，1982 年出版的一本初中古文教辅就用《天之将降大任于斯人也》作标题，蔡元培、邹韬奋、季羡林等人的著作里也出现过「斯人」。",
    "instead": "引用时写「故天将降大任于是人也」。接下来那几句「苦其心志，劳其筋骨」照样给人打气。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "维基文库 ——《孟子·告子下》原文",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E5%91%8A%E5%AD%90%E4%B8%8B"
      },
      {
        "label": "中国作家网（原载《中华读书报》）张立敏 2022 ——《漫谈「斯人」的出现》",
        "url": "https://www.chinawriter.com.cn/n1/2022/1110/c442005-32563078.html"
      },
      {
        "label": "中国新闻网 2022 ——《天将降大任于「啥」人，为何会有这么多人记错？》",
        "url": "https://www.chinanews.com.cn/cul/2022/10-28/9882076.shtml"
      }
    ]
  },
  {
    "id": "world-money-root-of-all-evil",
    "category": "quote",
    "belief": "「金钱是万恶之源。」——《圣经》",
    "truth": "《圣经》原句说的是「贪财是万恶之根」，指向人对钱的贪恋。",
    "detail": "出处是《提摩太前书》6 章 10 节。和合本写的是「贪财是万恶之根」，英文 World English Bible 写的是 \"the love of money is a root of all kinds of evil\"。\n\n希腊原文用的词是 φιλαργυρία（philargyria），意思就是「爱钱、贪财」。同一节接着说，有人因为贪恋钱财，用许多愁苦把自己刺透了。\n\n同一章后面（17–19 节）劝有钱的人行善、乐意与人分享。可见经文提醒的是心态，钱可以拿来做很多好事。",
    "origin": "常听到的版本少了「贪」字，主角就从人心变成了钱。这个缩短版从什么时候开始流传，上面几份出处没有交代。",
    "instead": "引用时说「贪财是万恶之根」。想想自己和钱的关系：是钱为我所用，还是我整天围着它转。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《圣经》英王钦定本（KJV）——《提摩太前书》6:10（作 the root of all evil）",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A10&version=KJV"
      },
      {
        "label": "《圣经》和合本 ——《提摩太前书》6:10",
        "url": "https://www.biblegateway.com/passage/?search=%E6%8F%90%E6%91%A9%E5%A4%AA%E5%89%8D%E4%B9%A6+6%3A10&version=CUVMPS"
      },
      {
        "label": "World English Bible —— 1 Timothy 6:10",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A10&version=WEB"
      },
      {
        "label": "Bible Hub —— 1 Timothy 6:10 希腊原文逐字对照",
        "url": "https://biblehub.com/text/1_timothy/6-10.htm"
      },
      {
        "label": "Bible Hub —— Is money the root of all evil?（英文问答）",
        "url": "https://biblehub.com/q/is_money_the_root_of_all_evil.htm"
      },
      {
        "label": "World English Bible —— 1 Timothy 6:17–19",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A17-19&version=WEB"
      }
    ]
  },
  {
    "id": "why-lightning-strikes-twice",
    "category": "why",
    "belief": "闪电不会两次劈中同一个地方。",
    "truth": "闪电常常反复劈中同一个地方，高、尖、孤立的物体尤其容易。",
    "detail": "美国国家气象局把这句话列为雷电误区：闪电经常反复击中同一处。纽约帝国大厦平均一年要被劈中 23 次。\n\n美国国家强风暴实验室解释，地面物体常会向上伸出一道微弱的放电通道，和云里下来的闪电接上头；越高的物体越容易伸出这道通道。地面的导电情况、地形也会让某些位置更「招雷」。\n\n所以一个地方挨过雷，下次照样可能再挨。",
    "origin": "这也是一句英语习语。剑桥词典的解释是：坏事或稀奇事不大可能在同一个人身上发生两次。当作打气的比喻很好，当作躲雷的办法就靠不住了。",
    "instead": "听到雷声，就赶快进结实的建筑或硬顶汽车里。刚被劈过的地方也一样要离开。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家气象局（NWS）—— 雷电误区与事实",
        "url": "https://www.weather.gov/safety/lightning-myths"
      },
      {
        "label": "美国国家强风暴实验室（NOAA NSSL）—— 闪电常见问题",
        "url": "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/"
      },
      {
        "label": "剑桥词典 —— lightning never strikes twice",
        "url": "https://dictionary.cambridge.org/dictionary/english/lightning-never-strikes-twice"
      }
    ]
  },
  {
    "id": "window-sun-vitamin-d",
    "category": "life",
    "belief": "隔着玻璃窗晒太阳，也能补维生素 D",
    "truth": "皮肤合成维生素 D 靠的是紫外线 B（UVB），普通窗玻璃会把它大部分挡住，隔窗晒太阳通常补不到。",
    "detail": "阳光里帮皮肤合成维生素 D 的，是波长较短的紫外线 B（UVB）。研究维生素 D 的学者 Holick 在 1995 年的综述里指出，窗玻璃会吸收 UVB，隔着玻璃晒太阳不会合成维生素 D3。塔夫茨大学的营养通讯也提到，常见的汽车、住宅和办公室玻璃挡住了大部分 UVB。新西兰卫生部门（Health NZ）的说法同样明确：隔着玻璃晒不管用，因为需要的 UVB 被挡在外面。\n\n窗边照样明亮暖和，因为可见光和热量能进到屋里。身上晒得暖，和皮肤有没有在合成维生素 D，是两回事。",
    "origin": "阳光穿过玻璃照在身上，看得见、也暖得着，很自然会以为该有的好处一样都没少。",
    "instead": "想靠阳光补，就到户外去。澳大利亚癌症委员会的建议是：紫外线指数在 3 或以上时，多数人一周大部分日子在户外待几分钟就能维持水平；这样的天气也要注意防晒。担心自己缺维生素 D，请医生评估要不要验血或补充。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "Holick, Am J Clin Nutr 1995 —— 影响皮肤合成维生素 D 的环境因素",
        "url": "https://pubmed.ncbi.nlm.nih.gov/7879731/"
      },
      {
        "label": "塔夫茨大学 Health & Nutrition Letter —— 坐在窗前晒太阳能产生维生素 D 吗？",
        "url": "https://www.nutritionletter.tufts.edu/gi-health/q-if-you-sit-in-front-of-a-window-with-sunlight-coming-through-will-your-body-produce-vitamin-d-or-do-you-have-to-be-outdoors-with-direct-sunlight/"
      },
      {
        "label": "新西兰卫生部门 Health NZ —— 每日维生素 D",
        "url": "https://www.healthnz.govt.nz/health-topics/keeping-healthy/eating-well/your-daily-vitamin-d"
      },
      {
        "label": "澳大利亚癌症委员会 —— 维生素 D 与防晒",
        "url": "https://www.cancer.org.au/cancer-information/causes-and-prevention/sun-safety/vitamin-d"
      }
    ]
  },
  {
    "id": "older-adults-strength-training",
    "category": "move",
    "belief": "年纪大了就别练力量了，练也练不出什么",
    "truth": "老年人做力量训练，力气照样能长，八十岁以上的研究对象也一样。",
    "detail": "Cochrane 2009 年的一篇系统综述汇总了 121 项随机对照试验、约 6700 位老年人：渐进式抗阻训练让肌肉力量明显提高，走路速度、从椅子上站起来等日常动作也有改善。\n\n2020 年另一篇荟萃分析专看 75 岁以上的人，力量和肌肉量都有增加；只看 80 岁以上的那部分，力量同样提高。纳入的研究里，和训练有关的不良事件报告很少。\n\n需要留意的是，不少试验对不良事件记录得不够完整，常见的有关节不适和肌肉酸痛；有慢性病或受过伤的人，做法要因人调整。",
    "origin": "担心摔着、闪着腰，又觉得力气随年龄减退是没办法的事，于是家里人常劝长辈少用力、多歇着。",
    "instead": "英国 NHS 建议 65 岁以上的人每周至少 2 天做锻炼力量、平衡和柔韧的活动，例如提购物袋、弹力带、用自身体重的动作、打太极。从轻的开始，慢慢加。有心脏病、关节问题或跌倒过的，先问医生或理疗师。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Liu & Latham, Cochrane 2009 —— 渐进式抗阻训练与老年人身体功能",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19588334/"
      },
      {
        "label": "Grgic 等，Sports Medicine 2020 —— 抗阻训练对高龄老人肌肉与力量的影响",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32740889/"
      },
      {
        "label": "英国 NHS —— 65 岁以上成年人的运动建议",
        "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
      }
    ]
  },
  {
    "id": "head-heat-loss-winter",
    "category": "life",
    "belief": "头是全身最大的散热口，同样露在外面，它跑掉的热比别处多得多",
    "truth": "头只占体表面积的约 7%，实验里把整个头浸进冷水，总散热也只多了一成左右。",
    "detail": "加拿大曼尼托巴大学的研究者让 8 名健康男性泡在 17°C 的水里，比较头露在外面和整个头浸没两种情况。头约占体表的 7%，浸没后总散热增加约 10% 到 11%，和它的面积大致相称。\n\n需要说明，实验是在 17°C 的水里做的，没有直接测量冬天的冷空气。\n\n同一组实验也看到一点：头浸在冷水里时，身体核心降温明显变快。所以在冷水里护住头很要紧。\n\n伍伦贡大学生理学者的科普文章也认为，给头保暖的效果，和给身体多数部位保暖差不多。这些实验人数少、对象是成年男性，结论看作大方向更稳妥。",
    "origin": "这个说法常被追溯到美国陆军的一本野外手册，里面称不戴帽子时头部可占散热的四成以上。冬天穿得严实、只露着头脸时，一戴帽子就觉得暖了很多，这个印象也让说法更容易让人接受。",
    "instead": "戴帽子照样有用，露在外面的地方都值得保暖，手套、袜子、围巾一起上。本条依据的实验对象是成年人，小宝宝的保暖请按儿科医护的建议。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Pretorius 等，J Appl Physiol 2006 —— 全头浸入冷水的热效应",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16614357/"
      },
      {
        "label": "Pretorius 等，Aviat Space Environ Med 2008 —— 寒战状态下头部浸水与核心降温",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18500046/"
      },
      {
        "label": "Nigel Taylor, The Conversation 2013 —— 大部分热量从头部散失吗？",
        "url": "https://theconversation.com/mondays-medical-myth-you-lose-most-heat-through-your-head-10834"
      },
      {
        "label": "BBC Science Focus 2025 —— 头部散热说法的来历",
        "url": "https://www.sciencefocus.com/science/the-great-cold-head-myth-where-you-really-lose-your-body-heat-from"
      }
    ]
  },
  {
    "id": "houseplants-remove-formaldehyde",
    "category": "life",
    "belief": "屋里摆几盆绿萝、吊兰，就能把甲醛吸干净",
    "truth": "按房间里的实际换气情况来算，几盆盆栽清除污染物的速度微乎其微，除甲醛要靠控制来源和通风。",
    "detail": "盆栽能吸污染物的说法，多来自密封小箱子实验：往箱里打入一种挥发性有机物，几小时到几天后浓度下降。真实的房子一直在和室外换气，条件很不一样。\n\n德雷塞尔大学研究者 2019 年发布的综述把 12 项实验里的 196 组结果换算成空气净化器常用的指标，发现要让盆栽的清除能力赶上普通建筑的自然换气，每平方米地面得摆 10 到 1000 盆。美国环保署也表示，目前没有证据显示数量合理的室内植物能在住宅和办公室里清除可观的污染物。\n\n上面这些数字针对的是挥发性有机物整体。专门谈甲醛的一篇 2023 年综述也指出，植物在实验室之外、有人活动的真实房间里效果如何，仍是个问题。\n\n这里说的是普通盆栽。带风机、让空气强制通过根部基质的植物过滤装置是另一类设备，要单独评价。",
    "origin": "1989 年 NASA 为空间站寻找净化空气的办法，在密封舱实验里报告植物能去除一些有害化学物质，这个结果后来被直接搬到了自家客厅。",
    "instead": "新装修或添了新家具，重点放在减少来源和加强通风：选低释放的材料，多开窗或开换气设备，室内别太热太潮。绿植可以照样养来看着舒心。担心超标，找正规机构检测。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Cummings & Waring, J Expo Sci Environ Epidemiol 2020 —— 盆栽不能改善室内空气质量",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31695112/"
      },
      {
        "label": "Khalifa 等，Int J Phytoremediation 2023 —— 植物修复室内甲醛（综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35771032/"
      },
      {
        "label": "德雷塞尔大学 2019 —— 盆栽与室内空气（研究解读）",
        "url": "https://drexel.edu/news/archive/2019/November/potted-plants-do-not-improve-air-quality"
      },
      {
        "label": "美国环保署 —— 改善室内空气质量",
        "url": "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
      },
      {
        "label": "美国环保署 —— 甲醛与室内空气质量",
        "url": "https://www.epa.gov/indoor-air-quality-iaq/what-should-i-know-about-formaldehyde-and-indoor-air-quality"
      }
    ]
  },
  {
    "id": "why-sunflower-mature-faces-east",
    "category": "why",
    "belief": "向日葵一辈子都跟着太阳转",
    "truth": "正在长个子的向日葵会跟着太阳从东转到西；花盘成熟以后就停下来，一直朝着东方。",
    "detail": "年轻的向日葵确实会追太阳：早上朝东，白天慢慢转向西，夜里再转回东边。美国加州大学戴维斯分校的研究者发现，这个节奏由植物体内的生物钟参与控制：白天茎的东侧长得快一些，夜里西侧长得快一些。\n\n等花盘成熟、开放，整株的生长慢下来，摆动也一点点减少，最后停在朝东的方向。\n\n朝东有好处。研究者把一部分盆栽向日葵转向西边作比较，发现朝东的花盘早晨暖得更快，引来的传粉昆虫是转向西边那些的五倍。",
    "origin": "「跟着太阳转」描述的是生长期的向日葵，这个现象科学家早在 1898 年就记录过。人们很容易把它套到整片盛开的花田上。",
    "instead": "看到盛开的向日葵田，可以留意花盘朝哪边：成熟的花大多面向清晨太阳升起的方向。想看它们「追太阳」，要趁花还在长的时候。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "加州大学戴维斯分校新闻 2016 —— 向日葵按生物钟运动",
        "url": "https://www.ucdavis.edu/news/sunflowers-move-clock"
      },
      {
        "label": "加州大学戴维斯分校 —— 向日葵为什么面向东方",
        "url": "https://www.ucdavis.edu/curiosity/news/why-sunflowers-face-east"
      },
      {
        "label": "Ripley's Believe It or Not! —— 向日葵总是面向太阳吗",
        "url": "https://www.ripleys.com/stories/sunflowers-face-the-sun"
      }
    ]
  },
  {
    "id": "why-woodpecker-head-stiff-hammer",
    "category": "why",
    "belief": "啄木鸟啄树不头疼，是因为脑袋里装着减震器",
    "truth": "高速摄像显示，啄木鸟的头更像一把硬锤子，几乎不减震；它们的脑子小，平常啄木的冲击还在安全范围内。",
    "detail": "比利时安特卫普大学的萨姆·范瓦森伯格（Sam Van Wassenbergh）和同事拍摄了三种啄木鸟啄木的高速影像，发现鸟嘴和脑袋几乎同步停下，撞击的力量并没有被中途缓冲掉。\n\n他们又用模型推算：如果在嘴和头之间加一个「弹簧」，啄木的力道会大打折扣，要凿出同样的洞就得更费力。对靠啄木找食、筑巢的鸟来说，硬碰硬更划算。\n\n那脑子受得了吗？研究者认为，每一下的减速虽然超过了让人和猴子脑震荡的门槛，但啄木鸟的脑子小，耐受得住；它们平常啄树干的力度，离危险线还有距离。至于鸟类还有没有别的护脑办法，科学家仍在继续研究。",
    "origin": "啄木鸟自带「安全头盔」的解释在媒体、图书和动物园里流传已久，工程师还曾参考它的头骨结构设计减震材料和头盔。范瓦森伯格说，他在动物园拍摄时就听到过家长这样给孩子讲。",
    "instead": "下次听到「笃笃笃」，可以把啄木鸟的头想成一把好锤子：不浪费力气，个头小正是它的本钱。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Van Wassenbergh 等，Current Biology 2022 研究新闻稿（EurekAlert）—— 啄木鸟的头像硬锤子",
        "url": "https://www.eurekalert.org/news-releases/957444"
      },
      {
        "label": "美国奥杜邦学会 Audubon —— 新研究动摇啄木鸟减震说",
        "url": "https://www.audubon.org/magazine/new-study-shakes-long-held-belief-woodpecker-hammering"
      }
    ]
  },
  {
    "id": "why-swiss-cheese-hole-starting-points",
    "category": "why",
    "belief": "瑞士奶酪上的洞，只靠细菌产气就能形成",
    "truth": "细菌产生二氧化碳只是一半条件，牛奶里还要有极细小的干草颗粒当起点，洞才容易长出来。",
    "detail": "瑞士联邦农业研究所 Agroscope 和材料研究机构 EMPA 用 X 射线断层扫描，跟踪了奶酪 130 天熟成过程中洞的形成。结果是：加入的干草微粒多少不同，洞的数量几乎可以随意控制。\n\n原理要两样东西配合。微小的干草颗粒带着细小的气泡，细菌产生的二氧化碳把这些气泡撑大，就成了看得见的「奶酪眼」。没有这些颗粒，气体大多会跑掉，洞就很少。\n\n用量极小：每 1000 公斤牛奶大约 5 到 10 毫克就够。研究所特别说明，好奶酪仍然需要卫生干净的牛奶，这点颗粒不影响卫生质量。",
    "origin": "「细菌产气，气泡变成洞」是流传很广的解释，1917 年时它还只算假说，有些科普文章也只讲这一步。后来传统的开口奶桶挤奶换成密闭系统，瑞士埃曼塔尔奶酪出现洞太稀的「缺洞」现象，牛奶里的干草微粒变少是原因。",
    "instead": "可以这样讲：细菌负责吹气，干草屑负责给气泡安家。没有洞的奶酪也很正常，例如格鲁耶尔，用的乳酸菌产气很少。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Agroscope（瑞士联邦农业研究所）2015 年 5 月 28 日新闻稿及补充说明 —— 奶酪成洞之谜解开",
        "url": "https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf"
      },
      {
        "label": "Mental Floss —— 瑞士奶酪为什么有洞（只讲细菌产气的常见解释）",
        "url": "https://www.mentalfloss.com/food/why-does-swiss-cheese-have-holes"
      }
    ]
  },
  {
    "id": "film-barrel-cactus-water",
    "category": "film",
    "belief": "电影里渴了就砍开一棵仙人掌，里面全是清水",
    "truth": "桶形仙人掌里没有现成的清水，只有黏滑的汁肉，不适合当饮用水。",
    "detail": "美国萨瓜罗（巨人柱）国家公园明确说：老电影里西部牛仔切开桶形仙人掌、捧出清凉清水的画面，只是好莱坞的想象。仙人掌的汁液含大量有机酸，并不适合饮用。\n\n仙人掌确实很会存水。茎上一道道像手风琴的褶皱，让它下雨时能鼓起来，干旱时再收缩。可这些水藏在植物组织里，和水壶里的水是两回事。美国通托国家纪念区的介绍也说，里面是一种黏滑的汁液，把它当水源是个迷思。",
    "origin": "仙人掌「能存水」是事实，老西部片把它演成了随手可取的水罐。",
    "instead": "去沙漠或干热地区徒步，出发前就带足饮用水，别指望沿途的植物。看到仙人掌，欣赏它的褶皱和刺就好。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家公园管理局 萨瓜罗国家公园 —— 仙人掌与沙漠多肉植物",
        "url": "https://www.nps.gov/sagu/learn/nature/cacti-and-desert-succulents.htm"
      },
      {
        "label": "美国国家公园管理局 通托国家纪念区 —— 仙人掌",
        "url": "https://www.nps.gov/tont/learn/nature/cacti.htm"
      }
    ]
  },
  {
    "id": "origin-chocolate-chip-cookie-accident",
    "category": "origin",
    "belief": "巧克力豆曲奇是一次手忙脚乱的意外做出来的",
    "truth": "发明人露丝·韦克菲尔德（Ruth Wakefield）是经验丰富的厨艺行家，据报道她本人说过，把碎巧克力加进面糊是有意的尝试。",
    "detail": "常见的故事有两种：一说她做饼干时坚果用完了，临时切了块巧克力顶上；一说可可粉用完了，她以为巧克力块会化开，结果没化。\n\n美国国会图书馆的博客转述了记者尼克·奥马利（Nick O'Malley）的考证：20 世纪 70 年代，韦克菲尔德否认了「意外说」，表示她是有心做一款新曲奇。亨利·福特博物馆的文章也写道，客栈原本供应一款很受欢迎的奶油糖曲奇，她想给客人换点新花样。\n\n她的做法是把雀巢半甜巧克力块凿碎，拌进黄油面糊。配方在 1938 年发表，最初叫「巧克力脆曲奇」。",
    "origin": "「美丽的意外」很好讲，至今仍有美食文章这样写。后来雀巢和她合作，把配方印在巧克力包装上，还推出了现成的巧克力豆，这款曲奇越传越远。",
    "instead": "可以这样讲：一位懂行的女主人想给客人换换口味，动手试出了经典。下次烤曲奇时，也值得大胆加点自己的新主意。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国国会图书馆博客 Inside Adams 2025 —— Ruth Wakefield 与巧克力豆曲奇",
        "url": "https://blogs.loc.gov/inside_adams/2025/12/ruthwakefield/"
      },
      {
        "label": "亨利·福特博物馆 —— 发明美国最受欢迎的曲奇",
        "url": "https://www.thehenryford.org/explore/blog/inventing-america-s-favorite-cookie"
      },
      {
        "label": "New England Today（Yankee 杂志）—— Toll House 曲奇（意外说的例子）",
        "url": "https://newengland.com/today/food/toll-house-cookies/"
      }
    ]
  },
  {
    "id": "zh-shaonian-yi-lao-not-zhu-xi",
    "category": "quote",
    "belief": "「少年易老学难成，一寸光阴不可轻。」——朱熹",
    "truth": "朱熹的诗文集里找不到这首诗，目前所知最早的文本见于日本禅僧的诗文集。",
    "detail": "这首常被题作《偶成》的小诗，很多人背过，署名是南宋的朱熹。可是翻遍朱熹的诗文集，找不到它。\n\n日本学者从平成年间起陆续追查，在几种更早的汉诗文集里发现了几乎相同的诗，题目和作者却各不一样。2005 年，日本学者朝倉和指出它收在室町时代禅僧观中中谛（1342—1406）的《青嶂集》里，题为《进学斋》，这是目前所知最早的文本。\n\n作者到底是谁，还没有完全定论。已经知道的是，把它归给朱熹缺少依据。",
    "origin": "日本明治时代的汉文教科书把它标为朱熹的作品，例如 1901 年出版的《中学汉文读本》。后来的许多教科书沿用了这个署名。",
    "instead": "引用时可以说「古诗云」，或者说「相传是朱熹所作」。诗里劝人珍惜光阴的心意，照样值得记住。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "日文维基百科 ——《少年老いやすく学なりがたし》出典考",
        "url": "https://ja.wikipedia.org/wiki/%E5%B0%91%E5%B9%B4%E8%80%81%E3%81%84%E3%82%84%E3%81%99%E3%81%8F%E5%AD%A6%E3%81%AA%E3%82%8A%E3%81%8C%E3%81%9F%E3%81%97"
      },
      {
        "label": "JapanKnowledge 专栏「日本語、どうでしょう？」第160回（2013）",
        "url": "https://japanknowledge.com/articles/blognihongo/entry.html?entryid=160"
      },
      {
        "label": "网易号 ——《南宋理学家朱熹的「偶成」》（署朱熹的常见版本示例）",
        "url": "https://m.163.com/dy/article/L9M4LNUG0518E673.html"
      }
    ]
  },
  {
    "id": "world-twain-twenty-years-disappointed",
    "category": "quote",
    "belief": "「二十年后，让你更失望的是那些你没做过的事。」——马克·吐温",
    "truth": "马克·吐温没写过这句话，目前查到最早的版本出自 1990 年的一本书。",
    "detail": "这句话常带着后半段出现：解开缆绳，驶出安全的港湾，去探索、去梦想、去发现。下面署名马克·吐温。\n\n引语考证网站 Quote Investigator 明确指出，吐温从未写过它。查到的最早出现是在 1990 年：美国畅销书作者 H. Jackson Brown Jr. 的《P.S. I Love You》，书里收集的是他母亲 Sarah Frances Brown 的人生叮嘱，这一条印在第 13 页。\n\n马克·吐温研究中心也撰文确认，这不是吐温说的话。",
    "origin": "Quote Investigator 认为，在 1990 年到 1998 年之间，这位母亲的叮嘱被安到了马克·吐温名下。1998 年《纽约客》上的一则整版广告、同年的报纸文章，都这样署名。",
    "instead": "想引用时可以写「一位母亲给儿子的叮嘱」，署 Sarah Frances Brown。想做的好事，今天就可以迈出第一步。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator 2011 —— 「二十年后」这句话的出处考证",
        "url": "https://quoteinvestigator.com/2011/09/29/you-did/"
      },
      {
        "label": "马克·吐温研究中心 —— The Apocryphal Twain: The things you didn't do",
        "url": "https://marktwainstudies.com/the-apocryphal-twain/the-apocryphal-twain-the-things-you-didnt-do/"
      }
    ]
  },
  {
    "id": "light-weights-build-muscle",
    "category": "move",
    "belief": "要长肌肉就得举大重量，轻哑铃练了也白练",
    "truth": "轻一些的重量，每组做到做不动为止，肌肉一样能变大；想把力气练得更大，重一些的更占优势。",
    "detail": "2021 年一篇网络荟萃分析汇总了 28 项研究、747 名健康成年人，这些研究里每组都做到做不动为止。结果显示，轻、中、大三档重量带来的肌肉增大没有发现明显差别；力量的提高则是中、大重量更好。\n\n2025 年发表的一项试验让 20 名健康年轻男性左右两侧分别用重、轻两种重量练 10 周，每组同样练到力竭，肌肉增大不受重量影响。\n\n美国运动医学会 2026 年的立场声明汇总了 137 篇系统综述：大重量有利于力量，肌肉增大则和每周的总组数关系更大。",
    "origin": "健身房里常见的画面是大杠铃配大块头，力气大和肌肉大又常被当成一回事，于是「重量不够等于没练」的印象就传开了。",
    "instead": "手边只有小哑铃、弹力带，或靠自身体重，也值得开始练：动作做稳，每组做到明显吃力，每周各大肌群至少练 2 天，慢慢加量。有心脏病、关节问题或受过伤的人，先问医生或理疗师。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "Lopez 等，Med Sci Sports Exerc 2021 —— 负荷大小与肌肉增大、力量（网络荟萃分析）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/"
      },
      {
        "label": "Lees 等，J Physiol 2025 —— 训练负荷不决定肌肉增大幅度",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41474371/"
      },
      {
        "label": "美国运动医学会立场声明，Med Sci Sports Exerc 2026 —— 抗阻训练处方",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41843416/"
      },
      {
        "label": "英国 NHS —— 19 至 64 岁成年人的运动建议",
        "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/"
      }
    ]
  },
  {
    "id": "wet-phone-rice",
    "category": "life",
    "belief": "手机进水了，赶紧塞进米袋里吸一吸",
    "truth": "苹果官方明确写着别把 iPhone 放进米袋：细小的米粒碎屑可能损坏手机。",
    "detail": "苹果有一个支持页面讲 iPhone 接口检测到液体时怎么办。页面列出几件不要做的事，不要用外部热源或压缩空气吹干，不要往接口里塞棉签、纸巾之类的东西，也不要把手机放进米袋。\n\n官方给的做法很简单：接口朝下，在手上轻轻拍几下，把多余的水甩出来，然后放在干燥通风的地方。看到接口提示时，至少等 30 分钟再试；如果手机是沾过水，苹果关于防水的页面建议至少等 5 小时，才用线充电或接配件。",
    "origin": "大米看起来又干又能吸潮，家家厨房都有，手一忙就成了最顺手的「干燥剂」。",
    "instead": "先拔掉充电线，接口朝下轻拍，放到通风干燥处等它自己干。其他品牌的手机，按厂家官网的说明处理；开不了机或一直异常，交给正规维修点。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "苹果支持 —— iPhone 出现液体检测提示时怎么办（2024）",
        "url": "https://support.apple.com/en-us/102643"
      },
      {
        "label": "苹果支持 —— iPhone 的防溅、防水与防尘",
        "url": "https://support.apple.com/en-us/108039"
      }
    ]
  },
  {
    "id": "waking-at-night-normal",
    "category": "sleep",
    "belief": "睡得好就该一觉到天亮，半夜醒了说明睡眠有问题",
    "truth": "夜里短暂醒来是睡眠里很平常的一部分，关键看能不能比较顺利地再睡着。",
    "detail": "睡眠并不是整夜一个深度。美国国家心肺血液研究所介绍，人睡着后在不同睡眠阶段之间循环，大约 80 到 100 分钟一轮，一晚通常有四到六轮，两轮之间可能会短暂醒来。\n\n澳大利亚睡眠健康基金会也说，整夜的睡眠像坐过山车，深浅交替，短暂醒来非常正常，要紧的是能在合理的时间里重新睡着。\n\n如果经常醒后很久睡不着，白天也受影响，那就值得找医生聊聊。",
    "origin": "「一觉睡到大天亮」常被用来形容睡得香，听久了，中途睁一次眼就像是没睡好。",
    "instead": "醒了先别盯着时钟，放松躺着就好。如果躺到心烦，起身到光线暗的地方做点安静的事，有睡意再回床上。长期睡不好，或白天很困，请咨询医生。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家心肺血液研究所 NHLBI —— 睡眠的阶段",
        "url": "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep"
      },
      {
        "label": "澳大利亚睡眠健康基金会 —— 认识并改善睡眠不佳",
        "url": "https://www.sleephealthfoundation.org.au/sleep-topics/understanding-and-helping-poor-sleep"
      }
    ]
  },
  {
    "id": "protein-30g-per-meal",
    "category": "eat",
    "belief": "蛋白质一顿最多吸收 30 克，多吃的都浪费了",
    "truth": "超过 30 克的蛋白质照样能被消化吸收；一项实验里，一次 100 克被身体持续利用了超过 12 小时。",
    "detail": "2023 年荷兰研究者让 36 名健康年轻男性在全身力量训练后喝下 0、25 或 100 克牛奶蛋白，并追踪了 12 小时。100 克那组血液里来自食物的氨基酸更多，进入肌肉蛋白的也更多，持续时间超过 12 小时。\n\n「一顿 20 到 30 克就够」的说法，多来自观察时间较短、使用吸收快的蛋白质的实验。\n\n这件事还有讨论：有学者评论提醒，不能据此认为三餐怎么分配完全无所谓，受试者也只是年轻男性，「没有上限」这一点看来未必适用于做力量训练的年轻女性。2018 年一篇综述建议，想增肌的人把蛋白质大致均匀分到至少四餐里。",
    "origin": "早期实验发现，训练后吃约 20 到 25 克优质蛋白，肌肉合成的速度就接近顶点。传着传着，「肌肉合成接近顶点」变成了「身体只能吸收这么多」。",
    "instead": "不用为了一顿多吃了几口肉或豆制品担心浪费。日常把蛋白质分到各餐里依然是稳妥的吃法。有肾病等需要控制蛋白质的人，按医生或营养师的安排吃。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Trommelen 等，Cell Reports Medicine 2023 —— 运动后蛋白质摄入的合成反应没有上限",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38118410/"
      },
      {
        "label": "Witard & Mettler, IJSNEM 2024 —— 对上述研究的评论",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38991545/"
      },
      {
        "label": "Schoenfeld & Aragon, JISSN 2018 —— 一餐能利用多少蛋白质来增肌",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29497353/"
      }
    ]
  },
  {
    "id": "why-old-window-glass-thicker-bottom",
    "category": "why",
    "belief": "老教堂的窗玻璃下面厚，是因为玻璃几百年来一直慢慢往下流",
    "truth": "下厚上薄主要是当年做玻璃的手艺留下的：玻璃板本来就厚薄不匀。",
    "detail": "中世纪常见的一种做法叫「冠冕玻璃」：把一团熔化的玻璃吹开、压平，最后旋转成一个大圆盘，再切成一块块窗玻璃。圆盘越靠边缘越厚，工匠装窗时通常把厚的一边放在下面。\n\n按实测的玻璃黏度推算，就算过上几百年，玻璃也不会出现看得出的变形。古罗马的玻璃器皿放了近两千年，是很好的旁证。\n\n玻璃到底算固体还是液体，物理学上可以从不同角度讨论；从日常的意义上说，把它当固体就对了。",
    "origin": "玻璃内部的原子排列不像晶体那样整齐，常被描述成「过冷液体」。这个说法加上老窗户下厚上薄的样子，很容易拼成「玻璃在流动」的故事。",
    "instead": "下次看到老窗户上的波纹和厚薄不均，可以把它当作手工时代留下的指纹：那是工匠吹制、旋转玻璃的痕迹。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "加州大学河滨分校 Physics FAQ —— 玻璃是液体还是固体",
        "url": "https://math.ucr.edu/home/baez/physics/General/Glass/glass.html"
      }
    ]
  },
  {
    "id": "why-moon-phases-not-earth-shadow",
    "category": "why",
    "belief": "月亮有圆有缺，是因为地球的影子挡住了它",
    "truth": "月相来自我们看月亮受光面的角度；地球的影子只在月食时才落到月亮上。",
    "detail": "太阳任何时候都照亮着月球的一半。月亮绕着地球转，我们从地球上能看到的那部分受光面一直在变：看得多就圆，看得少就弯。\n\n比如弯月的时候，月球朝向地球的这一面大部分处在黑夜里，背向我们的那一面反而大半被太阳照着。\n\n地球的影子确实会碰到月亮，那就是月食。美国宇航局明确指出，只有月食期间，地球影子才会影响我们看到的月亮。",
    "origin": "月食时人们亲眼看到地球的影子爬上月面，很容易把同一个解释套到每个月的圆缺上。天文教学资料把它列为很常见的误解。",
    "instead": "拿一个球当月亮、一盏台灯当太阳，自己站在中间当地球，让球绕着你转一圈，就能亲眼看到圆缺怎么变。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国宇航局 NASA —— 月球常见问题：月相是地球影子造成的吗",
        "url": "https://science.nasa.gov/moon/top-moon-questions/"
      },
      {
        "label": "太平洋天文学会 / NASA Night Sky Network —— 影子与剪影活动手册（常见误解）",
        "url": "https://nightsky.jpl.nasa.gov/media/documents/resources/0ShadowsManual.pdf"
      },
      {
        "label": "NASA Goddard, Cosmic Times —— 日食课程（常见误解与灯球实验）",
        "url": "https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/downloads/lessons/1919/eclipse.pdf"
      }
    ]
  },
  {
    "id": "film-penguins-polar-bears-neighbours",
    "category": "film",
    "belief": "企鹅和北极熊住在同一片冰天雪地里，动画片里就是这么演的",
    "truth": "野外的企鹅和北极熊碰不到面：北极熊住在北极一带，企鹅生活在南半球，最北只到赤道附近。",
    "detail": "北极熊生活在北极地区的海冰上，主要靠捕海豹为生。北极没有企鹅。\n\n企鹅的家在南方。南极洲沿海有很多企鹅，它们也分布到别的南半球地区。走得最北的是加拉帕戈斯企鹅，住在赤道上的加拉帕戈斯群岛，也是唯一能在赤道以北见到的企鹅，离北极熊依然远得很。\n\n北极也有黑白配色、会潜水的鸟，比如大西洋海鹦，长着鲜艳的橙色大嘴。",
    "origin": "动画、绘本和节日装饰喜欢把「冰雪动物」凑在一起，画面热闹又可爱。美国国家地理把「北极有企鹅」列为最常见的误会之一。",
    "instead": "给孩子讲绘本时可以顺手转一转地球仪：北极熊在最上面，南极的企鹅在最下面。一个小问题就变成一堂地理课。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "康涅狄格大学地球科学系，Robert Thorson 2021 —— 企鹅怎么跑到这儿来了",
        "url": "https://earthsciences.uconn.edu/2021/07/19/what-are-penguins-doing-here/"
      },
      {
        "label": "美国国家地理 —— 南北极动物常见误解",
        "url": "https://www.nationalgeographic.com/animals/article/arctic-antarctica-wildlife-myths-explained"
      },
      {
        "label": "维基百科 —— 加拉帕戈斯企鹅",
        "url": "https://en.wikipedia.org/wiki/Galapagos_penguin"
      }
    ]
  },
  {
    "id": "origin-baseball-doubleday",
    "category": "origin",
    "belief": "棒球是 1839 年一位叫道布尔戴的年轻人在库珀斯敦发明的",
    "truth": "这个故事靠的是几十年后一个人的回忆；棒球早在 1839 年之前就有记载。",
    "detail": "传说里，年轻的阿布纳·道布尔戴 1839 年夏天在纽约州库珀斯敦发明了棒球。可那一年他正在西点军校读书，本人也从没说过自己和棒球有什么关系。\n\n2004 年发现的一份马萨诸塞州皮茨菲尔德的地方法令显示，至少在 1791 年就有叫 baseball 的游戏了：法令禁止人们在镇上的聚会所附近打这种球。\n\n棒球是从更早的球类游戏里一步步长出来的，很难指定某一个发明人。",
    "origin": "1907 年，体育用品商斯伯丁组织了一个委员会追查棒球起源。委员会主要依据矿业工程师格雷夫斯的说法，认定道布尔戴是发明者；1839 年时格雷夫斯才 5 岁。1930 年代，库珀斯敦建起棒球名人堂，故事传得更广。",
    "instead": "讲棒球历史时可以说：它没有单一的发明人，是一代代人玩着玩着定型的。库珀斯敦的名人堂依然值得一看。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "HISTORY.com —— 到底是谁发明了棒球",
        "url": "https://www.history.com/articles/who-invented-baseball"
      },
      {
        "label": "维基百科 —— 道布尔戴神话",
        "url": "https://en.wikipedia.org/wiki/Doubleday_myth"
      }
    ]
  },
  {
    "id": "world-plant-tree-best-time",
    "category": "quote",
    "belief": "「种一棵树最好的时间是二十年前，其次是现在。」——中国古谚语",
    "truth": "它出自中国的说法缺少可靠依据；目前所知较早的相近版本见于1967年的美国报纸，作者不详。",
    "detail": "这句鼓励人马上动手的话，在英语世界常被介绍成「中国谚语」，还有人说是孔子讲的。\n\n名言考证网站 Quote Investigator 找到的早期版本出现在1967年美国克利夫兰的一份报纸上：一位市议员说种树最好的时间是「三十年前」，其次是现在，并表明这话另有来处、并非自创。\n\n带「中国谚语」名头的版本，这项考证举出的例子在1985年；署给孔子、说「十年前」的版本，例子在2002年。两者都出现得很晚，它认为把这句话同中国联系起来缺少像样的证据。最初是谁说的，至今不知道。",
    "origin": "一句无名的俗语在报纸上流传，后来先后被冠上「中国谚语」和「孔子」的名头。",
    "instead": "引用时说「有句老话」就很好。话里最有用的是后半句：想做的事，今天就可以开个头。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2021 —— 种树最好时间一语的来源考证",
        "url": "https://quoteinvestigator.com/2021/12/29/plant-tree/"
      }
    ]
  },
  {
    "id": "world-plato-be-kind-hard-battle",
    "category": "quote",
    "belief": "「善待每一个人，因为人人都在打一场艰难的仗。」——柏拉图",
    "truth": "能追到的源头是苏格兰作家伊恩·麦克拉伦的一句圣诞寄语，大约写于1897年底，1898年初见于报刊。",
    "detail": "这句温暖的话常署名柏拉图，也有人说是古代哲学家斐洛。\n\nQuote Investigator 沿着报刊和书籍往前追，追到了伊恩·麦克拉伦。这是苏格兰作家约翰·沃森的笔名。大约在1897年圣诞前，一家英国宗教周刊向名人征集寄语，他寄去短短一句，大意是：要怜恤人，因为每个人都在打一场艰难的仗。\n\n原文开头用的词是 pitiful，当时的意思是「有怜悯心」。这个用法后来少见了，流传中的版本换成了更好懂的 kind（善待）。1903年，沃森在书里又把这个意思展开写过。",
    "origin": "麦克拉伦的寄语在报纸上一再被转引，措辞渐渐改变，署名后来又换成了更有名气的古人。",
    "instead": "可以署「伊恩·麦克拉伦」。遇到脾气不好的人时想起这句话，多给对方一点余地。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator, 2010 —— Be Kind; Everyone You Meet is Fighting a Hard Battle",
        "url": "https://quoteinvestigator.com/2010/06/29/be-kind/"
      }
    ]
  },
  {
    "id": "why-summer-closer-to-sun",
    "category": "why",
    "belief": "夏天热，是因为地球这时候离太阳更近",
    "truth": "四季来自地轴的倾斜；北半球盛夏的七月，地球反而处在离太阳最远的位置附近。",
    "detail": "地球绕太阳的轨道略微偏椭圆，离太阳时远时近。最近的时候在一月，约1.47亿公里；最远的时候在七月，约1.52亿公里。这点差别相对整段距离很小。\n\n起决定作用的是地轴歪着。一年里，南北半球轮流朝向太阳：朝向太阳的那一半，阳光照得更直，就进入夏天；另一半同时过冬。\n\n所以北京过冬的时候，墨尔本正在过夏天。如果全靠距离远近，两地应该同冷同热。",
    "origin": "离热源越近越暖，所以这个想法听起来很合理。美国航天局的科普页面也提到，很多人是这么想的。",
    "instead": "想给孩子演示，可以拿手电筒照一张纸：直着照，光斑小而亮；斜着照，光斑摊开变淡。阳光直射和斜射的差别就是这样。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA Space Place —— What Causes the Seasons?",
        "url": "https://spaceplace.nasa.gov/seasons/en/"
      }
    ]
  },
  {
    "id": "why-bats-not-blind",
    "category": "why",
    "belief": "蝙蝠是瞎子，全靠超声波认路",
    "truth": "蝙蝠看得见；很多种类是耳朵和眼睛一起用。",
    "detail": "蝙蝠并不瞎。美国地质调查局说，它们的眼睛虽小，感光却很灵敏，在人看来漆黑一片的环境里也能看见东西，只是看不到人眼那样鲜明清晰的画面。\n\n很多蝙蝠会回声定位：发出声音，听回声判断周围的东西和猎物在哪里。回声定位的有效距离有限，更远处的事物仍要靠眼睛。\n\n各种蝙蝠也不一样。大型果蝠眼睛大，飞行和找食物很依靠视觉。",
    "origin": "英语里有句俗话叫「像蝙蝠一样瞎」。物理学者 Christopher Baird 认为，这可能是因为蝙蝠飞起来忽左忽右，看着像在摸索。",
    "instead": "讲给孩子听时可以说：蝙蝠有一双能用的眼睛，外加一套用耳朵「看」的本领。傍晚看到它们飞舞，远远欣赏就好，不要伸手去抓。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国地质调查局（USGS）—— Are bats blind?",
        "url": "https://www.usgs.gov/faqs/are-bats-blind"
      },
      {
        "label": "Christopher S. Baird（西德州农工大学），2013 —— Why are bats blind?",
        "url": "https://www.wtamu.edu/~cbaird/sq/2013/04/09/why-are-bats-blind/"
      }
    ]
  },
  {
    "id": "word-wangqi-xiangbei",
    "category": "word",
    "belief": "「望其项背」的意思是被远远甩在后面，只能看着人家的背影",
    "truth": "它说的是差距小、快赶得上；要表示赶不上，前面得加「难以」「无法」。",
    "detail": "项是脖子，背是后背。能看清前面那个人的脖子和后背，说明离得并不远。教育部两部辞典的解释都是程度与对方接近。\n\n日常看到的多是「难以望其项背」「无人能望其项背」，整句话表示差得远，这个意思来自前面的否定词。时间一长，有人就以为四个字本身等于「赶不上」。\n\n比如想夸一家公司领先，写成「同行都望其项背」，意思就成了同行都快追上来了。人民日报海外版的语文信箱就讨论过一个类似的例子，建议在前面补上「难以」。",
    "origin": "日常看到这个成语，多半是在「难以望其项背」这样的否定句里。整句话听下来是差得远，四个字单拿出来用时，就容易跟着带上「赶不上」的意思。",
    "instead": "夸人领先，写「难以望其项背」或「望尘莫及」。想说快追上了，可以写「已能望其项背」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "教育部《重编国语辞典修订本》——「望其项背」",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=162969"
      },
      {
        "label": "教育部《国语辞典简编本》——「望其项背」",
        "url": "https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%9C%9B%E5%85%B6%E9%A0%85%E8%83%8C"
      },
      {
        "label": "杜永道，人民日报海外版 2017-02-18 ——「望其项背」的正确用法（语文信箱）",
        "url": "https://paper.people.com.cn/rmrbhwb/html/2017-02/18/content_1751252.htm"
      }
    ]
  },
  {
    "id": "running-shoes-foot-type",
    "category": "move",
    "belief": "跑鞋要按脚型挑，扁平足、高足弓选对了鞋型，就不容易受伤",
    "truth": "按脚型配跑鞋，在现有试验里没有让人少受伤；这部分试验的对象都是新兵。",
    "detail": "2022 年的一篇 Cochrane 系统综述专门看了跑鞋能不能预防下肢跑步伤。其中 3 项研究、7203 名参加基础训练的新兵，一部分按站立时的脚型配鞋，另一部分配鞋时不看脚型，两组受伤情况没有看出差别。作者把这项证据评为中等确定性。\n\n需要留意的是，这 3 项研究全部来自军队，业余跑者的情况可能不同。\n\n同一篇综述还比较了缓震鞋、极简鞋、控制型鞋、软底和硬底等类型，大多没有发现受伤减少，但这些比较的证据质量低或很低，还谈不上定论。",
    "origin": "美国军方研究者 2014 年回顾说，2007 年以前，跑步杂志和鞋厂曾建议用脚底印判断足弓高低，再据此挑鞋型。2014 年一项对 95 名业余跑者的访谈里，「穿错鞋」是最常提到的外部受伤原因之一。2020 年一项网络调查里，跑者对「按脚型选鞋能预防受伤」也略偏向同意，医疗专业人士则倾向不同意。",
    "instead": "挑跑鞋时，合脚、穿着舒服可以当作主要参考，不必为了「对上脚型」硬穿别扭的鞋。换款式时让脚慢慢适应。已经有疼痛或旧伤的人，请医生或理疗师看。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "Relph 等，Cochrane Database Syst Rev 2022 —— 跑鞋与下肢跑步伤预防",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35993829/"
      },
      {
        "label": "Dhillon 等，BMJ Open Sport Exerc Med 2020 —— 跑者与医疗专业人士对跑鞋和受伤的看法",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7328975/"
      },
      {
        "label": "Knapik 等，J Orthop Sports Phys Ther 2014 —— 按足弓高低配鞋的军队研究汇总",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25155917/"
      },
      {
        "label": "Saragiotto 等，J Orthop Sports Phys Ther 2014 —— 业余跑者认为什么导致受伤",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25155860/"
      }
    ]
  },
  {
    "id": "shrimp-vitamin-c-arsenic",
    "category": "eat",
    "belief": "吃虾的时候不能吃富含维生素 C 的水果，两样一起下肚会变成砒霜",
    "truth": "正常一餐里的虾和水果合成不出能让人中毒的砒霜。",
    "detail": "台湾食品药物管理署说明：虾、蟹、贝类确实含砷，但九成以上是有机砷，几乎没有毒性，也能很快排出体外。有毒的是无机砷，含量很少。\n\n理论上，纯化的维生素 C 在实验室里加上催化条件，有可能把五价砷还原成三价砷。餐桌上的虾和柠檬，两样东西含量都很低，也没有这样的反应条件。\n\n该署按保守假设估算，要吃到最低可能致死剂量，得一次吃下约 50 公斤虾。中国互联网联合辟谣平台的估算是至少 40 公斤。",
    "origin": "传言借用了一段听起来很像回事的化学：虾里有砷，维生素 C 能把它变成砒霜。它省掉了含量和反应条件这两件关键的事。最早是谁说的，现在说不清。",
    "instead": "虾和水果照常搭配就好。对虾过敏的人仍然要避开虾，虾也要彻底煮熟。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "台湾卫生福利部食品药物管理署 —— 维生素 C+虾并用会产生砒霜？（食药辟谣专区）",
        "url": "https://www.fda.gov.tw/tc/newsContent.aspx?cid=5049&id=13601"
      },
      {
        "label": "中国互联网联合辟谣平台 2022 —— 虾和水果同食会产生砒霜？",
        "url": "https://www.piyao.org.cn/2022-01/11/c_1211524977.htm"
      }
    ]
  },
  {
    "id": "plant-protein-combine-each-meal",
    "category": "eat",
    "belief": "吃素要在同一顿里把豆类和谷物配齐，蛋白质才算数",
    "truth": "一天里换着吃几种植物蛋白就行，用不着每一顿都配齐。",
    "detail": "不少植物性食物里个别必需氨基酸含量偏低，常见的是赖氨酸。不过搭配不必以「一顿」为界：澳大利亚维多利亚州的 Better Health Channel 写明，以前认为素食者每餐都要搭配，后来的研究发现并非必要，一天里吃到多种来源，一般就能凑齐。\n\n2019 年一篇关于素食蛋白质的综述认为，没有证据表明单一植物蛋白必须在同一餐里补上另一种，一天内来源有变化就合适。作者同时提到，总蛋白质摄入偏低时，同餐搭配可以是一个实用的保险办法。",
    "origin": "澳大利亚 Better Health Channel 写道，以前认为素食者和纯素者每一餐都要把植物食物搭配起来，才能吃到完整的蛋白质；后来的研究发现并非如此。",
    "instead": "饭桌上照常安排豆类、全谷物、坚果和豆制品，一天里轮着来。吃得很少、纯素、孩子、老人或在养病的人，蛋白质总量要多留意，可以请营养师看看。",
    "stakes": "wasteful",
    "confidence": "limited",
    "sources": [
      {
        "label": "澳大利亚 Better Health Channel —— 素食与纯素饮食",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/vegetarian-and-vegan-eating"
      },
      {
        "label": "Mariotti & Gardner, Nutrients 2019 —— 素食中的膳食蛋白质与氨基酸（综述）",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6893534/"
      }
    ]
  },
  {
    "id": "film-dilophosaurus-frill-venom",
    "category": "film",
    "belief": "《侏罗纪公园》里的双脊龙会张开颈伞、喷毒液，真实的它就是这样",
    "truth": "颈伞和毒液在化石里都找不到任何依据，成年双脊龙也比电影里那只大得多。",
    "detail": "1993 年的电影里，这只恐龙个头不如人高，突然张开一圈颈伞，嘶叫着喷出毒液。古生物学家指出，这两样本领都没有化石证据。连「恐龙能分泌毒液」这件事，目前也没有任何一种恐龙能拿出证据。\n\n2020 年发表的一项详细研究显示，成年双脊龙身长约 6 米，颌部强壮有力，是侏罗纪早期北美最大的陆地动物之一，完全可以正面捕食大型猎物。\n\n电影也有对的地方：它头顶那一对冠，化石里确实有。",
    "origin": "早期研究认为双脊龙下颌较弱，这可能影响了小说作者迈克尔·克莱顿，让他在 1990 年的原著里写它会喷毒。电影又添上了颈伞，样子很像是从现代的伞蜥身上借来的。画面太深刻，很多人就记成了真的。",
    "instead": "看电影时尽管享受那一幕，记住它是艺术加工就好。想认识真正的双脊龙，可以看看博物馆按化石做的复原：高大的猎手，头上两片冠。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "英国自然历史博物馆 —— 恐龙电影里的常见误解",
        "url": "https://www.nhm.ac.uk/discover/debunking-dinosaur-myths-and-movie-misconceptions.html"
      },
      {
        "label": "美国《国家地理》2020 —— 《侏罗纪公园》几乎把双脊龙全弄错了",
        "url": "https://www.nationalgeographic.com/science/article/jurassic-park-got-almost-everything-wrong-about-iconic-dinosaur-dilophosaurus"
      }
    ]
  },
  {
    "id": "origin-diamond-from-coal",
    "category": "origin",
    "belief": "钻石是煤在地下高压下变成的",
    "truth": "天然钻石大多长在地下 150 公里以下的地幔里，几乎和煤扯不上关系。",
    "detail": "煤和钻石都含碳，这是两者仅有的亲缘。煤由植物残骸在地表附近堆积而成，很少被埋到 3 公里以下；钻石需要的高温高压，主要出现在大约 150 公里或更深的地幔里。\n\n年龄也对不上：测过年龄的钻石，大多数比地球上最早的陆地植物还老，那时还没有造煤的原料。钻石一般认为是在含碳流体和岩石的反应中慢慢长出来的，再被罕见的深源火山喷发带到地表。\n\n也有别的来路，比如陨石撞击能瞬间造出细小的钻石，这种情况下撞击点的煤理论上可以当碳源，但它在钻石里只占极小一部分。",
    "origin": "两样东西都是碳，「压力够大，煤就变钻石」听起来顺理成章。地质学者指出，这个说法至今还出现在不少科学课堂上；《科学美国人》的一篇文章干脆把这种想象叫作「超人式」的造钻石法。",
    "instead": "可以把钻石想成来自地球深处的来信：很多颗已经几亿到几十亿岁，带着我们到不了的地方的信息。想鼓励人时说「压力造就钻石」当然可以，当比喻用就很好。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Hobart M. King 博士，Geology.com —— 钻石是怎么形成的",
        "url": "https://geology.com/articles/diamonds-from-coal/"
      },
      {
        "label": "《科学美国人》客座博客 —— 钻石地质学面面观",
        "url": "https://www.scientificamerican.com/blog/guest-blog/some-facets-of-the-geology-of-diamonds/"
      }
    ]
  },
  {
    "id": "origin-magellan-first-circumnavigation",
    "category": "origin",
    "belief": "麦哲伦是第一个环球航行一圈的人",
    "truth": "麦哲伦 1521 年在菲律宾身亡，航程只走到一半；带船回到西班牙、走完全程的是埃尔卡诺。",
    "detail": "1519 年，麦哲伦率五艘船从西班牙出发，向西穿过后来以他命名的海峡，横渡太平洋。1521 年 4 月，他死在菲律宾。\n\n剩下的人继续走。巴斯克航海家埃尔卡诺指挥「维多利亚号」横渡印度洋、绕过好望角，1522 年 9 月回到西班牙，完成了有记录的第一次环球航行。出发时两百多人，这艘船带回来的只有很少一部分。西班牙也把这次远航称作「麦哲伦—埃尔卡诺远征」。\n\n谁是第一个绕地球一圈的「人」，还有另一个说法：被麦哲伦从马六甲掳走为奴的马来人恩里克，一路担任翻译，麦哲伦死时他离家乡只剩几百英里。如果他后来回到了家，这个头衔也许该归他，可惜没有人知道他的下落。",
    "origin": "这支船队由麦哲伦组织和率领，海峡也以他命名，「麦哲伦环球航行」这个叫法，也许让人以为他本人绕了一圈。埃尔卡诺在西班牙以外名气小得多，一种解释是随船记录者皮加费塔的记述里没有提到他；也有人认为原稿提过，法文译本删掉了。",
    "instead": "说「麦哲伦船队完成了首次环球航行」就很准确。讲给孩子听时可以加上接棒的故事：开路的人没走到终点，同伴把航程走完了。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "HISTORY —— 麦哲伦是第一个环球航行的人吗",
        "url": "https://www.history.com/articles/was-magellan-the-first-person-to-circumnavigate-the-globe"
      },
      {
        "label": "《国家地理·历史》2022 —— 最先环球归来的是这个人",
        "url": "https://www.nationalgeographic.com/history/history-magazine/article/this-man-was-actually-first-to-sail-around-the-world"
      },
      {
        "label": "俄亥俄州立大学 Origins —— 麦哲伦船队的环球航行",
        "url": "https://origins.osu.edu/index.php/milestones/magellan-circumnavigation-earth"
      }
    ]
  },
  {
    "id": "why-statue-of-liberty-green",
    "category": "why",
    "belief": "自由女神像一直就是那种青绿色",
    "truth": "1886 年揭幕时它是铜的本色，像一枚铜币；青绿色是几十年里铜自己长出来的。",
    "detail": "自由女神像的外皮是铜板，厚度约 2.5 毫米。刚立起来时，它是红褐金色，接近美国的一美分铜币。\n\n铜长年接触空气、海风和雨水，表面先变成暗褐色，大约 1903 年起开始泛绿，前后用了二三十年，到 1920 年前后整座像都成了青绿色。这层铜绿盖在外面，反过来保护里面的金属。\n\n1906 年曾有人提议把它刷回铜色，国会连经费都拨了，后来因为反对声太大作罢。",
    "origin": "今天在世的人见到的自由女神像全是绿的，照片、纪念品、卡通画也都是绿的，很容易以为设计时就选了这个颜色。",
    "instead": "看到老铜屋顶、铜像上的青绿色，可以认出这是时间留下的保护层。去纽约时不妨想象一下：1886 年刚揭幕那几年，坐船进港的人看到的是一尊铜色的女神像。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国国家公园管理局 —— 自由女神像常见问题",
        "url": "https://www.nps.gov/stli/faqs.htm"
      },
      {
        "label": "HISTORY 2025 —— 自由女神像并非一直是绿色",
        "url": "https://www.history.com/articles/statue-of-liberty-green-color-change"
      }
    ]
  },
  {
    "id": "why-mirror-reverses-front-to-back",
    "category": "why",
    "belief": "镜子会把人左右颠倒，上下却不颠倒",
    "truth": "平面镜对调的是前后（朝镜子和背镜子的方向）；左右颠倒的感觉来自我们脑子里的「转身」。",
    "detail": "对着镜子站好，手往右挥，镜里的手也往你的右边挥；手往上举，镜里也往上举。只有朝镜子伸手时，影像反着朝你伸过来。所以被翻转的方向是前后。\n\n那为什么觉得左右反了？因为人的身体左右大致对称，我们很自然地把镜中人想象成一个转过身来面对自己的人。跟真人面对面时，对方的右手在你的左边，拿这个标准去看镜中人，就觉得「左右换了」。\n\n写着字的纸在镜里反着，也是同一个道理：你得先把纸转过去朝向镜子，翻转在转纸的时候就发生了。写在透明胶片上的字，不转胶片直接照，镜里看到的和你眼前看到的一致。",
    "origin": "「镜像左右相反」是日常口头禅，连有些课本也这么写。普渡大学的演示说明特意指出，这是一个很常见的误解。另有物理问答页提醒，「左右反了」成不成立，要看怎么定义左右。",
    "instead": "拿一张透明薄膜写几个字，对着镜子试一次：先不翻面看，再翻过来看。一分钟就能亲手分清「镜子做了什么」和「自己做了什么」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "普渡大学物理系演示实验 7A-03 —— 左右颠倒",
        "url": "https://www.physics.purdue.edu/demos/display_page.php?item=7A-03"
      },
      {
        "label": "Physics FAQ（加州大学河滨分校转载）—— 镜子颠倒左右吗",
        "url": "https://math.ucr.edu/home/baez/physics/General/Mirrors/mirrors.html"
      }
    ]
  },
  {
    "id": "word-cengji-heshi",
    "category": "word",
    "belief": "「曾几何时」就是「很久很久以前」",
    "truth": "这个成语的意思是「才过了没多久」，常用来感叹变化来得太快。",
    "detail": "台湾教育部《重编国语辞典修订本》给的释义是「才多少时间，含有感慨的语气」；《国语辞典简编本》写的是「时间没过多久。有感慨之意」；《成语典》附录里的释义与修订本相同。三处说的都是时间很短。\n\n北宋王安石在《祭盛侍郎文》里写道：「补官扬州，公得谢归。曾几何时，讣者来门。」对方告老还乡没多久，报丧的人就上门了，读起来正是「转眼之间」的感叹。\n\n《新闻与写作》整理的易错成语清单专门列了它：容易被误解为「在很久以前」或「过了很长时间」。",
    "origin": "「几何」是「多少」，「何时」单看又像在问某个说不清的时候，再加一个「曾」字，望文生义就容易读成「从前某个时候」。",
    "instead": "用在前后对比、变化很快的地方，比如「曾几何时，这里还是一片空地，如今已经高楼成排」。要说年代久远，换成「很久以前」「当年」「从前」就清楚了。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "教育部《重编国语辞典修订本》——曾几何时",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=142096"
      },
      {
        "label": "教育部《国语辞典简编本》——曾几何时",
        "url": "https://dict.concised.moe.edu.tw/dictView.jsp?ID=38236"
      },
      {
        "label": "教育部《成语典》附录——曾几何时",
        "url": "https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=8716"
      },
      {
        "label": "王安石《祭盛侍郎文》——维基文库",
        "url": "https://zh.wikisource.org/wiki/%E7%A5%AD%E7%9B%9B%E4%BE%8D%E9%83%8E%E6%96%87"
      },
      {
        "label": "《新闻与写作》——出错率最高的150个成语（搜狐转载，2020）",
        "url": "https://www.sohu.com/a/429511187_375507"
      }
    ]
  },
  {
    "id": "why-polaris-not-brightest",
    "category": "why",
    "belief": "北极星是夜空里最亮的星",
    "truth": "夜空里最亮的恒星是天狼星，北极星的亮度大约排在第 50 名上下。",
    "detail": "北极星的名气来自位置。它几乎正对着地球自转轴指向的那一点，地球怎么转，它都大致停在原地，别的星星则绕着它画圈。所以看到它，就知道哪边是北。\n\n论亮度，它并不突出。天文科普网站 EarthSky 列它为第 47 亮的恒星，也有资料说第 50 名左右。不过它还算好认，在城市里通常也找得到。\n\n「北极星」这个头衔还会换人。地球自转轴像陀螺一样缓慢摆动，大约 2.6 万年转一圈。大约一万四千年前，北天极指向明亮的织女星，再过约一万两千年又会转回它附近。",
    "origin": "它在导航和故事里出场太多，很多人自然以为，这么重要的星一定也最亮。",
    "instead": "找北极星别靠亮度。先找北斗七星，把勺口外侧两颗星的连线朝勺口方向延长约五倍，就到了。在南半球，可以改用南十字座找南方。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA 科学网——什么是北极星、怎么找",
        "url": "https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/"
      },
      {
        "label": "EarthSky（2026）——今天的北极星",
        "url": "https://earthsky.org/brightest-stars/polaris-the-present-day-north-star/"
      },
      {
        "label": "基督教科学箴言报（2013）——十个常见科学误解",
        "url": "https://m.csmonitor.com/Science/2013/1031/10-common-scientific-misconceptions/The-North-Star-Polaris-is-the-brightest-in-the-sky"
      }
    ]
  },
  {
    "id": "why-moon-far-side-not-dark",
    "category": "why",
    "belief": "月球背面永远是黑的，晒不到太阳",
    "truth": "月球背面一样有白天黑夜，晒到的太阳跟正面差不多。",
    "detail": "月球自转一圈的时间，和它绕地球一圈的时间一样长，所以总是同一面朝着我们。我们看不到另一面，这叫「背面」。\n\n对太阳来说就是另一回事了。月球边转边绕，各个方向轮流朝向太阳。地球上看到新月的时候，正是背面朝着太阳、最亮堂的时候。\n\nNASA 的儿童科普页写得很直白：背面晒到的阳光和正面一样多。任何时刻真正黑着的，是背对太阳的那半边，而这半边一直在换。夜里的正面多一样东西：地球反射过来的光。",
    "origin": "英语里常把背面叫作 dark side。这里的 dark 可以指遥远、未知，很容易被听成「没有光」。NASA 一篇 2011 年的博客提到，从平克·弗洛伊德的唱片到《变形金刚》电影，流行文化一直在想象那个「永远黑暗」的一面。",
    "instead": "叫它「月球背面」就很准确。下次看到细细的月牙，可以告诉孩子：这时候背面大部分正亮着。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA StarChild——月球的「暗面」",
        "url": "https://starchild.gsfc.nasa.gov/docs/StarChild/solar_system_level2/dark_side.html"
      },
      {
        "label": "BBC 《Sky at Night》杂志——月球没有永远黑暗的一面",
        "url": "https://www.skyatnightmagazine.com/space-science/dark-side-of-the-moon"
      },
      {
        "label": "PBS NewsHour（2015）——为什么我们看不到月球背面",
        "url": "https://pbs.org/newshour/science/never-see-far-side-moon"
      },
      {
        "label": "NASA 博客（2011）——前往「暗面」",
        "url": "https://www.nasa.gov/blogs/watch-the-skies/2011/07/28/traveling-to-the-dark-side/"
      }
    ]
  },
  {
    "id": "origin-einstein-failed-math",
    "category": "origin",
    "belief": "爱因斯坦小时候数学不及格",
    "truth": "他从小数学就很出色；真实发生过的是 16 岁那年没考上苏黎世联邦理工学院。",
    "detail": "1935 年，有人把一则「当今最伟大的数学家曾经数学不及格」的漫画专栏剪报拿给爱因斯坦看。他笑着说自己数学从来没有不及格过，不到 15 岁就掌握了微积分。《时代》周刊还提到，他小学时数学名列前茅。\n\n传说里也有一点真事。1895 年，16 岁的他提前报考苏黎世联邦理工学院，没有被录取。澳大利亚 SBS 的报道说，他数学考得不错，考试用的法语却还没学多少；具体哪几科没过，各家说法不一。\n\n之后他去阿劳的州立中学读完课程，1896 年进了那所学院。",
    "origin": "「天才也考不及格」很能安慰人。1935 年，它已经登上了「雷普利信不信由你」专栏。",
    "instead": "想鼓励孩子，可以讲这个真实版本：他确实有一次入学考试没过，读完中学后照样进了那所学院。偏科和落榜都不是终点。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《时代》周刊——爱因斯坦数学不及格吗",
        "url": "https://content.time.com/time/specials/packages/article/0,28804,1936731_1936743_1936758,00.html"
      },
      {
        "label": "美国物理联合会历史中心——爱因斯坦的成长岁月",
        "url": "https://history.aip.org/exhibits/einstein/early2.htm"
      },
      {
        "label": "澳大利亚 SBS（2016，转自《华盛顿邮报》）——爱因斯坦是差生吗",
        "url": "https://www.sbs.com.au/news/article/was-albert-einstein-really-a-bad-student-who-failed-math/152sh8433"
      }
    ]
  },
  {
    "id": "darker-sunglasses-more-uv",
    "category": "life",
    "belief": "墨镜颜色越深，挡紫外线越好",
    "truth": "镜片颜色深浅管的是亮不亮眼，挡紫外线靠的是镜片材料，要看标签。",
    "detail": "澳大利亚辐射防护与核安全局（ARPANSA）的说明很直接：防紫外线的能力来自镜片材料对紫外线的吸收，跟颜色和色调无关，深色墨镜并不一定比浅色的更护眼。颜色越深，减掉的是可见光和眩光。\n\n美国眼科学会也写明，颜色和深浅看不出镜片挡紫外线的本事，应当认准标明阻挡 100% 紫外线的产品；有些标签写「UV400」一类（吸收到 400 纳米），意思相同。偏光功能主要是减少反光，和防紫外线是两回事。",
    "origin": "深色镜片戴上去眼前立刻暗下来，很舒服，人自然会觉得「挡得多」。可紫外线是肉眼看不见的，凭感觉分辨不出来。",
    "instead": "买墨镜先看标签：阻挡 99%–100% 紫外线、UV400，或注明符合所在地的太阳镜标准。镜框大一些、贴脸弧度好一些，侧面漏进来的光更少。颜色深浅按舒服程度和用途挑就行。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "澳大利亚辐射防护与核安全局（ARPANSA）—— 防晒与太阳镜",
        "url": "https://www.arpansa.gov.au/understanding-radiation/radiation-sources/more-radiation-sources/sun-protection-sunglasses"
      },
      {
        "label": "美国眼科学会 —— 太阳镜的类型与选择",
        "url": "https://aao.org/eye-health/glasses-contacts/sunglasses-recommended-types"
      }
    ]
  },
  {
    "id": "smoking-by-window-protects-family",
    "category": "life",
    "belief": "在窗边抽烟、开着风扇或抽风，就熏不到家里人了",
    "truth": "开窗和通风清不掉二手烟，想护住家人，烟要留在屋外。",
    "detail": "世界卫生组织欧洲区的无烟家庭资料专门列出这个误区：靠着开着的窗户抽烟，保护不了家人；通风、空调或开窗清除不了二手烟，有时还会把它带到别的房间。同一份资料写明，二手烟没有安全的接触量，对儿童和孕妇的危害尤其大。\n\n美国佛蒙特州卫生部门的说法一致：换个房间抽、开窗、用风扇或空气过滤器，都去不掉二手烟，烟会从门缝、窗缝和空调通道钻过去。通风能让气味淡一些，鼻子闻不太到，屋里的人仍可能吸进去。",
    "origin": "开窗之后烟味确实淡了，看着烟往外飘，人很容易以为全出去了。很多抽烟的人正是出于对家人的体贴，才特意挪到窗边。",
    "instead": "跟家里约定：屋里和车里不抽烟，要抽就到户外，离门窗远一些。愿意戒烟的话，可以找医生或当地的戒烟热线帮忙。想到去窗边的那份体贴，往前再走一步就很好。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "世卫组织欧洲区 —— 无烟家庭资料单（误区与事实）",
        "url": "https://www.who.int/docs/librariesprovider2/default-document-library/smokefree-homes-fs-general-public.pdf"
      },
      {
        "label": "美国佛蒙特州卫生部 —— 二手烟",
        "url": "https://www.healthvermont.gov/wellness/tobacco/secondhand-smoke"
      }
    ]
  },
  {
    "id": "baby-walker-walk-sooner",
    "category": "move",
    "belief": "给宝宝坐学步车，能早点学会走路",
    "truth": "现有研究看不出学步车能帮宝宝早走路，摔下楼梯的风险倒是实实在在的。",
    "detail": "美国儿科学会面向家长的页面写得很明确：学步车没有好处，很多家长以为它帮孩子学走路，实际上反而可能让开步更晚。2002 年的一篇小型系统综述找到两项随机对照试验和两项队列研究：随机试验里开始走路的时间没有显著差别，队列研究显示坐学步车的孩子晚一些，四项合并大约晚 11 到 26 天。研究质量偏低，这点延迟有多大意义也不好说，但没有一项支持「走得更早」。\n\n安全问题更要紧。带轮子的学步车让还不会走的孩子一下子跑得很快，可能从楼梯上滚下去，造成骨折和严重的头部受伤。美国儿科学会呼吁禁止生产和销售带轮学步车，加拿大已经禁售。",
    "origin": "名字里就带着「学步」两个字，宝宝坐在里面两脚蹬地、满屋子跑，看起来正是在练走路。大人也能腾出手来歇一歇。",
    "instead": "让宝宝多在干净安全的地面上趴、爬、扶站。需要腾手时，可以用没有轮子的游戏活动台或游戏围栏。家里已有带轮学步车的，建议收起来不用。担心发育进度，就在儿保时问医生。",
    "stakes": "risky",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国儿科学会 HealthyChildren.org —— 学步车是危险的选择（2022 更新）",
        "url": "https://www.healthychildren.org/English/safety-prevention/at-home/Pages/Baby-Walkers-a-Dangerous-Choice.aspx"
      },
      {
        "label": "Burrows & Griffiths, Br J Community Nurs 2002 —— 学步车是否推迟开始走路（系统小综述）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12447120/"
      }
    ]
  },
  {
    "id": "film-silencer",
    "category": "film",
    "belief": "枪装上消音器，开火就只剩一声轻轻的「噗」，旁人什么也听不见",
    "truth": "消音器只是降低枪声，并不能让它变安静；射击者自己的耳朵仍然处在有损伤风险的响度里。",
    "detail": "一项发表在《国际听力学杂志》的实测研究（Campbell 等，2018）把枪口装上消音器后测量：在射击者耳边，噪声降低了约 17–24 分贝；在射击者身后一米的位置降低约 20–28 分贝；整体声功率降低 2–23 分贝。这是实实在在的下降，但离「听不见」差得很远。\n\n研究还发现，低速（亚音速）弹药的降噪效果更好，因为没有超音速弹丸带来的那一下尖锐爆裂声。作者的结论很克制：即使装了消音器，累积的暴露仍可能带来明显的听力风险，射击或狩猎时应当始终佩戴听力防护。",
    "origin": "影视里为了表现「悄无声息」，常用一个很轻的拟音来代替消音后的声音，观众看多了，就把这个音效当成了现实。这里只能说是一种合理推断：我们没有查到某一部电影是这个画面的源头。",
    "instead": "看到电影里的「噗」，把它当成音效设计就好。现实中，消音器是降噪装置，不是静音装置；任何射击场合都应当戴好听力防护。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Campbell AR 等，International Journal of Audiology 2018;57(Suppl 1):S28–S41 —— 使用消音器与低速弹药降低枪声噪声和听觉风险",
        "url": "https://stacks.cdc.gov/view/cdc/211059"
      }
    ],
    "related": [
      "film-bullet-knockback"
    ]
  },
  {
    "id": "film-cpr-always-works",
    "category": "film",
    "belief": "电视里心肺复苏（CPR）按几下，人就醒过来了，大多数都能救活",
    "truth": "屏幕上的 CPR 成功率远高于现实：美国院外心脏骤停出院存活率长期只有约十分之一。",
    "detail": "1996 年，Diem 等人在《新英格兰医学杂志》上统计了《急诊室的故事》《芝加哥希望》和《救援 911》共 97 集里的 60 次 CPR：75% 的病人当场被救回，约 67% 看上去活到了出院。作者的结论是，这比医学文献中最乐观的存活率还要高得多，可能让观众对 CPR 产生不切实际的印象。\n\n现实的数字是：美国 2024 年 CARES 登记数据显示，院外心脏骤停成人出院存活率中位数约 10.4%，30 年来几乎没变；有旁观者做 CPR 的约占 41.7%，做了 CPR 的存活率约 13.0%，没做的约 7.6%（数据经美国心脏协会 2025 年统计更新引用）。也就是说，CPR 不是「魔法」，但它是在救护车到达之前能为对方多争取机会的少数办法之一。",
    "origin": "医疗剧需要一个紧凑、有希望的情节，抢救成功的镜头最多，抢救失败的很少拍；同时剧里的病人又以年轻人和外伤居多，与现实中以老年心脏病为主的人群不同。这些都抬高了观众对成功率的预期。",
    "instead": "不要因为现实成功率不高就不去做：遇到有人突然倒下、没有反应、没有正常呼吸，先打急救电话（中国 120 / 澳洲 000 / 美国 911），并按调度员的指引做 CPR、找 AED。CDC 的建议也是这个顺序。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Diem SJ, Lantos JD, Tulsky JA, NEJM 1996 —— Cardiopulmonary resuscitation on television: miracles and misinformation"
      },
      {
        "label": "Sudden Cardiac Arrest Foundation —— 最新统计（引用 AHA 2025 Heart and Stroke Statistics 与 2024 CARES 年报）",
        "url": "https://sca-aware.org/about-sudden-cardiac-arrest/latest-statistics"
      },
      {
        "label": "CDC —— 院外心脏骤停与应对步骤",
        "url": "https://www.cdc.gov/heart-disease/about/cardiac-arrest.html"
      }
    ],
    "related": [
      "film-flatline-shock",
      "cpr-hard",
      "film-heart-attack-collapse"
    ]
  },
  {
    "id": "film-quicksand",
    "category": "film",
    "belief": "流沙会把人一点点整个吞没，越挣扎陷得越深",
    "truth": "实验显示，人不可能被流沙完全吞没，最多陷到一半左右；难的是拔出来，不是被吞掉。",
    "detail": "2005 年，Khaldoun 等人在《自然》上研究了流沙的流变性质。《自然》新闻的报道指出：流沙比人体密度大，实验中与人体密度相当的铝珠从没有沉过一半以上，因此「整个人被吸进去」的概率为零。\n\n真正的麻烦在于脱身。报道提到，把一只脚从流沙里拔出来所需的力，相当于举起一辆中型轿车；但只要等待足够久，沙粒会沉降，浮力会让人慢慢浮回表面。",
    "origin": "探险片和冒险片里，流沙是一种方便的「慢速致命陷阱」，让主角有时间说台词、等人来救。这类画面传播多年，被很多人当成了常识。",
    "instead": "把流沙理解为「很难拔腿的泥潭」，而不是「会吞人的怪物」。至于现实中陷入后如何脱身，请参考当地救援机构的指南，这里不提供个人行动建议。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Nature News, 2005-09-28 —— 报道 Khaldoun 等人对流沙的研究（Nature 2005, 'Liquefaction of quicksand under stress'）",
        "url": "https://www.nature.com/news/2005/050926/full/news050926-9.html"
      }
    ],
    "related": [
      "film-water-breaking"
    ]
  },
  {
    "id": "film-coma-wakeup",
    "category": "film",
    "belief": "电影里昏迷多年的人，一睁眼就醒了，头发整齐、肌肉不萎缩，很快恢复如初",
    "truth": "神经科医生评估了 30 部有长期昏迷情节的电影，只有 2 部描绘得大体准确。",
    "detail": "梅奥诊所的神经科医生 Eelco Wijdicks 和 Coen Wijdicks 在 2006 年 5 月的《神经病学》杂志上回顾了 30 部影片。常见的失真包括：昏迷多年的人突然醒来、身体和认知都没有任何问题；病人像「睡美人」，没有喂食管、没有肌肉萎缩，还打扮得干干净净；几乎所有影片里病人都闭着眼睛，而现实中长期昏迷者眼睛往往是睁着或可以睁开的。\n\n研究者还让 72 位非医学背景的人观看其中的片段：超过三分之一的时候，观众看不出重要的错误；31% 的人认为昏迷者可以用手指敲出摩尔斯电码，39% 的人说这些场景会影响他们对家人的决定。作者担心的正是这个。",
    "origin": "「沉睡后奇迹般醒来」是个现成的、温情又戏剧化的情节，写起来简单，观众也爱看。真实的昏迷恢复过程漫长、不确定，也不上镜，所以很少被拍出来。",
    "instead": "家人遇到真实的昏迷病例时，应当向主治医生和护理团队了解具体病情和预期，而不要拿电影里的情节当参考。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国神经病学会 (AAN) 新闻稿 —— Wijdicks E, Wijdicks C, Neurology 2006-05-09：电影对昏迷的描绘",
        "url": "https://www.aan.com/pressroom/home/pressrelease/391"
      },
      {
        "label": "HealthDay —— 对该研究的报道",
        "url": "https://www.healthday.com/health-news/neurology/it-s-not-a-real-coma-it-just-looks-like-one-532556.html"
      }
    ],
    "related": [
      "film-amnesia-second-blow"
    ]
  },
  {
    "id": "film-amnesia-second-blow",
    "category": "film",
    "belief": "失忆的人再被撞一下头就恢复记忆了；失忆者除了不记得过去，生活照常",
    "truth": "神经心理学家分析了影片里的失忆情节，发现大多与现实几乎没有关系，「再撞一下治好失忆」更是在神经学上说不通。",
    "detail": "伦敦国立神经病学和神经外科医院的 Sallie Baxendale 在 2004 年《英国医学杂志》上分析了影视里的失忆。据该文的报道，片中失忆者常常像「一张白纸」一样生活，没有太多日常困难，现实里失忆者却很难记住新信息，许多日常事务变得非常困难。\n\n其他常见的错误包括：失忆会让人性格大变（例如坏人变好人），而现实中性格和自我认同往往不受影响；以及「第二次头部重击能逆转第一次的失忆」，作者称其为影片中神经学上最离奇的情节之一。催眠或看到熟悉的东西就能治好失忆，在现实中也很少奏效。",
    "origin": "失忆是个好用的戏剧装置：主角可以重新开始，也可以有悬念和身份之谜。编剧并不需要照顾神经科学，观众又没有机会对照真实病例。",
    "instead": "看电影时把失忆当作剧情道具。如果身边的人真的出现记忆问题或头部受伤后意识模糊，请让医生评估，不要靠「再撞一下」或类似的说法。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Baxendale S, BMJ 2004;329(7480):1480–1483 —— Memories aren't made of this: amnesia at the movies"
      },
      {
        "label": "ScienceDaily, 2004-12 —— 对 Baxendale 论文的报道",
        "url": "https://www.sciencedaily.com/releases/2004/12/041219161255.htm"
      }
    ],
    "related": [
      "film-concussion-knockout",
      "film-coma-wakeup"
    ]
  },
  {
    "id": "film-vacuum-explode",
    "category": "film",
    "belief": "人暴露在太空真空中会瞬间爆炸或者瞬间冻成冰",
    "truth": "身体不会爆炸，也不会瞬间冻僵；真正的危险是缺氧，大约十几秒内就会失去意识。",
    "detail": "哈佛大学的科普文章指出：太空本身没有「温度」，热量在真空中只能靠辐射散失，速度很慢，所以不会瞬间冻僵。真正的危险是肺里的空气膨胀可能造成损伤、体液在低压下形成气泡（ebullism），以及缺氧：缺氧的血液大约 15 秒内就会送到大脑，导致意识丧失。\n\n另一份航空航天科普资料总结了 20 世纪 50–60 年代美国宇航局和空军的动物实验，以及 1965 年宇航局一次压力服泄漏事故等案例：人在真空中大约能保持 10–15 秒的清醒，而在约 90 秒内重新加压、恢复的话，后果还可能相对轻微、可逆；约 2–4 分钟后死亡几乎无法避免。",
    "origin": "科幻片需要一个醒目的视觉效果，「爆体」和「瞬间冰冻」最直观。再加上「真空」听起来像是极端的力量，很容易让人以为身体会被撕开。",
    "instead": "遇到科幻片里的类似场景，可以把它当作视觉效果。现实中的太空服和舱压设计，针对的是缺氧和压力变化，而不是「爆炸」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "哈佛大学 Science in the News —— The human body in space: Distinguishing fact from fiction（2013）",
        "url": "https://sites.harvard.edu/sitn/flash/2013/space-human-body"
      },
      {
        "label": "Aerospaceweb.org —— Human Exposure to the Vacuum of Space",
        "url": "https://aerospaceweb.org/question/atmosphere/q0291.shtml"
      }
    ],
    "related": [
      "film-space-sound"
    ]
  },
  {
    "id": "film-concussion-knockout",
    "category": "film",
    "belief": "电影里头部挨一下，要么当场晕倒要么没事；没晕倒就说明没伤到脑子",
    "truth": "多数运动相关的脑震荡并不伴随失去意识，有没有昏过去也不是判断严重程度的可靠指标。",
    "detail": "2012 年苏黎世第四届运动脑震荡国际会议的共识声明（McCrory 等，2013）指出，运动相关的脑震荡大多不伴随意识丧失，而且意识丧失本身并不能可靠地预测损伤的轻重；该声明还提到，80%–90% 的脑震荡会在 7–10 天内缓解。\n\n美国疾控中心的头部损伤页面则把「意识丧失，并且越来越困、叫不醒或没法保持清醒」列为需要急救的危险信号。也就是说，是否昏倒并不是唯一该看的东西，而身体出现危险信号时应当立即求助。",
    "origin": "影视里的「一击即倒」简洁好用：晕过去就是受伤，没晕就是没事。这种二分法既省镜头，也容易被当作医学常识。",
    "instead": "头部受击后出现意识混乱、越来越困、叫不醒等 CDC 列出的危险信号时，立刻拨打急救电话（中国 120 / 澳洲 000 / 美国 911）。其他情况请让医护人员评估，不要凭「有没有昏倒」自己判断。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "McCrory P 等，Journal of Athletic Training 2013 —— Consensus Statement on Concussion in Sport: the 4th International Conference, Zurich, 2012",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3715021/"
      },
      {
        "label": "CDC HEADS UP —— 脑震荡的症状与危险信号",
        "url": "https://www.cdc.gov/heads-up/signs-symptoms/index.html"
      }
    ],
    "related": [
      "film-amnesia-second-blow"
    ]
  },
  {
    "id": "film-csi-effect",
    "category": "film",
    "belief": "看了刑侦剧的陪审员都指望案子有高科技证据，没有就判无罪（所谓「CSI 效应」）",
    "truth": "美国司法部下属研究机构资助的一项调查发现，所谓 CSI 效应的证据很薄弱。",
    "detail": "2008 年，法官 Donald Shelton 和两位犯罪学教授在美国国家司法研究所 (NIJ) 的支持下，调查了密歇根州安娜堡 1027 名被随机传唤的潜在陪审员。结果：确实有 46% 的人期待每个刑事案件都有某种科学证据，强奸案中对 DNA 的期望尤其高（73%）。\n\n但研究发现几乎没有证据表明爱看 CSI 的人更愿意在缺乏科学证据时判无罪：13 种情景中只有 4 种看剧者与不看者有差别，而且结果并不一致；更高的期待并没有变成「没有这类证据就不能定罪」的要求，多数情景下陪审员仍愿意依据目击证词定罪。作者认为更像是 30 年技术进步带来的普遍「技术效应」，而不是某部剧的影响。",
    "origin": "21 世纪初，媒体和检察官圈子里流传「CSI 效应让检方更难赢」的说法，后来才有人做实证检验。这个说法本身也成了一个流行的、没怎么被验证的故事。",
    "instead": "可以说：影视确实可能抬高人们对科学证据的期待，但至今并没有可靠证据证明它会让陪审员轻易放走罪犯。这类说法最好分开看「期待」和「判决」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "美国国家司法研究所 (NIJ), 2008 —— 'The CSI effect': does it really exist?（Shelton, Barak, Kim）",
        "url": "https://nij.ojp.gov/topics/articles/csi-effect-does-it-really-exist"
      }
    ],
    "related": [
      "film-truth-serum",
      "film-fingerprint-zero-error",
      "film-time-of-death-to-the-minute"
    ]
  },
  {
    "id": "film-bullet-knockback",
    "category": "film",
    "belief": "中弹的人会被子弹的冲击力向后抛飞、撞破窗户或门",
    "truth": "按动量守恒，子弹能传给人体的速度只有每秒几厘米到十几厘米，根本推不倒人。",
    "detail": "1996 年，法医学研究所的 Karger 和瑞士国防采购署弹药测试中心的 Kneubuehl 在《国际法医学杂志》上计算了这个问题。把子弹的动量传给一个 80 公斤的目标，最坏的情形（子弹留在体内）也只会让身体获得 0.01–0.18 米/秒的向后速度，而正常步行就有 1–2 米/秒。论文表格里从 .22 步枪弹到 .375 大口径步枪弹和 12 号霰弹枪都在这个范围内。\n\n论文还给出一个简明的论证：开枪时枪的后坐动量不小于子弹的动量，如果子弹能把对方掀飞，射手自己也会被同样推开。经验证据方面，作者提到猎人的经验，以及一部纪录片里一名穿防弹衣的人被步枪弹击中两次而没有明显位移。至于人为什么会倒下，通常是伤情或心理反应，而不是动量。",
    "origin": "电影需要「命中」的视觉冲击，把中弹人物抛飞比让他们倒下更有戏剧性。作者还指出，这个观念之所以难改，一个原因是有些医学鉴定人也这么讲，在法庭上差点造成误判。",
    "instead": "把「中弹后飞出去」当作特效。若在科普或写作中需要描写，更接近现实的是人受伤后因为伤势或惊吓而倒下，而不是被推着飞出去。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Karger B, Kneubuehl BP, Int J Legal Med 1996;109:147–149 —— On the physics of momentum in ballistics: can the human body be displaced or knocked down by a small arms projectile?（全文的网络副本）",
        "url": "https://www.jfk-assassination.net/pdf/fisicamomento.pdf"
      }
    ],
    "related": [
      "film-silencer"
    ]
  },
  {
    "id": "film-flatline-shock",
    "category": "film",
    "belief": "监护仪上心跳变成一条直线，医生用除颤器一电就能让心脏重新跳起来",
    "truth": "按急救指南，心电图呈直线（心搏停止）属于「不可电击」节律，除颤器并不用来给它「重启」。",
    "detail": "英国复苏委员会 2025 年的成人高级生命支持流程图把心脏骤停的心律分成两类：可电击的（室颤、无脉性室速）和不可电击的（无脉电活动 PEA、心搏停止）。对后者，流程是给肾上腺素，然后立即继续做 2 分钟 CPR，而不是电击。\n\n影视的影响并非只停留在观感上：Alismail 等人 2018 年在《医学教育与实践进展》上调查了 170 名非医学专业的大学生，发现看医疗剧越多的人，越倾向于对心搏停止的病人选择电击，超过一半的参与者认为这种节律需要除颤。需要说明的是，这个研究规模不大，只调查了学生。\n\n另有急救医学评论提醒：监护仪上看起来「是直线」，有时其实是电极脱落、振幅太小，或是很细的室颤，所以真实抢救中会先核对导联和节律；这是临床判断问题，不改变「真正的心搏停止不可电击」这一指南结论。",
    "origin": "「直线→电击→重新起搏」是影视里最经典的抢救镜头：画面明确、有节奏，还有「zap」的动作。真实的流程则是不断做 CPR、用药、查找可逆原因，看起来平淡得多。",
    "instead": "看剧时把这类镜头当作戏剧化处理。现实中遇到有人倒下且没有反应、没有正常呼吸，先打急救电话（中国 120 / 澳洲 000 / 美国 911）；如果现场有 AED，按语音提示使用，机器会自己判断是否需要电击。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Resuscitation Council UK, Guidelines 2025 —— Adult advanced life support 流程图",
        "url": "https://www.resus.org.uk/sites/default/files/2025-10/Adult%20ALS%20algorithm%202025.pdf"
      },
      {
        "label": "Alismail A, Meyer NC, Almutairi W, Daher NS, Advances in Medical Education and Practice 2018 —— CPR in medical TV shows: non-health care student perspective",
        "url": "https://www.dovepress.com/cpr-in-medical-tv-shows-non-health-care-student-perspective-peer-reviewed-fulltext-article-AMEP"
      },
      {
        "label": "resus.com.au —— Should cardiac arrest patients in asystole be shocked?（对「看起来是直线」的临床讨论）",
        "url": "https://resus.com.au/shock-patients-asystole/"
      }
    ],
    "related": [
      "film-cpr-always-works",
      "film-adrenaline-heart-needle"
    ]
  },
  {
    "id": "film-space-sound",
    "category": "film",
    "belief": "太空中飞船爆炸、激光炮开火，都能听到震耳欲聋的声音",
    "truth": "声音需要介质传播，太空基本是真空，所以爆炸在真空中是听不到的。",
    "detail": "声音是在空气等介质里传播的压力波。NASA 的科学页面解释说，「太空里没有声音」这个流行说法的来源就在于：太空的大部分基本上是真空，没有介质可以让声波传播。\n\n电磁波（光、无线电）不需要介质，所以我们能看到爆炸的光，也能接收无线电，但这并不等于能听到。NASA 制作的「数据声音化」项目是把天文数据转换成人能听到的声音，这是科学家的转换，而不是太空本身发出的声音。",
    "origin": "有声音的爆炸更有冲击力，音效设计也更容易让观众投入。个别影片（如有意保持静默的科幻片）则是少数例外。",
    "instead": "看科幻片时，爆炸声可以当作艺术手法。想「听到」太空，可以去听 NASA 的数据声音化作品，它们是把数据换成声音的。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "史密森尼国家航空航天博物馆 —— How Things Fly：声音在太空里怎么传播",
        "url": "https://howthingsfly.si.edu/ask-an-explainer/how-does-sound-travel-space"
      },
      {
        "label": "NASA Science —— Data Sonifications: Black Holes",
        "url": "https://science.nasa.gov/learners/highlights/data-sonifications"
      }
    ],
    "related": [
      "film-vacuum-explode",
      "film-asteroid-belt-dodging"
    ]
  },
  {
    "id": "film-water-breaking",
    "category": "film",
    "belief": "电影里孕妇「羊水破了」，是分娩开始时哗地一大股，随后立刻要赶去医院",
    "truth": "足月时在宫缩开始之前就破水的只占约 8% 的妊娠；英国 NHS 描述的破水可以是缓缓渗出，也可以是一股涌出。",
    "detail": "美国妇产科医师学会（ACOG）第 217 号实践简报指出，足月的胎膜早破（即在临产之前破水）约发生在 8% 的妊娠中；早产的胎膜早破约占 2–3%。也就是说，影视里「破水是分娩的第一个信号」只代表了少数情形。\n\n英国 NHS 的说明里，破水可以是「缓慢的渗漏，也可以是一下子涌出、无法控制」，它既可能发生在临产前，也可能发生在临产中。NHS 的建议是：破水后应尽快联系助产士或产科；若胎膜破裂后 24 小时内仍未临产，因为感染风险略增，通常会建议引产。",
    "origin": "破水是一个视觉化的、能立刻让人明白「要生了」的戏剧信号，在喜剧里尤其好用，于是被反复使用并默认为标准开场。",
    "instead": "影片当作戏剧即可。真实情况下，如果怀疑自己破水，不管是涌出还是只是渗出，请按当地产科机构的指引，尽快联系助产士或产科（NHS 的做法是紧急联系），必要时拨打当地急救电话（中国 120 / 澳洲 000 / 美国 911）。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "ACOG Practice Bulletin No. 217 —— Prelabor Rupture of Membranes, Obstet Gynecol 2020（摘要页，引用足月约 8%、早产 2–3%）",
        "url": "https://opqic.org/?p=11100"
      },
      {
        "label": "NHS —— 分娩的迹象（Signs of labour）",
        "url": "https://www.nhs.uk/pregnancy/labour-and-birth/signs-of-labour/"
      }
    ],
    "related": [
      "film-quicksand"
    ]
  },
  {
    "id": "film-truth-serum",
    "category": "film",
    "belief": "给间谍或嫌疑人打一针「吐真剂」，他就会老老实实说出真话",
    "truth": "没有任何药物能稳定可靠地让人说真话；被药物放松后说出的内容可能真假难辨。",
    "detail": "美国中央情报局历史审查项目公开的《审讯中的「吐真剂」》一文（Bimmerle）写道：「吐真血清」这个词用错了两次，这些药物既不是血清，也不一定带来可作为证据的真话。文中回顾了二十世纪早期的东莨菪碱实验：1922 年一位产科医生让两名嫌疑人在药物下受审，他们都否认了指控，之后在审判中也被判无罪，但「吐真药」的名号却由此传开。\n\n《发现》杂志的一篇文章总结说，近一个世纪的科学文献都没有证实任何化合物能毫无疑问地让人吐出真话：受试者可能回忆起事实，也可能想象或受暗示，而且往往难以区分。",
    "origin": "间谍片和悬疑片需要一个「撬开嘴」的快捷办法，而 20 世纪 20 年代起媒体对「吐真血清」的报道，给了它一个科学外衣。",
    "instead": "把这类药物看作影视道具。真实的访谈和审讯，可靠性来自核对证据，而不是某种药物。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Bimmerle G, CIA Studies in Intelligence —— 'Truth' Drugs in Interrogation（CIA 历史审查项目公开版）",
        "url": "https://cia.gov/resources/csi/static/Truth-Drugs-in-Interrogation.pdf"
      },
      {
        "label": "Discover Magazine —— The Truth About Truth Serum",
        "url": "https://www.discovermagazine.com/the-truth-about-truth-serum-42882"
      }
    ],
    "related": [
      "film-csi-effect",
      "film-polygraph-lie-detector"
    ]
  },
  {
    "id": "film-cyanide-almond-smell",
    "category": "film",
    "belief": "电影里侦探一闻到苦杏仁味，就断定是氰化物中毒——因为人人都闻得出来",
    "truth": "并不是人人都闻得到：相当一部分人闻不出氰化氢的气味，所以它的气味不能当作警报。",
    "detail": "美国国家职业安全卫生研究所（NIOSH）的应急响应卡写道：氰化氢气体确实有一种独特的苦杏仁味（也有人形容为「旧球鞋味」），但「相当大比例的人闻不到它」，因此气味不能为危险浓度提供足够的预警。\n\n同一份资料还给出了时间尺度：吸入后，症状在数秒到数分钟内出现，严重时数分钟内可致死；经皮肤接触则可能立即出现症状，也可能延迟 30–60 分钟。早期表现是头晕、呼吸急促、恶心、意识混乱，而不是影视里那种「一口下去、当场倒地」的单一画面。",
    "origin": "「苦杏仁味＝氰化物」在侦探小说和影视里反复出现，久而久之成了一个现成的破案记号。这一段是合理推断：我们没有查到某一部作品是它的最早源头。",
    "instead": "把「杏仁味」当作文学符号，别当检测手段。现实中如果怀疑有有毒气体或化学品泄漏，不要靠闻来判断：立刻离开现场、到空气流通处，并拨打急救电话（中国 120 / 澳洲 000 / 美国 911）。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "NIOSH —— Emergency Response Card: Hydrogen Cyanide (AC)",
        "url": "https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750038.html"
      }
    ]
  },
  {
    "id": "film-polygraph-lie-detector",
    "category": "film",
    "belief": "人一接上测谎仪，只要说谎，仪器就会准确地把谎言揭穿",
    "truth": "测谎仪测的是紧张等生理反应而不是「谎言」：准确率高于乱猜、但远谈不上完美，也可被刻意干扰。",
    "detail": "美国国家科学院 2003 年的专门报告《The Polygraph and Lie Detection》回顾了大量研究，结论很克制：针对某一具体事件的调查，测谎在研究文献所代表的人群里区分说谎与说真话的能力「远高于随机，但远低于完美」。\n\n报告同时指出：测谎仪记录的所有生理指标，都可以通过有意识的认知或身体手段改变，因此有人可能在测试中显得「没说谎」而逃过；用于联邦机构的雇员安全筛查时，其准确度不足以支撑依赖，因为真正的违规者极少，哪怕准确率不低，也会产生大量被错判为说谎的忠诚员工，和被漏掉的真正威胁——报告称这是一个「不可接受的选择」。",
    "origin": "影视常把一台同时记录心率、呼吸、皮肤电的仪器，演成「有罪就报警」的机器，剧情因此变得干净利落。这一点是推断，我们没有查到某一部作品是源头。",
    "instead": "看到「测谎结果」时，把它理解为一个有误差的线索，而不是证据本身；真实的审讯和筛查里，结论更依赖其他可核对的事实。",
    "stakes": "wasteful",
    "confidence": "strong",
    "sources": [
      {
        "label": "National Research Council, 2003 —— The Polygraph and Lie Detection（全书在线阅读）",
        "url": "https://www.nationalacademies.org/read/10420/chapter/2"
      }
    ],
    "related": [
      "film-truth-serum"
    ]
  },
  {
    "id": "film-cold-water-minutes",
    "category": "film",
    "belief": "一掉进冰冷的水里，几分钟人就冻僵、冻死了",
    "truth": "冰水里最先要命的是前几分钟的「冷休克」和随后的手脚失灵，而不是几分钟内「冻死」；体温低到昏迷通常要半小时到一小时。",
    "detail": "加拿大安全划船委员会（CSBC）介绍了由曼尼托巴大学 Giesbrecht 提出的「1-10-1」口诀：第 1 分钟是冷休克——突然猛吸一口气，接着过度换气，呼吸量可达正常的 600%–1000%，关键是不要呛水、稳住呼吸；约 10 分钟内，手指、手臂和腿会失去有效活动能力，游泳能力丧失，没有救生衣就可能溺水；而即使在冰水里，因低体温而失去意识也大约要 1 小时。\n\n2020 年一篇关于冷水游泳的综述（Knechtle 等，IJERPH）也把浸入冷水分成三段：最初约 3 分钟是冷休克（皮肤降温、过度换气、心率加快、吸气反射）；3 分钟后是肌肉神经冷却；约 30 分钟后才进入低体温阶段。综述说，没有适应的人死亡风险来自最初的冷休克、游泳能力逐渐下降，或低体温；各阶段的时长随水温等因素差别很大。所以真实的危险时间表，比电影里的「冻僵」更早、也更细。",
    "origin": "影视常把冰水中的死亡压缩成几分钟里「慢慢冻僵、沉下去」的画面，戏剧上很有效。这一点是推断，我们没有查到某一部作品是它的源头。",
    "instead": "这是人群层面的一般规律，不是个人医疗建议。要点是：冷水的危险在最初几分钟，所以水边活动时要穿救生衣；看到有人落入冰水，先大声呼救并拨打急救电话（中国 120 / 澳洲 000 / 美国 911），不要贸然下水去救。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Canadian Safe Boating Council —— 1-10-1 Principle",
        "url": "https://csbc.ca/1-10-1-principle/"
      },
      {
        "label": "Knechtle B 等，Int J Environ Res Public Health 2020 —— Cold Water Swimming: Benefits and Risks, A Narrative Review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7730683/"
      }
    ],
    "related": [
      "drowning-silent"
    ]
  },
  {
    "id": "film-fingerprint-zero-error",
    "category": "film",
    "belief": "电影里指纹一比对就是铁证——百分之百准确，从来不会出错",
    "truth": "指纹比对是有价值的线索，但美国国家科学院认为「零错误率」的说法在科学上不可信，通用的 ACE-V 流程也还算不上经过验证的方法。",
    "detail": "美国国家科学院下属委员会 2009 年的报告《Strengthening Forensic Science in the United States: A Path Forward》在指纹（摩擦嵴）一节的「总结评估」里写道：这项技术历史上既帮助找出有罪者、也帮助排除无辜者；指纹包含大量细节，认真比对确实「看上去合理」能判断两枚印痕是否同源；但关于它的准确性和可靠性，已有的信息有限，而「零错误率」的说法在科学上并不可信。\n\n报告还指出，业内通行的 ACE-V（分析、比对、评估、验证）只是一个宽泛的框架，具体程度不足以称为经过验证的方法：它不能防止偏见，不足以保证可重复和透明，也不能保证两位分析员得出相同结论；所以仅仅按 ACE-V 的步骤做，并不等于过程科学、结果可靠。报告承认「每个人的指纹独一无二、终生不变」有一定科学证据，但强调这并不等于任何人都能可靠地分辨两枚印痕是否来自同一手指——同一根手指每次留下的印痕也会因按压力度而不同。注意：这份报告写于 2009 年，此后相关研究仍在继续，本条只反映该报告的结论。",
    "origin": "报告回顾说，美国法院长期把指纹视为「头号识别科学」，却并未引用支持其可靠性的研究；DNA 技术刚出现时甚至被称作「DNA 指纹」，暗示它像指纹一样可靠。直到为 DNA 证据做验证时，人们才发现对指纹的这些假设从未经过同等的科学审视。报告还提到 2004 年的 Mayfield 案重新引发了围绕指纹证据的争论。",
    "instead": "看到「指纹匹配」，把它读作「受过训练的专家判断两枚印痕可能同源」，而不是数学意义上的确证；真实案件里，指纹最好有其他独立证据一起佐证。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "National Research Council, 2009 —— Strengthening Forensic Science in the United States: A Path Forward（第 5 章 friction ridge analysis 一节及其「Summary Assessment」；美国司法部 NIJ 托管的 PDF）",
        "url": "https://www.ojp.gov/pdffiles1/nij/grants/228091.pdf"
      }
    ],
    "related": [
      "film-csi-effect"
    ]
  },
  {
    "id": "film-electric-shock-thrown-back",
    "category": "film",
    "belief": "电影里人一触电就被「砰」地弹飞，所以触电了总能自己甩开",
    "truth": "更常见也更危险的情形是肌肉被电流「锁住」、松不开手；被弹开只是可能性之一，而且弹开本身也可能带来致命的坠落。",
    "detail": "美国职业安全与健康管理局（OSHA）建筑业电气事故页面（这里引用的是 UAH 托管的存档副本）给了一张电流与人体反应的对照表：约 5 毫安，感觉到轻微电击，一般人还能松手；6–16 毫安，疼痛并开始失去肌肉控制，称为「冻结电流」或「摆脱电流」范围；17–99 毫安，极度疼痛、呼吸停止、严重肌肉收缩，人无法松手，可能致死；100–2000 毫安，可引起心室颤动。\n\n同一页也写到「被弹开」的情形：如果电击刺激了伸肌，人可能被抛离电路，常导致从高处坠落，即使没被电死也可能致命；而当肌肉收缩让受害者无法脱离电路时，即使相对较低的电压也极其危险，因为伤害随接触时间增加——页面特别强调「低电压不等于低危险」。皮肤潮湿会使人体电阻大幅下降：页面的算例是 120 伏在干燥条件下约 1 毫安，在潮湿条件下可达 120 毫安。",
    "origin": "「被电弹飞」的画面干净利落，能一帧交代发生了什么，所以影视里很常见。这是推断：我们没有查到某一部作品是它的源头。",
    "instead": "现实中看到有人触电，先拨打急救电话（中国 120 / 澳洲 000 / 美国 911）并听从调度员的指引，不要徒手去拉一个可能仍与电路接触的人。平时也别指望「碰到了就能自己甩开」：潮湿环境里尤其要远离破损的电线和电器。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "OSHA Construction eTool —— Electrical Incidents: How Electrical Current Affects the Human Body（UAH 托管的 PDF 存档，页面打印于 2013 年）",
        "url": "https://www.uah.edu/images/administrative/facilities/oehs/how_electrical_current_affects_the_human_body.pdf"
      }
    ],
    "related": [
      "electric-shock-pull"
    ]
  },
  {
    "id": "film-adrenaline-heart-needle",
    "category": "film",
    "belief": "电影里往昏迷者胸口直接扎一针肾上腺素，人就猛地惊醒了",
    "truth": "现行复苏指南用的是静脉或骨内给药，直接向心脏注射的做法已被弃用；而阿片类药物过量的解药是纳洛酮，不是肾上腺素。",
    "detail": "2025 年发表在《Journal of Clinical Medicine》的一篇系统综述与荟萃分析（Zagalioti 等，开放获取）写道：现行复苏指南把静脉通路作为首选给药途径，静脉延迟或不可行时用骨内通路作为替代；并说「向心脏内注射肾上腺素曾被尝试，但因实际限制和风险已被放弃」。\n\n《低俗小说》里那一幕——用心内注射肾上腺素抢救海洛因过量——被维基百科的相关词条评价为远离常规做法；词条称心内注射「被认为已过时」「在现代实践中很少使用」，自 1970 年代起，随着静脉注射同样有效而且风险更小，它就逐渐衰落了。至于阿片类药物过量，美国 MedlinePlus 对纳洛酮的说明是：它通过阻断阿片类药物的作用，缓解高浓度阿片类药物引起的危险症状（如呼吸停止、意识丧失），用药后要立即拨打 911 并留在原地密切观察。",
    "origin": "这个桥段在电影里很有戏剧效果：一针下去，起死回生。我们没有查到它在现实医学中的明确源头；维基百科词条的说法是，这一做法确曾在医学史上存在，后来才被淘汰。",
    "instead": "遇到疑似药物过量或有人倒下，不要自己动手注射任何东西：立刻拨打急救电话（中国 120 / 澳洲 000 / 美国 911），按调度员指引做 CPR 等；如果现场备有纳洛酮，也应在打急救电话的同时按说明使用。",
    "stakes": "risky",
    "confidence": "limited",
    "sources": [
      {
        "label": "Zagalioti SC 等，J Clin Med 2025 —— Does the Injection Site Matter During CPR? A Systematic Review and Meta-Analysis of Drug Pharmacokinetics and Pharmacodynamics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12609464/"
      },
      {
        "label": "MedlinePlus —— Naloxone Injection",
        "url": "https://medlineplus.gov/druginfo/meds/a612022.html"
      },
      {
        "label": "Wikipedia —— Intracardiac injection",
        "url": "https://en.wikipedia.org/wiki/Intracardiac_injection"
      }
    ],
    "related": [
      "film-flatline-shock"
    ]
  },
  {
    "id": "film-time-of-death-to-the-minute",
    "category": "film",
    "belief": "电影里法医一量体温，就能报出「死亡时间是昨晚十点十七分」",
    "truth": "死亡时间只能估算成一个区间：在一项 76 例已知死亡时间的验证研究里，常用 Henssge 方法给出的 95% 预测区间，只有约 37% 真正包含了死亡时间。",
    "detail": "Heinrich 等人 2025 年发表在《国际法医学杂志》的研究，用汉堡大学法医学研究所 76 例已知确切死亡时间的遗体，检验了常用的 Henssge 复合法（把体温与其他死后征象结合起来推算）。结果：95% 预测区间与真实死亡时间吻合的比例是 36.8%（95% 置信区间 26.1%–48.7%）；存放在温暖环境的遗体吻合 61.9%，冷藏的仅 27.3%；体重指数和体表面积也会影响结果。作者的结论是吻合度「低到中等」，需要更大样本的外部验证。这是单中心、便利样本的研究，它说明这类方法有明显误差，并不意味着法医推断没有价值。\n\n一位副法医官在实验室医学博客里也写道：死亡时间「只会是估计」；体温受体型、衣着、风等多种因素影响；尸斑一旦固定，只能区分「短于」还是「长于」大约 8–12 小时；最可靠的办法往往是认真调查现场线索，比如信件日期、日历上的标记。",
    "origin": "一个精确到分钟的数字，能让侦探剧情一下子推进，所以影视爱用。这是推断：我们没有查到某一部作品是它的源头。",
    "instead": "读到或看到「推定死亡时间」时，把它理解成一个带误差的区间，需要和现场线索、监控、手机记录等其他证据互相印证，而不是一个读数。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Heinrich F 等，Int J Legal Med 2025 —— An assessment of the Henssge method for forensic death time estimation in the early post-mortem interval",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11732859/"
      },
      {
        "label": "Krywanczyk A, Lab Medicine Blog 2023 —— Determining Time of Death: Separating Science from Pseudoscience",
        "url": "https://labmedicineblog.com/2023/01/25/determining-time-of-death-separating-science-from-pseudoscience/"
      }
    ],
    "related": [
      "film-csi-effect"
    ]
  },
  {
    "id": "film-heart-attack-collapse",
    "category": "film",
    "belief": "电影里心脏病发作，就是突然捂住胸口、大叫一声倒地",
    "truth": "银幕上的心脏病发作多是摔倒和昏迷，而真实的症状更常是胸口压迫或紧缩感、气短、恶心出汗，有时并不剧烈——尤其在女性身上。",
    "detail": "2024 年发表在《美国心脏协会杂志》（JAHA）上的一项研究（Shaw 等）分析了 100 个流行影片中的心肌梗死场景。银幕上最常出现的两个表现是摔倒和失去意识：10 名女性角色全部摔倒，男性角色中 88% 摔倒；68% 的男性角色失去意识。胸痛反而没那么常画出来：男性 67%、女性 50%；还有 29% 的男性和 40% 的女性角色会尖叫或大喊。作者的结论是，影片更多展示严重、甚至不典型的表现，这可能强化对典型症状的错误想象，而真实症状可能更含蓄，尤其是女性。\n\n英国 NHS 的描述更平实：胸痛可能像「压榨感或紧缩感」，也可能向手臂、颈部和下颌放射；还可能伴有气短、恶心或呕吐、出汗、皮肤发白发青发灰。NHS 的指引是：胸口发紧或像被挤压的疼痛，或疼痛向手臂、颈部、下颌扩散，就应拨打急救电话，并且不要自己开车去急诊。",
    "origin": "银幕上需要让观众一眼看懂「出事了」，所以捂胸、倒地是最省事的视觉符号。这是推断；上面的研究说明了银幕上的画法有多集中，但没有追溯这个套路的起点。",
    "instead": "别等症状「像电影里那样」才当真。出现胸口压迫或紧缩感、疼痛扩散到手臂颈部下颌、气短、恶心出汗，即使不剧烈，也应立即拨打急救电话（中国 120 / 澳洲 000 / 美国 911 / 英国 999），不要自己开车去医院。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "Shaw KE 等，J Am Heart Assoc 2024 —— Portrayal of Acute Myocardial Infarction in Popular Film: A Review of Gender, Race, and Ethnicity",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11963949/"
      },
      {
        "label": "NHS —— Heart attack: Symptoms",
        "url": "https://www.nhs.uk/conditions/heart-attack/symptoms/"
      }
    ],
    "related": [
      "film-cpr-always-works"
    ]
  },
  {
    "id": "film-shark-smell-blood-miles",
    "category": "film",
    "belief": "鲨鱼能闻到几公里外的一滴血——电影里血一入海，鲨鱼就循味从远处赶来",
    "truth": "鲨鱼嗅觉不错，但实验测得的灵敏度与普通硬骨鱼相当；没有证据支持「几公里外嗅到一滴血」。",
    "detail": "Meredith 和 Kajiura 2010 年发表在《实验生物学杂志》的研究，比较了五种亲缘较远的软骨鱼（包括鲨鱼）的嗅觉器官：它们的嗅板数量和表面积各不相同，但都与嗅觉灵敏度（阈值）无关；对氨基酸气味（鱼类嗅觉的主要刺激物）的阈值在约 10 的负 9.0 次方到负 6.9 次方摩尔每升之间，与硬骨鱼相当。此前人们常以为，鲨鱼嗅觉器官表面积大，所以嗅觉特别灵，但这一点缺乏直接证据。\n\n美国物理联合会的 Inside Science 报道了这项研究，并引用第一作者的话：目前所知，它们「连奥运会泳池里的一滴东西都闻不出来」。需要说明的是，这项研究测的是对氨基酸的阈值，并没有直接测量血在真实海水里能被嗅到多远；气味靠水流扩散，距离取决于洋流，并不是一个固定的「几英里」。",
    "origin": "「一滴血引来鲨鱼」是鲨鱼片和恐怖片里的常见套路，它让危险有了一个可见的开关。这是推断：我们没有查到某一部作品是它的最早源头。",
    "instead": "把它当成「鲨鱼嗅觉不错，但并不神」。真实的海边安全，以当地救生员和海滩告示的提示为准。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Meredith TL, Kajiura SM, J Exp Biol 2010 —— Olfactory morphology and physiology of elasmobranchs",
        "url": "https://europepmc.org/article/MED/20889825"
      },
      {
        "label": "AIP Inside Science, 2010 —— Shark Smell Myth Found Fishy",
        "url": "https://www.aip.org/inside-science/shark-smell-myth-found-fishy"
      }
    ]
  },
  {
    "id": "origin-kongming-lantern",
    "category": "origin",
    "belief": "孔明灯是诸葛亮为了传递军情发明的",
    "truth": "「孔明灯」这个名字不能证明发明者是诸葛亮；这项归属仍是传说，最初发明者尚不明确。",
    "detail": "教育部《重编国语辞典修订本》介绍孔明灯时，特地保留了「传说」二字。台湾文献馆也并列两种解释：一种说诸葛亮发明了它来传递军情，另一种说灯的外形像孔明画像中的帽子。两种说法都是起源传说，不能互相当作证据。\n\n能够具体核对的材料，要和这些传说分开看。台湾文献馆引述杨廷理 1803 年在伊犁所作《洋灯》的小序，描述了竹篾为骨、外糊白纸、点燃后升空的灯。这能说明当时已有这类装置，却不能把发明时间定在 1803 年，更不能据此追认三国时代的发明者。\n\n同一篇文章还引述连横对童年孔明灯的回忆，其中与诸葛亮行军的联系只是听来的说法。现有这些材料足以说明名字和传说怎样联系在一起，却不足以给最初发明者定名。",
    "origin": "台湾文献馆指出，来历模糊的发明常被附会到历史名人身上。「孔明灯」这个名称又让后来的记述很容易顺着名字解释来历；久而久之，介绍中的「相传」便容易被读成确定的发明记录。",
    "instead": "可以说：「孔明灯也叫天灯，传说与诸葛亮有关，但发明者尚无可靠定论。」讲民俗故事时保留「相传」，介绍技术史时再问出处能追到哪一步。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "教育部《重编国语辞典修订本》——「孔明灯」释义明确标为传说",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=78986&la=0&powerMode=0"
      },
      {
        "label": "国史馆台湾文献馆 ——《平溪天灯》：发明说与帽形命名说",
        "url": "https://www.th.gov.tw/Epaper_Content/237/8493/"
      },
      {
        "label": "国史馆台湾文献馆 ——《从文献记载看天灯》：杨廷理与连横的记述",
        "url": "https://www.th.gov.tw/Epaper_Content/238/7786/"
      }
    ],
    "related": [
      "origin-kite-inventor",
      "origin-empty-fort"
    ]
  },
  {
    "id": "origin-kite-inventor",
    "category": "origin",
    "belief": "风筝是墨子发明的，后来又由鲁班改进",
    "truth": "古书记下了墨子和公输子制作木鸟的故事，却不足以确定风筝的唯一发明者或完整的技术传承。",
    "detail": "《韩非子·外储说左上》讲墨子花三年做成木鸢，飞了一天就坏了；《墨子·鲁问》讲公输子用竹木做鹊，书中说它飞了三天不落地。两段都接着讨论技艺是否实用，人物和细节也不同。它们没有交代一条「墨子发明、鲁班接手改进」的完整技术传承。\n\n而且，古人自己就质疑过其中的夸张。王充在《论衡·儒增》中讨论鲁般、墨子的木鸟故事，认为「三日不集」的飞行时长被说过了头。所以，不能只取故事中的神奇部分，再当成经过核实的飞行纪录。\n\n这些文字讲的是木鸢、竹木鹊，没有交代牵线方式和借风飞行的结构。把它们与后来的风筝联系起来，可以作为起源讨论；单靠这些段落，还不能确认木鸟究竟是什么装置，更不能确定谁独自发明了今天所说的风筝。",
    "origin": "「墨子先造木鸟，鲁班再用竹子改进」的完整故事，今天仍见于旅游文化介绍；北京旅游网的英文介绍就这样叙述，并以传说开头。转述时如果省去这个限定，古代木鸟故事便容易变成一份确定的发明履历。",
    "instead": "可以说：「中国早期典籍记有墨子、公输子制作木鸟的故事，常被联系到风筝起源；具体装置和最初发明者仍难确定。」保留这些有趣的记载，也保留它们没有回答的问题。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "《韩非子·外储说左上》—— 墨子制作木鸢的故事",
        "url": "https://zh.wikisource.org/zh-hant/韓非子/外儲說左上"
      },
      {
        "label": "《墨子·鲁问》—— 公输子削竹木为鹊的故事",
        "url": "https://zh.wikisource.org/zh-hans/墨子/魯問"
      },
      {
        "label": "王充《论衡·儒增》（《四库全书》本卷八）—— 对木鸟飞行三日的质疑",
        "url": "https://zh.wikisource.org/zh-hant/論衡_(四庫全書本)/卷08"
      },
      {
        "label": "北京旅游网 —— Chinese Kites, Emblems of the Auspicious（当代传说流传实例）",
        "url": "https://english.visitbeijing.com.cn/article/47ON6NxIbtF"
      }
    ],
    "related": [
      "origin-kongming-lantern"
    ]
  },
  {
    "id": "origin-empty-fort",
    "category": "origin",
    "belief": "街亭失守后，诸葛亮靠城楼弹琴的空城计吓退了司马懿",
    "truth": "弹琴退敌是《三国演义》的经典情节；类似故事早在裴松之注中就有，而裴松之紧接着提出了反驳。",
    "detail": "《三国演义》第九十五回把这场戏写得很具体：街亭失守后，诸葛亮在西城只剩二千五百军，打开城门，在城楼焚香弹琴；司马懿怀疑有伏兵，领军退走。熟悉的画面可以在小说里找到，不能直接当成战事的实录。\n\n不过，这个故事也不是到了《演义》才突然出现。《三国志·诸葛亮传》的裴松之注保存了一则郭冲所述的旧事：地点是阳平，诸葛亮留万人守城，司马懿率二十万军来；诸葛亮开城门、偃旗息鼓，使对方疑有埋伏。这里已经有空城疑兵的骨架，细节却和小说不同。\n\n更重要的是，裴松之在引文后立即驳斥：诸葛亮初屯阳平时，司马懿还镇守宛城，直到曹真死后才与诸葛亮在关中交战；兵力调度等叙述也有疑点。史书注释保存一种说法，可能正是为了辨析它。漏掉后面的反驳，就会把「有这段故事」误读成「史家确认此事发生」。",
    "origin": "从早期轶事到小说，人物对峙被写得越来越具体；京剧《失街亭·空城计·斩马谡》也保留了城门大开、诸葛亮抚琴、司马懿退兵的场面。小说和舞台让这幅画面很熟悉，但传播广并不会补上它的史料缺口。",
    "instead": "介绍时加上「《三国演义》里的」最稳妥。谈历史则说明：更早有类似传说，裴松之还明确质疑过。这里辨析的是诸葛亮弹琴退司马懿这一场景，不是否认历史上可能出现过示弱疑兵的战术。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《三国演义》第九十五回 ——「武侯弹琴退仲达」的小说情节",
        "url": "https://zh.wikisource.org/zh-hans/三國演義/第095回"
      },
      {
        "label": "《三国志》卷三十五《诸葛亮传》裴松之注 —— 郭冲故事及紧接的反驳",
        "url": "https://zh.wikisource.org/zh-hans/三國志/卷35"
      },
      {
        "label": "文化和旅游部 —— 京剧《失街亭·空城计·斩马谡》演出简介",
        "url": "https://www.mct.gov.cn/ggfw/zyjzzt/yanchu/yanchujqrm/202101/t20210111_920679.html"
      }
    ],
    "related": [
      "origin-kongming-lantern"
    ]
  },
  {
    "id": "origin-railway-gauge",
    "category": "origin",
    "belief": "铁轨的宽度是两千年前罗马战车的轮距，连航天飞机的火箭助推器宽度都被它决定了",
    "truth": "标准轨距（1435 毫米）能查到的直接来源是英国煤矿的马拉轨道和斯蒂芬森的铁路；「罗马战车」这一环查不到任何文献链条。",
    "detail": "史料能追到的链条是这样的：英国东北部煤矿用马拉的矿车在木轨、铁轨上运煤，乔治·斯蒂芬森在这些煤矿工作时，沿用了当地常见的约 4 英尺 8 英寸的轨距，后来在利物浦—曼彻斯特铁路（1830 年通车）上定为 4 英尺 8.5 英寸。多出来的半英寸据说是为了让车辆过弯时不容易卡住。\n\n至于「罗马战车」：马车的轮距大致取决于一匹驮马并排站在两根车辕之间需要多宽，所以世界各地的马车轮距都在五英尺上下——这是一个实用上的巧合，而不是一条代代相传的传承。有历史学者还指出，英国的马拉轨道其实从来没有过统一轨距，宽窄不一。\n\n所谓「航天飞机助推器受制于铁轨宽度」，被后来的评论者指出，真正限制运输的更可能是隧道和桥梁的净空（装载限界），而不是轨距本身。这个故事自称的「环环相扣」，在每一环上都缺少文献。",
    "origin": "这个故事以「马屁股决定航天飞机」的段子形式流传，据维基百科的说法至少从 1937 年起就有类似版本，后来在互联网上被反复转发。段子的魅力在于把毫不相干的东西用一条因果链串起来。",
    "instead": "可以说：「标准轨距主要来自英国早期煤矿马拉轨道的尺寸，经斯蒂芬森推广；马车轮距大致相近是因为都要容下一匹马。」不要说它「就是罗马战车的轮距」，除非有人拿出文献。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— Standard-gauge railway（历史部分：斯蒂芬森与煤矿马拉轨道；罗马战车说法的流传）",
        "url": "https://en.wikipedia.org/wiki/Standard-gauge_railway"
      },
      {
        "label": "Tastes of History —— Dispelling some myths: Romans, railways and NASA rockets（2023；引用 Baxter 1966 对马拉轨道无统一轨距的研究）",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-romans-railways-and-nasa-rockets"
      },
      {
        "label": "Network Rail —— George Stephenson（1781–1848）：马车轮距与早期轨道约 4 英尺 8 英寸",
        "url": "https://www.networkrail.co.uk/who-we-are/our-history/eminent-engineers/george-stephenson/"
      }
    ]
  },
  {
    "id": "origin-coca-cola-santa",
    "category": "origin",
    "belief": "圣诞老人的红衣服是可口可乐为了推广品牌发明的",
    "truth": "红衣圣诞老人在可口可乐1931年的广告之前就有了；可口可乐把这个形象推广得更广，但没有发明它。",
    "detail": "可口可乐公司自己的历史页面就写明：圣诞老人在画家桑德布罗姆（Haddon Sundblom）动笔之前就已经穿着红外套出现过。该页面还说，漫画家托马斯·纳斯特（Thomas Nast）从 1862 年起为《哈珀周刊》画了约三十年的圣诞老人，外套的颜色从褐黄逐渐变成了今天的红色。\n\n维基百科的「圣诞老人」条目也提到，20 世纪初的《Puck》杂志封面上，圣诞老人已经是红白装扮、基本是今天的样子；白石饮料（White Rock）在 1915 年做过黑白广告，1923—1925 年做过彩色广告，都早于可口可乐的大规模系列。\n\n所以准确的说法是：可口可乐 1931 年请桑德布罗姆画了一个和蔼、圆润、更像普通人的圣诞老人，并在此后几十年的广告里反复出现，让这个形象深入人心。「发明红衣」这一点，不成立。",
    "origin": "这个说法大概源于可口可乐那组广告确实太有名、太长寿，人们倒推：「既然最出名的红衣圣诞老人是它画的，那红色一定是它定的。」维基百科记录这类说法属于流传的都市传说。",
    "instead": "可以说：「可口可乐的广告在 20 世纪中叶让红衣圣诞老人家喻户晓，但红外套在 19 世纪的插画里就有了。」想看更早的红衣形象，可以找纳斯特的圣诞老人插画。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "The Coca-Cola Company —— Haddon Sundblom and the Coca-Cola Santas（官方历史页面）",
        "url": "https://www.coca-colacompany.com/about-us/history/haddon-sundblom-and-the-coca-cola-santas"
      },
      {
        "label": "Wikipedia —— Santa Claus（可口可乐都市传说；Puck 封面；White Rock 广告）",
        "url": "https://en.wikipedia.org/wiki/Santa_Claus"
      },
      {
        "label": "The Ferret —— No, Santa Claus was not first dressed in red by Coca-Cola（列举 1868、1881 等更早的红衣形象）",
        "url": "https://theferret.scot/fact-check-coca-cola-red-santa-claus-christmas/"
      }
    ],
    "related": [
      "origin-forbidden-fruit-apple"
    ]
  },
  {
    "id": "origin-napoleon-short",
    "category": "origin",
    "belief": "拿破仑是个矮子，只有一米五几",
    "truth": "拿破仑身高约 1.68–1.70 米，在当时的法国男性里属于平均甚至略高；「矮」主要来自法制英寸的换算误会和英国漫画。",
    "detail": "拿破仑基金会（Fondation Napoléon）的文章引用了他去世时的测量：安托马尔奇记录为「5 法尺 2 法寸 4 法分」，折合约 1.686 米；英国室内装潢匠安德鲁·达林当年的测量是 5 英尺 7 英寸，约 1.70 米。1802 年还有英国访客估计这位第一执政约 5 英尺 7 英寸。\n\n误会出在单位：法国旧制的「寸」比英制的「寸」长。如果把「5 英尺 2 英寸」按英制直接理解，就成了约 1.57 米——于是「矮子拿破仑」就诞生了。维基百科「拿破仑情结」条目也写到，他的身高折合英制略低于 5 英尺 6 英寸到 5 英尺 7 英寸，属当时平均水平。\n\n另一半原因是宣传：基金会的文章认为，1802 年《亚眠和约》之后，英国讽刺漫画（如 1803 年的吉尔雷、1814 年的克鲁克香克）故意把他画成迷你的「小波尼」。他身边的军官高大、服饰华丽，更衬得他朴素瘦小。",
    "origin": "英国漫画把一个政治对手画成小个子，法制单位被误读成英制，两件事叠加，再加上后来心理学上的「拿破仑情结」一词，让这个印象越来越深。",
    "instead": "可以说：「拿破仑身高大约 1.68 米，在当时算正常偏高；说他矮，是英国漫画和单位换算的功劳。」引用具体数字时，请注明是法制还是英制。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Fondation Napoléon —— La taille de Napoléon（测量记录、单位换算与英国漫画的作用）",
        "url": "https://www.napoleon.org/histoire-des-2-empires/articles/la-taille-de-napoleon"
      },
      {
        "label": "Wikipedia —— Napoleon complex（身高折合与吉尔雷漫画的影响）",
        "url": "https://en.wikipedia.org/wiki/Napoleon_complex"
      }
    ],
    "related": [
      "world-napoleon-china-sleeping"
    ]
  },
  {
    "id": "origin-viking-horned-helmets",
    "category": "origin",
    "belief": "维京战士都戴着带牛角的头盔",
    "truth": "迄今没有发现过带角的维京时代头盔；这个形象大体来自 19 世纪的舞台和插画，尤其是 1876 年瓦格纳歌剧的服装。",
    "detail": "丹麦国家博物馆说得很明确：维京时代只保存下来一顶头盔（挪威的耶尔蒙德布头盔，约公元 950—975 年），它没有角，带有护目框；同时没有任何同时代的文字提到维京人戴角盔。挪威科学网站引用考古学家的话：从未发现过带角的维京时代头盔。\n\n真正带角的头盔是青铜器时代的，比如 1942 年在丹麦沼泽中出土的维克瑟头盔，距维京时代约两千年，更可能用于仪式。需要留余地的是：丹麦国家博物馆提到，在铁器时代和维京时代的一些图像（如金角和奥塞贝格挂毯）上确实有带角头饰的人物，推测这类装束若真有，也更可能属于仪式或特殊人物，而不是普通战士的日常战斗装备。\n\n大众形象的来源，据多方介绍，是 1876 年拜罗伊特首演瓦格纳《尼伯龙根的指环》时，服装设计师卡尔·埃米尔·德普勒为角色设计了带角盔，此后通过插画、儿童读物和影视被反复使用。",
    "origin": "19 世纪的北欧浪漫主义热潮需要一个一眼能认出的「野蛮人」形象；舞台服装给了它一对牛角，后来的插画家和电影人照搬。",
    "instead": "可以说：「维京时代没发现过带角头盔；有角的头盔是更早的青铜时代，或是后世舞台造型。」不用说「绝对没有人在仪式上戴过角饰」——只能说没有证据表明维京战士日常这样作战。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "National Museum of Denmark —— Viking Age helmets（Helmets 页面）",
        "url": "https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/weapons/helmets/"
      },
      {
        "label": "ScienceNorway —— No, the Vikings didn't wear helmets with horns（采访考古学家 Ingrid Ystgaard）",
        "url": "https://sciencenorway.no/bronze-age-viking-age/no-the-vikings-didnt-wear-helmets-with-horns/1995364"
      },
      {
        "label": "Wikipedia —— Horned helmet（维京形象的由来；维克瑟青铜头盔）",
        "url": "https://en.wikipedia.org/wiki/Horned_helmet"
      },
      {
        "label": "Wikipedia —— Carl Emil Doepler（1876 年拜罗伊特《指环》服装设计）",
        "url": "https://en.wikipedia.org/wiki/Carl_Emil_Doepler"
      }
    ],
    "related": [
      "origin-medieval-no-bathing"
    ]
  },
  {
    "id": "origin-flat-earth-columbus",
    "category": "origin",
    "belief": "哥伦布时代的人都以为地球是平的，哥伦布是为了证明地球是圆的才出海",
    "truth": "中世纪的学者普遍知道地球是球形；哥伦布当年被质疑的是地球有多大，而不是形状。",
    "detail": "据维基百科「平坦地球神话」条目，中世纪的欧洲学者（包括哥伦布读过的那些）大多认为地球是球形，球形说出现在当时大学的标准教科书里；从奥古斯丁到阿奎那的基督教思想家都接受球形。史学家杰弗里·伯顿·拉塞尔（Jeffrey Burton Russell）的概括是：从公元前三世纪起，西方没有受过教育的人相信地球是平的。\n\n1490 年代西班牙的真正争论是距离：哥伦布把地球的周长低估了，认为向西到亚洲很近；西班牙的学者则认为亚洲远得多——他们在这一点上反而是对的。美洲的存在，才让这趟航行没有以灾难告终。\n\n这个故事的流行，主要归功于华盛顿·欧文 1828 年出版的《哥伦布的生平与航行》，书里虚构了哥伦布与教会人士就地球形状争论的场面；后来德雷珀和怀特在 19 世纪后期写「科学与宗教的冲突」时又拿它当典型例子。",
    "origin": "欧文 1828 年的畅销传记添油加醋，随后被「科学与宗教必然对立」的叙事采用，进入教科书，再被反复转述。",
    "instead": "可以说：「当时受过教育的人都知道地球是圆的；争论的是地球多大、亚洲多远。」讲哥伦布的故事时，把「证明地球是圆的」换成「押注地球比专家算的小」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Myth of the flat Earth（欧文 1828；德雷珀与怀特；1490 年代争论的是尺寸）",
        "url": "https://en.wikipedia.org/wiki/Myth_of_the_flat_Earth"
      },
      {
        "label": "HISTORY.com —— Christopher Columbus never set out to prove the Earth was round（引用 Jeffrey Burton Russell）",
        "url": "https://www.history.com/news/christopher-columbus-never-set-out-to-prove-the-earth-was-round"
      }
    ],
    "related": [
      "origin-newton-apple-head"
    ]
  },
  {
    "id": "origin-newton-apple-head",
    "category": "origin",
    "belief": "牛顿被苹果砸中脑袋，当场想到了万有引力",
    "truth": "苹果的故事出自牛顿晚年的口述，经友人斯蒂克利记录；我们读到的记载里是「看着苹果落下」引发思考，没有「砸中脑袋」，更不是一下子顿悟。",
    "detail": "牛顿计划（Newton Project）的介绍写道：斯蒂克利（William Stukeley）是第一个记录这则轶事的人，他在《艾萨克·牛顿爵士生平回忆录》中写到，牛顿曾向他讲起：引力的念头是由一个苹果的坠落引发的。斯蒂克利的手稿在牛顿去世后才写成，1752 年才出版。\n\n《科学美国人》转载的斯蒂克利原文中，牛顿是在花园里、苹果树下喝茶时，看到苹果落下，开始思索为什么苹果总是垂直落向地面。文中没有提到苹果砸到头。\n\n需要留余地的是：这是牛顿多年后的回忆，经他人转述；牛顿的引力理论是经过多年的数学工作才成形的，不可能由一个苹果一下子完成。我们没有查遍所有同时代的记载（如孔杜伊特的版本），所以只能说「在我们读到的这则最早记载里没有砸头」。",
    "origin": "斯蒂克利的记载传开后，逐渐家喻户晓；「砸中脑袋」这一更戏剧化的细节，我们没有在读到的最早记载里找到，推测是后来流行转述加上去的。",
    "instead": "可以说：「牛顿晚年说过，看到苹果落地让他开始思考引力；他的理论是多年计算的结果。」不要说「被苹果砸中后发现了万有引力」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "The Newton Project, University of Oxford —— Introduction（斯蒂克利首次记录苹果轶事）",
        "url": "https://newtonproject.ox.ac.uk/view/texts/normalized/OTHE00017"
      },
      {
        "label": "Scientific American —— What's the real story with Newton and the apple? See for yourself（斯蒂克利手稿原文）",
        "url": "https://www.scientificamerican.com/blog/observations/whats-the-real-story-with-newton-and-the-apple-see-for-yourself/"
      }
    ],
    "related": [
      "origin-flat-earth-columbus",
      "origin-edison-invented-lightbulb",
      "origin-archimedes-eureka-bath",
      "world-newton-shoulders-of-giants"
    ]
  },
  {
    "id": "origin-great-wall-from-space",
    "category": "origin",
    "belief": "万里长城是唯一能从太空用肉眼看到的人造建筑",
    "truth": "从月球上看不到长城；在近地轨道上，不借助长焦镜头也很难甚至不可能看到它。",
    "detail": "美国国家航空航天局（NASA）的说明写道：长城从月球上是看不见的，在地球轨道上也「很难甚至不可能」在不借助高倍镜头的情况下看到；那张著名的从国际空间站拍到的长城照片，是用了长焦镜头才拍到的。欧洲航天局（ESA）的宇航员托马斯·佩斯凯在回答时同样说，用肉眼是看不到的，要拍到它需要特别的方法和约 1150 毫米的镜头。\n\n原因在于：NASA 与 ESA 的说明都强调，要拍到它需要长焦镜头和专门的方法，而不是靠肉眼。\n\n本条只引用 NASA 和 ESA 的正式说法，不讨论个别人声称的目击。",
    "origin": "这条说法在载人航天出现以前就在流传，并在中文世界的教科书和课外读物中长期被引用。本条没有核实它最早见于何处，所以不下结论。",
    "instead": "可以说：「NASA 和 ESA 都说用肉眼很难甚至不可能在轨道上看到它。」若有人说「我看到了」，请问他用的是什么镜头、什么高度。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "NASA —— Great Wall（图片说明：月球上不可见；地球轨道上很难或不可能不借助高倍镜头看到）",
        "url": "https://www.nasa.gov/image-article/great-wall/"
      },
      {
        "label": "ESA —— Great Wall of China from space（宇航员 Thomas Pesquet：肉眼不可见；需特殊方法与约 1150 毫米镜头）",
        "url": "https://www.esa.int/ESA_Multimedia/Images/2021/05/Great_Wall_of_China_from_space"
      }
    ]
  },
  {
    "id": "origin-sos-save-our-souls",
    "category": "origin",
    "belief": "SOS 是「Save Our Souls（拯救我们的灵魂）」的缩写",
    "truth": "SOS 起初不是任何词的缩写，只是一串好认的摩尔斯电码；「Save Our Souls」是后来才编出来帮助记忆的说法。",
    "detail": "维基百科的「SOS」条目指出：1906 年国际无线电报公约确定 SOS 时，它只是一个独特的摩尔斯信号（三点、三划、三点，连在一起发送），最初并不是缩写。德国早在 1905 年就规定使用这个信号，1906 年的柏林会议把它定为国际遇险信号，1908 年 7 月 1 日起生效。\n\nMental Floss 网站也介绍说：这个信号被选中是因为发送快、辨识度高、不易与别的信号混淆；当时竞争的方案里还有意大利提出的 SSSDDD。「S」是三个点、「O」是三划，人们为了记住这串节奏，才把它读作 SOS，之后才有人为这三个字母配上「Save Our Souls」「Save Our Ship」。\n\n泰坦尼克号在 1912 年起初用的是马可尼公司的旧信号 CQD，之后才改发 SOS。",
    "origin": "事后补出来的解释（逆向缩写，backronym）更好记、更有戏剧性，于是比真实的技术原因传得更远。",
    "instead": "可以说：「SOS 是一种信号模式，三点三划三点，不是缩写；『Save Our Souls』是后人编的助记语。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— SOS（1905 德国规定；1906 柏林公约；最初不是缩写）",
        "url": "https://en.wikipedia.org/wiki/SOS"
      },
      {
        "label": "Mental Floss —— What SOS stands for（德国 1905；柏林会议 1906；意大利 SSSDDD 方案；泰坦尼克与 CQD）",
        "url": "https://www.mentalfloss.com/history/what-sos-stands-for"
      }
    ],
    "related": [
      "origin-ok-zero-killed",
      "origin-posh-port-out-starboard-home"
    ]
  },
  {
    "id": "origin-marco-polo-pasta",
    "category": "origin",
    "belief": "意大利面是马可·波罗从中国带回意大利的",
    "truth": "马可·波罗1295年回到威尼斯之前，意大利（西西里）就已经有成规模的面食生产了。",
    "detail": "维基百科「意面史」条目记录了更早的证据：1154 年，阿拉伯地理学家伊德里西为诺曼西西里宫廷写的地理著作里，就提到当地生产并出口一种叫 itriyya 的面食；1279 年热那亚的一份遗嘱提到面食，比马可·波罗返回早约 16 年。《科学美国人》的文章也引用伊德里西，说西西里的特拉比亚镇把面粉做成条状，晒干后用船运往意大利其他地区和外国。\n\n维基百科还提到，面食很可能是沿丝绸之路和阿拉伯世界的传播逐步到达西西里的，而不是由某一个人「带回」。马可·波罗的游记（由鲁斯蒂凯洛记录）里确实提到过类似「拉加纳」的食物，但那只是他在旅途中的见闻，不是把面食引入意大利。\n\n关于这个传说的来源，作家简·格里格森（Jane Grigson）认为它出自 20 世纪二三十年代一则加拿大意大利面公司的广告——这是维基百科转述的说法，我们没有查到原始广告。",
    "origin": "据说是 20 世纪早期的商业宣传：把意面和马可·波罗的名人故事绑在一起，既浪漫又好卖。",
    "instead": "可以说：「面食在马可·波罗之前就已存在于西西里，可能是经阿拉伯世界传入；马可·波罗带回面条是 20 世纪的传说。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— History of pasta（1154 伊德里西；1279 热那亚遗嘱；Grigson 谈传说的来源）",
        "url": "https://en.wikipedia.org/wiki/History_of_pasta"
      },
      {
        "label": "Scientific American —— Noodling the Noodles（伊德里西 1154 对特拉比亚面食工业的描述）",
        "url": "https://www.scientificamerican.com/article/noodling-the-noodles"
      }
    ],
    "related": [
      "origin-gunpowder-fireworks-only",
      "origin-tomato-courthouse-johnson"
    ]
  },
  {
    "id": "origin-forbidden-fruit-apple",
    "category": "origin",
    "belief": "亚当夏娃偷吃的禁果是苹果",
    "truth": "《创世记》只说「树上的果子」，没有指明是什么果；把它说成苹果，是后来艺术和语言演变的结果。",
    "detail": "《创世记》3 章 3 节和 6 节都只写「果子」（英文 NIV 译作 fruit），没有给出种类。早期的评论者提出过无花果、葡萄、石榴、香橼等多种说法。\n\n罗格斯大学古典学与犹太研究教授阿赞·亚丁-以色列（Azzan Yadin-Israel）研究认为：把禁果画成苹果，最早出现在 12 世纪的法国艺术里。语言上，拉丁语「pomum」本来泛指「水果」，传入古法语后演变为 pom，逐渐专指「苹果」。\n\n常被提到的「malum 谐音」说法（拉丁文 mālum 指恶，mâlum 指苹果）则缺乏支持：他检查了中世纪拉丁文评注，几乎没有人用过这个双关；直到 14 世纪，评注者还在说无花果和葡萄。\n\n这条只讲文本与历史事实，不涉及对经文的信仰解读。",
    "origin": "12 世纪起的法国艺术与语言演变，让「果子」在欧洲人的想象里逐渐固定成了「苹果」。",
    "instead": "可以说：「《创世记》没有说是什么果子；苹果的形象来自中世纪以后的艺术和语言演变。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Rutgers University —— How the Forbidden Fruit Became an Apple（Azzan Yadin-Israel）",
        "url": "https://www.rutgers.edu/news/how-forbidden-fruit-became-apple"
      },
      {
        "label": "Wikipedia —— Forbidden fruit（《创世记》未指明果子；苹果最早见于 12 世纪法国艺术）",
        "url": "https://en.wikipedia.org/wiki/Forbidden_fruit"
      },
      {
        "label": "BibleGateway —— Genesis 3:1-6（NIV 经文，只称 fruit）",
        "url": "https://www.biblegateway.com/passage/?search=Genesis+3%3A1-6&version=NIV"
      }
    ],
    "related": [
      "origin-coca-cola-santa"
    ]
  },
  {
    "id": "origin-iron-maiden",
    "category": "origin",
    "belief": "「铁处女」是中世纪常用的酷刑工具",
    "truth": "目前查不到 19 世纪以前有铁处女的记载；最早的描述出现在 1793 年，实物多是 19 世纪的展品。",
    "detail": "维基百科「铁处女」条目写道：在 19 世纪以前没有关于铁处女存在的证据。最早的记载来自纽伦堡一本导游手册，作者是约翰·菲利普·西本克斯（1759–1796），他在 1793 年声称一名伪造硬币者在 1515 年被用此刑处死。英国 History 网站指出，历史学家没有找到这次处决的其他同时代记录，也没有找到当时纽伦堡有铁处女的证据。\n\nMedievalists.net 的文章同样认为，西本克斯「很可能只是编造了这个故事」，而到了 19 世纪初，铁处女已作为展品出现在博物馆，后来还在 1893 年芝加哥世博会上展出。维基百科还提到，沃尔夫冈·席尔德（Wolfgang Schild）教授推测，这些展品是 19 世纪的展览经营者用各种旧物拼凑而成，用来吸引观众。\n\n需要留余地的是：这些资料对「西本克斯是故意编造还是真的相信」看法不一，但对「中世纪没有这种东西的记载」是一致的。",
    "origin": "一本 1793 年的导游册、一批 19 世纪的博物馆展品，加上「黑暗的中世纪」这个现成的想象框架，让它成了中世纪酷刑的代表。",
    "instead": "可以说：「铁处女是 18 世纪末才出现在文字里的东西，没有证据表明中世纪使用过；博物馆里的多是后世制品。」遇到「中世纪酷刑」展，可以问展品的出处。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Iron maiden (torture device)（19 世纪前无记载；西本克斯 1793；席尔德教授的推测）",
        "url": "https://en.wikipedia.org/wiki/Iron_maiden_(torture_device)"
      },
      {
        "label": "History.co.uk —— The Iron Maiden: medieval torture device or modern myth?（西本克斯的记载与缺乏旁证）",
        "url": "https://www.history.co.uk/articles/the-iron-maiden-medieval-torture-device-or-modern-myth"
      },
      {
        "label": "Medievalists.net —— Medieval torture devices（铁处女是后世产物；1893 年芝加哥世博会）",
        "url": "https://www.medievalists.net/2023/12/medieval-torture-devices/"
      }
    ],
    "related": [
      "origin-medieval-no-bathing"
    ]
  },
  {
    "id": "origin-medieval-no-bathing",
    "category": "origin",
    "belief": "中世纪的欧洲人一千年不洗澡，满身臭气",
    "truth": "中世纪欧洲城市有大量公共浴场，人们经常洗漱；洗澡减少主要发生在中世纪之后。",
    "detail": "Medievalists.net 汇总的资料显示：13 世纪的巴黎有 32 家以上的浴场，伦敦南华克有 18 个热水浴池；爱德华三世 1351 年在威斯敏斯特宫装了冷热水龙头。弗吉尼亚·史密斯（Virginia Smith）的《干净：个人卫生与洁净史》被引用说，到 15 世纪，在城镇浴场里「泡澡聚餐」像下馆子一样平常。\n\nTastes of History 的文章补充：完整的泡澡因为成本较少见，但用盆、桶洗漱很普遍，几乎每个家庭的账本里都有付给洗衣女工的钱。黑死病（1346—1353）之后，人们因为害怕传染而回避公共浴场；维基百科「Bathing」条目则提到，16 世纪梅毒的出现、「洗澡打开毛孔会招病」的错误观念以及对裸体的宗教限制，都使公共浴场衰落。\n\n留余地：当然，修道院、地区和阶层之间差别很大，穷人的洗澡条件肯定不如城里富人；这条只反驳「整个中世纪一千年都不洗澡」这一说法。",
    "origin": "本条没有核实这个说法最早由谁提出。可以确认的是，史料显示公共浴场的衰落主要发生在黑死病之后和 16 世纪，而不是整个中世纪。",
    "instead": "可以说：「中世纪城市里有浴场，人们会洗漱；公共浴场的衰落主要在黑死病之后和 16 世纪。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Medievalists.net —— People in the Middle Ages and baths（巴黎、伦敦浴场数量；Virginia Smith 的研究）",
        "url": "https://www.medievalists.net/2023/11/people-middle-ages-baths/"
      },
      {
        "label": "Tastes of History —— Dispelling some myths: medieval bathing（日常洗漱；浴场；黑死病的影响）",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-medieval-bathing"
      },
      {
        "label": "Wikipedia —— Bathing（公共浴场在 16 世纪前后的衰落）",
        "url": "https://en.wikipedia.org/wiki/Bathing"
      }
    ],
    "related": [
      "origin-viking-horned-helmets",
      "origin-iron-maiden"
    ]
  },
  {
    "id": "origin-gunpowder-fireworks-only",
    "category": "origin",
    "belief": "中国人发明了火药，却只拿来做烟花爆竹，是西方人用它造了枪炮",
    "truth": "中国很早就把火药用于战争：10 世纪就有火药箭，11 世纪的军事典籍记载了配方，12 世纪出现了火药武器。",
    "detail": "维基百科「火药」条目说，火药在中国发明，最早的可确认记载出现在唐代 9 世纪，源自炼丹实验；10 世纪已有使用火药的火箭，1044 年的《武经总要》记录了最早的火药配方，12 世纪炸弹和「火枪」成为重要武器，13 世纪出现金属管的手持火炮。\n\nMedievalists.net 的文章也写道：火药虽发明于中国，但一旦其性质清楚就被用于战争；火枪最早的记载是 1132 年德安之围，现存确切年代最早的金属火器是 1298 年（元代）的「Xanadu 铳」。明朝早期规定步兵部队里火器手要占约十分之一。\n\n留余地：这不是说中国在火炮技术上「领先西方」，两边的发展路径不同——Medievalists.net 提到，欧洲更侧重用大炮攻城墙，中国则发展了更适合步兵的便携火器。",
    "origin": "这个说法大概是把「烟花」这种后来最常见的和平用途倒推成了火药的最初用途，也受到「中国发明、西方发展」叙事的影响。本条没有核实具体是谁最先这样说的。",
    "instead": "可以说：「火药在中国诞生后很快就被用于战争，宋代已有火药箭和火枪；烟花是它的用途之一，而不是唯一用途。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Gunpowder（9 世纪起源；10 世纪火药箭；1044 年《武经总要》；12 世纪火枪与炸弹）",
        "url": "https://en.wikipedia.org/wiki/Gunpowder"
      },
      {
        "label": "Medievalists.net —— The origins of the gunpowder age（军事应用时间线；1132；1298）",
        "url": "https://www.medievalists.net/2022/11/origins-gunpowder-age/"
      }
    ],
    "related": [
      "origin-marco-polo-pasta"
    ]
  },
  {
    "id": "origin-ok-zero-killed",
    "category": "origin",
    "belief": "OK 来自美国内战：打了没有伤亡的仗就写「0 Killed」",
    "truth": "OK 最早的印刷用例是 1839 年波士顿的报纸，比美国内战（1861 年）早二十多年。",
    "detail": "语言学家艾伦·沃克·里德（Allen Walker Read）在 1963—1964 年发表的研究确认：OK 最早出现在 1839 年 3 月 23 日的《波士顿晨邮报》，编辑查尔斯·戈登·格林用它作为 oll korrect（all correct 的故意拼错）的缩写——这是当时报界流行的一股玩笑缩写风。1840 年大选中，支持马丁·范布伦的人组织了以他的绰号「Old Kinderhook」命名的 OK 俱乐部，让它传遍全国。\n\n既然 1839 年就有了，内战（1861—1865）时才产生的说法在时间上就站不住。词源网站 wordorigins.org 把各种没有可靠证据的民间说法一并列出，包括杰克逊总统不识字、乔克托语、德语 Ober Kommando 等。\n\n需要留余地的是：维基百科指出里德本人并不绝对排除其他影响，西非语言（如沃洛夫语）的影响是个有人提出但没有文献证明的假设。",
    "origin": "「0 Killed」之类的说法听起来像是军事故事，容易记。而真正的来源是一个已经过时的报界玩笑，没那么戏剧化。",
    "instead": "可以说：「OK 在 1839 年的美国报纸里就有了，原是『all correct』的搞怪拼写缩写；内战说法时间对不上。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— OK（词源：1839；Allen Walker Read；其他假说）",
        "url": "https://en.wikipedia.org/wiki/OK"
      },
      {
        "label": "Word Origins —— OK / okay / A-OK（1839 年 3 月 23 日；民间词源列表）",
        "url": "https://wordorigins.org/big-list-entries/ok-okay"
      }
    ],
    "related": [
      "origin-sos-save-our-souls"
    ]
  },
  {
    "id": "origin-li-bai-moon-drowning",
    "category": "origin",
    "belief": "李白醉酒后跳进江里捞月亮，淹死了",
    "truth": "「捉月而死」是后世的传说：与李白同时代和较早的文献没有这个说法，目前能查到的最早明确记载是北宋梅尧臣的诗。",
    "detail": "李白去世在公元 762 年，地点在当涂。据爱思想网上一篇考证文章，李阳冰（762 年）的序、范传正（817 年）的碑文以及新旧《唐书》中，都没有「捉月」的情节，只记他死在当涂；文章认为这个传说是在李白死后一百多年里逐渐形成的。\n\n目前能查到的最早明确材料，文章认为是北宋梅尧臣（1002—1060）的一首诗，诗里写到了醉酒追月落水的情节。五代王定保《唐摭言》被清代王琦引过「因醉入水捉月而死」一语，但文章指出现存《唐摭言》各本中找不到这一条。中文维基百科也说，「捉月」说是从宋代开始流传的。苏富比的一篇文章把它称为「apocryphal（真实性存疑）」的故事。\n\n因此，我们只能说：没有可靠的早期史料支持这一说法。不能反过来说「李白一定不是这么死的」——我们没有他死因的可靠详细记录。",
    "origin": "李白爱酒、爱月，诗里反复写到，后人把诗人形象和结局合成一个浪漫的故事，从宋代起逐渐流传，经文人诗作固定下来。",
    "instead": "可以说：「李白死在当涂，死因史料没有细说；『醉酒捉月而死』最早可见于北宋诗文，是传说。」背诵这个故事时，加一句「相传」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "爱思想 —— 关于李白「捉月而死」传说形成过程的考证文章（李阳冰序、范传正碑文、新旧《唐书》、梅尧臣诗、《唐摭言》）",
        "url": "https://www.aisixiang.com/data/85828.html"
      },
      {
        "label": "中文维基百科 —— 李白（「自宋代起」有捉月传说）",
        "url": "https://zh.wikipedia.org/wiki/李白"
      },
      {
        "label": "Sotheby's —— Reaching for the Moon: Reimagining the Death of a Legendary Poet（称之为 apocryphal story）",
        "url": "https://www.sothebys.com/en/articles/reaching-for-the-moon-reimaging-the-death-of-a-legendary-poet"
      }
    ]
  },
  {
    "id": "origin-dragon-boat-qu-yuan",
    "category": "origin",
    "belief": "端午节吃粽子、赛龙舟，是为了纪念投江的屈原",
    "truth": "屈原的故事是后来叠加到端午上的一层说法；五月初五的驱邪、祭龙等习俗，史料和学者的研究都指向它早于屈原的纪念。",
    "detail": "屈原生活在战国时期（约公元前 340—前 278 年）。今天最流行的说法是：楚人为了打捞他或喂饱江里的鱼，划船赛渡、往江里投米团，于是有了龙舟与粽子。但英文维基对该节日的综述就指出，一些现代研究认为屈原、伍子胥的故事，可能是后来才叠加到既有节日习俗之上的。\n\n历史上其实有好几位「被纪念的人」：除屈原外，东汉的《曹娥碑》记有「五月五日，时迎伍君」，说的是吴地祭祀伍子胥；东汉孝女曹娥的故事也与这一天相连。同时，更早的文献里，五月本身就被视为需要驱疫避邪的时节——中文维基整理的材料提到《夏小正》里五月有蓄兰草沐浴的记载，《风俗通》把五月称作「恶月」。\n\n闻一多在《端午考》等文中提出另一种解释：端午最初是长江下游吴越民族祭龙的节日，龙舟竞渡是图腾祭祀的遗存。这一「祭龙说」影响很大，但后来的学者认为它并不能完全令人信服。把屈原与五月五日、投粽联系起来的最早明确文字，各资料说法不一（有的追到汉代，有的指向南朝梁吴均的《续齐谐记》），无论哪种，都已在屈原身后很久。所以较稳妥的说法是：端午的起源本身尚无定论，屈原是其中最动人的一层，而不是唯一或最早的一层。",
    "origin": "屈原的忠诚与悲剧在后世深入人心，司马迁的《史记》也为他立传；后人把一个早已存在的、与驱邪、水与龙有关的节日，与这位诗人的结局联系起来，逐渐成为官方和民间最通行的解释，成为教材和节日宣传里最常见的解释。",
    "instead": "可以说：「端午的起源有多种说法，屈原是最广为人知的一种；这个节日的驱邪、祭龙等习俗很可能比屈原更早。」纪念屈原本身并无不妥——只是不必把它说成唯一的来历。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Wikipedia —— Duanwu Festival（起源部分：屈原、伍子胥、曹娥与更早的节日说）",
        "url": "https://en.wikipedia.org/wiki/Duanwu_Festival"
      },
      {
        "label": "中文维基百科 —— 端午节（起源多元说；《夏小正》《风俗通》与屈原说的文献）",
        "url": "https://zh.wikipedia.org/wiki/端午节"
      },
      {
        "label": "清华大学 —— 闻一多《端午考》与「祭龙说」的介绍",
        "url": "https://www.tsinghua.edu.cn/info/1365/81394.htm"
      }
    ],
    "related": [
      "origin-hanshi-jie-zitui",
      "origin-nian-beast"
    ]
  },
  {
    "id": "origin-vena-amoris-ring-finger",
    "category": "origin",
    "belief": "婚戒戴在左手无名指，是因为这根手指有一条「爱之血管」直通心脏",
    "truth": "没有哪根手指有直通心脏的专属血管；这个解释是古代作家留下的说法，「vena amoris」这个拉丁词本身要到 1686 年才在英文文献里出现。",
    "detail": "古罗马作家马克罗比乌斯（约公元 400 年，《农神节》）记录了一位医生的说法：有一条神经从心脏出发，通到左手无名指的指端。他说的是神经而不是血管。到了 7 世纪，塞维利亚的伊西多尔在讲礼仪的著作里写道：人们开始把戒指戴在从拇指数起的第四指上，因为那里有一条血管通向心脏。12 世纪的《格拉蒂安教令集》和索尔兹伯里的约翰也有类似说法——可见这是一个反复被转抄的解剖学想象。\n\n「vena amoris」（爱之静脉）这个词，据英文维基整理，目前所知最早见于英国教会法学者亨利·斯温伯恩 1686 年出版的婚约专著，他引用的是未点名的古代典籍，并把来源归到埃及，多半指的是马克罗比乌斯。威廉·哈维后来对血液循环的研究，使这种「某根手指有专线通向心脏」的想法站不住脚。\n\n需要留余地的是：这个传说被用来解释戒指的位置，但为什么西方传统最终选了这根手指，并没有可靠的单一答案；现有史料只能证明「古人和中世纪作家这样解释过」，不能证明这就是习俗的真正起因。",
    "origin": "这一说法在古代晚期到中世纪的著作里反复出现，由神经变成血管，又在近现代的婚戒文化里被改名为「爱之静脉」，成为珠宝广告和婚礼文章里的常客。",
    "instead": "可以说：「古代和中世纪有人这样解释过戴戒指的位置，这是一个浪漫的传说，不是解剖学事实。」想戴在哪根手指都行，婚戒的意义在于两个人。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Vena amoris（马克罗比乌斯、伊西多尔、斯温伯恩 1686）",
        "url": "https://en.wikipedia.org/wiki/Vena_amoris"
      },
      {
        "label": "Word Histories —— origin of 'the ring finger' and of French 'l'annulaire'（马克罗比乌斯、伊西多尔、索尔兹伯里的约翰、《格拉蒂安教令集》）",
        "url": "https://wordhistories.net/2016/12/07/annulaire/"
      }
    ],
    "related": [
      "origin-valentine-lupercalia"
    ]
  },
  {
    "id": "origin-valentine-lupercalia",
    "category": "origin",
    "belief": "情人节源自古罗马牧神节，或是为了纪念为恋人秘密证婚而殉道的圣瓦伦丁",
    "truth": "圣瓦伦丁生平几乎无考，牧神节的联系缺乏证据；有记录可查的「瓦伦丁节与爱情」的联系，最早出自乔叟 14 世纪 80 年代前后的诗。",
    "detail": "二月十四日作为纪念名叫瓦伦丁的殉道者的日子，在 8 世纪的《格拉修圣礼书》里已有记载。但维基百科引用学者的话说，除了名字和葬在弗拉米尼亚大道、日期为 2 月 14 日之外，我们对瓦伦丁几乎一无所知；History.com 引用的研究者也说，早期殉道记载里「没有一个字」谈到浪漫。\n\n牧神节（Lupercalia，约 2 月 13—15 日）的说法也站不住：布鲁斯·福布斯等学者指出，把圣瓦伦丁节与牧神节的洁净仪式联系起来「没有证据」。学者 Jack Oruch 和 Henry Ansgar Kelly 的研究显示，这类推测大多出自 18 世纪古物学家（如 Alban Butler），后来被当成了事实。History.com 也说，早期记载并不支持牧神节有浪漫色彩的现代说法。\n\n目前能查到的第一次把「圣瓦伦丁节」与恋爱联系起来的，是乔叟的《百鸟会议》（约 1382 年），诗里说鸟儿在这一天挑选配偶。Kelly 还提出，乔叟指的可能是另一位瓦伦丁的纪念日（5 月 3 日），但 2 月 14 日更为人熟悉，才成了浪漫节日的日期——这一点学界仍有讨论。",
    "origin": "18 世纪的古物学者把圣瓦伦丁节与罗马牧神节拉到一起，此后这类说法在通俗读物里反复出现，近现代商业化的情人节又把它们当成现成的来历。",
    "instead": "可以说：「情人节与爱情的联系，目前最早见于 14 世纪的乔叟；牧神节和殉道恋爱故事都没有可靠的史料支持。」说「传说中」比说「事实上」更贴近证据。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Valentine's Day（圣瓦伦丁、乔叟《百鸟会议》、牧神节说的学术评价）",
        "url": "https://en.wikipedia.org/wiki/Valentine%27s_Day"
      },
      {
        "label": "History.com —— Livia Gershon, The Real St. Valentine and the medieval romance of the holiday",
        "url": "https://www.history.com/articles/real-st-valentine-medieval"
      }
    ],
    "related": [
      "origin-vena-amoris-ring-finger"
    ]
  },
  {
    "id": "origin-watt-kettle",
    "category": "origin",
    "belief": "瓦特看到水壶盖被蒸汽顶起来，于是发明了蒸汽机",
    "truth": "蒸汽机在瓦特之前就已有纽可门机；瓦特的贡献是 1765 年的分离冷凝器等改进，水壶灵感的故事来源不明，更像后人添上的。",
    "detail": "英文维基说得很明确：瓦特并没有发明蒸汽机，而是大幅提高了既有的纽可门蒸汽机的效率。1763 年他在修理一台纽可门机模型时发现，每一个循环里大约四分之三的蒸汽热量都耗在了重新加热汽缸上；1765 年 5 月他在格拉斯哥草地散步时想到了分离冷凝器，让汽缸保持高温，燃料效率最高可达纽可门机的约五倍。\n\n至于水壶的故事：维基说这个故事可能是瓦特的儿子为美化父亲而编的；Science Museum 的文章则提到，馆里确实收藏一件被称为瓦特「philosophising steam kettle」（用于思考的蒸汽壶）的物件，并转述了「瓦特的蒸汽计划来自观察烧水壶」这一说法。能说的只有：「看到壶盖跳动就发明了蒸汽机」找不到可靠的当时记录。",
    "origin": "19 世纪人们热衷于为大发明家配上一个顿悟的瞬间（与牛顿的苹果是同类故事）；水壶的故事至今流传，连博物馆也收藏了一件被称为「瓦特蒸汽壶」的物件。",
    "instead": "可以说：「瓦特没有发明蒸汽机，他把已有的纽可门机改进得高效实用，关键是分离冷凝器。」水壶故事可以当作后人的传说来讲，并注明出处不明。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— James Watt（水壶传说；纽可门机；分离冷凝器 1765）",
        "url": "https://en.wikipedia.org/wiki/James_Watt"
      },
      {
        "label": "Science Museum Group blog —— Remembering James Watt（「philosophising steam kettle」与水壶故事）",
        "url": "https://blog.sciencemuseum.org.uk/remembering-james-watt/"
      }
    ],
    "related": [
      "origin-edison-invented-lightbulb"
    ]
  },
  {
    "id": "origin-edison-invented-lightbulb",
    "category": "origin",
    "belief": "灯泡是爱迪生发明的",
    "truth": "爱迪生之前已有多人做出白炽灯，斯旺 1878—1879 年就演示了碳丝灯；爱迪生的贡献是让它耐用、实用并配上整套供电系统。",
    "detail": "Edison Papers 项目（罗格斯大学）的介绍写道，爱迪生 1878 年开始研究之前，实验者已摸索了约四十年，难点是让灯丝既发光又不熔化、不氧化、不耗电过多。更早的有：1802 年戴维用铂条通电发光，1840 年德拉鲁把铂丝封进真空管；英国的约瑟夫·斯旺 1878 年 12 月演示了碳棒灯，1879 年初重复演示。\n\n爱迪生做的是把它变成能用的产品：他判断灯需要高电阻以省下昂贵的铜导线；1879 年 3 月起把灯丝封进真空泡中；1879 年 10 月 21—22 日用碳化的棉线在真空里点亮了灯（维基记作持续约 13.5 小时），后来发现碳化竹丝可以亮 1200 小时以上；灯泡还被接成并联电路，使一盏灯熄灭不影响其他灯。\n\n专利上也不是一边倒：英国的两家公司后来合并成 Edison and Swan United Electric Company；在美国，专利局 1883 年曾以在先技术为由裁定爱迪生的专利无效，1889 年法官才对「高电阻碳丝」这一权利要求给予支持。另外有一个常见的先驱说法，海因里希·戈贝尔 1854 年的灯，据 2007 年的研究结论是虚构的。",
    "origin": "爱迪生善于把一项技术包装、量产并讲成故事，门洛帕克实验室和随后建成的电力系统让他成了「发明电灯的人」，教科书和媒体把一个团队、多国发明者接力的过程，缩成了一个人的名字。",
    "instead": "可以说：「爱迪生没有发明白炽灯，他和团队把它做成了耐用、可商用、能接入电网的产品。」同时可以提到斯旺——他们的英国公司后来合并。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Thomas A. Edison Papers (Rutgers) —— Electric Lamp（此前四十年的实验者；高电阻、真空、碳化棉线 1879 年 10 月、并联）",
        "url": "https://edison.rutgers.edu/life-of-edison/inventions?catid=91&id=531%3Aelectric-lamp&view=article"
      },
      {
        "label": "Wikipedia —— Incandescent light bulb（戴维、德拉鲁、斯旺、戈贝尔、专利之争）",
        "url": "https://en.wikipedia.org/wiki/Incandescent_light_bulb"
      }
    ],
    "related": [
      "origin-watt-kettle",
      "origin-newton-apple-head"
    ]
  },
  {
    "id": "origin-archimedes-eureka-bath",
    "category": "origin",
    "belief": "阿基米德在澡盆里发现浮力原理，光着身子冲出去大喊「尤里卡」",
    "truth": "这个故事最早见于阿基米德身后约两个世纪的维特鲁威，不见于他自己的著作；故事里的测量方法是否可行，学界一直有争论。",
    "detail": "维特鲁威在《建筑十书》第九卷序言里讲了这个故事：叙拉古的国王希罗委托金匠做一顶金冠，怀疑金匠掺了银，让阿基米德查验；阿基米德入浴时看到水溢出，悟到办法，光着身子跑回家，一遍遍喊着希腊语「εὑρηκα」（我找到了）。英文维基指出，这则轶事并不出现在阿基米德任何一部留存下来的数学著作里，讲述者维特鲁威比他晚了大约两个世纪。\n\n伽利略博物馆的展览介绍说，维特鲁威记述的方法「自古以来就引发激烈的学术争论」。维基百科引述的批评之一是：金冠若只掺了少量银，排水的差别很小，当时的测量手段很难分辨。另一份古代材料（匿名的《称重之诗》，约 5 世纪）描述的是用天平把物体浸入水里比较，这种做法更接近阿基米德在《论浮体》里讲的原理。\n\n因此比较稳妥的看法是：浮力原理确实属于阿基米德，但「澡盆顿悟、大喊尤里卡」的具体场景是后来的传说，真假和细节无法从当时的记录里证实。",
    "origin": "这则故事经维特鲁威和后来的普鲁塔克等人转述，成了「灵光一现」的经典范例；到近现代，它被写进教科书和科普读物，细节日益统一。",
    "instead": "可以说：「阿基米德的浮力原理有他自己的著作为证；澡盆与金冠的故事出自两个世纪后的维特鲁威，更像一个流传的传说。」",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Vitruvius, De Architectura, Book IX 序言（Penelope / University of Chicago 的 Thayer 版）",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/9*.html"
      },
      {
        "label": "Wikipedia —— Archimedes（金冠故事的来源与不见于其著作；《论浮体》；《称重之诗》）",
        "url": "https://en.wikipedia.org/wiki/Archimedes"
      },
      {
        "label": "Museo Galileo —— Vitruvius and Archimedes（维特鲁威记述方法的学术争论）",
        "url": "https://exhibits.museogalileo.it/archimedes/section/VitruviusArchimedes.html"
      },
      {
        "label": "Wikipedia —— Eureka (word)（金冠排水差异难以测量的批评；维特鲁威与普鲁塔克的转述）",
        "url": "https://en.wikipedia.org/wiki/Eureka_(word)"
      }
    ],
    "related": [
      "origin-newton-apple-head"
    ]
  },
  {
    "id": "origin-nian-beast",
    "category": "origin",
    "belief": "春节放鞭炮、贴红对联，是因为古时候有凶猛的「年兽」，人们用红色和响声把它吓跑",
    "truth": "「年兽」故事在古籍里查不到；目前能查到的最早文字记录出现在 20 世纪 30 年代，通行版本要到 1980 年的报纸文章才定型。",
    "detail": "民俗研究者祝淳翔的考察（澎湃新闻刊载）梳理了目前可见的文字线索：1933 年 1 月，孙玉声（海上漱石生）在《金刚钻》报上的《沪壖话旧录》里，提到一个与紫微星年画有关、「似狗非狗」被锁在石柱上的怪物；1939 年 12 月 31 日《申报》刊出署名「申」的《过年的传说》；1980 年 2 月 16 日《人民日报》刊出赵慈风、康新民的《过年的传说和风俗》，确立了今天人人熟悉的版本——年兽怕响声、怕红色、怕火。\n\n中国作家网转述的研究也说，年兽故事最早大约只能追溯到 20 世纪 30 年代，此前长期只在民间口头流传，没有权威的文字记录，所以各地版本不一；是 80 年代以后通过报刊和通俗读物，才逐渐统一并流行起来。\n\n要留余地的是：「查不到古籍记载」不等于「古时候绝对没有人这样讲过」，口头传说本来就难留痕迹。研究者的推测是，它可能由紫微星年画里的神兽，加上「年关」（年底逼债）的说法演变而来。可以确定的是，把它说成「几千年前就有」的古老起源，目前没有文字证据。",
    "origin": "这个故事经 20 世纪的报刊、连环画和后来的动画反复讲述，逐渐成为解释春节习俗（放鞭炮、贴红、守岁）的「标准答案」。",
    "instead": "可以说：「年兽是一个流传很广的故事，但目前最早的文字记录只到 20 世纪 30 年代。」讲给孩子听时当故事讲就好。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "澎湃新闻 —— 祝淳翔对「年兽」传说文献来源的考察（《金刚钻》1933、《申报》1939、《人民日报》1980）",
        "url": "https://www.thepaper.cn/newsDetail_forward_2778438"
      },
      {
        "label": "中国作家网 —— 关于年兽传说来源与最早记载的文章（2025）",
        "url": "https://www.chinawriter.com.cn/n1/2025/0209/c442005-40415244.html"
      }
    ],
    "related": [
      "origin-dragon-boat-qu-yuan"
    ]
  },
  {
    "id": "origin-posh-port-out-starboard-home",
    "category": "origin",
    "belief": "「posh」（高档）是「Port Out, Starboard Home」的缩写，指富人坐船去印度时订的阴凉舱位",
    "truth": "没有任何带 POSH 字样的船票或船公司记录被找到，这个解释到 1932 年才出现，而这个词早已在英语里存在。",
    "detail": "这个故事说，英国与印度之间的邮轮上，富人为了避开太阳，去程订左舷（port）、回程订右舷（starboard），船票上因此盖着 POSH。词源网站 World Wide Words 的作者概括得很干脆：这是个很棒的故事，但从来没有找到过盖着 posh 的船票，公司记录里也没有这个说法。他还指出，这个解释直到 1932 年才出现，而这个词那时已在英语里存在多年。\n\nWordOrigins 的看法是：posh 有两个相关的意思。一是钱——来自罗姆语（Angloromani 的 posh，意为「一半」，指半便士），1830 年的法庭记录里已有用作「钱」的例子；二是「时髦、讲究」，可能与乌尔都语 safed-pōš（「穿白衣的人」，指体面人）有关，1914 年已有军队俚语里指好衣服的记载。更早，1801 年的一出戏里 Posh 还只是个人名。维基百科的「常见错误词源」条目也说：posh 大概源自 19 世纪指花花公子的俚语，最初是地下世界里指钱的词。\n\n同类的「缩写词源」还有两个：golf 并不是「Gentlemen Only, Ladies Forbidden」——这个词在中古苏格兰语里就已出现；tip 也不是「To Insure Promptness」——该词 17 世纪就有，而英语里首字母缩略词要到 20 世纪中叶才流行起来。上面这些词的真正来源，各家说法并不完全一致，只能说「不是缩写」是有证据的。",
    "origin": "这类「每个字母代表一个词」的故事听起来聪明、画面感强，又不涉及任何人，因此很容易在旅游书和闲谈中代代相传；英语里首字母缩略词本身要到 20 世纪才多起来，把它套到更早的词上，就是事后的「倒推」。",
    "instead": "可以说：「posh 的来源不确定，比较有依据的说法是它从指钱和讲究衣着的俚语演变而来；『Port Out, Starboard Home』没有任何文献支持。」遇到「X 其实是某某几个词的缩写」时，先问最早什么时候出现、有没有实物。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "WordOrigins.org —— Posh（无 POSH 船票、1932 年才出现的说法、罗姆语与乌尔都语来源）",
        "url": "https://www.wordorigins.org/big-list-entries/posh"
      },
      {
        "label": "Wikipedia —— List of common false etymologies of English words（posh、golf、tip）",
        "url": "https://en.wikipedia.org/wiki/List_of_common_false_etymologies_of_English_words"
      }
    ],
    "related": [
      "origin-sos-save-our-souls"
    ]
  },
  {
    "id": "origin-cocktail-word-legends",
    "category": "origin",
    "belief": "「鸡尾酒」这个词来自独立战争时酒馆老板娘贝特西·弗拉纳根用鸡尾羽毛装饰酒杯（或法语蛋杯 coquetier）",
    "truth": "老板娘贝特西是小说里的虚构人物，蛋杯说在时间上对不上；这个词到底从哪来仍无定论，较有依据的猜测与「竖着尾巴的马」有关。",
    "detail": "「cocktail」最早的印刷记录是 1798 年伦敦《晨邮报》，1803 年又见于美国的一份农业报纸；1806 年 5 月 13 日，《平衡与哥伦比亚储藏库》杂志的编辑回答读者提问，给出了已知最早的定义：一种由烈酒、糖、水和苦精调成的「刺激性的酒」。\n\n贝特西·弗拉纳根的故事（约 1779 年的弗吉尼亚酒馆，用羽毛搅酒）：据 VinePair 引用历史学家威廉·格莱姆斯的考证，她其实是詹姆斯·菲尼莫尔·库珀小说《间谍》里的人物。蛋杯说（法语 coquetier，据说是佩肖用蛋杯调酒、被顾客读成 cocktail）：佩肖的药房 1834 年才开，而这个词在 1806 年已有定义。\n\n较有依据的说法见于 Difford's Guide 和 VinePair 的综述：牛津英语词典的思路是，cocktail 原指被截短尾巴、尾巴向上翘的马，通常是杂种马，「混合」的意思后来转到掺了东西的饮料上；调酒史学者大卫·翁德里奇则认为可能来自英国赛马圈的说法，指用土办法给疲马「提神」。需要强调的是，这仍是猜测，两篇综述都说真正的来源没有定论；有的传说（如墨西哥 cola de gallo）只有 1936 年的一条出处。",
    "origin": "贝特西的故事源自库珀的小说《间谍》，却被后来的传说当成历史事实反复引用；蛋杯说则是在「cocktail」已经流行很久之后才被编出来的解释。",
    "instead": "可以说：「鸡尾酒一词至少可追溯到 1798 年，来源没有定论；常听到的贝特西和蛋杯故事都有明显漏洞。」",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Difford's Guide —— Origins of the word cocktail（1798、1803、1806；牛津英语词典的马尾说；各种说法的评估）",
        "url": "https://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail"
      },
      {
        "label": "VinePair —— The term \"cocktail\" and its disputed origins（贝特西·弗拉纳根为小说人物；佩肖 1834 年；翁德里奇的看法）",
        "url": "https://vinepair.com/articles/term-cocktail-disputed-origins/"
      },
      {
        "label": "Wikipedia —— Cocktail（词源：争议；「cock-tail」与「刺激」的早期用例）",
        "url": "https://en.wikipedia.org/wiki/Cocktail"
      }
    ],
    "related": [
      "origin-toast-clink-poison"
    ]
  },
  {
    "id": "origin-sandwich-gambling-earl",
    "category": "origin",
    "belief": "三明治是桑威奇伯爵为了赌牌时不离开牌桌而发明的",
    "truth": "「赌桌」这个说法只来自一位法国游记作家的一则传闻，传记作者认为它没有证据；夹肉面包本身并非他首创，不过这种食物的名字很可能确实来自他。",
    "detail": "常见的版本说，第四代桑威奇伯爵约翰·蒙塔古赌博一整天，只吃夹在烤面包片中间的牛肉，后来别人也要「和桑威奇一样的」。这个说法的出处是法国作家格罗斯利（Pierre-Jean Grosley）关于 1765 年在伦敦见闻的游记，18 世纪 70 年代出版；他写的是一位大臣赌了 24 小时，并未点名。\n\n海军史学家罗杰（N. A. M. Rodger）在伯爵的传记里评论说，这则闲话没有旁证，似乎也没什么依据，尤其是它说的 1765 年，桑威奇正是内阁大臣、公务繁忙；罗杰认为更可能是他在办公桌前为了边工作边吃饭而用上了这种吃法。Word Histories 指出，「sandwich」一词最早见于吉本 1762 年的日记，也没有提到伯爵；但这个词几乎可以肯定是以他命名的，没有别的可信解释。\n\nHistory.com 的文章也强调，伯爵并不是想出这个主意的第一人；类似「面包夹馅」的食物在许多地方存在了很久。所以较稳妥的说法是：他的名字留在了这种食物上，而具体是怎么来的，现有史料不足以确定。",
    "origin": "格罗斯利的游记只写了一位未点名的大臣赌了 24 小时；后来的转述把它安到桑威奇伯爵头上，赌博、24 小时、「和桑威奇一样」逐渐成了固定情节，也成了这位本来在海军和政治上更为人知的伯爵最出名的事。",
    "instead": "可以说：「三明治以桑威奇伯爵命名，但他并没有发明夹肉面包；赌桌的故事来自一则 18 世纪的传闻，他的传记作者并不相信。」",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Word Histories —— history of the word 'sandwich'（吉本 1762、格罗斯利《伦敦》、罗杰的评论）",
        "url": "https://wordhistories.net/2017/03/23/sandwich/"
      },
      {
        "label": "History.com —— Who Invented the Sandwich?（伯爵并非第一人；格罗斯利的轶事可能是编的）",
        "url": "https://www.history.com/.amp/news/sandwich-inventor-john-montagu-earl-of-sandwich"
      },
      {
        "label": "Wikipedia —— John Montagu, 4th Earl of Sandwich（格罗斯利的记述；罗杰的办公桌说）",
        "url": "https://en.wikipedia.org/wiki/John_Montagu,_4th_Earl_of_Sandwich"
      }
    ],
    "related": [
      "origin-thomas-crapper-flush-toilet"
    ]
  },
  {
    "id": "origin-toast-clink-poison",
    "category": "origin",
    "belief": "干杯时碰杯，是因为古人要让酒溅到对方杯里，防止被下毒",
    "truth": "没有证据支持这个说法；碰杯的习俗只有约三百年历史，比祝酒晚得多，祝酒本身可以追溯到古代的祭酒仪式。",
    "detail": "英文维基说，这个故事（碰杯会让酒溅进对方杯里）「没有真正的证据」；Mental Floss 的文章则指出，人们碰杯的历史不过约 300 年，而祝酒的习俗早就存在，所以「防毒」不太可能是起因。同一篇文章也说，「碰杯是为了用响声驱赶恶灵」之类的解释同样没有可靠证据。\n\n比较有依据的解释有两条：一是祝酒本身可能是古代祭酒仪式的世俗残余——维基百科引用《酒与文化国际手册》，认为向神灵献酒的神圣仪式是它的祖先；二是 toast 这个词在 17 世纪与「往酒里放调味的烤面包」有关，因为人们把一位女士的名字比作给酒添味的作料。至于碰杯，Mental Floss 引用的看法是：大家从共用一只「爱之杯」转向各人用自己的杯子后，把杯子碰在一起，是在象征性地重新把酒合在一起，表示亲近。这是一个解释，不是定论。",
    "origin": "「防止下毒」这个解释听起来合情合理，又有一点宫廷阴谋的戏剧性，因此成为酒席上最常被讲的谈资；它反映的是后人替习俗找理由的倾向，而不是文献里有记载的起因。",
    "instead": "可以说：「碰杯的起源没有定论；『防下毒』这个说法没有证据，而且碰杯的出现比祝酒晚得多。」",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— Toast (honor)（碰杯防毒说「没有真正的证据」；祭酒仪式说；toast 一词与烤面包）",
        "url": "https://en.wikipedia.org/wiki/Toast_(honor)"
      },
      {
        "label": "Mental Floss —— Why do we toast and clink glasses?（碰杯约 300 年；防毒与驱邪说无证据）",
        "url": "https://www.mentalfloss.com/culture/why-do-we-toast-celebrate"
      }
    ],
    "related": [
      "origin-cocktail-word-legends"
    ]
  },
  {
    "id": "origin-hanshi-jie-zitui",
    "category": "origin",
    "belief": "寒食节禁火吃冷食，是为了纪念被晋文公放火烧山逼出来、最终抱树而死的介子推",
    "truth": "介子推「被烧死」的故事在早期史料里并没有，最早的寒食纪念记载出现在他身后约六百年；禁火习俗是否另有更古老的来源，学界有不同看法。",
    "detail": "英文维基整理的材料显示：最早的寒食节记载见于桓谭《新论》（约公元 1 世纪），说太原郡的人们在隆冬前后五天不生火，以纪念介子推——距离他生活的春秋时期已有约六百年。更早的《左传》里，介子推是在自己觉得未被赏识后主动归隐，并没有被火烧死的情节。东汉时，周举曾批评当地因禁火而伤人性命的做法，可见这一习俗当时已经相当严格。\n\n另一些学者主张，寒食的根子是更古老的「改火」习俗：学者 Du Gongzhan 把它联系到《周礼》里仲春用木铎令国中禁火的规定；中国新闻网等介绍也提到，早春干燥易起火，古人要熄旧火、钻木取新火，其间吃冷食。他们认为介子推的传说是后来叠加上去的。也有学者（据英文维基）认为这些替代理论「不太可能成立」，因为早期史料一致把寒食与介子推联系，且这些理论依赖的春季时间并不是寒食最初的季节（最初在隆冬）。\n\n因此这是一个「学界有分歧」的题目：可以确定的是烧山的情节比较晚；至于禁火习俗是先有、后来才附会到介子推身上，还是一开始就与他相关，目前没有定论。",
    "origin": "介子推从春秋时期一位自觉不受重视而隐居的人，在后世的叙述里逐渐成了割股奉君、不言禄、被火烧死的忠义典范；清明与寒食在时间上相近后又合并，这个故事就跟着进入了清明的由来。",
    "instead": "可以说：「寒食节的由来有两种主要解释：纪念介子推，或来自更古老的禁火改火习俗；『烧山逼出』的情节在早期史料里并没有。」",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Wikipedia —— Cold Food Festival（桓谭《新论》；《左传》中的介子推；周举；Du Gongzhan、de Groot、Frazer 的替代理论）",
        "url": "https://en.wikipedia.org/wiki/Hanshi_Festival"
      },
      {
        "label": "中国新闻网 —— 寒食节的两种起源说法（介子推与古老的改火习俗）",
        "url": "https://www.chinanews.com.cn/life/2022/04-02/9718038.shtml"
      },
      {
        "label": "The World of Chinese —— China's ancient Cold Food Festival（介子推传说的通行版本）",
        "url": "https://www.theworldofchinese.com/2018/04/chinas-ancient-cold-food-festival-is-not-too-hot/"
      }
    ],
    "related": [
      "origin-dragon-boat-qu-yuan"
    ]
  },
  {
    "id": "origin-thomas-crapper-flush-toilet",
    "category": "origin",
    "belief": "抽水马桶是托马斯·克拉珀发明的，英语里的「crap」（粪便、废话）就来自他的名字",
    "truth": "克拉珀没有发明冲水马桶，「crap」这个词比他出生还早；他确有真实的发明，如浮球阀和 U 形弯管。",
    "detail": "英文维基说，克拉珀持有九项专利，其中三项与抽水马桶的改进有关（如浮球阀），但没有一项是冲水马桶本身；他的广告还曾暗示自己发明了虹吸冲水，其中一则广告里的专利号其实属于 1898 年的阿尔伯特·吉布林。他确实改良了存水弯（1880 年的 U 形弯），在国王路开了世界上第一间浴室展厅，并多次获得皇家供货认证。\n\n「crap」的故事（第一次世界大战中美国士兵看到抽水箱上的名字，才说「去 crapper」）也站不住：该词在他之前很久就有。WordOrigins 的条目显示，在 1425 年之前抄写的一份手稿里，crappys 就指磨坊里的谷壳，更早的盎格鲁—诺曼文献里还有 chrape、crappe 等形式，最初指的是碎屑、废料；用来指排泄物则见于 19 世纪（牛津英语词典称最早把它用于排泄物是 1846 年，那时克拉珀才出生约十年）。词的真正来源仍有不确定之处，可能与法语、荷兰语有关。\n\nWordOrigins 的看法是：他的名字（Crapper）与职业太贴切，可能帮这个词流行起来，但不是它的来源。",
    "origin": "姓氏与职业的巧合，加上他确有真实的卫生设备事业，使「克拉珀发明了马桶」成了流传很广的谈资，并常和「crap」一词的来源合在一起讲。",
    "instead": "可以说：「克拉珀是真实的卫生设备商，改进了马桶的部件，但没有发明冲水马桶；crap 这个词在他之前就有。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— Thomas Crapper（九项专利、无冲水马桶专利、U 形弯、广告误导；crap 一词早于他）",
        "url": "https://en.wikipedia.org/wiki/Thomas_Crapper"
      },
      {
        "label": "WordOrigins.org —— Crap（1425 年前手稿；盎格鲁—诺曼与荷兰语来源；19 世纪的排泄物用法）",
        "url": "https://www.wordorigins.org/big-list-entries/crap"
      }
    ],
    "related": [
      "origin-sandwich-gambling-earl"
    ]
  },
  {
    "id": "world-einstein-compound-interest",
    "category": "quote",
    "belief": "「复利是世界第八大奇迹。」——爱因斯坦",
    "truth": "目前查不到爱因斯坦说过这句话；能查到的最早版本，是 1925 年美国一家储蓄贷款公司的广告词。",
    "detail": "Quote Investigator 追查到的最早近似句，出现在 1925 年俄亥俄州《克利夫兰老实人报》（Cleveland Plain Dealer）上 Equity Savings & Loan 公司的广告里，句子是「世界第八大奇迹——就是复利」，没有署名。此后 1929 年的另一则银行广告、1965 年《华尔街日报》上的广告（归给罗斯柴尔德男爵）、1981 年一份报纸（归给洛克菲勒）都出现过类似说法。\n\n把它归到爱因斯坦头上的最早记录是 1988 年的一份报纸。普林斯顿大学出版社的《The Ultimate Quotable Einstein》把它放在「大概不是爱因斯坦所说」（Probably Not By Einstein）一节。Quote Investigator 的判断是：没有实质证据表明爱因斯坦、罗斯柴尔德或洛克菲勒用过这句话，它更像是某位不知名的广告文案的作品。\n\n需要说明的是：这只是「查无出处」，不等于证明爱因斯坦一辈子没讲过。但在目前公开的记录里，找不到他说这话的任何文献。",
    "origin": "金融广告需要权威背书，于是一句无名文案被一次次改署成罗斯柴尔德、洛克菲勒，最后落到名气最大的爱因斯坦身上（有记录的最早爱因斯坦署名在 1988 年），在理财文章里被反复转载。",
    "instead": "想引用就写「据传爱因斯坦所说，但查无出处；最早见于 1925 年的一则储蓄广告」。如果只是想说明复利的威力，直接讲复利公式和具体数字，比借名人的嘴更有说服力。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2019 —— The Eighth Wonder of the World Is Compound Interest",
        "url": "https://quoteinvestigator.com/2019/09/09/interest/"
      }
    ],
    "related": [
      "world-einstein-insanity-definition"
    ]
  },
  {
    "id": "world-einstein-insanity-definition",
    "category": "quote",
    "belief": "「疯狂，就是重复做同样的事，却期待不同的结果。」——爱因斯坦",
    "truth": "没有证据表明爱因斯坦说过；能查到的最早版本出现在 1981 年的戒瘾互助会语境里。",
    "detail": "Quote Investigator 找到的最早近似记录有两条，都在 1981 年：10 月，田纳西州诺克斯维尔一份报纸转述一位 Al-Anon（家属互助会）参加者说「疯狂就是一遍遍做同样的事，期待不同的结果」；11 月，匿名戒毒会（Narcotics Anonymous）的一本小册子里有「疯狂是重复同样的错误，却期待不同的结果」。1983 年，Rita Mae Brown 的小说《Sudden Death》里也让一个角色说了这句话。\n\n把它归给爱因斯坦的说法大约在 1990 年前后才开始出现在报纸上，那时他已去世三十多年。普林斯顿版《The Ultimate Quotable Einstein》把它放在「被误署为爱因斯坦」（Misattributed）一节。\n\n互助会的传统是匿名，所以谁最先说出这句话无从考证；能确定的只是它在 1981 年已在戒瘾互助圈子里流传，早于任何爱因斯坦署名。",
    "origin": "这句话很可能先在十二步戒瘾互助圈里口耳相传，后来进入畅销书和励志文章；大约 1990 年起被配上爱因斯坦的名字，因为「聪明人说的」更有分量。",
    "instead": "可以写「出自戒瘾互助圈的流行说法（1981 年已有记录）」，或者干脆不署名。顺带一提，它也不是严格意义上的临床定义：很多时候重复尝试正是科学和学习的方式。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2017 —— Insanity Is Doing the Same Thing Over and Over Again and Expecting Different Results",
        "url": "https://quoteinvestigator.com/2017/03/23/same/"
      }
    ],
    "related": [
      "world-einstein-compound-interest",
      "world-einstein-simple-as-possible",
      "quote-wilde-be-yourself-everyone-else-taken"
    ]
  },
  {
    "id": "world-einstein-bees",
    "category": "quote",
    "belief": "「如果蜜蜂从地球上消失，人类只能再活四年。」——爱因斯坦",
    "truth": "找不到爱因斯坦说过这话的任何文献；最早的爱因斯坦署名出现在他去世十年后的 1965 年法国刊物上。",
    "detail": "Quote Investigator 梳理的时间线是：1941 年，加拿大的《Canadian Bee Journal》上有人写下「把蜜蜂从地球上拿走，至少十万种植物就活不下去」，这里还没有「四年」，也没有说是爱因斯坦。1965 年 5 月，法国刊物《La Vie des Bêtes et l'Ami des Bêtes》才第一次把「人类四年内消失」的计算说成是爱因斯坦的；6 月另一本蜂业刊物转载。1994 年 1 月，苏格兰《The Scotsman》报道法国养蜂人全国联盟的一份传单，用的就是爱因斯坦的署名。\n\n《The Ultimate Quotable Einstein》的编者把它放在「大概不是爱因斯坦所说」一节。另外，一些网页说这句话出自梅特林克（Maeterlinck）1901 年的《蜜蜂的生活》，但 Quote Investigator 并没有把「四年」归给他，他只是写过很多植物依赖蜜蜂。\n\n还要补一句：蜜蜂等传粉昆虫确实对许多作物很重要，但「四年灭绝」这个具体数字并无科学推算支撑。这条只说署名，不否定保护传粉昆虫的意义。",
    "origin": "养蜂界和环保团体需要一句有力的话，爱因斯坦的名字让它显得有科学背书。1960 年代起在法国的蜂业刊物里出现，1990 年代被养蜂人联盟的传单带向英语世界。",
    "instead": "可以说「据传爱因斯坦所说，最早见于 1965 年的法国蜂业刊物，无文献佐证」。想讲传粉的重要性，直接引用粮农组织或研究文献里关于传粉依赖作物的数据。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2013 —— If the Bee Disappeared Off the Face of the Earth, Man Would Only Have Four Years Left To Live",
        "url": "https://quoteinvestigator.com/2013/08/27/einstein-bees/"
      }
    ],
    "related": [
      "world-einstein-fish-climb-tree"
    ]
  },
  {
    "id": "world-voltaire-defend-to-death",
    "category": "quote",
    "belief": "「我不同意你的观点，但我誓死捍卫你说话的权利。」——伏尔泰",
    "truth": "这句话是英国作家 Evelyn Beatrice Hall 在 1906 年写的，她本人后来承认这是自己的措辞，不是伏尔泰的原话。",
    "detail": "1906 年，Evelyn Beatrice Hall 用笔名 S. G. Tallentyre 出版了《The Friends of Voltaire》。书里讲到爱尔维修（Helvétius）的《论精神》在 1758 年被焚，她写下这句话，用来概括伏尔泰的态度，却把它放进了引号。伏尔泰的著作和书信里并没有找到这句话，也没有找到同样意思的原文。\n\n1939 年，Hall 写信给学者 Burdette Kinne，信中说这句话是她自己的表述，不该放进引号，并为误导对方道歉。\n\n所以准确的说法是：这是对伏尔泰立场的一种概括，思想上与他主张的宽容和言论自由相通，但措辞是 Hall 的。",
    "origin": "一个作者给历史人物的态度写了一句精炼的转述，因为太好用，被引号一包，一代代人当成原话抄下去，署名自然落到了伏尔泰头上。",
    "instead": "最诚实的引法是：「Evelyn Beatrice Hall 对伏尔泰态度的概括（1906）」。也可以写「常被归于伏尔泰，实为 Hall 的措辞」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator, 2015 —— I Disapprove of What You Say, But I Will Defend to the Death Your Right to Say It",
        "url": "https://quoteinvestigator.com/2015/06/01/defend-say/"
      }
    ],
    "related": [
      "world-burke-evil-triumph"
    ]
  },
  {
    "id": "world-marie-antoinette-brioche",
    "category": "quote",
    "belief": "「何不食肉糜？（让他们吃蛋糕吧。）」——玛丽·安托瓦内特",
    "truth": "没有证据表明她说过。卢梭在 1760 年代写过一位「大公主」说类似的话，而且早于她的时代；把话安到她头上，是她死后约五十年的事。",
    "detail": "卢梭的《忏悔录》前六卷写于 1765 年，1782 年出版。书里回忆，一位不具名的「大公主」听说农民没有面包，便说「那就让他们吃布里欧修吧」（Qu'ils mangent de la brioche）。他从未说明这位公主是谁，甚至可能是他杜撰的轶事。当时玛丽·安托瓦内特还是远在奥地利的孩子。\n\n据维基百科对这一条的梳理，把这句话和她联系起来的最早记录是 Alphonse Karr 在 1843 年的文字，距她被处死已约五十年；大革命期间反对王室的人也没有拿这句话攻击过她。另据芙雷泽（Antonia Fraser）的传记所述，路易十八的家人则认为这个故事更老，是路易十四之妻玛丽-泰蕾兹的故事。\n\n中文里常见的对应说法是「何不食肉糜」，出自《晋书》，说的是晋惠帝（259–307）听说百姓饿死，反问为什么不吃肉粥。这是另一个朝代、另一位当事人的传闻，两个故事讲的是同一类「不知民间疾苦」的老套。",
    "origin": "「权贵不知民间疾苦」是各国都流传的老故事，每个社会都把它安在最容易被讨厌的统治者身上。法国人在 19 世纪中叶把它固定在了安托瓦内特身上。",
    "instead": "可以说「相传她说过，但无同时代证据；卢梭《忏悔录》里有一位不具名公主的类似轶事」。想用来说明脱离民众，用「何不食肉糜」的晋惠帝或直接用史实更稳妥。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— Let them eat cake（卢梭《忏悔录》、1843 年 Karr、晋惠帝条目）",
        "url": "https://en.wikipedia.org/wiki/Let_them_eat_cake"
      },
      {
        "label": "Professor Buzzkill —— Quote or No Quote: \"Let Them Eat Cake\", 2019",
        "url": "https://professorbuzzkill.com/2019/07/09/quote-or-no-quote-let-them-eat-cake/"
      }
    ],
    "related": [
      "world-goebbels-repeat-lie"
    ]
  },
  {
    "id": "world-burke-evil-triumph",
    "category": "quote",
    "belief": "「恶要得胜，只需要好人什么都不做。」——埃德蒙·伯克",
    "truth": "伯克的著作里查不到这句话；最早的近似句出现在 1916 年的一场演讲里。",
    "detail": "Quote Investigator 的追查显示：伯克在 1770 年的《对当前不满情绪之根源的思考》里写过相近的意思——「恶人结盟时，善人必须联合，否则他们将一个个倒下，成为一场不值一提的斗争里无人怜惜的牺牲品」，但并非流行的这句话。约翰·斯图亚特·密尔 1867 年在圣安德鲁斯大学的演讲里写过「坏人要达到目的，只需好人袖手旁观」，措辞更接近。\n\n与流行说法最像的最早记录，是 1916 年 10 月 Charles F. Aked 牧师谈禁酒时说的：「据说，恶人要达到目的，只需好人什么都不做。」1920 年，Sir R. Murray Hyslop 最早把这个现代说法归给伯克；1961 年肯尼迪在加拿大议会演讲时也说是伯克所说。\n\nQuote Investigator 的结论很克制：记录不完整，不能强断是谁造的句，Aked 也许是在伯克或密尔的基础上改写的。",
    "origin": "类似的思想在伯克和密尔笔下都有，一句更精炼的版本在 20 世纪初成形，因为伯克名气大，又是保守主义思想的象征，署名就落在他身上；1961 年肯尼迪引用后更广为人知。",
    "instead": "可以写「常被归于伯克，实为后人的概括；最早近似句见于 1916 年 Aked 的演讲」。想引伯克本人，用他 1770 年那句。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2010 —— The Only Thing Necessary for the Triumph of Evil is that Good Men Do Nothing",
        "url": "https://quoteinvestigator.com/2010/12/04/good-men-do/"
      }
    ],
    "related": [
      "world-churchill-liberal-at-twenty",
      "world-voltaire-defend-to-death"
    ]
  },
  {
    "id": "world-well-behaved-women",
    "category": "quote",
    "belief": "「循规蹈矩的女人很少创造历史。」——玛丽莲·梦露",
    "truth": "这是历史学家劳雷尔·撒切尔·乌尔里克 1976 年在一篇学术论文里写的话，和梦露无关。",
    "detail": "Quote Investigator 找到的最早出处，是 Laurel Thatcher Ulrich 1976 年发表在《American Quarterly》第 28 卷第 1 期（1976 年春）的论文「Vertuous Women Found: New England Ministerial Literature, 1668-1735」，原句是「Well-behaved women seldom make history」（「seldom」，不是后来流传的「rarely」或「never」）。论文讲的是殖民地时期新英格兰牧师悼文中的「贤淑女性」，这句话原本是一个学术判断：被悼文称赞的好女人通常不会留下历史记录。\n\n后来这句话被改写成「rarely」，并被贴上了梦露、埃莉诺·罗斯福、格洛丽亚·斯泰纳姆等许多名字。Quote Investigator 找到的把它归给梦露的最早记录，是 2002 年 Hazel Dixon-Cooper 的书《Born on a Rotten Day》。\n\n乌尔里克后来成为普利策奖得主、哈佛教授。她曾说，话一写出来就不再完全属于作者，别人有权按自己的方式去理解。",
    "origin": "一句学术论文里的短句，脱离上下文后成了励志标语，在 T 恤、海报上流行；因为谁说的不重要，它就被配上了最有名的女性的名字。",
    "instead": "引用时写「Laurel Thatcher Ulrich，1976」。也别忘了原句的语境：它讲的是历史记录会遗漏谁，而不是在鼓励人破坏规矩。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator, 2012 —— Well-Behaved Women Seldom Make History",
        "url": "https://quoteinvestigator.com/2012/11/03/well-behaved-women/"
      }
    ],
    "related": [
      "world-aristotle-we-are-what-we-repeatedly-do"
    ]
  },
  {
    "id": "world-aristotle-we-are-what-we-repeatedly-do",
    "category": "quote",
    "belief": "「我们是由自己反复做的事塑造的，因此卓越不是一种行为，而是一种习惯。」——亚里士多德",
    "truth": "这是威尔·杜兰特 1926 年在《哲学的故事》里对亚里士多德思想的概括，不是亚里士多德的原话。",
    "detail": "杜兰特在《The Story of Philosophy》（1926）讲亚里士多德的伦理学时写道：卓越是通过训练和习惯养成的，我们不是因为有德行才做正确的事，而是因为做了正确的事才有德行；「we are what we repeatedly do」，所以「卓越不是一种行为，而是一种习惯」。这是杜兰特对亚里士多德德性观的概括，措辞出自杜兰特，不是亚里士多德的原话。\n\n亚里士多德本人在《尼各马可伦理学》第二卷确实主张：德性（卓越）来自习惯和习俗。所以这句话在精神上是亚里士多德式的，只是措辞不是他的。",
    "origin": "杜兰特是畅销的哲学普及作家，他的概括比译文更好记；传播中「杜兰特总结亚里士多德」逐渐被简化成「亚里士多德说」。",
    "instead": "可以写「威尔·杜兰特对亚里士多德伦理学的概括（《哲学的故事》，1926）」。想引亚里士多德，直接引《尼各马可伦理学》第二卷关于德性来自习惯的段落。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Wikipedia —— The Story of Philosophy（该句的出处说明）",
        "url": "https://en.wikipedia.org/wiki/The_Story_of_Philosophy"
      },
      {
        "label": "Wikiquote —— Will Durant（《The Story of Philosophy》相关段落）",
        "url": "https://en.wikiquote.org/wiki/Will_Durant"
      }
    ],
    "related": [
      "world-well-behaved-women",
      "world-socrates-know-nothing"
    ]
  },
  {
    "id": "world-napoleon-china-sleeping",
    "category": "quote",
    "belief": "「中国是一头沉睡的狮子，让她睡吧；她一旦醒来，世界都会为之震动。」——拿破仑",
    "truth": "拿破仑专家找不到他说过这话的证据；能查到的最早英文版本是 1888 年的一份报纸，没有提拿破仑。",
    "detail": "据维基百科整理，拿破仑基金会（Fondation Napoléon）的 Peter Hicks 表示，拿破仑从未说过「让中国沉睡吧，她醒来时世界会颤抖」；他在拿破仑的讲话和著作里没有找到「沉睡的龙」之类的说法。澳大利亚国立大学的历史学家 John Fitzgerald 则说，拿破仑「很可能」从未说过后来传说里归给他的那些话。\n\n已知最早的英文「China is a sleeping giant」出现在 1888 年的《New York Journal of Commerce》，没有提到拿破仑；「沉睡的狮子」版本最早见于 1890 年的《悉尼先驱晨报》，通过昆士兰政客一场演讲间接提到拿破仑。\n\n这条属于「查无出处」：不能证明他一辈子没这样想过，但在拿破仑的记录里找不到，而且最早的说法比他晚了几十年。",
    "origin": "19 世纪末西方人热衷讨论「沉睡的中国」，把一句漂亮话安在拿破仑头上，既有权威感，又带着对「一个世纪前的预言」的戏剧性。后来经 20 世纪的报刊和演讲反复引用。",
    "instead": "可写作「相传拿破仑所说，但专家未在其著作中找到；最早的相近英文句见于 1888 年的纽约报纸」。如果想谈中国的崛起，直接引用具体的史实和数据。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— China is a sleeping giant（Hicks、Fitzgerald 的判断及 1888/1890 年最早记录）",
        "url": "https://en.wikipedia.org/wiki/China_is_a_sleeping_giant"
      }
    ],
    "related": [
      "origin-napoleon-short"
    ]
  },
  {
    "id": "world-gandhi-be-the-change",
    "category": "quote",
    "belief": "「成为你希望在世界上看到的改变。」——甘地",
    "truth": "甘地的文字里查不到这句话；最早的近似句出现在 1974 年美国教育家 Arleen Lorrance 的书里。",
    "detail": "Quote Investigator 找到的最早近似句，是教育家 Arleen Lorrance 1974 年在「The Love Project」一章里发表的；1975 年牧师 Ernest Troutner、1976 年 Diane Kennedy Pike 都引用过这一原则。第一次把它归给甘地的记录出现在 1987 年。2006 年，甘地研究机构表示在甘地的著作里没有找到可靠的文献证据。\n\n甘地写过意思相近的话。1913 年他写道：「如果我们能改变自己，世界的趋势也会改变；一个人改变自己的本性，世界对他的态度也会随之改变。」这是同一个想法的另一种表述，但并不是流行的那句简短有力的口号。\n\n所以这条是「查无出处」加「相关思想确有来源」：思想上有甘地的影子，措辞则属于 Lorrance。",
    "origin": "1970 年代的美国社会运动文化把这类口号印上贴纸和海报；甘地是「非暴力自我改变」的象征，署名自然会向他靠拢，1987 年之后才逐渐固定。",
    "instead": "可以引甘地 1913 年的原话，或者写「Arleen Lorrance，1974」。如果只是想用这句话，写成「常被归于甘地，实为 1970 年代教育家 Lorrance 的原则」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2017 —— Be the Change You Wish to See in the World",
        "url": "https://quoteinvestigator.com/2017/10/23/be-change/"
      }
    ],
    "related": [
      "world-gandhi-first-they-ignore-you"
    ]
  },
  {
    "id": "world-gandhi-first-they-ignore-you",
    "category": "quote",
    "belief": "「起初他们无视你，然后嘲笑你，然后攻击你，然后你赢了。」——甘地",
    "truth": "甘地的著作里找不到；能查到的最早近似句，出自 1918 年一位工会代表 Nicholas Klein 的演讲。",
    "detail": "Quote Investigator 查到，这句话在 1982 年才被归给甘地，那时甘地已去世三十多年；多位研究者在他的著作里也没找到。最早的实质性近似句，出自 1918 年 Nicholas Klein 在美国联合服装工人联盟大会上的发言：「起初他们无视你，然后嘲笑你，然后攻击你，想把你烧死，然后他们给你建纪念碑。」\n\n这类「新观点必经几个阶段」的说法历史很长：叔本华在 1819 年描述过真理先被当作悖论、最后被视为理所当然的过程；1917 年 Earl B. Morgan 谈过嘲笑、争论、接受三个阶段。甘地 1921 年的文字里提到的是嘲笑、镇压、尊重，措辞与流行版本有明显差别。\n\n也就是说，思想可以追溯很久，但「甘地」这个署名是 1982 年才贴上去的。",
    "origin": "这类句子一直在社会运动和工会圈子里流传，每一代人改一点；非暴力运动的象征是甘地，署名就被「吸」了过去。",
    "instead": "可以写「Nicholas Klein，1918」，或者「常被归于甘地，查无出处」。想引甘地，可用他 1921 年关于嘲笑、镇压、尊重的论述，但要核对原文。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2017 —— First They Ignore You, Then They Laugh at You, Then They Attack You, Then You Win",
        "url": "https://quoteinvestigator.com/2017/08/13/stages/"
      }
    ],
    "related": [
      "world-gandhi-be-the-change"
    ]
  },
  {
    "id": "world-god-helps-those-who-help-themselves",
    "category": "quote",
    "belief": "「天助自助者。」——《圣经》",
    "truth": "这句话不在《圣经》里。现代英文措辞最早见于西德尼，富兰克林 1736 年的《穷理查年鉴》让它广为人知。",
    "detail": "据维基百科整理：这句话并不见于圣经，但英美民调显示相当多的人以为它出自圣经（文中给出的比例在 53% 到 82% 之间）。类似的意思在古希腊就有：索福克勒斯和欧里庇得斯的剧作、伊索寓言（如「赫拉克勒斯与车夫」）都有相近的想法。1651 年，乔治·赫伯特在谚语集里收录了「Help thyself, and God will help thee」。\n\n现代的确切措辞「God helps those who help themselves」最早与英国政治思想家 Algernon Sidney 的《Discourses Concerning Government》联系在一起；1736 年本杰明·富兰克林在《穷理查年鉴》里用了它，因此很多人把它当作富兰克林的话。\n\n需要如实说明：一些基督徒认为这句话与圣经强调的恩典不合，因为圣经更常说神帮助那些无力自助的人。另外，不同宗教传统里有自己的相近教导，这里只谈出处，不评价任何信仰。",
    "origin": "这句话作为谚语已流传了两千多年，经 17—18 世纪的英语作家和富兰克林的年鉴定型，因为听起来像格言，被误认为经文。",
    "instead": "可以说「英语谚语，常被误以为出自圣经；现代措辞见于 Algernon Sidney，富兰克林 1736 年的年鉴使之流行」。引圣经时请直接核对经文。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— God helps those who help themselves",
        "url": "https://en.wikipedia.org/wiki/God_helps_those_who_help_themselves"
      }
    ]
  },
  {
    "id": "world-churchill-liberal-at-twenty",
    "category": "quote",
    "belief": "「二十岁时不是自由派的人没有心；四十岁时还不是保守派的人没有脑。」——丘吉尔",
    "truth": "没有记录表明丘吉尔说过；能查到的最早强匹配是 1872 年法国学者 Anselme Batbie 的一封公开信。",
    "detail": "Quote Investigator 找到的最早强匹配，是 1872 年 Anselme Batbie 在公开信中的用法，他把这句话归给「伯克」（可能指埃德蒙·伯克），但 QI 在伯克的著作里没有找到。更早的相关说法：1799 年归于约翰·亚当斯的「十五岁不是民主派的男孩一无是处」（还没有心和脑的对比），以及 1861 年归于基佐（Guizot）的关于共和派的说法。\n\n「心与脑」的格式在 1870 年代就已成形，随后在法英两种语言里出现了各种年龄和各种党派的版本（共和派、社会主义者、自由派）。丘吉尔的署名到 1986 年前后才出现，此外迪斯雷利（1977 年起）、雨果（1916 年）、萧伯纳等人也都被当作作者。",
    "origin": "这句话原本是欧洲政治圈的老俏皮话，在法语和英语间不断换主语、换年龄；因为讲政治成长的段子最适合挂在雄辩的政治家名下，丘吉尔成了最方便的作者。",
    "instead": "可以说「流行俏皮话，最早强匹配见于 1872 年法国（Batbie 把它归给「伯克」）；丘吉尔署名约 1986 年才出现」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2014 —— If You Are Not a Liberal at 25, You Have No Heart. If You Are Not a Conservative at 35 You Have No Brain",
        "url": "https://quoteinvestigator.com/2014/02/24/heart-head/"
      }
    ],
    "related": [
      "world-burke-evil-triumph"
    ]
  },
  {
    "id": "world-goebbels-repeat-lie",
    "category": "quote",
    "belief": "「谎言重复一千遍就会变成真理。」——戈培尔",
    "truth": "没有找到这句话的原始出处；与此相关的真实文献，是希特勒《我的奋斗》（1925）里的「大谎言」和戈培尔 1941 年指责英国的一篇文章。",
    "detail": "据维基百科引用 Randall Bytwerk 的研究，流行的戈培尔版本被无数书籍和网页引用，却没有一处给出原始出处，对戈培尔来说也「不太可能」会这样说。\n\n真实的文献有两份。一是《我的奋斗》（1925）第十章，希特勒提出「大谎言」（große Lüge）的说法，意思是人们更容易相信弥天大谎，因为他们想不到别人会厚颜无耻到这样歪曲事实；而他是在指责别人这样做。二是戈培尔 1941 年 1 月 12 日发表在《Die Zeit ohne Beispiel》的文章「Aus Churchills Lügenfabrik」（出自丘吉尔的谎言工厂），他在文中说英国人奉行的原则是「撒谎就要撒大谎，并且坚持到底」，也是在指责对方。1943 年前后美国战略情报局的报告（后以《The Mind of Adolf Hitler》出版）也把「人们宁可相信大谎言」的原则归给希特勒。\n\n所以准确地说，是「查无出处」：不是证明他没有说过类似的话，而是找不到他说这句话的文献。",
    "origin": "战后，人们需要一句话来概括纳粹宣传的手法，一句简洁的「戈培尔名言」比分散的文献更好用，于是被反复引用，并成了广告和评论文章中的标准例证。",
    "instead": "要谈宣传手法，可以引《我的奋斗》里「大谎言」那一段，或戈培尔 1941 年那篇文章，并说明两者都是在指责对手。若引流行版本，请标注「常被归于戈培尔，无原始出处」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Wikipedia —— Big lie（Bytwerk 的研究、1941 年戈培尔文章、《我的奋斗》第十章、OSS 报告）",
        "url": "https://en.wikipedia.org/wiki/Big_lie"
      }
    ],
    "related": [
      "world-marie-antoinette-brioche"
    ]
  },
  {
    "id": "world-einstein-fish-climb-tree",
    "category": "quote",
    "belief": "「人人都是天才。但如果你用爬树的能力来评判一条鱼，它会终生以为自己很蠢。」——爱因斯坦",
    "truth": "这句话不在爱因斯坦的著作里；能查到的最早署名爱因斯坦的出处是 2004 年的一本励志书，而它的思想源头是 1898 年的一篇教育寓言。",
    "detail": "Quote Investigator 说，这句话没有收入普林斯顿版《The Ultimate Quotable Einstein》，最早的近似记录是 Matthew Kelly 2004 年的励志书《The Rhythm of Life》，其中一章题为「Everybody is a Genius」，把这句话归给了爱因斯坦。\n\n这一思想的老源头，是 1898 年发表在《Journal of Education》上的寓言「An Educational Allegory」，署名「Aesop, Jr.」，作者后来被确认是塔夫茨学院的物理学家 Amos E. Dolbear。寓言里的动物上学，每只动物都要被拿去和自己并不擅长的技能比较，意思是：不要用一个物种没有的技能去评判它。这篇文章在 20 世纪初被教育界反复转载。\n\nQuote Investigator 认为，「人人都是天才」一类说法（1970 年代起以各种形式出现）与 Dolbear 的寓言后来合并成了现在这句话；2004 年之后，社交媒体放大了爱因斯坦的署名。",
    "origin": "一则老教育寓言和一类励志套话拼接在一起，被一本畅销励志书挂上了爱因斯坦的名字，再靠社交媒体图片广泛传播。",
    "instead": "想引这个意思，可以写「出自 1898 年的教育寓言（Amos E. Dolbear 笔名 Aesop, Jr.）」，或者「常被误署为爱因斯坦」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator, 2013 —— Everybody is a Genius. But If You Judge a Fish by Its Ability to Climb a Tree, It Will Live Its Whole Life Believing that It is Stupid",
        "url": "https://quoteinvestigator.com/2013/04/06/fish-climb/"
      }
    ],
    "related": [
      "world-einstein-bees",
      "world-einstein-simple-as-possible"
    ]
  },
  {
    "id": "world-einstein-simple-as-possible",
    "category": "quote",
    "belief": "「一切都应该尽可能简单，但不能过于简单。」——爱因斯坦",
    "truth": "思想确是爱因斯坦的，但这句话的现成措辞查不到他的原文；最早的记录是 1950 年作曲家罗杰·塞欣斯的转述。",
    "detail": "Quote Investigator 查到，1950 年 1 月 8 日《纽约时报》上，作曲家 Roger Sessions 在一篇谈「难懂」作曲家的文章里，写到爱因斯坦「大意是」说一切应该尽可能简单，但不能更简单。「in effect」（大意）这个措辞提示这可能是转述而不是原话。1950 年 6 月，诗人 Louis Zukofsky 在《Poetry》杂志上把它加了引号并署名爱因斯坦，对后来的引用影响很大。1977 年 7 月的《读者文摘》也刊登过这句话，且没有出处。\n\n爱因斯坦 1933 年 6 月 10 日在牛津作《论理论物理学的方法》演讲，说过一句相关的话：理论的最高目标，是在不放弃对任何一个经验数据的充分描述的前提下，让不可约的基本要素尽可能简单、尽可能少。这是 Alice Calaprice 引用的前身。\n\nQuote Investigator 的结论是：爱因斯坦可能自己说过类似的话，但没有直接证据；塞欣斯也可能是自己概括了爱因斯坦的思想。这条属于「有分歧」。",
    "origin": "爱因斯坦在牛津的原话冗长学术，塞欣斯 1950 年的简洁转述更好记；经杂志和《读者文摘》转载，被越来越多人当成原话。",
    "instead": "写「爱因斯坦思想的概括，最早见于罗杰·塞欣斯 1950 年的转述；原话可见 1933 年牛津演讲」。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Quote Investigator, 2011 —— Everything Should Be Made as Simple as Possible, But Not Simpler",
        "url": "https://quoteinvestigator.com/2011/05/13/einstein-simple/"
      }
    ],
    "related": [
      "world-einstein-insanity-definition",
      "world-einstein-fish-climb-tree"
    ]
  },
  {
    "id": "luxun-no-road",
    "category": "quote",
    "belief": "「世上本没有路，走的人多了，也便成了路。」——鲁迅",
    "truth": "鲁迅写的是「其实地上本没有路，走的人多了，也便成了路」，而且这句话在原文里是用来比喻「希望」的。",
    "detail": "这句话在小说《故乡》的最后一段（篇末署一九二一年一月）。原文是：「我想：希望本是无所谓有，无所谓无的。这正如地上的路；其实地上本没有路，走的人多了，也便成了路。」\n\n所以有两处和流传版不同：一是「地上」常被顺口说成「世上」「世界上」，二是前面那半句被整个丢掉了。鲁迅在这里不是在讲「走路」，而是在讲「希望」：说不上有，也说不上无，是走的人多了才有的。这个比喻放回原来的位置，意思比「人多了就有路」更谨慎一点。\n\n这里的改动是无害的口误式改写，不是伪造：意思基本保留。值得提醒的只是，用引号写出来的话应当是原话。",
    "origin": "《故乡》最初发表于一九二一年五月的《新青年》，后收入《呐喊》，是长期的语文课文。口耳相传里，「地上」被换成更顺口的「世上」，引文就这样慢慢变形。本站没有查到「世上」这一说法最早出现在何时何处。",
    "instead": "需要加引号时照原文引：「其实地上本没有路，走的人多了，也便成了路」。要保留语境，就连前一句「希望本是无所谓有，无所谓无的」一起引。如果只是转述意思，不加引号也可以。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "鲁迅，《故乡》（《呐喊》，篇末署1921年1月）—— 中文马克思主义文库收录的《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/03/002.htm"
      }
    ],
    "related": [
      "luxun-awakened"
    ]
  },
  {
    "id": "luxun-herd",
    "category": "quote",
    "belief": "「猛兽总是独行，牛羊才成群结队。」——鲁迅",
    "truth": "原文是「猛兽是单独的，牛羊则结队」，但后面紧跟的半句讲的恰恰是成群的力量：野牛结成大队，可以排角成城抵御强敌。",
    "detail": "这句话出自杂文《春末闲谈》（一九二五年四月二十四日发表于《莽原》周刊第一期，署名冥昭）。原文是：「猛兽是单独的，牛羊则结队；野牛的大队，就会排角成城以御强敌了，但拉开一匹，定只能牟牟地叫。」\n\n流传版只留下前半截，并改成「总是独行」「才成群结队」，读起来像是在说「合群的都是弱者、强者必孤独」的人生格言。可是原句的重心在后面：成群的牛能抵御强敌，拆散以后单独一头只能哞哞叫。上下文是一段讽刺——他接着写的是统治者如何想办法「禁止集合」「防说话」，也就是说，这几句是在解释为什么当权者害怕人聚在一起。\n\n因此把它当成「独行者更强」的出处，几乎是把原意反过来用。",
    "origin": "杂文原文里这几句本来夹在一大段反讽的议论中间，脱离上下文后，前半句因为对仗而好记，被单独摘出，又被换成更像格言的措辞，在社交平台上以「鲁迅说」的名义流传。具体最早是谁摘出的，本站没有查到。",
    "instead": "想引原话，就把整句引完：「猛兽是单独的，牛羊则结队；野牛的大队，就会排角成城以御强敌了，但拉开一匹，定只能牟牟地叫。」想表达「强者孤独」这个意思，最好别署鲁迅的名字。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "鲁迅，《春末闲谈》（《坟》，1925年4月24日《莽原》周刊第1期，署名冥昭）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/01/013.htm"
      }
    ],
    "related": [
      "luxun-village-dogs"
    ]
  },
  {
    "id": "luxun-time-life",
    "category": "quote",
    "belief": "「生命是以时间为单位的，浪费别人的时间等于谋财害命，浪费自己的时间等于慢性自杀。」——鲁迅",
    "truth": "鲁迅确实写过「时间就是性命。无端的空耗别人的时间，其实是无异于谋财害命的」，但「生命是以时间为单位」和「慢性自杀」这两截在他的文集里找不到。",
    "detail": "真句子出自《门外文谈》（一九三四年八月至九月在《申报·自由谈》连载，署名华圉）。上下文是在谈拉丁化字母书写快：「美国人说，时间就是金钱；但我想：时间就是性命。无端的空耗别人的时间，其实是无异于谋财害命的。」\n\n流传的长版本是把这两句扩写、拼接，再添上「浪费自己的时间等于慢性自杀」。本站把中文马克思主义文库上的《鲁迅全集》电子文本（含杂文集、小说集等30个部分）全文检索，没有找到「生命是以时间为单位」「慢性自杀」「浪费自己的时间」。需要说明的是，这个文本库不含日记和书信，所以只能说：在他公开发表的文集里没有，而不能说他任何场合都没说过。\n\n还有一点值得注意：原文那句是在说「别人的时间」，而且紧接着自嘲一句「像我们这样坐着乘风凉，谈闲天的人们，可又是例外」，语气比网上版轻松得多。",
    "origin": "前两句是真的，所以整段读起来「很像鲁迅」。后面扩写的部分可能是转发时有人顺手加的，没有查到最早出处。",
    "instead": "引原话时只引真的那两句：「时间就是性命。无端的空耗别人的时间，其实是无异于谋财害命的。」并注明《门外文谈》。「慢性自杀」那句不要署名鲁迅。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "鲁迅，《门外文谈》（《且介亭杂文》，1934年8月24日—9月10日《申报·自由谈》，署名华圉）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/18/008.htm"
      },
      {
        "label": "虎嗅，整理文章（列举被篡改、杜撰的「鲁迅名言」及其真实出处）",
        "url": "https://www.huxiu.com/article/4373413.html"
      }
    ],
    "related": [
      "luxun-sponge-time",
      "luxun-coffee-genius"
    ]
  },
  {
    "id": "luxun-awakened",
    "category": "quote",
    "belief": "「人生最大的痛苦，是梦醒了无路可走。」——鲁迅",
    "truth": "原句是「人生最苦痛的是梦醒了无路可以走」，出自一场关于娜拉出走以后的演讲，而且他紧接着的结论并不是绝望。",
    "detail": "这句话出自鲁迅一九二三年十二月二十六日在北京女子高等师范学校的演讲《娜拉走后怎样》。原文：「人生最苦痛的是梦醒了无路可以走。」措辞和流传版略有差别（「最大的痛苦」「无路可走」），意思没有变。\n\n变形的是语境。演讲的问题很具体：易卜生笔下的娜拉离家出走以后会怎样？鲁迅的回答是，没有经济权的话，她只有两条路，「不是堕落，就是回来」。他接着说，假使寻不出路，「我们所要的倒是梦」，又说要有钱：「梦是好的；否则，钱是要紧的。」\n\n所以它是一句关于女性经济独立的冷静判断里的一句，而不是一句泛泛的人生哲理。把它单拿出来当成「人生最大的痛苦」的定义，是把一个具体论证当成了格言。",
    "origin": "原文因为对仗短促而容易记，在教材和励志文章里被反复摘用，措辞逐渐变得更口语。这类改写很常见，并不是造假，只是离原文远了一点。",
    "instead": "引用时用原话「人生最苦痛的是梦醒了无路可以走」，并说明这是在谈娜拉出走。想谈经济独立这个主题，更贴切的是同一演讲里的「梦是好的；否则，钱是要紧的」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "鲁迅，《娜拉走后怎样》（1923年12月26日北京女子高等师范学校演讲，收入《坟》）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/01/018.htm"
      }
    ],
    "related": [
      "luxun-no-road",
      "luxun-medicine"
    ]
  },
  {
    "id": "zh-shameless-sanguo",
    "category": "quote",
    "belief": "「我从未见过有如此厚颜无耻之人！」——《三国演义》里诸葛亮骂王朗",
    "truth": "罗贯中的小说里没有这句话。它是1994年央视电视剧《三国演义》为「骂死王朗」加的台词。",
    "detail": "小说第九十三回《武乡侯骂死王朗》里，诸葛亮这一段的结尾是：「老贼速退！可教反臣与吾共决胜负！」王朗听完，「气满胸膛，大叫一声，撞死于马下」。整回原文里没有「厚颜无耻」这几个字。\n\n这句台词出现在1994年版电视剧（中国电视剧制作中心、中央电视台出品，唐国强饰演诸葛亮）第69集。维基百科对该剧的条目把它称作「原创台词」：编剧在小说的基础上把两军阵前的对骂扩成了更长的一段，结尾加上了这一句。二十多年后它被做成大量B站「鬼畜」视频，才成了网络名句。\n\n顺带一提，「骂死王朗」这件事本身也是小说虚构：史载王朗卒于公元228年，并没有在阵前与诸葛亮对话。",
    "origin": "电视剧播出后，这一段表演流传很广；到了视频网站时代被反复剪辑、变调，台词随之脱离出处。很多人因为听着像古人的口吻，以为是原著里的话。",
    "instead": "说「电视剧《三国演义》（1994年版）里诸葛亮的台词」最稳妥；引原著则用「老贼速退！可教反臣与吾共决胜负！」。别写成「《三国演义》原文」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "罗贯中，《三国演义》第九十三回（原文）—— 维基文库",
        "url": "https://zh.wikisource.org/wiki/三國演義/第093回"
      },
      {
        "label": "三国演义（1994年电视剧）—— 维基百科条目（首播信息、第69集及该台词）",
        "url": "https://zh.wikipedia.org/wiki/三国演义_(电视剧)"
      },
      {
        "label": "骂死王朗 —— 维基百科条目（小说回目、史实与电视剧第69集）",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%AA%82%E6%AD%BB%E7%8E%8B%E6%9C%97"
      }
    ],
    "related": [
      "luxun-village-dogs"
    ]
  },
  {
    "id": "zh-repay-virtue",
    "category": "quote",
    "belief": "「以德报怨」是孔子的教诲",
    "truth": "《论语》里有人问孔子「以德报怨，何如？」，孔子没有赞成；「报怨以德」是《老子》第六十三章的话。",
    "detail": "《论语·宪问》里，「或曰」（有人）问：「以德报怨，何如？」孔子反问并回答：「何以报德？以直报怨，以德报德。」意思是：你用恩德去回报怨恨，那拿什么去回报恩德呢？所以对怨恨用「直」（公正、坦率），对恩德才用恩德。他是在婉拒这个提法。\n\n「报怨以德」则在《老子》第六十三章：「大小多少，报怨以德。」所以这个主张更接近道家。\n\n有一点要如实说明：这一章里「以直报怨」的「直」，有现代学者据战国楚简的用字现象，主张应读作「德」（维基文库在该章附了这条学者意见）。这是少数意见；通行的、古今注家主要采用的读法仍是「以直报怨」。",
    "origin": "「以德报怨」四个字太好记，又很像儒家宣扬宽厚的口吻，于是被当作孔子的话传开。其实这四个字在《论语》里是别人提的问题。",
    "instead": "想引孔子，就说「孔子主张『以直报怨，以德报德』」。想说「以德报怨」的出处，可以说它是《老子》「报怨以德」的意思，在《论语》中则是孔子并未采纳的一个说法。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《论语·宪问》（十四之三六）—— 维基文库（含「一作直」及学者意见的按语）",
        "url": "https://zh.wikisource.org/wiki/論語/憲問第十四"
      },
      {
        "label": "《道德经》第六十三章「大小多少，报怨以德」—— 维基文库（王弼本）",
        "url": "https://zh.wikisource.org/wiki/道德經_(王弼本)"
      },
      {
        "label": "澎湃新闻，《老祖宗：快别说了，这些所谓的古代名言都是错的！》（含「以德报怨」一条）",
        "url": "https://m.thepaper.cn/newsDetail_forward_29191107"
      }
    ],
    "related": [
      "zh-read-ten-thousand-books"
    ]
  },
  {
    "id": "zh-fortress-besieged",
    "category": "quote",
    "belief": "「围在城里的人想逃出来，城外的人想冲进去」是钱钟书的独创妙喻",
    "truth": "这个比喻在《围城》里就被点明是舶来品：书中人物说「法国也有这末一句话」，前面还有一句英国古话作铺垫。",
    "detail": "《围城》里，褚慎明先说：「他引一句英国古话，说结婚仿佛金漆的鸟笼，笼子外面的鸟想住进去，笼内的鸟想飞出来。」苏小姐接着说：「法国也有这末一句话。不过，不说是鸟笼，说是被围困的城堡，城外的人想冲进去，城里的人想逃出来。」书名「围城」就从这句话来。\n\n也就是说，钱钟书本人并没有把它当成自己的发明，而是借人物之口交代了来源。《新文学史料》上一篇题为《谁把「围城」带来中国？》的文章（中国作家网转载，作者郭帅）进一步追溯，认为鸟笼的说法可以上溯到英国剧作家约翰·韦伯斯特的作品。本站没有独立核对这一追溯，只能转述。\n\n钱钟书的功劳是把它写成了一本小说，并让它成了中文里的常用比喻——这和「他发明了这个比喻」是两回事。",
    "origin": "小说流行以后，「围城」成了婚姻、职业的代名词；读者记住了比喻，却容易忘了书里交代过出处，于是这句话常被当作钱钟书的原创名言。",
    "instead": "可以说「钱钟书在《围城》里借苏文纨之口引用的法国说法」。夸他的话，应当夸他把它写进小说、用得好，而不是夸他发明了它。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "郭帅，《谁把「围城」带来中国？》，《新文学史料》；中国作家网 2023-05-30 转载（引述《围城》褚慎明、苏小姐对话）",
        "url": "https://www.chinawriter.com.cn/n1/2023/0530/c404063-40001759.html"
      }
    ],
    "related": [
      "zh-zhuangzi-moisten-foam"
    ]
  },
  {
    "id": "zh-read-ten-thousand-books",
    "category": "quote",
    "belief": "「读万卷书，行万里路」是孔子（或先秦古训）说的",
    "truth": "目前可查到的明确文献出处是明代董其昌谈画论的文字，并不是孔子；不过也有人主张更早，这一点本站没能核实。",
    "detail": "董其昌《画禅室随笔》里谈画家的「气韵」：「气韵不可学，此生而知之，自有天授。然亦有学得处，读万卷书，行万里路，胸中脱去尘浊，自然丘壑内营。」京报网等媒体即据此把这句话的出处指向董其昌。原意是画家怎样培养胸中格局，后来才被推广成泛指「多读书、多游历」的成语。\n\n《论语》和先秦典籍里没有这句话。需要老实交代的是：有人说它还有更早的来源（搜索结果里出现过宋代刘彝、清代《两般秋雨庵随笔》提到的《眼镜铭》等说法），本站没能打开可靠的原始文献核对，所以这里只能说「董其昌是目前最常被引用、也最容易核实的出处」，不排除更早的用例。\n\n此外各处对董其昌这部书的称呼并不统一（《画禅室随笔》《画旨》《画诀》），引用时以所见版本为准。",
    "origin": "这句话对仗工整、意思正面，又很符合「古人智慧」的口吻，于是常被笼统地说成「古人云」甚至孔子云。从画论变成通用格言，大约是在明清以后。具体什么时候开始被安到孔子名下，本站没有查到。",
    "instead": "如果要标出处，稳妥的说法是「明代董其昌在《画禅室随笔》中说过」；不确定时写「古语」。别写成「孔子说」。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "京报网，《清风丨读万卷书 行万里路》（引董其昌《画禅室随笔》原文） 2023-09-16",
        "url": "https://news.bjd.com.cn/2023/09/16/10565086.shtml"
      },
      {
        "label": "古文岛（原古诗文网）,「读万卷书，行万里路」出处页（称最早出自董其昌）",
        "url": "https://m.gushiwen.cn/mingju/juv_7360eb6518d5.aspx"
      }
    ],
    "related": [
      "zh-repay-virtue"
    ]
  },
  {
    "id": "zh-tagore-farthest-distance",
    "category": "quote",
    "belief": "「世界上最遥远的距离，不是生与死的距离……」——泰戈尔《飞鸟集》",
    "truth": "泰戈尔的诗集里查不到这首诗；作者通常被追到张小娴，但归属说法并不统一。",
    "detail": "这段「最遥远的距离」常被说成泰戈尔的情诗，可是翻遍泰戈尔作品也没有对应的句子。中国互联网联合辟谣平台（2018年12月转自今日头条的一篇文章）的说法是：它其实是作家张小娴早年所作，出自1997年的小说《荷包里的单人床》。\n\n另一篇讨论作者错位的文章（南方艺术网）则强调：这篇东西在网上有很多个扩写版本，不同来源说法不一，作者归属至今并无公认定论。也就是说，「不是泰戈尔」比较有把握，「就是张小娴」则只能说「有这种说法」。\n\n本站没能找到1997年原书原文来核对，所以这里不把「张小娴」写成确证。",
    "origin": "泰戈尔的译本诗句（如《飞鸟集》）在中文世界地位很高，而这段文字意象和节奏与其译诗相近，便在网络转发中被安到他名下。网络上还陆续出现了加上「飞鸟与鱼」等内容的多个扩写版。",
    "instead": "想引用这段话，标「网络流传的诗，作者有争议（常被追溯到张小娴）」。不要写「泰戈尔《飞鸟集》」；《飞鸟集》里真正的句子，请对照具体译本引用。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "中国互联网联合辟谣平台，《世界上最遥远的距离不是生与死，而是假语录在我面前，我却当了真》（转自今日头条，2018-12-19）",
        "url": "https://www.piyao.org.cn/2019-02/02/c_1210054152.htm"
      },
      {
        "label": "南方艺术网，《作品作者错位 《世界上最遥远的距离》谁写的？》",
        "url": "https://www.zgnfys.com/m/a/nfrw-5892.shtml"
      }
    ],
    "related": [
      "zh-linhuiyin-safe-sunny",
      "zh-hushi-dirty-country"
    ]
  },
  {
    "id": "zh-linhuiyin-safe-sunny",
    "category": "quote",
    "belief": "「你若安好，便是晴天。」——林徽因",
    "truth": "人民文学出版社的「林徽因语录打假」把它列为林徽因没说过的话；最容易查到的出处是一本林徽因传记的书名。",
    "detail": "人民文学出版社在2025年6月发布的《林徽因语录打假！》一文里，列出11句「没说过的话」，「你若安好，便是晴天」排在第一位，归类为「伪鸡汤，杜撰」。\n\n能核实到的是：白落梅所著的林徽因传记，书名就叫《你若安好，便是晴天》（中国华侨出版社，豆瓣标注的版本为2013年2月）。这本书是传记性质的散文，豆瓣上也有读者批评它想象多于史实。书名用了这句话，但句子并不是林徽因的原文；至于这句话最早是谁写的，本站没有查到。\n\n林徽因留下的诗是真实存在的，例如《你是人间的四月天》，和这句话没有关系。",
    "origin": "一本以林徽因为主角的畅销传记，把这句话印成大字书名，读者很容易把「书名」当成「她的话」。之后在社交平台上被配上她的照片和「林徽因」署名反复转发。",
    "instead": "想引林徽因，选她真正写过的诗文（如《你是人间的四月天》）。要用这句话，标「网络流传」或「白落梅书名」，别署林徽因。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "人民文学出版社，《林徽因语录打假！「你若安好 便是晴天」位列榜首！》（澎湃号，2025-06-10）",
        "url": "https://m.thepaper.cn/newsDetail_forward_30959316"
      },
      {
        "label": "白落梅，《你若安好，便是晴天》—— 豆瓣读书（中国华侨出版社）",
        "url": "https://book.douban.com/subject/20506611/"
      }
    ],
    "related": [
      "zh-tagore-farthest-distance"
    ]
  },
  {
    "id": "zh-hushi-dirty-country",
    "category": "quote",
    "belief": "「一个肮脏的国家，如果人人讲规则而不是空谈道德，最终会变成一个有人味儿的正常国家。」——胡适",
    "truth": "作者羽戈查了标注的出处（《介绍我自己的思想》）和《胡适文集》，都没有找到这段话；迄今查不到可靠出处。",
    "detail": "这段话在微博和微信上长期署名胡适，伪造者还标了出处：《介绍我自己的思想》（1930年）。专栏作家羽戈在2016年10月的文章里说，他逐篇查了这篇文章，里面并没有关于「规则与道德」的论述；又翻了北大版十二卷《胡适文集》，也未发现类似言论。维基语录的胡适条目把这一句单独放进「误植」栏目。\n\n羽戈还从语言上提出一个佐证：文中的「人味儿」「没事儿」之类儿化音，与胡适的语言习惯不合。这属于推断，不能当作定论；真正站得住的是前面那一点——标注的出处里查无此语。\n\n这里只能证明「查无出处」，而不是「证明胡适一辈子没有说过类似意思的话」。",
    "origin": "这类「某名人说某句金句」的帖子常在转发中给名言配上一个像模像样的出处（书名、年份），让人以为可靠。这一段至少在2016年前就已在微博、微信流传。最早在何处出现，本站没有查到。",
    "instead": "如果想引胡适谈规则、谈秩序，请去读《胡适文集》里实际的文字，并写明篇名。这一句本身，最稳妥是标成「网传，查无出处」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "羽戈，《从一段伪造的胡适名言说起》，新浪新闻专栏，2016-10-18",
        "url": "https://news.sina.cn/zl/2016-10-18/zl-ifxwvpar8378190.d.html?from=wap"
      },
      {
        "label": "胡适 —— 维基语录（「误植」栏目）",
        "url": "https://zh.wikiquote.org/zh-cn/%E8%83%A1%E9%81%A9"
      }
    ],
    "related": [
      "zh-tagore-farthest-distance"
    ]
  },
  {
    "id": "zh-zhuangzi-moisten-foam",
    "category": "quote",
    "belief": "「相濡以沫」是庄子对患难相守、不离不弃的赞美",
    "truth": "庄子的原话是「相濡以沫，不如相忘于江湖」——他的重心在后半句。",
    "detail": "出自《庄子·大宗师》：「泉涸，鱼相与处于陆，相呴以湿，相濡以沫，不如相忘于江湖。」意思是泉水干了，鱼困在陆地上，互相吐气湿润对方、用唾沫湿润对方，可是这不如各自回到江湖里，彼此相忘。接下来一句是「与其誉尧而非桀也，不如两忘而化其道」，也是同一类对照：与其赞美一个、责备另一个，不如两边都忘掉。\n\n也就是说，庄子是拿它来对比：在困境里互相救助固然可贵，但更好的状态是不需要救助、各自自在。后世把前半句单独摘出来，当成「夫妻或朋友患难与共」的成语，是一次很成功的再创造，意思已经和原文不同。\n\n另一点：不同注家对庄子是否在「贬低」这种情谊有不同理解，有人读作对儒家「仁义」式温情的批评，有人读作对更自在的相处方式的向往。可以确定的只是原文的字面顺序。",
    "origin": "成语流传的过程中，「不如相忘于江湖」这半句渐渐被省去，「相濡以沫」独立成为褒义词，用在夫妻和朋友身上，而且常被当作庄子的赞美来引用。",
    "instead": "当作成语用没有问题，它在现代汉语里就是褒义。但说「庄子称赞」就不对了；要引出处，可以连后半句一起引：「相濡以沫，不如相忘于江湖」，再说明庄子的重点在后半句。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《庄子·大宗师》（原文）—— 维基文库",
        "url": "https://zh.wikisource.org/wiki/莊子/大宗師"
      },
      {
        "label": "澎湃新闻，《老祖宗：快别说了，这些所谓的古代名言都是错的！》（含「相濡以沫」一条）",
        "url": "https://m.thepaper.cn/newsDetail_forward_29191107"
      }
    ],
    "related": [
      "zh-fortress-besieged"
    ]
  },
  {
    "id": "luxun-coffee-genius",
    "category": "quote",
    "belief": "「哪里有天才，我是把别人喝咖啡的工夫都用在工作上的。」——鲁迅",
    "truth": "在鲁迅公开发表的文集里查不到这句话；能找到的最早形态，是一篇没有注明来源的小学课文式短文《鲁迅先生珍惜时间》。",
    "detail": "本站把中文马克思主义文库上的《鲁迅全集》电子文本（30个部分，含杂文集、小说集、序跋）全文检索，没有「哪里有天才」「喝咖啡的工夫」「喝咖啡的时间」这些字样。需要说明的是，这个文本库不含日记和书信，所以只能说「在他公开发表的文集里没有」，不能说「他任何场合都没说过」。\n\n这句话常见的出处是一篇题为《鲁迅先生珍惜时间》的短文（课文类阅读，作者未标注，网上可见2016年的转载版本），文中写「有人说鲁迅是天才，可他自己说」，然后直接引出这句，既没有交代时间场合，也没有注明依据。\n\n另有两点可以参照：一，鲁迅的日记里确实有喝咖啡的记录（如1913年5月28日「饮加非」、1930年2月16日「饮加非」等，据腾讯新闻整理）；二，他在1928年写过《革命咖啡店》，是对报上一则「咖啡店」广告的讽刺，里面说那家乐园「我没有去，也不想去」。这些都说明他与咖啡并非水火不容，但也都不是这句话的来源。",
    "origin": "这句话在教学短文和励志文章里长期流传，「咖啡」又带有现代感，很容易被当作他的名言。本站没有查到它的最早出处，也不知道是否来自某位亲友的回忆转述，只能说迄今查不到可靠出处。",
    "instead": "如果要谈鲁迅与勤奋，可以引他确实写过的文字，例如「时间就是性命。无端的空耗别人的时间，其实是无异于谋财害命的」（《门外文谈》）。「喝咖啡」这句，最稳妥的标注是「相传为鲁迅所说，未见于其公开著作」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "鲁迅，《革命咖啡店》（《三闲集》，1928年）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/12/007.htm"
      },
      {
        "label": "腾讯新闻，《鲁迅说的这句话，有可能是骗你的》（整理鲁迅日记中的喝咖啡记录）",
        "url": "https://news.qq.com/rain/a/20220727A02X2J00"
      }
    ],
    "related": [
      "luxun-sponge-time",
      "luxun-time-life",
      "luxun-one-confidant"
    ]
  },
  {
    "id": "luxun-medicine",
    "category": "quote",
    "belief": "「学医救不了中国人。」——鲁迅",
    "truth": "这不是鲁迅的原话；《呐喊·自序》里他讲的是自己为什么弃医从文，措辞和语气都更具体。",
    "detail": "北京鲁迅博物馆的「鲁迅说过的话」检索系统上线时，媒体做过测试，搜「学医救不了中国人」得到的结果是找不到（搜狐转载的报道）。这句话是后人对一段经历的概括。\n\n真正的出处是《呐喊·自序》（1922年12月3日记于北京）。他回忆在仙台学医时看到幻灯片里的围观场面，说：「我便觉得医学并非一件紧要事，凡是愚弱的国民，即使体格如何健全，如何茁壮，也只能做毫无意义的示众的材料和看客」，所以「第一要著，是在改变他们的精神」，而他当时以为善于改变精神的是文艺。\n\n两处差别在于：原文是「医学并非一件紧要事」，是他当时的想法，并不是在下一个对所有医生的判断；而且他提出的是「改变精神」的主张。他此后并未否定医学本身，把它读成「医生没用」是过度解读。",
    "origin": "把一段两千字的回忆压缩成一句口号，是传播里常见的做法。「学医救不了中国人」短、有力、有对象，比原文好记，于是被当作他的名言，课堂讲述和励志文章里反复出现。",
    "instead": "引用时用原文：「我便觉得医学并非一件紧要事」，并说明这是他对自己为何放弃学医的解释。若要概括，写成「鲁迅在《呐喊·自序》中说，他当时认为改变国民精神比医治身体更要紧」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "鲁迅，《呐喊·自序》（1922年12月3日）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/03/001.htm"
      },
      {
        "label": "搜狐，《「鲁迅说过的话」检索系统上线！》（测试结果含「学医救不了中国人」未找到）",
        "url": "https://www.sohu.com/a/312984295_563929"
      },
      {
        "label": "虎嗅，整理文章（列举被概括、杜撰的「鲁迅名言」及真实出处）",
        "url": "https://www.huxiu.com/article/4373413.html"
      }
    ],
    "related": [
      "luxun-child-ox",
      "luxun-awakened"
    ]
  },
  {
    "id": "luxun-village-dogs",
    "category": "quote",
    "belief": "「村里的狗叫了，其他的狗也跟着叫，但它们不知道为什么叫；当浑浊成为常态，清白就是一种罪。」——鲁迅",
    "truth": "在鲁迅的文集里查不到这段话；有文章指出它的前半句与一部韩剧的台词相似，但本站没能核对剧集，所以只能说查无出处。",
    "detail": "本站把中文马克思主义文库上的《鲁迅全集》电子文本（30个部分，1260页）全文检索，没有「村里的狗」这样的字样；含「狗叫」的三处都与此无关（一处是小说里孩子逗人学狗叫，一处是形容汽笛声，一处是讽刺刊物里骂主张废汉字者「外国狗叫」）。同样，这个文本库不含日记和书信，所以只能说「公开发表的文集里没有」。\n\n虎嗅整理的一篇文章把它归入「应为杜撰」，并说在韩剧《匹诺曹》里能找到类似的前半句。这一条是转述，本站没有去查剧集原文，请当作线索而不是定论。\n\n这段话的文风也是网络「鲁迅体」的典型：用动物比喻群体盲从，再配一句对仗的警句。鲁迅确实写过群体盲从，但不是这几句话。",
    "origin": "「署名鲁迅」往往能让一句话显得深刻。这段话借用了「群体盲从」这个常见主题，最早出现的时间、地点本站没有查到。",
    "instead": "如果你想引用，可以标成「网传句子，查无出处」。要谈群体心理，可以直接引鲁迅确实写过的话，例如《杂感》里的「勇者愤怒，抽刃向更强者；怯者愤怒，却抽刃向更弱者」（华盖集）。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "虎嗅，整理文章（列举被篡改、杜撰的「鲁迅名言」，含此句及韩剧《匹诺曹》线索）",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "鲁迅，《杂感》（《华盖集》）—— 中文马克思主义文库《鲁迅全集》电子文本（真实原文对照）",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/08/011.htm"
      }
    ],
    "related": [
      "luxun-herd",
      "luxun-mask",
      "zh-shameless-sanguo"
    ]
  },
  {
    "id": "luxun-mask",
    "category": "quote",
    "belief": "「面具戴太久，就会长到脸上，再想揭下来，除非伤筋动骨扒皮。」——鲁迅",
    "truth": "全集里查不到这句话；鲁迅确实反复写过「假面具」，但没有这个「长到脸上」的说法。",
    "detail": "本站在《鲁迅全集》电子文本（中文马克思主义文库，30个部分）里检索「面具戴」「长到脸上」，没有命中。含「假面具」的文章有：《忽然想到》《通讯》《我还不能「带住」》《「论语一年」》《论「第三种人」》《真假堂吉诃德》等，写的是对虚伪和装腔作势的批评，比如把某些人比作「戴着假面具的买办」（《真假堂吉诃德》）。这与「面具戴久了会长在脸上」的心理格言是两回事。\n\n虎嗅整理的文章把这句列为「伪作」，同时指出鲁迅在上述文章里谈过「假面具」。文本库不含日记和书信，所以只能证明「公开发表的文集里没有」。\n\n这种「戴久了摘不下来」的说法，在中文网络上很常见，出自谁之手，本站没有查到。",
    "origin": "「假面具」确实是鲁迅的常用意象，这让这句话显得可信；再配上「伤筋动骨扒皮」这样的狠话，很有「鲁迅味」。它的最早出处本站没有查到。",
    "instead": "如果要引鲁迅谈假面，可以去读《忽然想到》《「论语一年」》里的具体文字并写明篇名。这一句只能标成「网传，查无出处」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "虎嗅，整理文章（列举被篡改、杜撰的「鲁迅名言」，含此句）",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "鲁迅，《忽然想到》（《华盖集》，含「假面具」）—— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/08/020.htm"
      }
    ],
    "related": [
      "luxun-village-dogs"
    ]
  },
  {
    "id": "luxun-sponge-time",
    "category": "quote",
    "belief": "「时间就像海绵里的水，只要愿挤，总还是有的。」——鲁迅",
    "truth": "在鲁迅的文集里查不到这句话；迄今查不到可靠出处。",
    "detail": "本站在《鲁迅全集》电子文本（中文马克思主义文库，30个部分，含《热风》《坟》《华盖集》等全部杂文集）里检索「海绵」「愿挤」，零命中。虎嗅整理的文章也说，查鲁迅全集和鲁迅博物馆的文献检索，均找不到出处，将它归为「杜撰或张冠李戴」。\n\n同样要老实说明：这个文本库不含日记和书信，所以只能证明它不在公开发表的文集里，而不能证明他从未说过类似的话。知乎上也有人在问这句话到底是不是鲁迅所说，但本站没有找到有人给出过确切的原始文献。\n\n这句话与他真正写过的关于时间的话（「时间就是性命」）主题相同，可能就是这样被联想到他名下的。",
    "origin": "时间管理类文章常引用名人名言。这句话比喻形象、口语化，也契合励志语境，很容易被安上鲁迅的名字。本站没有查到最早是谁、在哪里这样写的。",
    "instead": "想谈挤时间，可以直接说「时间像海绵里的水，挤一挤总会有」这句俗话式的比喻，不署名；或者引鲁迅确实写过的「时间就是性命」（《门外文谈》）。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "虎嗅，整理文章（列举被篡改、杜撰的「鲁迅名言」，含此句，称查全集与鲁迅博物馆文献均无）",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "鲁迅，《门外文谈》（《且介亭杂文》）—— 他确实写过的关于时间的话",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/18/008.htm"
      }
    ],
    "related": [
      "luxun-time-life",
      "luxun-coffee-genius"
    ]
  },
  {
    "id": "luxun-child-ox",
    "category": "quote",
    "belief": "「俯首甘为孺子牛」是鲁迅表示甘愿为人民大众服务",
    "truth": "鲁迅这句诗本身只有字面典故，全集注释指向的是《左传》里给孩子当牛的故事；「孺子」是否指人民大众，是后来的解读。",
    "detail": "诗是《自嘲》（1932年10月12日的日记说，他为柳亚子写条幅，「偷得半联，凑成一律」）：「横眉冷对千夫指，俯首甘为孺子牛。」《鲁迅全集》的注释在「孺子牛」下引了《左传》哀公六年的典故：齐景公曾经口衔绳子扮牛，让儿子荼牵着走。又引清代洪亮吉《北江诗话》：一位钱秀才溺爱三个儿子，门联写着「酒酣或化庄生蝶，饭饱甘为孺子牛」，并说鲁迅条幅里所谓「偷得半联」，指的就是这一联。\n\n也就是说，这句诗的原型是「父亲愿意为孩子俯首当牛」。把「孺子」直接读作「人民大众」，是后来的引申，并不是注释里给出的本义。有文章引用鲁迅书信，说他谈到自己为孩子「加倍服务，为孺子牛耳」，所以「孺子」本义可能就是他的儿子海婴，但本站没有核对那封信的原文。\n\n这样的引申读法流传很广，也未必是错的——诗可以有多重读法。需要记住的只是：这是读法，不是他的明确声明。",
    "origin": "这两句诗因为气势对仗，被反复引用，在教学和宣传中逐渐固定为「爱憎分明、为民服务」的解释。「偷得半联」的出处和《左传》典故很少被连带提及。",
    "instead": "想引用，就连同注释说明：「出自《自嘲》(1932),『孺子牛』用《左传》典故，字面是为孩子当牛。」想表达「为人民服务」的读法时，写成「后人常这样解读」。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "鲁迅，《自嘲》（《集外集》，1932年10月12日）及全集注释 —— 中文马克思主义文库《鲁迅全集》电子文本",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/22/038.htm"
      },
      {
        "label": "鲁迅，《自嘲》（诗词集版本，含日记按语）—— 中文马克思主义文库",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/30/024.htm"
      }
    ],
    "related": [
      "luxun-medicine"
    ]
  },
  {
    "id": "world-twain-lie-halfway",
    "category": "quote",
    "belief": "「谎言走遍半个地球的时候，真相还在穿鞋。」——马克·吐温",
    "truth": "吐温生前没留下这句话；类似的说法至少早到 1710 年，而「吐温说过」的最早记录出现在他去世九年之后。",
    "detail": "这句话常被署名马克·吐温或丘吉尔。Quote Investigator 追查的结果是：两人都没有可靠出处。丘吉尔研究者朗沃思(Richard Langworth)2009 年明确说这不是丘吉尔的话；吐温方面，最早的归属见于 1919 年《Standard Player Monthly》，而吐温 1910 年已去世，这条记录本身缺少他亲口说过的证据。\n\n更早的相近说法一路可追：1710 年斯威夫特在《The Examiner》里写「谎言飞着走，真相一瘸一拐地跟在后面」；1820 年的《Portland Gazette》出现了真相「还在穿靴子」的说法；1834 年《The New-England Magazine》写「谬误能跑半个世界，真相才刚穿上靴子」。1821 年另有文献把类似说法记在费雪·艾姆斯(Fisher Ames)名下。\n\n所以这是一句在英语世界流传三个世纪的格言，「靴子」后来变成「鞋」，作者则被换成了最有名的幽默家。这里的结论是「查无吐温出处」，不是证明他绝不可能说过；但没有证据，就不该用引号替他背书。",
    "origin": "这个说法从 18 世纪的讽刺文章和布道辞里长出来，19 世纪初已有「穿靴子」的版本在报刊流传。20 世纪起被安到吐温、丘吉尔等以妙语著称的人名下——越是会说俏皮话的人，越容易被当作「失主」。",
    "instead": "想引用就写「有句老话说，谎言走遍半个地球的时候，真相还在穿鞋」，不署名；要署名可以写斯威夫特 1710 年的原句（「谎言飞着走，真相一瘸一拐地跟在后面」）并注明出处。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator —— A Lie Can Travel Halfway Around the World While the Truth Is Putting On Its Shoes",
        "url": "https://quoteinvestigator.com/2014/07/13/truth/"
      }
    ],
    "related": [
      "world-twain-quit-smoking",
      "world-twain-death-exaggerated"
    ]
  },
  {
    "id": "world-twain-quit-smoking",
    "category": "quote",
    "belief": "「戒烟很容易，我戒过上千次了。」——马克·吐温",
    "truth": "吐温确实写过戒烟，但这个笑话的模板比他早：1905 年的小说里已有「我戒了不止一千次」，W. C. 菲尔兹 1938 年前用它讲戒酒。",
    "detail": "Quote Investigator 没有找到吐温说过这句话的实质证据。能找到的最早同类句子，是 1905 年哈里斯·迪克森(Harris Dickson)小说《Duke of Devil-May-Care》里的「我戒了不止一千次」，那里说的是赌博，不是烟。\n\n喜剧演员 W. C. 菲尔兹在广播里表演的《The Temperance Lecture》（1938 年前已播出）里有这样的台词：别说你戒不了酒，很容易，我戒过上千次。可见这个笑话的套路适用于酒、烟、赌，谁都可以套。\n\n吐温自己写过的相关文字是：有人劝他戒烟，他戒了两三天，但「太寂寞了」（见 1913 年出版的传记资料）。这也是为什么人们觉得「像他说的」——风格确实像，只是没有记录。",
    "origin": "「我戒过上千次」是一个可套用的幽默模板，先在小说和喜剧台词里流行，后来被安到抽烟最出名的幽默作家身上。吐温嗜烟、爱自嘲，所以特别「像」。",
    "instead": "可以说「有个老笑话：戒烟很容易，我戒过上千次」，不署名；若要写吐温，引他真正写过的那句：戒了两三天，但太寂寞了。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator —— It's Easy to Quit Smoking. I've Done It a Thousand Times",
        "url": "https://quoteinvestigator.com/2012/09/19/easy-quit-smoking/"
      }
    ],
    "related": [
      "world-twain-lie-halfway",
      "world-twain-coldest-winter-sf",
      "world-lincoln-silent-fool"
    ]
  },
  {
    "id": "world-twain-coldest-winter-sf",
    "category": "quote",
    "belief": "「我度过的最冷的冬天，是旧金山的夏天。」——马克·吐温",
    "truth": "吐温的文字里没有这句关于旧金山的话；这个玩笑原是 18 世纪英国演员昆(James Quin)的，吐温 1880 年只是转述它，而且说的是巴黎。",
    "detail": "Quote Investigator 查遍吐温的文章和演讲，没有找到他谈旧金山的这句话。最早的同类笑话见于 1789 年 7 月 29 日贺拉斯·沃波尔致玛丽·贝瑞的信：有人问演员昆见过这么糟的冬天没有，他答「见过，去年夏天就是这样」。\n\n吐温 1880 年 4 月 28 日给卢修斯·费尔柴尔德的信里，确实提到了这个笑话——但他是引用昆，挖苦的是巴黎的天气。QI 能找到的、把这句话与旧金山联系起来的最早记录，是 1963 年的一本心理学教科书；在此之前它还流转过明尼苏达州的德卢斯。\n\n所以「吐温说旧金山」是链条最末端的版本；旧金山夏天确实又凉又有雾，这是玩笑能黏上这座城市的原因，但与吐温无关。",
    "origin": "昆的玩笑先靠沃波尔的书信传开；吐温读到并转述；20 世纪这个玩笑被套到不同城市（德卢斯、旧金山），1960 年代起开始署名吐温。城市的雾和凉夏让它显得贴切。",
    "instead": "可以说「有个关于旧金山夏天的老玩笑」。想写出处，就引沃波尔 1789 年记下的昆那句，并说明吐温 1880 年转述时说的是巴黎。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator —— The Coldest Winter I Ever Spent Was a Summer in San Francisco",
        "url": "https://quoteinvestigator.com/2011/11/30/coldest-winter/"
      }
    ],
    "related": [
      "world-twain-quit-smoking"
    ]
  },
  {
    "id": "world-lincoln-silent-fool",
    "category": "quote",
    "belief": "「宁可闭嘴被人当傻瓜，也不要开口把疑虑一扫而光。」——林肯（或马克·吐温）",
    "truth": "林肯和吐温都没有这方面的记录；最早能查到的是 1907 年莫里斯·斯威策的一本书，更早的影子则是《箴言》17:28。",
    "detail": "Quote Investigator 找到的最早出处，是莫里斯·斯威策(Maurice Switzer)1907 年的《Mrs. Goose, Her Book》：「宁可沉默，冒被当作傻瓜的风险，也不要开口，把这件事的疑虑一扫而光。」\n\n把它记到林肯名下的最早记录是 1931 年 11 月的《Golden Book》杂志，距林肯去世已 66 年；记到吐温名下的最早记录是 1953 年 5 月萨斯喀彻温省的一家报纸。两处都没有给出同时代文献。\n\n更古老的思想则在《箴言》17:28:愚昧人若静默不言，也可算为智慧。不过那里说的是「被当作聪明」，现代版本只是说「免得被当作傻」，意思不完全一样。",
    "origin": "一句 1907 年的小书格言，流传中失去了作者，20 世纪 30 年代起被配给林肯，50 年代起又配给吐温——这两位都是「名言收容所」里最常见的名字。",
    "instead": "可以写「有句话说，宁可沉默被当作傻瓜，也不要开口证实它」；要署名，写斯威策 1907;若想引古老出处，可引《箴言》17:28。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator —— Better to Remain Silent and Be Thought a Fool than to Speak and Remove All Doubt",
        "url": "https://quoteinvestigator.com/2010/05/17/remain-silent/"
      }
    ],
    "related": [
      "world-lincoln-fool-all-the-people",
      "world-twain-quit-smoking"
    ]
  },
  {
    "id": "world-lincoln-fool-all-the-people",
    "category": "quote",
    "belief": "「你能一时骗过所有人，也能永远骗过一部分人，但不能永远骗过所有人。」——林肯",
    "truth": "目前没有林肯同时代的文献显示他说过；最早的林肯署名是 1885 年的一封信，而相近的思想 1684 年法国人阿巴迪已写过。",
    "detail": "Quote Investigator 的结论是：林肯很可能没用过这句格言，《林肯全集》里也没有它。把它记在林肯名下的最早材料，是 H. 克莱·巴斯科姆(Bascom)1885 年发表在纽约《The Voice》上的一封信——那时林肯已去世 20 年，信里写的是「你可以一时骗过人民，也可以永远骗过一部分人，但不能永远骗过所有人」。\n\n更早的思想是：1684 年雅克·阿巴迪(Jacques Abbadie)在《基督教真理论》里写，可以骗一些人，或在某些时间地点骗所有人，但不可能在所有地方、所有时代骗所有人。\n\nQI 推测是 1880 年代禁酒运动里有人读到阿巴迪或狄德罗，开始使用这句话，并归给备受尊敬的林肯。这是推测，不是定论。",
    "origin": "先是 17 世纪法国护教学著作里的一个想法，后在 19 世纪 80 年代的禁酒宣传里以口语化形式出现，并被归给林肯；20 世纪后成为林肯名言的「经典款」。",
    "instead": "如果要引用，写「据传林肯所说，但没有同时代文献」，或者引阿巴迪 1684 年那句并注明是转述。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator —— You Cannot Fool All the People All the Time",
        "url": "https://quoteinvestigator.com/2013/12/11/cannot-fool/"
      }
    ],
    "related": [
      "world-lincoln-silent-fool"
    ]
  },
  {
    "id": "world-hemingway-write-drunk",
    "category": "quote",
    "belief": "「喝醉了写，清醒了改。」——海明威",
    "truth": "海明威的文字和言论里查不到这句话；最早的吻合出现在 1964 年彼得·德·弗里斯的小说里，是小说人物的台词。",
    "detail": "Quote Investigator 的结论是海明威从未说过或写过这句话。最早的强匹配，是彼得·德·弗里斯 1964 年的小说《Reuben, Reuben》第 21 章里人物高恩·麦格兰德（以狄兰·托马斯为原型）的话：「我有时喝醉了写、清醒了改，有时清醒了写、喝醉了改。」\n\n这句话在小说里是描述一个人的创作方式——在「自发」和「克制」之间切换——不是写作建议。QI 推测，它后来被「改派」给更有名、且以酒量闻名的海明威。\n\n海明威自己说过的工作习惯与此相反：他强调早晨写作、下午才去玩。「海明威酒鬼作家」的形象让这个误署特别顺理成章。",
    "origin": "一句 1964 年小说里的台词，被剥去语境、改成祈使句「Write drunk, edit sober」，再配上最容易让人相信的作者。",
    "instead": "想用这句话就不署海明威；若要写出处，写德·弗里斯《Reuben, Reuben》(1964)里的原句，并说明那是人物的台词。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator —— Write Drunk, Revise Sober",
        "url": "https://quoteinvestigator.com/2016/09/21/write-drunk/"
      }
    ],
    "related": [
      "world-picasso-good-artists-copy"
    ]
  },
  {
    "id": "world-newton-shoulders-of-giants",
    "category": "quote",
    "belief": "「如果我看得更远，那是因为我站在巨人的肩膀上。」——牛顿（他独创的谦辞）",
    "truth": "这句话确实是牛顿 1675 年写给胡克的信里的原话，但比喻不是他发明的：12 世纪的学者已在用，而且那封信还有被解读为暗讽对手的争议。",
    "detail": "牛顿在 1675 年（也有写作 1676 年）2 月 5 日给罗伯特·胡克的信里写下：「如果我看得更远，那是站在巨人肩上。」这句话是真的，不是误传。\n\n误会在于「谁的创意」。12 世纪神学家索尔兹伯里的约翰在 1159 年《Metalogicon》里，把这个比喻归于更早的沙特尔的贝尔纳，说他把后人比作坐在巨人肩上的侏儒；1123 年孔什的威廉也已有类似说法。到 17 世纪，梅森、帕斯卡、赫伯特等人也用过，它在牛顿之前已是学界的常用比喻。\n\n另一个常被忽略的点：牛顿写信时正与胡克争论光学发现的优先权，而胡克背部严重弯曲。近年有学者认为这句话可能含有暗讽，也有人不同意，历史学家至今没有定论。把它当作单纯的谦虚，是一种常见但不一定完整的读法。",
    "origin": "牛顿的信在 1855 年出版后，这句话成为他最有名的「谦辞」，与苹果的故事一样被反复讲述，中世纪的来历则渐渐被遗忘。",
    "instead": "可以写：「牛顿 1675 年致胡克信中说，如果他看得更远，是站在巨人肩上——这个比喻中世纪就有了。」如果谈他的『谦虚』，最好顺带提一句背景：当时他正与胡克争优先权。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "维基百科 —— Standing on the shoulders of giants",
        "url": "https://en.wikipedia.org/wiki/Standing_on_the_shoulders_of_giants"
      }
    ],
    "related": [
      "world-einstein-god-dice",
      "origin-newton-apple-head"
    ]
  },
  {
    "id": "world-socrates-know-nothing",
    "category": "quote",
    "belief": "「我唯一知道的就是我一无所知。」——苏格拉底",
    "truth": "柏拉图笔下的苏格拉底没有这样说；他说的是：我不知道的事，我也不认为自己知道。",
    "detail": "《申辩篇》21d 里，苏格拉底讲到他去访问一位自以为聪明的政治家，得出的结论（Perseus 所载英译）：他不知道的东西，他也不认为自己知道(what I do not know I do not think I know)。\n\n两种说法有微妙差别。「我知道自己一无所知」是一个断言，说自己什么都不知道；而《申辩篇》里的苏格拉底只是说：在不懂的问题上，我不假装懂。他并不是说自己完全无知，实际上他对不少事情（如什么是不义、人应该怎样生活）有明确的看法。\n\n搜索到的二手说法普遍指出：「我知道自己一无所知」是后人的概括，并不见于柏拉图的对话。这个概括不算荒谬，但加上引号、署上苏格拉底时，就把一个更克制的主张说成了更夸张的口号。",
    "origin": "后世对《申辩篇》的概括和格言化，把「不自以为知道」压缩成「知道自己一无所知」，再被印成名言卡片。",
    "instead": "需要引用时用《申辩篇》21d 的意思：「我不知道的事，我也不认为自己知道」；若只是概括，写「苏格拉底认为自己的智慧在于不假装懂」。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "柏拉图，《申辩篇》21d（Perseus 数字图书馆英译）",
        "url": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0170:text=Apol.:section=21d"
      }
    ],
    "related": [
      "world-aristotle-we-are-what-we-repeatedly-do"
    ]
  },
  {
    "id": "world-picasso-good-artists-copy",
    "category": "quote",
    "belief": "「好的艺术家复制，伟大的艺术家偷。」——毕加索",
    "truth": "没有证据显示毕加索说过；早到 1892 年已有类似句子，T. S. 艾略特 1920 年写过更接近的版本，乔布斯 1996 年才把它说成毕加索的话。",
    "detail": "Quote Investigator 找不到毕加索说这话的证据。该说法的演变大致是：1892 年 W. H. 达文波特·亚当斯在《The Gentleman's Magazine》写道：伟大的诗人模仿并改进，渺小的诗人偷窃并糟蹋。\n\n1920 年 T. S. 艾略特在《The Sacred Wood》里把褒贬倒过来：「不成熟的诗人模仿，成熟的诗人偷；糟糕的诗人把拿来的东西糟蹋，好的诗人把它变成更好的东西。」1967 年彼得·耶茨声称听斯特拉文斯基说过「好作曲家不模仿，他偷」；1974 年一本舞台设计的书则把「不成熟的艺术家复制，伟大的艺术家偷」记在福克纳名下。\n\n乔布斯在 1996 年 PBS《Triumph of the Nerds》里把「好艺术家复制，伟大的艺术家偷」说成毕加索的话，使这个版本广泛流传。QI 认为这个格言经过多人重塑，毕加索一栏找不到支撑。",
    "origin": "从 19 世纪末的文学评论，到艾略特的箴言，再到音乐和舞台设计圈的口头传说，最后经乔布斯 1996 年的电视访谈，与毕加索绑定。",
    "instead": "想用就写「有句话说，好艺术家复制，伟大的艺术家偷」，不署名；或者直接引艾略特 1920 年的原话，并说明他讲的是诗人。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Quote Investigator —— Good Artists Copy; Great Artists Steal",
        "url": "https://quoteinvestigator.com/2013/03/06/artists-steal/"
      }
    ],
    "related": [
      "world-hemingway-write-drunk"
    ]
  },
  {
    "id": "world-twain-death-exaggerated",
    "category": "quote",
    "belief": "「关于我死亡的报道被大大夸大了。」——马克·吐温",
    "truth": "是吐温的话，但不是这个措辞：1897 年报纸记下的是「我死亡的报道有些夸大」，「大大夸大」是后来的演变。",
    "detail": "1897 年 6 月 2 日的《New York Journal》记者弗兰克·马歇尔·怀特报道：吐温的表亲 J. 罗斯·克莱门斯博士在伦敦病重，谣言演变成了吐温去世。吐温回应的最早发表版本是：「我死亡的报道有些夸大(The report of my death was an exaggeration)。」\n\nQuote Investigator 梳理的后续版本：吐温 1906 年在《North American Review》回忆时写的是对记者说「就说这个报道被大大夸大了」；1912 年传记作者阿尔伯特·比奇洛·佩恩记的是「就说我死亡的报道被严重夸大」；再往后，「大大」「我的讣告」等措辞在报刊里不断添加。\n\n所以这是一句真有其事的话，只是我们熟悉的那一版是经几次转述打磨出来的。引用它时，「最早有记录的措辞」和「流行措辞」是两回事。",
    "origin": "事件发生于 1897 年，措辞随着吐温自己的回忆、传记作者的转述和报刊的重印不断变化，最后固定成那句顺口的「greatly exaggerated」。",
    "instead": "可以写：「1897 年报纸记下吐温的回应是『我死亡的报道有些夸大』；流行的『大大夸大』是后来的版本。」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Quote Investigator —— Reports of My Death Are Greatly Exaggerated",
        "url": "https://quoteinvestigator.com/2024/06/07/report-death/"
      }
    ],
    "related": [
      "world-twain-lie-halfway",
      "quote-wilde-be-yourself-everyone-else-taken"
    ]
  },
  {
    "id": "world-einstein-god-dice",
    "category": "quote",
    "belief": "「上帝不掷骰子。」——爱因斯坦",
    "truth": "爱因斯坦确实写过，但 1926 年致玻恩的信里说的是「我坚信那位（旧神）不掷骰子」，这是对量子力学随机性的哲学保留，不是神学宣言。",
    "detail": "1926 年 12 月，爱因斯坦回复马克斯·玻恩的信。Aeon 刊文引的译文是：「这个理论成果不少，但并没有让我们更接近那位老者的秘密。我无论如何确信，他不掷骰子。」玻恩当时在论证量子力学的核心是概率与随机，不再是经典物理那样的决定论。\n\n所以这句话是真的，但要注意两点：一是原话里的主语是「那位老者(the Old One)」和「他」，「上帝不掷骰子」是后来的概括；二是爱因斯坦所说的「上帝」不是人格神，文章引他的话说，他信的是斯宾诺莎的上帝，即显现于万物有序和谐中的那个，不是关心人类命运的神。\n\n这也是为什么「爱因斯坦信上帝所以拒绝量子力学」的说法过于简单：他表达的是对自然应当可理解、有规律的信念。他的立场后来被实验和主流物理学证明站不住，但那是另一个话题。",
    "origin": "1926 年的私人信件，后来成为物理史上最广为引用的一句；在流行文化里被缩成「上帝不掷骰子」，再被拿去支持各种宗教或反宗教的结论。",
    "instead": "引用时可以写：「1926 年爱因斯坦致玻恩信：『我无论如何确信，他不掷骰子』（此处『他』指自然的『老者』）。」不要用来说明他信不信某个宗教。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "Aeon —— What Einstein meant by 'God does not play dice'",
        "url": "https://aeon.co/ideas/what-einstein-meant-by-god-does-not-play-dice"
      }
    ],
    "related": [
      "world-newton-shoulders-of-giants"
    ]
  },
  {
    "id": "luxun-some-live-dead",
    "category": "quote",
    "belief": "「有的人活着，他已经死了；有的人死了，他还活着。」——鲁迅",
    "truth": "这是诗人臧克家 1949 年写的诗《有的人》的开头，副题是「纪念鲁迅有感」，写的是鲁迅，不是鲁迅写的。",
    "detail": "《有的人》是臧克家 1949 年写的诗，副题为「纪念鲁迅有感」。中国作家网《走进臧克家故居》记述其创作时间为 1949 年 10 月，并引述了这两句开头。\n\n诗歌纪念的是鲁迅，作者却是臧克家。引用时应同时注明作者和作品名称，避免把纪念对象当作作者。",
    "origin": "诗歌的纪念对象与作者是两个人；摘录脱离作品标题后，容易混淆这两层关系。",
    "instead": "引用时写：「臧克家《有的人》（1949,副题『纪念鲁迅有感』）：『有的人活着，他已经死了；有的人死了，他还活着。』」",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "中国作家网 —— 《走进臧克家故居》（提及《有的人》1949 年 10 月创作，副题「纪念鲁迅有感」）",
        "url": "https://www.chinawriter.com.cn/n1/2023/0728/c404063-40045334.html"
      }
    ],
    "related": [
      "luxun-one-confidant"
    ]
  },
  {
    "id": "luxun-one-confidant",
    "category": "quote",
    "belief": "「人生得一知己足矣，斯世当以同怀视之。」——鲁迅",
    "truth": "这副联被记为清人何瓦琴的句子；鲁迅在 1933 年春抄写成联语赠给瞿秋白，不宜仅署名为鲁迅原创。",
    "detail": "人民政协网《瞿秋白绘制阿Q漫画》记述：1933 年春，鲁迅将清代何瓦琴的这副联句书写成联语，赠给瞿秋白。\n\n书写者不等于原作者。现有出处支持「鲁迅抄写并赠送这副联」，并不支持把它当作鲁迅原创。",
    "origin": "鲁迅书赠瞿秋白的联语，容易在转引时被简化成「鲁迅说」。",
    "instead": "可以写：「清人何瓦琴句，鲁迅 1933 年书赠瞿秋白。」若只想表达鲁迅与瞿秋白的友谊，引用时附上这一层关系比单独署名更准确。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "人民政协网 —— 《瞿秋白绘制阿Q漫画》（记 1933 年春鲁迅将清代何瓦琴名句书写成联语赠瞿秋白）",
        "url": "https://www.rmzxw.com.cn/c/2024-07-17/3579048.shtml"
      }
    ],
    "related": [
      "luxun-some-live-dead",
      "luxun-coffee-genius"
    ]
  },
  {
    "id": "zh-fools-trouble-themselves",
    "category": "quote",
    "belief": "「世上本无事，庸人自扰之。」——俗语",
    "truth": "源头是《新唐书·陆象先传》里陆象先的话：「天下本无事，庸人扰之为烦耳」，流行版本是后人顺口改写的。",
    "detail": "《新唐书·陆象先传》记述陆象先任蒲州刺史、兼河东按察使时，以仁恕为政。传中这段话讨论的是施政应当简省，避免无谓地扰民生事。\n\n流行版本把「天下」改为「世上」，把「扰之为烦耳」改为「自扰之」，也把施政语境转成了「个人别自寻烦恼」的劝慰。它可以作为今天的俗语使用，但不是史书原文。",
    "origin": "史书里一位地方官的施政心得，经民间改写成四字一顿的俗语，后来在心灵鸡汤里意思从「官府少扰民」滑向「个人别自寻烦恼」。",
    "instead": "需要准确时，引《新唐书》原话「天下本无事，庸人扰之为烦耳」，并交代它说的是治理；日常用「世上本无事，庸人自扰之」作俗语也行，只是别当成史书原文。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "欧阳修、宋祁，《新唐书·陆象先传》（中文维基文库）",
        "url": "https://zh.wikisource.org/wiki/新唐書/卷116"
      }
    ],
    "related": [
      "zh-liang-qichao-drink-ice"
    ]
  },
  {
    "id": "zh-liang-qichao-drink-ice",
    "category": "quote",
    "belief": "「十年饮冰，难凉热血。」——梁启超",
    "truth": "这句话尚缺可核实的梁启超原文出处。「饮冰」典故可以追溯到《庄子·人间世》，但不能据此认定整句出自梁启超。",
    "detail": "中文维基语录将此句标为伪托，但这一二手标注本身不足以证明它是谁创作的，也不能代替梁启超作品的具体出处。\n\n《庄子·人间世》的「饮冰」描写受命后的内心焦灼；梁启超的「饮冰室主人」之号与这个典故有关。典故的来源和「十年饮冰，难凉热血」整句的作者，是两个需要分别核实的问题。现有出处尚不能确认梁启超写过这句话，也不能据此证明他绝未写过。",
    "origin": "「饮冰」典故及「饮冰室主人」之号容易让人把整句与梁启超联系起来；整句的创作时间和作者仍待可靠出处确认。",
    "instead": "可以写：「梁启超自号『饮冰室主人』，典出《庄子·人间世》『朝受命而夕饮冰』」。至于『十年饮冰，难凉热血』，可标为『网传，未见梁启超原文』。",
    "stakes": "harmless",
    "confidence": "limited",
    "sources": [
      {
        "label": "中文维基语录 —— 梁啟超（「十年饮冰，难凉热血」条标注「伪托梁启超的语录」）",
        "url": "https://zh.wikiquote.org/wiki/梁啟超"
      },
      {
        "label": "《庄子·人间世》（中文维基文库）:「今吾朝受命而夕飲冰，我其內熱與」",
        "url": "https://zh.wikisource.org/wiki/莊子/人間世"
      }
    ],
    "related": [
      "zh-fools-trouble-themselves"
    ]
  },
  {
    "id": "why-manhole-round",
    "category": "why",
    "belief": "井盖是圆的，因为只有圆形的盖子才不会掉进自己的洞里",
    "truth": "圆形确实掉不下去，但并不是唯一选择：任何「等宽」曲线（比如勒洛三角形）都不会掉；圆形胜在好做、省料。",
    "detail": "盖子会不会掉进洞里，取决于它在各个方向上的宽度。圆形在任何方向的宽度都一样，所以无论怎么斜着放，都比洞口的直径大，掉不下去。方形盖子沿对角线的长度比边长大，斜着就能滑进方形的洞。\n\n但这条性质并不是圆形独有。数学上叫「等宽曲线」的形状都有它，最简单的是勒洛三角形——在正三角形的三个顶点之间画圆弧得到的弧边三角形；还有勒洛五边形、七边形。《科学新闻》（Science News）2003 年的一篇科普文章就是这样讲的，并提到有些国家的硬币也用等宽的七边形。\n\n那为什么街上几乎都是圆的？常被提到的原因是：圆形最容易铸造和车削，同样的口径用料也比方形少；圆形井筒承受土压的受力也更均匀；圆盖不用对准方向就能盖上，还可以滚着搬。这些实际理由各自的分量，不同地区、不同厂家的说法并不一样，所以更稳妥的说法是「掉不下去」是一条硬道理，「好做」是让圆形胜出的现实原因。",
    "origin": "这道题在流行文化里出名，是因为它被当作「考察思维方式的面试题」——作家 William Poundstone 2003 年谈科技公司招聘谜题的书里写过（据维基百科「Manhole cover」词条引述）。题目被简化成「为什么是圆的？答：因为不会掉下去」，「只有圆的才行」这层意思就是在转述中悄悄加上的。",
    "instead": "下次看到井盖，可以留意：不是所有的盖子都是圆的，方形、长方形的盖子通常搭在比洞口更大的框或台阶上，不是靠形状防掉落。「不会掉进去」是圆形的优点之一，不是它存在的唯一理由。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Ivars Peterson, Science News 2003 —— Why manhole covers are round（科普文章，讲等宽曲线与勒洛三角形）",
        "url": "https://www.sciencenews.org/?p=26010"
      },
      {
        "label": "Wikipedia —— Manhole cover（列出圆形井盖的几项常见理由，并引用 Poundstone 2003）",
        "url": "https://en.wikipedia.org/wiki/Manhole_cover"
      }
    ],
    "related": [
      "why-coin-ridged-edge"
    ]
  },
  {
    "id": "why-comet-round-windows",
    "category": "why",
    "belief": "飞机舷窗是圆角的，因为早年彗星客机的方形窗户把飞机撕裂了",
    "truth": "教训是对的——带尖角的开口会产生应力集中——但事故里最先断裂的是近似方形的天线窗和应急舱门窗，不是客舱窗户本身。",
    "detail": "1954 年，英国海外航空和南非航空的两架「彗星」1 型客机在地中海上空空中解体。调查人员把一整节机身泡进水箱反复加压，模拟成千上万次飞行，结果机身在近似方形的前部应急舱门窗角上因金属疲劳开裂。随后在厄尔巴岛附近打捞到的残骸中，起点被确认在机顶两个自动测向仪（ADF）天线窗一带——这些开口同样近似方形，位于机身最顶部。\n\n美国联邦航空局（FAA）的事故经验库写得很清楚：这些「近似方形」的开口让局部应力比设计时估计的高得多，每次增压—减压都在拐角处累积疲劳，最后撕开机身。圆形、椭圆形的开口让应力沿着弧线平滑流过，不会在角上堆起来，所以此后的喷气客机都用圆角窗户。\n\n不过，航空安全咨询机构 Aerossurance 专门梳理过「彗星」的常见误解：失事的起点是天线开口和应急舱门，不能简单说成「客舱方窗把飞机撕裂了」；调查带来的另一个大变化是「失效—安全」设计思想，以及对机身疲劳试验的重视。FAA 还提到一个关键失误：厂家做疲劳试验的那节机身事先已经加压到两倍工作压力，造成材料冷作硬化，反而掩盖了真实的疲劳寿命。",
    "origin": "「彗星」事故是航空史上被讲得最多的案例之一，而「方窗—应力集中—改圆窗」是最容易画图、也最容易记住的一条线索，于是被压缩成「方窗害死人」。严格说，这个简化版并不算错，只是把几处近似方形的开口都算到了客舱窗户头上。",
    "instead": "下次从圆角舷窗往外看，可以想到：圆角是应力沿弧线平滑流动的结果。更准确的说法是「飞机上任何带尖角的开口，都是疲劳裂纹最爱的起点」，所以舱门、天线口、检修口的拐角也都是圆的。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "美国联邦航空局（FAA）事故经验库 —— De Havilland DH-106 Comet 1",
        "url": "https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV"
      },
      {
        "label": "Aerossurance —— Common Comet Misconceptions and Collaborative Contribution to Safety",
        "url": "https://aerossurance.com/safety-management/comet-misconceptions/"
      }
    ],
    "related": [
      "why-black-box-orange",
      "why-airplane-wing-curved-top-equal-transit"
    ]
  },
  {
    "id": "why-pen-cap-hole",
    "category": "why",
    "belief": "笔帽顶上的小孔是为了平衡气压，免得墨水干掉或漏出来",
    "truth": "它主要是一项安全设计：万一孩子把笔帽吸进气管，小孔能留一条通气的路。ISO 11540 就是为此而设的标准。",
    "detail": "ISO 11540 的名称是「书写和标记工具——降低窒息风险的笔帽规范」。按加拿大标准委员会数据库里的条目，它规定了为降低窒息风险对笔帽的要求，适用于在正常或可预见情况下可能被 14 岁以下儿童使用的书写、标记工具；专供成人使用的（如珠宝笔、昂贵的钢笔、专业绘图笔）不在适用范围内。1993 年版已被作废，2014 年版为现行版本。\n\n通气孔的思路很直接：笔帽是个大小刚好能卡住气管的小物件，如果它被吸进去，带通气孔的笔帽至少不会把空气彻底堵死，给救援争取时间。有科普报道提到标准对通气量有数值要求（每分钟 8 升左右），但本站没能打开标准全文核实具体数字，所以这里不当作定论。\n\n需要说清楚的是：这个标准关心的是防窒息，不是墨水。至于孔在别处是否还有其他作用，这里没有权威来源可以引用，所以不下断言。",
    "origin": "把笔帽小孔解释成「平衡气压」「防墨水干」，是顺着「小孔=透气」的直觉想出来的功能解释。本站没有查到这种说法最早出自哪里。真正的规范性来源是 1993 年发布、2014 年修订的 ISO 11540。",
    "instead": "下次看到笔帽上的小孔，可以留意它是不是在笔帽的顶端或侧面：它是给孩子准备的安全设计。给小孩的文具，笔帽上有没有通气孔，是个值得顺手看一眼的细节。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "加拿大标准委员会（SCC）标准数据库 —— ISO 11540:2014 书写和标记工具：降低窒息风险的笔帽规范",
        "url": "https://ccn-scc.ca/standardsdb/standards/8154463"
      },
      {
        "label": "加拿大标准委员会（SCC）标准数据库 —— ISO 11540:1993（已作废）",
        "url": "https://ccn-scc.ca/standardsdb/standards/8109284"
      },
      {
        "label": "Mental Floss —— The surprising reason why pen caps have tiny holes in the top（科普报道，提到通气量数值）",
        "url": "https://www.mentalfloss.com/article/545682/surprising-reason-why-pen-caps-have-tiny-holes-top"
      }
    ],
    "related": [
      "why-pill-score-line"
    ]
  },
  {
    "id": "why-a4-ratio",
    "category": "why",
    "belief": "A4 纸 210×297 毫米这个别扭的尺寸，是随便定的",
    "truth": "它不是随便定的：长边与短边之比是 √2，所以沿长边对折，得到的纸比例不变；整套尺寸从面积 1 平方米的 A0 一路对折而来。",
    "detail": "ISO 216 定义的 A 系列纸张有两条规则：每一张纸的长宽比都是 √2（约 1.4142）；A0 的面积是 1 平方米。因为 √2 这个比例，一张纸沿长边对半裁开，得到的两张还是同样的比例，A4 对折就是 A5，A3 对折就是 A4，一路通到底。\n\nA0 的实际尺寸是 841×1189 毫米，面积约 1 平方米；每对折一次得到下一档。A4 理论上不是整数毫米，标准把它凑整成 210×297，所以才看起来别扭。\n\n这个想法并不新。剑桥大学 Markus Kuhn 的整理里提到，哥廷根大学物理教授利希滕贝格 1786 年写给友人的一封信就讨论过 √2 比例的好处；法国在 1798 年的一项纸张税法里定义过与今天 ISO 尺寸一一对应的几种纸；后来德国人 Walter Porstmann 在一百多年后独立重新发明，1922 年成为德国标准 DIN 476，之后被许多国家采用，最终在 1975 年成为国际标准 ISO 216，也成为联合国官方文件的尺寸。北美（美国、加拿大）是主要例外。",
    "origin": "「A4 尺寸很怪」这个印象来自毫米数不整。人们看到 210 和 297，自然觉得是随便取的；而 √2 这层设计逻辑不会写在纸上，只有对折时才能感觉到。",
    "instead": "下次拿一张 A4 纸对折，叠上去看看：折出来的 A5 和原来的 A4 是同样的形状。需要缩印、放大复印时，A4 缩成 A5、A3 放大成 A4，页面都刚好铺满，是这个比例的实惠之处。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Markus Kuhn（剑桥大学计算机实验室）—— International standard paper sizes（ISO 216 的设计原理与历史）",
        "url": "https://www.cl.cam.ac.uk/~mgk25/iso-paper.html"
      }
    ],
    "related": [
      "why-golf-ball-dimples"
    ]
  },
  {
    "id": "why-qwerty-slow-down",
    "category": "why",
    "belief": "QWERTY 键盘故意把字母排得乱七八糟，好让打字员慢下来，免得卡键",
    "truth": "「为了防卡键而减速」流传最广，但并非定论：京都大学的研究者通过电报机史料提出，这个排列是在演变中为莫尔斯电码接收员等需求逐步形成的。",
    "detail": "最常见的说法是：早期打字机的字杆会卡在一起，发明者克里斯托弗·肖尔斯就把常用字母拆开放，让打字员慢下来。这是一个流行了几十年的故事，甚至出现在不少学术论文里。\n\n2011 年，京都大学的安冈孝一和安冈素子发表了《QWERTY 的前史》。他们认为：最早的打字机键盘源自电报用的印字电报机，是为莫尔斯电码的接收员设计的；排列在研制过程中反复变动，先后经过肖尔斯等人、其他合作者和制造商之手，最后「偶然」变成了 QWERTY——一会儿为了接收电报，一会儿为了在发明者与厂商之间折中，最后又为了避开旧专利。他们明确不同意「肖尔斯意图让打字员变慢」，并逐一驳斥了「TYPE WRITER 能在一行里打出」这类流传的说法。\n\n另一边的说法也有来头：他们在论文中引述了东京大学教授山田尚勇 1980 年的论文，该文认为排列是为了让常用的字母组合的字杆错开、减少卡键。安冈夫妇对这个说法并不认同，但机械卡键确实是早期打字机要解决的问题。所以更稳妥的理解是：来历复杂，没有一个干净的单一原因。",
    "origin": "「为防卡键而减速」的说法在上世纪八十年代起，通过技术史、经济学（如关于「路径依赖」的论文）和科普读物反复被引用，越传越确定。安冈夫妇在论文里点名了这条引用链，指出其中的细节（比如「ed 必须由同一根手指敲」）在历史材料里站不住。",
    "instead": "遇到「某某设计是故意的」这类说法时，可以问一句：谁最早这么说的、依据什么？QWERTY 的例子说明，一个键盘排列背后可能是电报、专利、厂商妥协的叠加，而不是某个人的巧妙计划。更稳妥的说法是「来历有争议，但至少不是简单的『故意拖慢』」。",
    "stakes": "harmless",
    "confidence": "debated",
    "sources": [
      {
        "label": "Koichi Yasuoka & Motoko Yasuoka, ZINBUN No.42, 京都大学人文科学研究所 2011 —— On the Prehistory of QWERTY",
        "url": "https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/dc434be9-80cd-499b-a984-f9fa35954c3b/content"
      }
    ]
  },
  {
    "id": "why-pill-score-line",
    "category": "why",
    "belief": "药片中间那道刻痕只是装饰，有没有刻痕，掰开来吃都差不多",
    "truth": "刻痕是专门为分割设计的：美国 FDA 的指南要求带刻痕的药片要有数据支持，而缓释药片因为掰开可能破坏释药控制，不应有刻痕。",
    "detail": "美国 FDA 药品评价和研究中心（CDER）2013 年 3 月发布的指南《药片刻痕：命名、标签和评价数据》里，把「刻痕」定义为压在药片平面上的一条凹线，目的是便于把较高剂量的药片分成小份。指南建议申请者提供数据，证明带刻痕的药片能被可靠地分开；对分开后的药片，还要看稳定性等项目。\n\n指南还写明：对于掰开后药物释放的控制可能被破坏的缓释类药片，不应带有刻痕。FDA 的内部研究认为，掰开药片在某些情况下存在安全问题，尤其是当药片没有刻痕、也没有评估过能否分割时：药物含量、重量、崩解或溶出的差异，都可能影响分开后每一份里有多少药物能被吸收。\n\n需要说明的边界：指南同时写到，没有专门规定要求药片必须有刻痕，也并不讨论在什么医疗条件下可以考虑分割药片。所以刻痕说明「设计上可以分」，不等于「你的情况下应该分」。是否掰开，应以说明书、医生或药师的意见为准。",
    "origin": "刻痕看上去像一道随手压的装饰线，而很多药片上又确实印着字、标志，于是人们很容易把它当作装饰，或者反过来认为「没刻痕的也一样能掰」。这种直觉来自「药片都是一块压实的粉」，但不同剂型的内部结构差别很大。",
    "instead": "可以留意药片上有没有刻痕，以及药盒说明书里有没有写「可掰开服用」。拿不准时，把药盒带给药师问一句，比自己判断可靠。本条只讲药片设计的一般规律，不构成用药建议。",
    "stakes": "risky",
    "confidence": "strong",
    "sources": [
      {
        "label": "US FDA / CDER, Guidance for Industry 2013 —— Tablet Scoring: Nomenclature, Labeling, and Data for Evaluation",
        "url": "https://www.fda.gov/media/81626/download"
      }
    ],
    "related": [
      "why-pen-cap-hole"
    ]
  },
  {
    "id": "why-runway-numbers",
    "category": "why",
    "belief": "机场跑道上那两个大数字，只是随手编的序号",
    "truth": "数字是跑道中线的磁方位角除以 10 后取整；所以同一条跑道两端的数字相差 18，而且磁极漂移够多时，跑道还会改名。",
    "detail": "美国联邦航空局《航空情报手册》（AIM）写得很明确：跑道号是最接近「跑道中线磁方位角的十分之一」的整数，方位角从磁北起顺时针量，并且从进近方向来确定。比如朝向磁方位约 092 度的跑道叫 09，另一头的方位约 272 度，就叫 27。同一条跑道两端的朝向相差 180 度，所以数字相差 18。平行跑道再用 L、R、C（左、右、中）区分。\n\n因为用的是磁北而不是真北，而地球磁场在缓慢变化，跑道有时需要改名。美国国家海洋和大气管理局（NOAA）的国家环境信息中心说，阿拉斯加费尔班克斯国际机场 2009 年把 1L-19R 改成了 2L-20R，并且预计 2033 年前后可能再改一次。图森机场管理局在一则公告里也说，这种改名在几乎每个机场都会发生，大约每 30 年一次——这是该机场的说法，不是统一规定。",
    "origin": "跑道号看上去像编号，是因为它们是两位数字、涂在跑道头上，旁边没有任何解释。没有查到这个误解的具体来源；它更像是「看到数字就当成序号」的自然想法。",
    "instead": "下次在机场看到跑道号，可以估一下：09 大概朝东，18 朝南，27 朝西，36 朝北。航班降落时，窗外看到的数字就是飞机对着的那一头的方向。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "US FAA, Aeronautical Information Manual 2-3 —— Airport Marking Aids and Signs（跑道标识）",
        "url": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap2_section_3.html"
      },
      {
        "label": "NOAA 国家环境信息中心（NCEI）—— Airport Runway Names Shift with Magnetic Field",
        "url": "https://www.ncei.noaa.gov/node/253"
      },
      {
        "label": "FAASafety.gov 公告 —— 图森国际机场跑道关闭与改号说明",
        "url": "https://www.faasafety.gov/SPANS/noticeView.aspx?nid=13246"
      }
    ],
    "related": [
      "why-black-box-orange",
      "why-wire-marker-balls"
    ]
  },
  {
    "id": "why-black-box-orange",
    "category": "why",
    "belief": "飞机的「黑匣子」是黑色的，所以才叫黑匣子",
    "truth": "它们其实是醒目的橙色，为的是事故后在残骸里容易被找到；「黑匣子」这个叫法的来历没有定论。",
    "detail": "澳大利亚运输安全局（ATSB）的说明写得很直接：通常被称作「黑匣子」的飞行记录器，实际上是漆成橙色的，目的是帮助事故后的找回。飞行记录器一般有两个：驾驶舱话音记录器和飞行数据记录器。\n\n名字的来历没有定论。维基百科的「飞行记录器」词条说，「黑匣子」本是二战期间英国对雷达、导航等电子设备的一种叫法，这类设备常装在不反光的黑色外壳里；最早查到的相关文字出现在 1946 年《Flight》杂志的一篇文章里；到 1967 年各国普遍强制安装飞行记录器时，这个称呼已经进入大众用语，当时有报道特意说明这些所谓的「黑匣子」其实是荧光橙色。不过该词条自己也标注说，这一部分的论证可能含有原创研究，所以这只是一种说法，不是定论。",
    "origin": "名称早于记录器本身的外观设计：「黑匣子」在工程里原本就可以指「只知道输入输出、不知道内部」的系统，在航空里又沿用了早年电子设备的叫法。因此，叫黑匣子的东西不必是黑的，这个名字与颜色其实没有关系。",
    "instead": "看到新闻里说「黑匣子找到了」，可以想象那是一个醒目橙色的坚固金属盒。至于它为什么叫这个名字，不妨记住：叫法和颜色无关。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "澳大利亚运输安全局（ATSB）—— Black box flight recorders（事实说明，经 SKYbrary 转载）",
        "url": "https://skybrary.aero/sites/default/files/bookshelf/3679.pdf"
      },
      {
        "label": "Wikipedia —— Flight recorder（术语与名称来历一节；该节自带「可能含原创研究」标注）",
        "url": "https://en.wikipedia.org/wiki/Flight_recorder"
      }
    ],
    "related": [
      "why-comet-round-windows",
      "why-runway-numbers",
      "why-shuttle-tank-not-always-orange"
    ]
  },
  {
    "id": "why-golf-ball-dimples",
    "category": "why",
    "belief": "高尔夫球表面的小坑只是为了好握、防滑；光滑的球应该飞得更远",
    "truth": "凹坑是空气动力学设计：它们让紧贴球面的气流变成湍流、在球后更晚分离，使阻力比光滑球显著降低。",
    "detail": "物体在空气中飞行时，前后压力差造成的「压差阻力」是主要的阻力来源。光滑球的气流会在球的中部较早脱离表面，后面拖出一大片低压的尾流，阻力很大。\n\n2006 年发表在《流体物理》（Physics of Fluids）上的一篇研究（Choi、Jeon 和 Choi）测量了凹坑表面上方的气流速度，解释了机制：凹坑引起局部分离，并触发分离剪切层的不稳定，产生很强的湍流；有了这股湍流，气流带着较高的动量重新附着到球面上，能够克服球后部的强逆压梯度，使主分离点向后推迟，阻力因此大幅下降。论文引言写到，凹坑可使球的阻力比光滑表面降低多达约 50%。",
    "origin": "没有查到「凹坑是为了好握」这一说法的具体出处。它更像是外行从手感出发的直觉：球身有纹路，就想到防滑。这种直觉忽略了球飞行时，表面形状会改变空气怎么绕过它。",
    "instead": "下次看高尔夫球，可以想到：那几百个小坑是在给空气「制造小漩涡」，让气流贴着球走得更远。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "Choi, Jeon & Choi, Physics of Fluids 18, 041702 (2006) —— Mechanism of drag reduction by dimples on a sphere",
        "url": "https://research.engineering.ucdavis.edu/biosport/wp-content/uploads/sites/24/2014/06/Choi-et-al-2006-Mechanism-of-drag-reduction-by-dimples-on-a-sphere.pdf"
      }
    ],
    "related": [
      "why-a4-ratio"
    ]
  },
  {
    "id": "why-coin-ridged-edge",
    "category": "why",
    "belief": "硬币边上的一圈竖纹，是为了防滑或者好看",
    "truth": "这圈纹路最初是为防「剪边」：人们会削下贵金属币边缘的一点金属，齿纹让这种动作一眼就能被看出来。",
    "detail": "过去的金币、银币，价值就来自它所含的贵金属。如果币边是光滑的，有人把边缘削掉一点，币看上去还差不多，仍能按面值花出去，削下来的金属却可以熔掉卖钱，这叫「剪边」。英国皇家铸币局（Royal Mint）的介绍说，英国在 17 世纪中叶引进了能铸造更厚的硬币、并在边缘压出竖纹（milled edge）的机器；该局的另一篇介绍说，这种带纹边缘在英国币上始于 1660 年代，用来对付剪边。有的 17 世纪币的边缘还刻着拉丁文「Decus et Tutamen」，意思是「装饰与保护」。\n\n所以这圈纹路原本是一种防伪、防损的设计，而不是为了手感。今天大多数硬币已经不含贵金属，边缘的纹路是否仍有其他用途，因国家和币种而异，这里没有权威来源可以统一说明，所以不下断言。",
    "origin": "当币的价值不再取决于金属，「防止剪边」这一层需求消失了，齿纹却因为传统被保留下来；人们看到它，自然从当下的功能（握感、辨识）去想它的用处。具体是谁第一次这样解释的，没有查到。",
    "instead": "下次摸硬币的边，可以想到它原本是一圈「防篡改封条」：任何削过的痕迹都会在纹路上露出来。你也可以比较一下手边几种面额的硬币，看哪些边缘有纹、哪些光滑。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "The Royal Mint —— The Milled Edge Motif（期刊文章，讲带纹币边的由来与时间）",
        "url": "https://886.royalmint.com/blogs/the-journal/the-milled-edge-motif"
      },
      {
        "label": "The Royal Mint —— Clippers and Counterfeiters: Notes for Teachers（教师资料，讲剪边与 17 世纪中叶引进压纹机器）",
        "url": "https://www.royalmint.com/globalassets/the-royal-mint/pdf/clippers-and-counterfeiters-notes-for-teachers.pdf"
      }
    ],
    "related": [
      "why-manhole-round"
    ]
  },
  {
    "id": "why-wire-marker-balls",
    "category": "why",
    "belief": "高压电线上挂的彩色大球是装饰，或者是配重、给鸟看的",
    "truth": "它们是给低空飞行的航空器看的：把本来很难看见的细电线标出来。美国联邦航空局的标准对球的大小、颜色和间距都有规定。",
    "detail": "美国联邦航空局的咨询通告 AC 70/7460-1（障碍物标识与照明）第 3.5.1 条「球形标志」写道，球形标志主要用于标识不到 69 千伏的架空线和悬链线，也可以用投影面积不小于球的其他形状，例如圆柱。球径方面：跨越峡谷、湖泊、河流等的大跨度线路，直径不应小于 36 英寸（约 91 厘米）；较小的 20 英寸（约 51 厘米）球可以用在跨度较小的线路上，或距地面不到 50 英尺、距跑道端 1500 英尺以内的电力线。每个标志应为单一颜色，即航空橙、白或黄。\n\n安装上，无灯标志一般沿线约每 200 英尺一个，跑道端等关键区域更密，为 30 至 50 英尺；颜色宜交替安装橙、白、黄，因为交替的颜色在各种背景下最容易看见。\n\n这是美国的标准；其他国家有自己的规定，这里没有逐一核实。本条也没有评价「给鸟看」之类的说法：本站查到的 FAA 文件只说明了面向航空器的用途，没有谈鸟。",
    "origin": "球挂在远离道路的高处，看起来没有实用功能，旁边又没有标牌解释，人们只好从「好看」或「物理上有用」去猜。没有找到这些猜测最早出处。",
    "instead": "下次在山口、河谷或机场附近看到电线上的彩球，可以想到：那是给直升机、农用飞机的驾驶员看的路标。如果你在这些地方做低空飞行，球就是你需要避让电线的信号。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "US FAA, Advisory Circular 70/7460-1M —— Obstruction Marking and Lighting（第 3.5.1 条 Spherical Markers）",
        "url": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/Advisory_Circular_70_7460_1M.pdf"
      }
    ],
    "related": [
      "why-runway-numbers"
    ]
  },
  {
    "id": "word-kongxue-laifeng",
    "category": "word",
    "belief": "「空穴来风」就是毫无根据、凭空捏造",
    "truth": "「空穴来风」原本说的是：有了孔洞，风自然会进来——引申为传闻的出现不是完全没有原因；今天「毫无根据」的用法已被辞书并收。",
    "detail": "这个词出自《文选》里宋玉的《风赋》。楚襄王说风是天下人共享的，宋玉答：「臣闻于师：枳句来巢，空穴来风，其所托者然，则风气殊焉。」意思是：枳树枝杈弯曲，鸟才来筑巢；门户有孔穴，风才会钻进来——什么样的处所，招来什么样的风。《六臣注文选》的注文也是按「门户孔穴，风善从之」来解释「空穴」的。所以「空穴」是风有处可入的条件，不是「空无一物」。\n\n因此，按本义，「空穴来风」讲的是「事出有因」：有了可乘之隙，传闻才会进来。教育部《重编国语辞典修订本》的释义仍保留这层意思：「有空穴，就有风吹来……后比喻流言乘隙而入」。不过它给的例句「那些空穴来风的传闻，不足以采信」，用的已经是后起的「无根据」语感。\n\n语言在这里确实走到了另一边。据《现代语文》2020年一篇讨论词典释义的文章，《现代汉语词典》2002年增补本只写「比喻消息和传说不是完全没有原因的」，第5版则改为「……现多用来比喻消息和传说毫无根据」，即把新旧两义都收了进去（该文作者认为第5版仍未充分反映新义已占优势的实际）。所以与其说「大家都用错了」，不如说它是一个旧义与新义正在换班的词。",
    "origin": "词义反转大概源于「空」字：现代人望文生义，把「空穴」读成「空的洞、什么都没有」，于是「空穴来风」被理解成「凭空来的风」，也就是没有根据。这种读法在口语和新闻里越来越常见，辞书于是先加注「现多用来」，再逐步承认新义。",
    "instead": "想表达「传闻不是毫无缘由」时，用「空穴来风」本义，最好配一句上下文，如「空穴来风，未必无因」；想说「毫无根据」时，用「无稽之谈」「捕风捉影」「子虚乌有」就不会被误会，也不必纠结。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "宋玉《风赋》，《六臣注文选》卷十三（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%85%AD%E8%87%A3%E8%A8%BB%E6%96%87%E9%81%B8_(%E5%9B%9B%E9%83%A8%E5%8F%A2%E5%88%8A%E6%9C%AC)/%E5%8D%B7%E7%AC%AC%E5%8D%81%E4%B8%89"
      },
      {
        "label": "教育部《重编国语辞典修订本》——空穴来风",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%A9%BA%E7%A9%B4%E4%BE%86%E9%A2%A8"
      },
      {
        "label": "宋奇霞，《现代语文》2020年第8期 —— 《现代汉语词典》“空穴来风”释义商榷",
        "url": "https://m.fx361.com/news/2020/1215/7342152.html"
      }
    ],
    "related": [
      "word-shoudang-qichong"
    ]
  },
  {
    "id": "word-chaqiang-renyi",
    "category": "word",
    "belief": "「差强人意」就是不太令人满意、差劲",
    "truth": "「差强人意」原是夸奖：「差」是「略、稍」，「强」是「振奋」，本指很能振奋人心；后来才演变成「大体上还算令人满意」。",
    "detail": "典故在《后汉书·吴汉传》：光武帝派人去看大司马吴汉在做什么，回报说他正在修整战争器具，光武帝感叹道：「吴公差强人意，隐若一敌国矣。」这里的「差」读 chā，意思是「略微、尚」；「强人意」是「使人意气振奋」。可见这是皇帝对一位将领的称许，不是挑剔。\n\n后世用这个词，逐渐滑向「还算能让人满意」，并常被理解成「不太满意」。教育部《重编国语辞典修订本》对此的处理很直接：「本指非常振奋人心。后来指大体上尚能令人勉强满意。」——也就是承认了词义的流变，而没有把「不满意」当作词义。因此「勉强合格」的用法已经是辞书认可的，而「差劲、令人失望」则不在其中。\n\n语言学界也把它当作一个正在发生的变化来观察：朱庆之在2011年的论文《从「差强人意」到「强差人意」》中，用语料和网络材料记录了这一短时间内的词义与词形变异。",
    "origin": "「差」字最常见的意思是「差劲、不好」（chà），读者一看到「差强」，自然联想成「差、不强」，于是把整个词读成「不太行」。读音 chā 与「略」的古义渐渐不为人知，词义就这样被重新解释了。",
    "instead": "想说「还算过得去」，用「差强人意」是辞书认可的；想说「很不理想」，用「不尽如人意」「差点意思」「不及预期」更稳妥，避免被只懂古义的读者看成夸奖。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《后汉书·吴汉传》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B718"
      },
      {
        "label": "教育部《重编国语辞典修订本》——差强人意",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%B7%AE%E5%BC%B7%E4%BA%BA%E6%84%8F"
      },
      {
        "label": "朱庆之，《从「差强人意」到「强差人意」：对一个正在发生的语言变异实例的初步观察》，《澳门语言文化研究2011》，澳门理工学院 2012",
        "url": "https://repository.eduhk.hk/en/publications/%E5%BE%9E%E5%B7%AE%E5%BC%B7%E4%BA%BA%E6%84%8F%E5%88%B0%E5%BC%B7%E5%B7%AE%E4%BA%BA%E6%84%8F%E5%B0%8D%E4%B8%80%E5%80%8B%E6%AD%A3%E5%9C%A8%E7%99%BC%E7%94%9F%E7%9A%84%E8%AA%9E%E8%A8%80%E8%AE%8A%E7%95%B0%E5%AF%A6%E4%BE%8B%E7%9A%84%E5%88%9D%E6%AD%A5%E8%A7%80%E5%AF%9F/"
      }
    ],
    "related": [
      "word-zhishou-kere"
    ]
  },
  {
    "id": "word-shoudang-qichong",
    "category": "word",
    "belief": "「首当其冲」就是冲在最前面、带头冲锋",
    "truth": "「首当其冲」指处在要冲的位置、最先承受冲击或灾难，是被动的，不是主动带头。",
    "detail": "「冲」（衝）指交通要道、四面受敌的位置，「当其冲」就是正对着冲击而来的方向。早期用例见于《汉书·五行志》引刘向的话：「郑以小国摄乎晋楚之间，重以彊吴，郑当其冲，不能修德，将斗三国，以自危亡。」——郑国夹在大国之间，正处在要冲，首当其冲的是它。\n\n教育部《重编国语辞典修订本》的释义是：「最先受到攻击，或首先遭遇灾难」，例句是「夹在中间的城镇首当其冲，遭受双方炮火猛烈轰击」。可见辞书目前并没有收入「第一个冲上去」这个新义项，用在「他首当其冲，带头完成任务」这类主动场景里，仍会被读者看成用错。\n\n不过这个误读很好理解：「冲」字今天最常见的意思就是「向前冲」，「首」是「第一」，字面拼起来就是「第一个冲」。至于辞书将来是否会收新义，目前本站没有查到官方说法，不好预判。",
    "origin": "「冲」由名词「要冲」变成现代人熟悉的动词「冲刺、冲锋」后，成语里的意思被重新理解为「带头冲」。新闻和口语里这种用法不少，所以它成了常被点名的易错词之一。",
    "instead": "表示「最先受到影响」时放心用：「物价上涨，低收入家庭首当其冲」。要表达主动带头，可以说「冲锋在前」「率先垂范」「一马当先」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《汉书·五行志》刘向语（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E6%BC%A2%E6%9B%B8/%E5%8D%B7027%E4%B8%8B%E4%B9%8B%E4%B8%8B"
      },
      {
        "label": "教育部《重编国语辞典修订本》——首当其冲",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E9%A6%96%E7%95%B6%E5%85%B6%E8%A1%9D"
      }
    ],
    "related": [
      "word-kongxue-laifeng"
    ]
  },
  {
    "id": "word-qiyue-liuhuo",
    "category": "word",
    "belief": "「七月流火」是说七月天气像火一样炎热",
    "truth": "「七月流火」的「火」是一颗星（大火），「流」是向西下落——原是说暑热将退、天气转凉。",
    "detail": "出处是《诗经·豳风·七月》开篇：「七月流火，九月授衣。」按王力先生在《为什么学习古代汉语要学点天文学》里的说法，这里的「火」指心宿，也叫大火；「流」是它向西下行。他指出这一句过去一直没有得到准确解释，直到戴震用岁差原理推算，才讲清楚：周代的大火星在夏历六月黄昏位居正南天空最高处，到了七月就向西偏下了。\n\n所以这句诗的意思是：看到大火星西沉，知道暑热将退，再过两个月（九月）就要发冬衣了。诗里的节候是秋天将至，而不是盛夏。\n\n至于今天很多人把它写成「七月流火，酷暑难耐」，这是望文生义的结果。教育部《重编国语辞典修订本》里查「七月流火」，检索结果是0条，也就是该辞典并没有收这个词条；本站没有查到《现代汉语词典》对它的处理，不下结论。可以确定的是：就诗的原意而言，它说的是转凉。",
    "origin": "「流火」二字单独拿出来，很容易被理解成「像流动的火一样热」；每年夏天，「七月流火」又恰好在公历七月、天气最热的时候被用来形容酷暑，于是望文生义的用法年年重演。",
    "instead": "想写酷暑，用「酷暑难耐」「流金铄石」「暑气蒸腾」；想引《诗经》，可以说「七月流火」来表示「暑热将尽、秋意将至」，注意农历七月（多在公历8月中后）。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《诗经·豳风·七月》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E8%A9%A9%E7%B6%93/%E4%B8%83%E6%9C%88"
      },
      {
        "label": "王力，《为什么学习古代汉语要学点天文学》，《中国古代文化史讲座》，中央电大出版社 1984（爱思想转载）",
        "url": "https://www.aisixiang.com/data/164341.html"
      }
    ],
    "related": [
      "word-doukou-nianhua"
    ]
  },
  {
    "id": "word-bukan-zhilun",
    "category": "word",
    "belief": "「不刊之论」是不能刊登、见不得光的言论",
    "truth": "「刊」在这里是「削改」，不刊之论是指无可改易、不可磨灭的精当之论，是极高的赞誉。",
    "detail": "古人把字写在竹简上，错了就用刀削去再改，这个动作叫「刊」。「不刊」就是「不可削改」。教育部《重编国语辞典修订本》收了「不刊」，释义为「不可刊削。指无可改易、不可磨灭」，并列出两处古例：杜预《春秋左氏传序》说经是「不刊之书也」，刘勰《文心雕龙·宗经》说经是「恒久之至道，不刊之鸿教也」。「不刊之论」一条的释义则是「确凿不移、识见超拔不可磨灭的言论」。\n\n现代人最熟悉的「刊」是「刊登、刊物」，所以看到「不刊」很容易理解成「不予刊登」，把一句夸奖读成了封杀。这是一种望文生义的误读，对「刊」字的古义陌生就会如此，并不是什么不学无术。\n\n本站没有查到辞书为这一误读增设义项，目前各处释义仍是「不可磨灭」的褒义。另外也不宜把它说成「绝对正确」：古人用它形容的是经典那种不容随意改动的地位，今天用来称赞一个观点时，留几分余地更稳妥。",
    "origin": "「刊」字今天的主流义项是「出版、刊登」，古义「削除、修改」已经很少在日常中出现，成语里这层意思就被「隔」住了。报刊、刊物这些词又强化了「刊＝发表」的联想。",
    "instead": "夸一个观点说得透、改不动，可以用「不刊之论」；若想表达「不能发表」，说「不宜刊登」「不予刊发」就行。写作时若担心读者误解，也可换成「不易之论」「定论」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "教育部《重编国语辞典修订本》——不刊",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=20780"
      },
      {
        "label": "教育部《重编国语辞典修订本》——不刊之论",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=20782"
      },
      {
        "label": "刘勰，《文心雕龙·宗经》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E6%96%87%E5%BF%83%E9%9B%95%E9%BE%8D/%E5%AE%97%E7%B6%93"
      }
    ],
    "related": [
      "word-wen-bu-jiadian"
    ]
  },
  {
    "id": "word-zhishou-kere",
    "category": "word",
    "belief": "「炙手可热」是形容东西或人气很旺、很受欢迎",
    "truth": "「炙手可热」原指权势大到让人不敢靠近，是讽刺权贵的话；后来才被用来形容很受欢迎。",
    "detail": "出处是杜甫的《丽人行》，诗写长安春游的权贵之家，结尾几句是：「炙手可热势绝伦，慎莫近前丞相嗔。」手靠近就被烫着，说的是那份气焰灼人，劝人别走近，免得惹恼丞相。这里的「热」是气焰，是带着讥讽的。\n\n教育部《重编国语辞典修订本》的释义是：「手一靠近就觉得很热。比喻地位尊贵，势焰炽盛。」并引了杜甫和明代高明的例子，没有收「很受欢迎」这一义。本站没有查到《现代汉语词典》在这条上的处理，不作断言。\n\n不过，今天媒体上说「炙手可热的新股」「炙手可热的新星」十分常见，意思是「抢手、热门」。语言在这里已经走了很远：贬义的「势焰」成了中性、甚至偏褒的「热门」。用它的人多数没有恶意，只是没见过诗里的上下文。",
    "origin": "「热」在现代汉语里最容易联想到「热门、火热」，「炙手」又给人「抢着要」的画面，于是「炙手可热」被读成「手都烫了还想要」，也就是特别抢手。这一读法在财经、娱乐报道里反复出现，逐渐盖过了原来的讽刺义。",
    "instead": "想形容受追捧，用「备受追捧」「供不应求」「抢手」；想形容权势逼人，用「炙手可热」「权倾一时」。在较正式的文章里，带「势焰」之意用它最稳妥。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "杜甫，《丽人行》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E9%BA%97%E4%BA%BA%E8%A1%8C"
      },
      {
        "label": "教育部《重编国语辞典修订本》——炙手可热",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%82%99%E6%89%8B%E5%8F%AF%E7%86%B1"
      }
    ],
    "related": [
      "word-chaqiang-renyi"
    ]
  },
  {
    "id": "word-meilun-meihuan",
    "category": "word",
    "belief": "「美轮美奂」可以形容任何壮丽的东西——风景、演出、音乐都行",
    "truth": "「美轮美奂」本来专指房屋高大华美，用来夸风景、演出是后来的扩展；辞书目前的释义仍只写房屋。",
    "detail": "出处是《礼记·檀弓下》：晋国的献文子新居落成，晋国的大夫们前去祝贺，张老说：「美哉轮焉，美哉奂焉，歌于斯，哭于斯，聚国族于斯。」夸的是新屋，并说在这里可以歌、可以哭、可以会聚宗族。\n\n教育部《重编国语辞典修订本》的释义是「形容房屋装饰得极为华美」，例句也是新落成的大楼。可见辞书目前给的是「房屋」这一特指，并没有把「风景」「舞台」「音乐」算进去。\n\n但在现实用法里，「美轮美奂的舞台」「美轮美奂的灯光秀」已经非常普遍，多数人是在表达「华美」，未必知道它原本是个盖房子的词。从语言演变的角度，这是常见的「泛化」：一个特指的词，被借去指一切美好的事物。是不是要承认这一义，各家辞书会有各自的节奏，这里只说明：本义确实是房屋，辞书（MOE）目前仍如此记录。",
    "origin": "「轮」「奂」两个字离开了成语后日常很少单用，读者只能从整体印象去理解——「听起来很华丽」。于是这个词从「美哉轮焉，美哉奂焉」的建筑赞语，滑成了一个通用的「华丽」形容词。",
    "instead": "夸建筑、居所，「美轮美奂」最贴合本义；夸演出、风景，可以用「绚丽多彩」「瑰丽」「如梦如幻」。想保留古雅感又不怕被挑，写成「如宫殿般美轮美奂」也会让指向清楚些。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《礼记·檀弓下》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E7%A6%AE%E8%A8%98/%E6%AA%80%E5%BC%93%E4%B8%8B"
      },
      {
        "label": "教育部《重编国语辞典修订本》——美轮美奂",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%BE%8E%E8%BC%AA%E7%BE%8E%E5%A5%90"
      }
    ],
    "related": [
      "word-doukou-nianhua"
    ]
  },
  {
    "id": "word-xiaoshi-liaoliao",
    "category": "word",
    "belief": "「小时了了，大未必佳」是说聪明的孩子长大后多半没出息",
    "truth": "这句话最早是一个大人当面讥讽十岁的孔融，被孔融一句话当场顶了回去；它是一句酸话，不是一条规律。",
    "detail": "《世说新语·言语》记载：孔融（字文举）十岁时随父亲到洛阳，去拜访名士李元礼。在场的陈韪后到，听人转述了孔融的机灵话，便说：「小时了了，大未必佳！」文举立刻回敬：「想君小时，必当了了！」——想来您小时候一定很聪明吧。陈韪听了「大踧踖」，很不自在。\n\n教育部《重编国语辞典修订本》收录这个词条，释义为：「人在幼年时聪明敏捷，表现优良，长大之后未必能有所成就」，语出同一处。也就是说，辞书记录的就是后世常用的意思，这一用法并没有「错」；只是原文的语境是一个大人对孩子说的挖苦，而孔融的反击恰恰指出了这句话的逻辑：照此说来，说话的人自己小时候也该是聪明的，那他现在如何？\n\n至于「聪明孩子长大是否会平庸」，这是另一个问题，这个成语不能当证据——它来自一个故事里的一句话，不来自观察或统计。",
    "origin": "这一句因为朗朗上口，又带点「别太早夸孩子」的世故，被后世截取出来单独流传。人们记住了陈韪的半句，忘了孔融的下半场，于是它从一次斗嘴变成了一条像模像样的「常理」。",
    "instead": "引用时可以连上孔融的回应，一句话讲清楚来龙去脉；想谈「早慧不等于成就」，用「早慧」「后劲」这类词比这句成语更中性。别用它当作对孩子的预言。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "刘义庆，《世说新语·言语》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E4%B8%96%E8%AA%AA%E6%96%B0%E8%AA%9E/%E8%A8%80%E8%AA%9E"
      },
      {
        "label": "教育部《重编国语辞典修订本》——小时了了，大未必佳",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%B0%8F%E6%99%82%E4%BA%86%E4%BA%86"
      }
    ],
    "related": [
      "word-jiujia-bugui"
    ]
  },
  {
    "id": "word-wusuo-buyong-qiji",
    "category": "word",
    "belief": "「无所不用其极」是干坏事时用尽一切卑劣手段",
    "truth": "这句话在《大学》里是褒义：君子在「日新」上「无处不尽其极」；用于坏事是后起的用法，辞书如今两义并收。",
    "detail": "出处是《礼记·大学》：「汤之盘铭曰：『苟日新，日日新，又日新。』康诰曰：『作新民。』诗曰：『周虽旧邦，其命惟新。』是故君子无所不用其极。」前面说的是不断自新、使人民更新，所以「无所不用其极」是说君子在这件事上处处尽力、做到极致。\n\n教育部《重编国语辞典修订本》把它列为两个义项：第一个是「没有一个地方不竭尽全力」，并引了《礼记》；第二个是「做坏事时用尽一切卑劣手段」，配了犯罪场景的例句。也就是说，辞书已经明确承认了贬义用法。\n\n后一种用法为什么会兴起？「用其极」听起来像「不择手段、走极端」，加上「无所不」，句子的力度很强，语感上更接近「不择手段」。这种由褒转贬的演变在汉语里并不少见：词的语感被语境一点点推向相反的一边。",
    "origin": "「极」常和「极端、极坏」联想，「用其极」又像「把手段用到极点」，于是原来的「尽力做到最好」，被理解成「什么手段都使得出来」。这是语感上的推测，本站没有查到专门的考证。",
    "instead": "要说「尽力」，用「竭尽全力」「不遗余力」；要说「不择手段」，用「无所不用其极」是辞书认可的现代用法。引《大学》本义时，最好在上下文里点明是「自新」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《礼记·大学》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E7%A6%AE%E8%A8%98/%E5%A4%A7%E5%AD%B8"
      },
      {
        "label": "教育部《重编国语辞典修订本》——无所不用其极",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%84%A1%E6%89%80%E4%B8%8D%E7%94%A8%E5%85%B6%E6%A5%B5"
      }
    ],
    "related": [
      "word-weiyan-weixing"
    ]
  },
  {
    "id": "word-wen-bu-jiadian",
    "category": "word",
    "belief": "「文不加点」是文章没有标点",
    "truth": "「文不加点」说的是下笔成文、不用涂改，「点」是涂去、点改文字；与标点符号无关。",
    "detail": "典故在《后汉书·祢衡传》：黄祖的长子黄射大宴宾客，有人献上一只鹦鹉，黄射向祢衡举杯说：「愿先生赋之，以娱嘉宾。」祢衡揽笔而作，「文无加点，辞采甚丽」。意思是一气呵成，不用改动，文采还很华美。\n\n教育部《重编国语辞典修订本》收有「文不加点」，释义为写文章流畅，不必修改，一气呵成（附《北史》《三国演义》例句），并注明也作「文无加点」。这里的「点」是古人修改文章的动作：涂抹或点去错字。\n\n误读的来源很容易理解：现代汉语里「加点」最常联想到「加标点」，而古人的文章本来也没有统一的标点。但按字义，这个成语夸的是文思敏捷，不是在说一篇文章「没断句」。",
    "origin": "「点」在今天最熟悉的含义是标点符号；古书又长期没有现代意义上的标点，两者一凑，「文不加点」就很自然地被理解成「不加标点的文章」。",
    "instead": "夸人下笔成文，可以用「文不加点」「一挥而就」「下笔成章」；若想说「没有标点」，直接说「未加标点」「无标点」即可。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《后汉书·祢衡传》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B780%E4%B8%8B"
      },
      {
        "label": "教育部《重编国语辞典修订本》——文不加点",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=162083"
      }
    ],
    "related": [
      "word-bukan-zhilun"
    ]
  },
  {
    "id": "word-weiyan-weixing",
    "category": "word",
    "belief": "「危言危行」是危险的言论和行为，或说得吓人、做得出格",
    "truth": "「危言危行」里的「危」是正直、端正：言行都正直不阿，是夸奖。",
    "detail": "出自《论语·宪问》：「邦有道，危言危行；邦无道，危行言孙。」意思是国家政治清明时，说话正直、做事正直；政治昏暗时，行为仍然正直，但说话要谨慎委婉（孙＝逊）。\n\n教育部《重编国语辞典修订本》的释义是「言行举止均正直不阿」，并引了《论语·宪问》和《三国志·杜畿传》：「当官不挠贵势……危言危行以处朝廷者，自明主所察也」。可见古人用这个词是称许一个人敢于直言、行为端正。\n\n误读很容易产生：今天的「危」几乎只表示「危险」，又有「危言耸听」这个常见词在前，读者就会把「危言危行」也读成「吓人的话和危险的行为」。这样一读，整个意思就拧了。",
    "origin": "「危」在日常汉语里几乎只剩「危险」一个义项，加上「危言耸听」天天出现，「危言」自然被读成「吓人的话」，把「危言危行」也拖进了这个语义圈。",
    "instead": "想表达「直言不讳、行为端正」，用「危言危行」即可，但读者不熟时建议加注或换成「正言直行」「刚正不阿」。想说吓人的话，用「危言耸听」。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《论语·宪问》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E/%E6%86%B2%E5%95%8F%E7%AC%AC%E5%8D%81%E5%9B%9B"
      },
      {
        "label": "教育部《重编国语辞典修订本》——危言危行",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%8D%B1%E8%A8%80%E5%8D%B1%E8%A1%8C"
      }
    ],
    "related": [
      "word-wusuo-buyong-qiji"
    ]
  },
  {
    "id": "word-doukou-nianhua",
    "category": "word",
    "belief": "「豆蔻年华」泛指青春年少、二十来岁的美好年纪，男女都行",
    "truth": "「豆蔻年华」专指少女的十三四岁；出自杜牧的诗句「娉娉袅袅十三余，豆蔻梢头二月初」。",
    "detail": "杜牧《赠别二首》其一开头写道：「娉娉袅袅十三余，豆蔻梢头二月初。春风十里扬州路，卷上珠帘总不如。」诗里的少女才十三岁出头，像二月初枝头刚刚含苞的豆蔻花。后来「豆蔻」就成了少女初长成的代称。\n\n教育部《重编国语辞典修订本》的释义是：「比喻年轻少女，多指女子十三、四岁之时」，另有写法「荳蔻年华」。可见辞书对年龄和性别都有指向，但用了「多指」，留了余地。\n\n现实中，「豆蔻年华」常被拿来泛指一般的青春年少，甚至用于二十岁上下，也有用在男孩身上的。这是词语随时代泛化的普通现象；不过严格按本义说，仍是指少女的十三四岁，用在成年人身上会有些错位。本站没有查到辞书对泛化用法的专门记载。",
    "origin": "「豆蔻」听起来是一个美好、轻盈的词，「年华」又是通用词，二者合起来像一个「青春」的同义词；诗句出处和「十三余」的年龄特指，在传播中渐渐被忽略。",
    "instead": "写少女十三四岁，用「豆蔻年华」最贴切；泛指青春，可用「青春年少」「韶华」「花样年华」；写男孩不必用它。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "杜牧，《赠别二首》其一，《全唐诗》卷523（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%85%A8%E5%94%90%E8%A9%A9/%E5%8D%B7523"
      },
      {
        "label": "教育部《重编国语辞典修订本》——豆蔻年华",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=43437"
      }
    ],
    "related": [
      "word-meilun-meihuan",
      "word-qiyue-liuhuo"
    ]
  },
  {
    "id": "word-jiujia-bugui",
    "category": "word",
    "belief": "「久假不归」就是借了东西长期不还",
    "truth": "这是现在最通行的意思，辞书也这样收；但它出自《孟子》，原本说的是长期「借用」仁义之名而不归还。",
    "detail": "出处在《孟子·尽心上》：「尧舜，性之也；汤武，身之也；五霸，假之也。久假而不归，恶知其非有也？」尧舜的仁义出自本性，汤武是亲身践行，五霸则是「假」——借用仁义的名义。借得久了不还，怎么知道它不是他自己的呢？\n\n所以原句讲的是道德：借来的美德做久了，说不定就成了自己的。「假」是借用，借的是名义而不是东西。\n\n教育部《重编国语辞典修订本》收了「久假不归」，释义是「借用他人的东西，迟迟不还」，并同时引了《孟子》和明代《二刻拍案惊奇》的用例。这也就是说，辞书记录的正是今天最普遍的「借物不还」之义，并没有把它当作错用。这是一个很典型的词义具体化：一个讲「借名义」的抽象说法，落到了「借东西」的日常场景里。",
    "origin": "「假」在现代汉语里不再表示「借」，「久假不归」只剩字面可以读，大家就按字面理解成「借东西很久不还」；明代小说里已经有这种用法，说明这一转变不是新近的事。",
    "instead": "说借物不还，用「久假不归」是辞书认可的；说借来的名义、美德，引《孟子》时最好带上「久假而不归，恶知其非有也」整句。",
    "stakes": "harmless",
    "confidence": "strong",
    "sources": [
      {
        "label": "《孟子·尽心上》（维基文库）",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E7%9B%A1%E5%BF%83%E4%B8%8A"
      },
      {
        "label": "教育部《重编国语辞典修订本》——久假不归",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E4%B9%85%E5%81%87%E4%B8%8D%E6%AD%B8"
      }
    ],
    "related": [
      "word-xiaoshi-liaoliao"
    ]
  }
]
