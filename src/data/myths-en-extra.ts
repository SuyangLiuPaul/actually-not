/**
 * 新板块条目的英文翻译。由 scripts/merge-staging.mjs 生成，别手改。
 */
import type { MythText } from '../types'

export const MYTHS_EN_EXTRA: Record<string, MythText> = {
  "film-elevator-cable-snap-freefall": {
    "belief": "In the movies, when an elevator's cable snaps the car plunges in free fall straight to the bottom of the shaft",
    "truth": "Modern lifts hang on many cables, far more than the load needs, each with a large safety margin. A speed governor and safety brakes sit alongside them, and on overspeed or a parted rope they clamp the car to the guide rails.",
    "detail": "Otis's high-rise safety systems page is specific. High-rise elevators use many more suspension cables than a fully loaded car needs. A speed-sensing governor in the machine room is linked to the car by a governor rope; if the car overspeeds, the governor grabs that rope, and when the rope stops it sets the car's safeties, which clamp onto the guide rails in the hoistway. The page calls these the modern version of Elisha Otis's original 1852 brake, which was designed to stop the car dropping if the hoisting rope snapped: when the rope went slack, a spring released and engaged notches in the rails.\n\nRules back this up. Take California's Elevator Safety Orders (Title 8) as one example. Section 3042 requires at least three hoisting ropes on a traction elevator (two on a drum-type one) and sets a minimum factor of safety for the ropes; for a passenger elevator running at 500 feet per minute that minimum is 10.25. Section 3035 requires the car of every elevator suspended by wire ropes to have an approved safety device, operated by a separate governor, and for low-speed elevators the safety must apply without appreciable delay when the ropes part, without depending on the governor's speed reading. This is one jurisdiction's text; other places have their own standards.\n\nIn fairness, no mechanical system can promise that nothing ever goes wrong, and poor maintenance or several failures at once can still cause accidents. But the screen picture of one cable snapping and the car screaming straight down runs opposite to the design thinking: the whole system is built so that a broken cable still ends with a stopped car.",
    "origin": "A falling elevator is a handy bit of suspense: the picture is instant, the countdown is built in, and viewers need no background knowledge to feel tense. That is a reasonable inference only; we did not trace it to any one film.",
    "instead": "Treat the plunging elevator as a storytelling device. If a real elevator stops between floors, press the call button in the car and wait for help. The car is being held by its safety gear, and prying the doors open yourself is the one thing to avoid.",
    "sources": [
      {
        "label": "Otis, High-rise safety systems: how suspension cables, governors and safeties work",
        "url": "https://www.otis.com/tools-resources/high-rise-safety-systems"
      },
      {
        "label": "California Code of Regulations, Title 8, section 3042 Hoisting Ropes and Their Connections: minimum number of ropes and factor of safety",
        "url": "https://www.dir.ca.gov/Title8/3042.html"
      },
      {
        "label": "California Code of Regulations, Title 8, section 3035 Car and Counterweight Safeties: car safeties and governors",
        "url": "https://www.dir.ca.gov/Title8/3035.html"
      }
    ]
  },
  "film-tranquilliser-dart-instant": {
    "belief": "A tranquilliser gun hit drops the target in a few seconds",
    "truth": "Real tranquilliser darts take minutes to work, and a darted animal often runs hundreds of metres first, so research teams have to track it down.",
    "detail": "In 2015 a Swedish team reported in the Journal of Wildlife Diseases on darting 50 free-ranging fallow deer (2006–2011) and measured the time and distance between the dart hit and the point where the sedated animal was found. With 30 mm needles, retrieval took on average 51 minutes and the deer were found 519 metres from where they were darted; with 40 mm needles it fell to 29 minutes and 294 metres. The authors describe induction time as probably the single most important factor in remote drug delivery, to be kept short to reduce stress and injury.\n\nOther studies show the same time scale. In 1987 Kock and Berger immobilised 26 bison in Badlands National Park with carfentanil and xylazine: mean induction time was 14.2 minutes (median 8), and five animals needed two or more doses. In 2005 Walter and colleagues darted 14 free-ranging elk from 14–46 metres; the elk were recovered 37–274 metres from the dart site, and radio-transmitter darts were needed to find them in dense forest. A Wyoming Game and Fish handbook appendix likewise says that if an animal is down but not fully immobilised, wait 10–15 minutes before a booster, and that no drug effect after 20 minutes suggests it probably received little or none of the dose.\n\nOne limit on all of this: these are wildlife data, with drugs, doses and body sizes that vary by species. We found no comparable study in people, so this entry says nothing about what would happen to a human target.",
    "origin": "Films need pace: one shot for the hit, the next for the target on the floor, no waiting. That is a reasonable inference only; we did not trace it to any one film.",
    "instead": "Treat the instant knock-out as an editing effect. In real wildlife work, drugs are prescribed by a veterinarian, doses are calculated from body weight, and after the dart the team waits, watches and tracks. It is patient work.",
    "sources": [
      {
        "label": "Bergvall UA et al., Journal of Wildlife Diseases 2015;51(2):484–487: Chemical immobilization of free-ranging fallow deer, effect of needle length on induction time (PubMed abstract)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25588014/"
      },
      {
        "label": "Kock MD, Berger J, Journal of Wildlife Diseases 1987;23(4):625–633: Chemical immobilization of free-ranging North American bison in Badlands National Park (PubMed abstract)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3682089/"
      },
      {
        "label": "Walter WD et al., Journal of Wildlife Diseases 2005;41(2):395–400: Efficacy of immobilizing free-ranging elk with Telazol and xylazine using transmitter-equipped darts (PubMed abstract)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16107675/"
      },
      {
        "label": "Wyoming Game and Fish Department, Wildlife Biotechniques Handbook, A08 Immobilization (extracted from Kreeger, Handbook of Wildlife Chemical Immobilization)",
        "url": "https://wgfd.wyo.gov/sites/default/files/content/PDF/Wildlife/Handbook-BioTechniques/A08-Immobilization.pdf"
      }
    ]
  },
  "why-tape-measure-loose-hook": {
    "belief": "The metal hook on the end of a tape measure rattles around loosely, so it must be shoddy or badly riveted",
    "truth": "The hook is loose on purpose: it slides by exactly its own thickness (commonly about 1/16 inch) so that inside and outside measurements both read true.",
    "detail": "A tape's zero is not at the outer edge of the hook; the markings begin one hook-thickness along. For an outside measurement the hook catches an edge and slides out when the tape is pulled taut, so its thickness is not added to the reading. For an inside measurement the hook is pushed back toward the case against the far wall, and its thickness makes up the difference. Make magazine and Mental Floss both give the same figure, a hook about 1/16 inch thick with the scale starting that far from the end. The exact figure varies by model.\n\nPatents spell this out. US 5,010,657 (Cooper Industries, granted 1991) describes the hook floating on the tape, with oblong rivet holes limiting travel along the tape to the thickness of the hook, so readings are accurate whichever face of the hook meets the reference surface. The Stanley Works patent US 4,466,194 (granted 1984, inventor Rutty, titled 'True zero tape hook') uses a different mechanism, a hinged hook that swings between positions, but with the same aim: a true zero whether the tape is hooked over an edge or butted against an inside surface.\n\nA caution: a hook that has been bent by a fall, or rivets worn loose by years of knocks, can cause errors, and in that case the looseness is damage.",
    "origin": "Anyone picking up a tape without its instructions sees a rattling hook and naturally thinks 'cheap'. That is a reasonable inference only; we did not trace the belief to a first source.",
    "instead": "Next time, notice that the play is small and that pulling the tape taut takes the hook to its outer end. That is normal working order. For outside measurements pull the tape taut so the hook is fully extended, and replace the tape only if the hook is bent or clearly loose beyond its own thickness.",
    "sources": [
      {
        "label": "US Patent 5,010,657 (Cooper Industries, 1991): Tape measure end hook (oblong rivet holes, travel equal to hook thickness)",
        "url": "https://patents.google.com/patent/US5010657"
      },
      {
        "label": "US Patent 4,466,194 (The Stanley Works, 1984): True zero tape hook (true zero for inside and outside use)",
        "url": "https://patents.google.com/patent/US4466194A/en"
      },
      {
        "label": "Make: 5 cool things you may not know about your tape measure (hook 1/16 inch thick, slides)",
        "url": "https://makezine.com/article/workshop/5-cool-things-you-may-not-know-about-your-tape-measure"
      },
      {
        "label": "Mental Floss: Why are the ends of measuring tapes so loose?",
        "url": "https://www.mentalfloss.com/culture/design/why-are-ends-of-measuring-tapes-loose"
      }
    ]
  },
  "why-phillips-screw-cam-out": {
    "belief": "The Phillips screw was deliberately designed to slip at a set torque so machines couldn't overtighten it",
    "truth": "The recorded design goals were self-centring and keeping the screw on the driver. Intent to slip has no clear evidence behind it, and sources disagree: slipping looks more like a trait factories later accepted and even used.",
    "detail": "US patent 2,046,837 (inventor Henry F. Phillips, filed 1934, granted 1936) lists these aims: the screw stays on the driver instead of dropping off, it stays centred while starting and driving, the driver wedges into the recess, screws can be driven and removed repeatedly without damaging the head, and fewer driver sizes are needed. The problem it mentions is a power driver leaving the slot at speed; it does not list 'slip at a set torque' as a goal. Invention & Technology (Fall 2001) explains that slotted screws were slow to line up on assembly lines and poorly suited to power tools, that the cross recess centres itself, and that GM used it on its 1936 Cadillac, with almost every US carmaker switched by 1940.\n\nThe other side has voices too. The driver popping out under high resistance is called cam-out. Wikipedia's Cam out article says that despite popular belief there is no clear evidence it was a deliberate design feature, though it was later found useful with early power tools whose torque-limiting clutches were unreliable, protecting screw, threads and bit (citing Rybczynski's One Good Turn, 2000). Invention & Technology adds that for manufacturers it cut overtightening. A Black & Decker patent, CA 2002162 (filed 1989), states the original Phillips design was intended to cause cam-out without damaging the screw head, and iFixit's 2018 article says something similar. These later statements do not point to a 1930s source.\n\nOn balance: the documented goal is self-centring; cam-out is a real trait, and whether it was intended is unsettled.",
    "origin": "The idea turns up repeatedly in tool books, enthusiast articles and online, usually as a single line: 'they made it slip on purpose'. We did not find who said it first; the statements above come from later patents and articles, and no 1930s record turned up.",
    "instead": "With a cross-head screw, follow what the patent itself describes: pick the right size of bit and push down firmly while turning so it wedges into the recess, which should help reduce slipping. For claims that it was designed to slip, keep an open mind until an original source turns up.",
    "sources": [
      {
        "label": "US Patent 2,046,837 (Henry F. Phillips, filed 1934, granted 1936): Screw",
        "url": "https://patents.google.com/patent/US2046837"
      },
      {
        "label": "Curt Wohleber, Invention & Technology, Fall 2001: Henry Phillips's Screwy Invention",
        "url": "https://www.inventionandtech.com/node/86175"
      },
      {
        "label": "Wikipedia: Cam out (citing Rybczynski, One Good Turn, 2000)",
        "url": "https://en.wikipedia.org/wiki/Cam_out"
      },
      {
        "label": "Black & Decker, Canadian Patent CA 2002162: Screwdriver bit for Phillips-head fasteners (states original design was intended to cam out)",
        "url": "https://patents.google.com/patent/CA2002162C/en"
      },
      {
        "label": "iFixit, 2018: Bit History: The Phillips",
        "url": "https://www.ifixit.com/News/bit-history-the-phillips"
      }
    ]
  },
  "origin-tip-to-insure-promptness": {
    "belief": "\"Tip\" stands for \"To Insure Promptness\"",
    "truth": "No reliable source for this acronym story has turned up. What is on record is that \"tip\" was slang for \"give\" in a cant dictionary of 1610, with the servant's-gratuity sense in print by 1755.",
    "detail": "The usual tale is that London taverns kept a box marked To Insure Promptness, and patrons dropped coins in, making TIP. It is neat, which is partly why it persists. But word historians are wary of any ordinary word said to be an acronym. Anatoly Liberman, writing on the Oxford University Press blog, calls this one a \"cock and bull story\" and says that explaining common words as acronyms has, in his experience, always been wrong. Wordorigins.org calls the acronym claim \"utterly false\" and notes that most acronym etymologies are.\n\nThe written record points elsewhere. Wordorigins cites the cant dictionary Martin Mark-All (Samuel Rid, 1610) for the verb \"to tip\" meaning to give, with later cant dictionaries in 1677 and 1699, and a letter in The Connoisseur of 29 May 1755 complaining of tips to servants. The word is much older than any acronym tale.\n\nWhy a word meaning \"touch lightly\" came to mean \"give\" is unsettled. Wordorigins says the reason is unknown; Liberman suspects a missing link and discusses a \"tipped\" coin as one plausible route. The safe summary is an old slang word whose exact path is not settled.",
    "origin": "The acronym story gets repeated in travel writing and restaurant columns because it is tidy and memorable. It belongs with the after-the-fact acronym explanations attached to common words. We have not found who first told this one.",
    "instead": "To explain the word, say it was early-1600s underworld slang for \"give\", applied to servants' gratuities by the mid-1700s, with the exact reason still uncertain. There is no need to mention the acronym except as a story told about it.",
    "sources": [
      {
        "label": "Wordorigins.org — tip",
        "url": "https://www.wordorigins.org/big-list-entries/tip"
      },
      {
        "label": "Anatoly Liberman, OUPblog 2009 — on \"tip\"",
        "url": "https://blog.oup.com/2009/03/tiptop/"
      }
    ]
  },
  "origin-ring-a-ring-o-roses-plague": {
    "belief": "The nursery rhyme \"Ring a Ring o' Roses\" is about the Black Death",
    "truth": "The plague reading only appears in the mid-twentieth century, and no reliable evidence has turned up for it. The earliest printings found so far are a similar German rhyme of 1796 and English versions from the nineteenth century.",
    "detail": "The popular reading says the ring of roses is a rash, the posies are herbs against the smell of disease, the sneezing is a symptom, and everybody falling down means death. Folklorists who looked for support did not find it. The Library of Congress folklife blog says the plague interpretation emerged in the mid-twentieth century, with the Opies, Iona and Peter, first recording and doubting it in 1951. Steve Roud, writing in 2010, called the plague origin \"complete nonsense\". The blog adds that nineteenth-century and early twentieth-century collectors who wrote the rhyme down never mention plague.\n\nThe written record, as Wikipedia summarises it, includes a German rhyme printed in 1796 with a similar first verse (in which children sit down), a version in Ann S. Stephens's 1855 novel The Old Homestead, Kate Greenaway's 1881 Mother Goose, and versions recorded by Newell and Burne in 1883. The Opies noted in 1985 that only four of the seven earliest British reports include sneezing at all. William Wells Newell claimed the song was known in Massachusetts around 1790, but the blog notes no evidence for that has surfaced.\n\nSo the honest position is that the rhyme's origin is unknown, its forms vary widely, and the plague link is a later suggestion with no documentation behind it.",
    "origin": "The plague explanation spread after the Second World War. The Library of Congress blog treats the Opies' 1951 note as the first direct mention of it, and Wikipedia says earlier interpreters never mentioned plague. The tidy symptom-by-symptom match probably comes from the modern English version, in which sneezing and falling down are fixed.",
    "instead": "Say the rhyme has been sung for well over a century, that early versions had children bowing or sitting, and that nobody knows where it began. The plague explanation can be mentioned as a popular theory from the 1950s, and flagged as unproven.",
    "sources": [
      {
        "label": "Library of Congress Folklife blog, 2014 — Ring Around the Rosie: Metafolklore, Rhyme and Reason",
        "url": "https://blogs.loc.gov/folklife/2014/07/ring-around-the-rosie-metafolklore-rhyme-and-reason/"
      },
      {
        "label": "Wikipedia — Ring a Ring o' Roses",
        "url": "https://en.wikipedia.org/wiki/Ring_a_Ring_o%27_Roses"
      }
    ]
  },
  "word-meikuang-yuxia": {
    "belief": "\"Měi kuàng yù xià\" (每况愈下) is an old saying that has always meant things going from bad to worse",
    "truth": "It descends from \"měi xià yù kuàng\" (每下愈况) in the Zhuangzi, which meant the lower you look, the more clearly the truth shows. Once the word order flipped, it came to mean steady decline.",
    "detail": "The source is the Zhuangzi, chapter \"Knowledge Wandered North\". Master Dongguo asks where the Way (Dao) is, and Zhuangzi answers that it is everywhere, even in the humblest things. He then gives an example: the market inspector who tests a pig's fatness by pressing its shin, because the shin is where a pig puts on the least flesh. If there is flesh even there, the whole animal is fat. His point is that the lower and humbler the place you look, the clearer the Way becomes.\n\nTaiwan's Ministry of Education Revised Dictionary explains 每下愈况 in just this way, adding that the sense is rarely used later and is sometimes mixed up with 每况愈下, meaning a situation getting steadily worse. Its own example sentence uses it for a family's worsening finances, so the modern sense is recognised; it simply departs from Zhuangzi's wording.\n\nSo 每况愈下 and 每下愈况 are two shapes of one phrase with nearly opposite meanings: the first is the everyday form, the second keeps the original sense.",
    "origin": "Once the characters were swapped, 况 was read as \"situation\" and 愈下 as \"ever lower\", so the phrase read naturally as \"getting worse\". Such re-readings are easy in speech, and over time the new form overtook the original, whose meaning faded from view.",
    "instead": "For \"things keep getting worse\", 每况愈下 is fine and dictionary-recorded. To quote Zhuangzi's sense, use the original 每下愈况 with a short gloss such as \"the humbler the place you look, the clearer the truth\". For a neutral alternative, try 江河日下 (jiāng hé rì xià) or \"steadily declining\".",
    "sources": [
      {
        "label": "Zhuangzi, \"Knowledge Wandered North\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90/%E7%9F%A5%E5%8C%97%E9%81%8A"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Dictionary — 每下愈況",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=28917"
      }
    ]
  },
  "word-candan-jingying": {
    "belief": "\"Cǎn dàn jīng yíng\" (惨淡经营) means running a business that is barely getting by",
    "truth": "It originally meant planning with painstaking effort; Du Fu used it for a painter composing a picture in his mind. The \"business doing badly\" sense is a later drift.",
    "detail": "An early use appears in Du Fu's poem for the painter General Cao Ba. The emperor orders the general to spread out the silk, and then comes the line 意匠惨淡经营中: the painter's imagination is hard at work, planning the composition before the brush touches the silk. Here 意匠 means design in the mind, and 惨淡 means effortful, painstaking, with no sense of bleakness or slump.\n\nTaiwan's Ministry of Education Revised Dictionary defines the phrase as \"to plan with all one's heart; often used of the hardships of starting an enterprise\", quoting a Song poem by Lou Yue about laying out mountains and streams. The dictionary's core is careful planning, with a note of hardship, not poor business results.\n\nToday's news often says a firm \"has 惨淡经营 for years\", meaning trade is poor. That usage grew out of the \"hardship\" shading, and we have not found a dictionary that lists it as a separate sense, so it is best described as a newer, common usage at some distance from the original.",
    "origin": "Each of 惨 and 淡 on its own suggests gloom, so readers took 惨淡 as \"dreary\", then attached it to 经营, giving \"dreary business\". The hardship shading of startup stories nudged it further that way.",
    "instead": "To mean \"working hard to plan and build\", use 惨淡经营 in its original sense and give the context, such as \"he built the little shop up through painstaking effort\". For \"business is slow\", 经营困难 or 生意清淡 will not be misread.",
    "sources": [
      {
        "label": "Du Fu, \"Song of the Painter, for General Cao Ba\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E4%B8%B9%E9%9D%92%E5%BC%95%E8%B4%88%E6%9B%B9%E5%B0%87%E8%BB%8D%E9%9C%B8"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Dictionary — 慘澹經營",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=141897"
      }
    ]
  },
  "mattress-firm-bed": {
    "belief": "If your back hurts, sleep on a hard board bed — the firmer the bed, the better for your back",
    "truth": "For people with chronic low back pain, randomised trials favour a medium-firm mattress over a firm one. 'The harder the better' has no solid evidence behind it.",
    "detail": "The most cited study is a double-blind randomised controlled trial in The Lancet (2003). It assigned 313 adults with chronic non-specific low back pain to either a firm mattress (rated 2.3 on the European standardisation firmness scale) or a medium-firm one (5.6). After 90 days, the medium-firm group did clearly better on pain while lying in bed and on disability. The difference in pain on rising was only borderline. The paper's own opening line notes that a firm mattress is commonly believed to help low back pain, while evidence for that advice was lacking.\n\nLater systematic reviews point the same way. A 2015 review of 24 controlled trials found that a medium-firm, self-adjustable mattress was best for sleep comfort, sleep quality and spinal alignment, and a 2021 review of 39 articles also concluded that medium-firm was better.\n\nSome room for doubt remains. These studies grade mattresses on a firmness scale, mostly in people with chronic back pain, the number of trials is modest, and people differ in what feels right. None tested a bare wooden board specifically, and none said 'softer is better' either. A safe reading is that the evidence does not back the extreme end, and the middle suits most people.",
    "origin": "'A hard bed keeps your spine straight' sounds intuitive, and relatives and some clinic advice have repeated it for a long time. The Lancet paper itself admits at the outset that the belief was widespread yet had little trial evidence behind it, and it was among the first to test it head-on with a randomised, double-blind design.",
    "instead": "Pick a mattress that supports your lower back when you lie down and leaves you comfortable in the morning, which is usually a medium-firm one. Fit is personal. If back pain persists or gets worse, see a doctor about the cause, because the bed is only one factor.",
    "sources": [
      {
        "label": "Kovacs et al., The Lancet 2003 — randomised double-blind trial of mattress firmness and chronic non-specific low back pain",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14630439/"
      },
      {
        "label": "Radwan et al., Sleep Health 2015 — systematic review of mattress designs, sleep quality, pain and spinal alignment",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29073401/"
      },
      {
        "label": "Caggiari et al., J Orthop Traumatol 2021 — which mattress to choose to avoid back pain and improve sleep: systematic review",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34878594/"
      }
    ]
  },
  "soy-breast-cancer": {
    "belief": "Drinking lots of soy milk or eating lots of soy foods pushes oestrogen too high and raises breast cancer risk",
    "truth": "Ordinary dietary soy has not been found to raise breast cancer risk, and Cancer Council Australia states that these foods need not be avoided, breast cancer survivors included.",
    "detail": "A 2011 meta-analysis of 18 prospective studies found that higher soy isoflavone intake was linked to slightly lower breast cancer incidence (relative risk 0.89, 95% CI 0.79–0.99). Split by region, risk was lower in Asian populations (0.76) and showed no link in Western populations (0.97). Higher intake was also linked to lower recurrence (0.84). A 2014 meta-analysis of 35 studies reached the same picture: lower risk in Asian women, before and after menopause, and no association in Western women.\n\nFor women already diagnosed, a 2019 systematic review of 12 articles covering more than 37,000 women with breast cancer found no significant link between soy eaten after diagnosis and overall or breast-cancer-specific survival, and a link with lower recurrence. The authors themselves called the evidence limited.\n\nRoom for doubt: these are almost all observational studies, so they show no sign of harm without proving soy protects. They look at everyday soy foods, and cannot be stretched to high-dose isoflavone supplements. Individual circumstances, especially during treatment, are a matter for the person's own doctor.",
    "origin": "Soy isoflavones are often called 'phytoestrogens', and the word 'oestrogen' sits right in the name. Since breast cancer is tied to oestrogen, it is easy to leap to 'soy foods push oestrogen over the limit'. That leap rests on the name, and population studies have not backed it up.",
    "instead": "Treat soy milk, tofu and other soy foods as ordinary foods, and eat as much or as little as suits your taste and overall diet. If you have a history of breast disease or are in treatment, ask your own doctor. High-dose isoflavone supplements are a separate question and fall outside these studies.",
    "sources": [
      {
        "label": "Dong & Qin, Breast Cancer Res Treat 2011 — meta-analysis of prospective studies on soy isoflavones and breast cancer incidence or recurrence",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21113655/"
      },
      {
        "label": "Chen et al., PLoS One 2014 — meta-analysis of soy isoflavone intake and breast cancer risk in pre- and post-menopausal women",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24586662/"
      },
      {
        "label": "Qiu & Jiang, Eur J Nutr 2019 — systematic review and meta-analysis of soy and isoflavones and breast cancer survival and recurrence",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30382332/"
      },
      {
        "label": "Cancer Council Australia — Information sheet: Soy & isoflavones (these foods need not be avoided, including by breast cancer survivors; supplements not supported)",
        "url": "https://www.cancer.org.au/about-us/policy-and-advocacy/prevention/obesity/related-resources/information-sheet-soy--isoflavones"
      }
    ]
  },
  "protein-kidney": {
    "belief": "Eating too much protein damages your kidneys",
    "truth": "In healthy adults without kidney disease, pooled trials have found no sign that higher protein harms kidney function. The evidence is mostly short-term, and it does not cover people who already have kidney disease.",
    "detail": "A 2018 systematic review and meta-analysis in The Journal of Nutrition pooled 28 randomised controlled trials with 1,358 adults without kidney disease, comparing higher-protein diets (at least 1.5 g per kg of body weight, or at least 20% of energy, or at least 100 g a day) with normal or lower protein intakes. When only end-of-trial glomerular filtration rate (GFR) was compared, the high-protein groups were slightly higher. When change from baseline was compared, the groups did not differ. The authors concluded that higher protein intakes do not adversely affect kidney function in healthy adults.\n\nA second 2018 systematic review, in Advances in Nutrition, covered 26 studies. It also found GFR often higher on more protein but still within the normal range, little change in blood markers of kidney function, and limited, inconsistent evidence on kidney stones.\n\nRoom for doubt: most of the studies ran for under six months, the risk of bias in the trials was not small, and the authors rated certainty as low to very low. Data on many years of high intake are thin. People who already have kidney disease are a different matter, and both reviews excluded them.",
    "origin": "The kidneys deal with the waste products of protein metabolism, and doctors often tell people with kidney disease to limit protein. That advice for patients was most likely stretched into 'it harms everyone'. The rise of protein powders in gym culture has kept the worry circulating.",
    "instead": "For healthy people with no kidney disease, pooled evidence so far does not show that more protein harms the kidneys. How much is right depends on age, activity and health. Anyone with kidney disease, diabetes or another chronic condition should follow their doctor's or dietitian's advice.",
    "sources": [
      {
        "label": "Devries et al., J Nutr 2018 — systematic review and meta-analysis of kidney function in healthy adults on higher versus lower or normal protein diets",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30383278/"
      },
      {
        "label": "Van Elswyk et al., Adv Nutr 2018 — systematic review of renal health in healthy people with protein intake above the US RDA",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30032227/"
      }
    ]
  },
  "milk-mucus": {
    "belief": "Skip milk when you have a cold or cough — it makes you produce more phlegm",
    "truth": "Research so far has not found that drinking milk makes the airways produce more phlegm. That clinging feeling in the throat more likely comes from how milk feels in the mouth.",
    "detail": "The most direct trial came from Adelaide, Australia. Sixty volunteers were given a cold virus (rhinovirus-2) and for 10 days recorded how much milk and dairy they had (from 0 to 11 glasses a day, averaging 2.7) while their used tissues were weighed to measure nasal secretions. Data from 51 people, 510 person-days in all, showed no significant link between milk and dairy intake and congestion symptoms or secretion weight. Interestingly, people who believed 'milk makes mucus' reported more cough and congestion, yet their secretions weighed no more.\n\nIan Balfour-Lynn, a paediatric respiratory doctor at the Royal Brompton Hospital in London, published a review in Archives of Disease in Childhood (online in 2018, in the 2019 issue). He concluded there was no evidence that milk increases airway mucus, and warned that the myth may leave children short of calcium and calories. One explanation he offers is that saliva mixing with milk's emulsion leaves tiny aggregates lingering in the mouth, which feels like extra mucus even though the amount has not changed.\n\nRoom for doubt: direct human trials are few, the one above is a small 1990 study in healthy adults, and it did not look at children or people with asthma. It cannot rule out that some individuals simply feel worse after milk. It only found no overall causal link.",
    "origin": "The idea is very old. Reporting on Balfour-Lynn's review says the 12th-century physician and philosopher Maimonides promoted it early on, and that Dr Spock's hugely popular 1946 baby-care book carried it further. The real, sticky feeling in the mouth after a glass of milk keeps it sounding reasonable.",
    "instead": "Whether to drink milk with a cold is up to how you feel. If it leaves your throat feeling clogged, swapping for something else does no harm. Current research gives no reason to keep children off milk for the sake of 'avoiding phlegm'. If someone has an allergy, lactose intolerance or asthma, follow their doctor's advice.",
    "sources": [
      {
        "label": "Pinnock et al., Am Rev Respir Dis 1990 — milk intake and mucus production in adult volunteers challenged with rhinovirus-2",
        "url": "https://pubmed.ncbi.nlm.nih.gov/2154152/"
      },
      {
        "label": "Balfour-Lynn, Arch Dis Child 2019 — Milk, mucus and myths (review)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30190283/"
      },
      {
        "label": "ScienceAlert — experts bust the myth that drinking milk produces more phlegm (coverage of the Balfour-Lynn review)",
        "url": "https://www.sciencealert.com/experts-bust-myth-that-drinking-milk-produces-more-phlegm-mucus"
      }
    ]
  },
  "film-car-explodes-crash": {
    "belief": "In the movies a car that crashes instantly blows up in a fireball",
    "truth": "Even a post-crash fire is uncommon (about 2.5 to 2.8 per cent of vehicles in fatal crashes), and fires need leaked fuel; the vapour in a sealed tank is too rich to ignite.",
    "detail": "A 2014 evaluation by the US National Highway Traffic Safety Administration reports that in 1991 to 2001, 2.5 to 2.8 per cent of passenger cars and light trucks in fatal crashes had a post-crash fire, and calls such fires 'rare events'. Fatal crashes are the most severe kind; the report gives no figure for the share across all crashes.\n\nThe cause is mostly spilled fuel: the same report says the purpose of the federal fuel system standard, FMVSS 301, is to cut post-crash fires that result from fuel spillage during and after crashes. As for the tank itself, a University of Washington vehicle fire investigation resource, drawing on NFPA 921 definitions, notes that gasoline vapour in a closed tank sits above the upper flammability limit (too rich) and therefore will not ignite.\n\nA fair caveat: leaking fuel can ignite, a fire can be fierce, and battery fires in electric vehicles are a different story. The claim here is narrow: the instant fireball from every bump does not match the statistics.",
    "origin": "Explosions are cheap, loud and easy to film, and for decades films have used the car as a visual exclamation mark. Viewers raised on it assume cars blow up on impact. Crash reports tell a quieter story: fire is the minority outcome and needs leaking fuel and an ignition source.",
    "instead": "You can say: a few crashes end in fire, mainly from spilled fuel catching alight, and the vapour in a closed tank is too rich to burn on its own, so the film fireball is a special effect. In a real crash, get clear of the vehicle and any leaking fuel.",
    "sources": [
      {
        "label": "Jia-Ern Pai, NHTSA, 2014 (DOT HS 812 038) — Evaluation of FMVSS No. 301, Fuel System Integrity, as Upgraded in 2005 to 2009",
        "url": "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/812038"
      },
      {
        "label": "University of Washington, Vehicle Fire Investigation — Flammability Characteristics of Vehicle Fluids: Detailed Definitions",
        "url": "https://depts.washington.edu/vehfire/fuels/definitions.html"
      }
    ]
  },
  "why-airliner-window-bleed-hole": {
    "belief": "The tiny hole at the bottom of an aeroplane window is a drain, or a manufacturing flaw",
    "truth": "It is a bleed (breather) hole: it keeps cabin pressure on the outermost pane only, leaves the middle pane as a backup, and helps stop fogging.",
    "detail": "Airliner windows are built from several panes. The outer pane carries the pressure difference between cabin and sky, and an inner pane stands by as a fail-safe. An Airbus patent puts it plainly: the outer pane only withstands the loads from the differential pressure, and if it fails the cabin pressure can be held by the inner pane. For that split of duties to work, the gap between the panes cannot be a sealed pocket.\n\nThe hole takes care of that. Marlowe Moncur, technology director at GKN Aerospace, which makes passenger windows, told the press that the small bleed hole in the middle pane lets pressure equilibrate between the cabin and the air gap, so that in flight cabin pressure is applied to only the outer pane. A second Airbus patent (US 6592077, an aircraft door window) says the hole through the intermediate pane gives pressure compensation on both sides of that pane and prevents it flexing under load.\n\nThere is a second job. An earlier Airbus anti-fog window patent (US 5884865) describes a ventilation hole near the bottom of the inner pane as existing practice: moist cabin air flows into the gap and can condense on the outer pane. Which pane carries the hole varies with the window design.",
    "origin": "The hole is so small that passengers can only guess: a drain, a drilling slip, something for your ears. The real explanation sits in maintenance manuals and technical patents, and rarely reaches the cabin crew, so the guesses get repeated on travel sites and social media.",
    "instead": "Next time you spot it, you can say: the hole lets the air gap match cabin pressure so the outer pane alone takes the load, with the middle pane held in reserve, and it also helps keep moisture from fogging the window. It is deliberate engineering.",
    "sources": [
      {
        "label": "ScienceAlert — quoting Marlowe Moncur of GKN Aerospace on the bleed hole",
        "url": "https://www.sciencealert.com/here-s-why-there-s-a-tiny-hole-in-airplane-windows"
      },
      {
        "label": "US 8245975 B2 (Airbus Operations GmbH, granted 2012) — Load-supporting and damage-tolerant laminated aircraft window",
        "url": "https://patents.google.com/patent/US8245975B2/en"
      },
      {
        "label": "US 6592077 B2 (Airbus, granted 2003) — Windows with a lens for an aircraft door",
        "url": "https://patents.google.com/patent/US6592077B2/en"
      },
      {
        "label": "US 5884865 A (Airbus predecessor, granted 1999) — Non-fogging aircraft window arrangement",
        "url": "https://patents.google.com/patent/US5884865A/en"
      }
    ]
  },
  "why-beverage-can-domed-bottom": {
    "belief": "The dent in the bottom of a drink can is just cost-cutting, or only decoration",
    "truth": "The domed base is a structural feature: it lets very thin aluminium hold fizzy-drink pressure while using less metal.",
    "detail": "Carbonation pushes on every wall. A flat bottom made of thin aluminium would simply bulge outwards and the can would rock on the table. A bottom pushed inwards into a dome works like an arch: pressure from inside loads it through its shape, so thickness matters less. An article in ASME's magazine explains that can bottoms are domed with a convex tool, and that doming significantly reduces the amount of metal needed while increasing the maximum internal pressure the can can take.\n\nPatents put numbers on it. Ball Corp's US 5836473 (granted 1998) describes raising the 'dome reversal pressure', the pressure at which the bottom is forced out, without increasing the metal thickness, and notes that even a half-thousandth-of-an-inch cut in thickness means a substantial saving at the volumes cans are made. Kaiser Aluminum's US 3979009 (1976) gives a nominal bottom thickness of 0.014 inch for a 12-ounce can against 0.016 inch for a conventional design.\n\nSo the dome is part of why the can can be so thin. Exact shapes differ by maker; the shared principle is strength from geometry.",
    "origin": "People look at the dent and think of wine-bottle punts, wasted space or short-changing. The real engineering reasons live in can-making patents and trade articles, not on the label, so the cost-cutting story fills the gap.",
    "instead": "You can say: the dome trades shape for strength, so a wall only tens of microns thick can still take the internal pressure. The dent is structural engineering and has nothing to do with how much goes inside.",
    "sources": [
      {
        "label": "Michael MacRae, ASME, 2018 — The Comeback of the Aluminum Can, Part 2",
        "url": "https://www.asme.org/topics-resources/content/comeback-aluminum-can-part-2"
      },
      {
        "label": "US 5836473 A (Ball Corp, granted 1998) — Beverage container with increased bottom strength",
        "url": "https://patents.google.com/patent/US5836473"
      },
      {
        "label": "US 3979009 A (Kaiser Aluminum and Chemical Corp, granted 1976) — Container bottom structure",
        "url": "https://patents.google.com/patent/US3979009"
      }
    ]
  },
  "why-train-wheels-conical": {
    "belief": "Train wheels are flat cylinders, and only the inner flange keeps them on the rails",
    "truth": "The tread of a train wheel is slightly conical (commonly around 1 in 20). That taper lets the wheelset centre itself and steer round curves; the flange mainly guides sideways.",
    "detail": "With a conical tread, a wheelset (two wheels on one axle) that drifts to one side has that wheel riding on a larger diameter, so it rolls further per turn and steers the wheelset back to the middle. Wesley Crump of Practical Engineering describes this as the wheelset naturally tending to self-centre, and notes that one US standard uses a 1:20 ratio, so the outside of the main tread is roughly a quarter inch (6 mm) smaller in diameter than the inside.\n\nCurves are where it matters most. The outer rail is longer than the inner rail, and both wheels turn at the same rate on a rigid axle, so cylinders would have to slip. Conical wheels let the outer wheel ride on a larger diameter and the inner on a smaller one. The flange, the lip that projects below the rail head, guides the wheel sideways.\n\nMore taper is not simply better. South African patent US 4294482 says conventional railway vehicles use a straight taper of the order of 1 in 20 as a compromise, and that increasing conicity increases creep forces that cause hunting and lowers the critical speed. Taper and profile vary between railways; 1 in 20 is a common order of magnitude.",
    "origin": "In every diagram the flange is the obvious feature, while a few millimetres of taper across the tread is nearly invisible. 'Flat wheel plus lip' feels natural. The real mechanism lives in the geometry of wheel-rail contact.",
    "instead": "You can say: train wheels have a gentle taper, around 1 in 20 on some standards, that centres them and takes them round bends; the flange guides sideways. Look at a close photo of a wheel and you can see the tread narrow outwards.",
    "sources": [
      {
        "label": "Wesley Crump, Practical Engineering, 2023 — Why Are Rails Shaped Like That?",
        "url": "https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that"
      },
      {
        "label": "US 4294482 A (South African Inventions Development Corp, granted 1981) — Railway wheel tread profile",
        "url": "https://patents.google.com/patent/US4294482"
      }
    ]
  },
  "origin-fortune-cookie-chinese": {
    "belief": "Fortune cookies are a traditional Chinese sweet.",
    "truth": "Fortune cookies have no Chinese tradition behind them; the best evidence points to Japan, with the modern form settling in early 20th-century California.",
    "detail": "Smithsonian Magazine says fortune cookies are most likely of Japanese origin. Researcher Yasuko Nakamachi found family bakeries near a Shinto shrine in Kyoto still making tsujiura senbei, a sesame-and-miso cracker that is larger and browner than the American version and carries its paper fortune outside, held in the cookie's fold. An 1878 Japanese woodblock print shows a man baking senbei on the same kind of hand-operated griddle.\n\nIn the United States the story forks. The Smithsonian piece reports that Chinese and Japanese immigrants each claimed the cookie, and that a 1983 San Francisco court hearing found the modern cookie was born in pre-World War I San Francisco without deciding which nationality owned it. Wikipedia adds that Makoto Hagiwara of San Francisco's Japanese Tea Garden is reported to have served it in the early 1900s, while David Jung of Los Angeles also claimed to have invented it. Who came first is unsettled.\n\nThe part nobody disputes is that it is not a Chinese traditional food. Wikipedia notes that an American manufacturer's 1992 attempt to sell fortune cookies in China was abandoned because they were seen as too American.",
    "origin": "Nineteenth-century Japan, then early twentieth-century California, then the shift in production to Chinese-American firms during and after the wartime internment of Japanese Americans. As Chinese restaurants spread across the United States, the cookie became their usual closing course and was assumed to be Chinese.",
    "instead": "Call it an American Chinese-restaurant sweet that most likely descends from a Japanese cracker. Who first made it in California is disputed, so say so.",
    "sources": [
      {
        "label": "Smithsonian Magazine, 2011: Cracking Open the History of Fortune Cookies",
        "url": "https://www.smithsonianmag.com/arts-culture/cracking-open-the-history-of-fortune-cookies-28538557/"
      },
      {
        "label": "History.com: Fortune cookies, Chinese or Japanese?",
        "url": "https://www.history.com/articles/fortune-cookies-invented-chinese-japanese"
      },
      {
        "label": "Wikipedia: Fortune cookie",
        "url": "https://en.wikipedia.org/wiki/Fortune_cookie"
      }
    ]
  },
  "origin-dst-farmers": {
    "belief": "Daylight saving time was invented to give farmers an extra hour of work.",
    "truth": "Daylight saving began as a wartime fuel-saving measure, and farmers have long been among its opponents.",
    "detail": "Wikipedia records that Germany and Austria-Hungary introduced daylight saving nationally on 30 April 1916 to conserve coal in wartime, and that the US Standard Time Act of 1918 made it a seven-month wartime measure during World War I. The same article calls the idea that it was first adopted for farmers' benefit a common American myth, and says farmers have been one of the strongest lobbying groups against it since it began. Dairy farmers are the stock example, since cows do not shift their milking time with the clock.\n\nPopular Science, quoting the Library of Congress, says farming schedules follow sunrise and sunset, not the clock, and that farmers were the main opponents during World War I. Writing in Farm Progress, an American Farm Bureau Federation communications director says agriculture rallied against it in 1919 and won, and that permanent daylight saving had to wait for the Uniform Time Act of 1966.\n\nThe proposers were not farmers either. According to Wikipedia, Benjamin Franklin's 1784 suggestion that Parisians wake earlier to save candles did not propose changing clocks; the modern idea is credited to Hudson in 1895, with Willett conceiving it independently in 1907.",
    "origin": "The farmer story is widely repeated, and the Farm Progress article admits where it came from is unclear. It sounds plausible because farming depends on daylight, but farm work follows the sun, so shifting the clock mostly gets in the way.",
    "instead": "Say it began as a wartime energy-saving scheme and was later adopted or dropped by each country for its own reasons. Farmers are better described as sceptics than beneficiaries.",
    "sources": [
      {
        "label": "Wikipedia: Daylight saving time",
        "url": "https://en.wikipedia.org/wiki/Daylight_saving_time"
      },
      {
        "label": "Popular Science: 3 things you might not know about daylight saving time",
        "url": "https://www.popsci.com/science/myths-about-daylight-saving-time/"
      },
      {
        "label": "Farm Progress, 2024: Saving daylight didn't start with farmers",
        "url": "https://www.farmprogress.com/farm-life/saving-daylight-didn-t-start-with-farmers"
      }
    ]
  },
  "quote-play-it-again-sam": {
    "belief": "\"Play it again, Sam.\" — Humphrey Bogart in Casablanca",
    "truth": "Nobody says \"Play it again, Sam\" in Casablanca, and Bogart never says it in the film.",
    "detail": "The person asking the pianist to play is Ilsa, played by Ingrid Bergman. Her first line is \"Play it once, Sam, for old times' sake\", and once Sam pretends not to understand, she says \"Play it, Sam. Play As Time Goes By.\" The film-quotes page on Wikiquote records \"Play it\" and \"Play it, Sam\" in the dialogue and notes that \"Play it again, Sam\" never occurs.\n\nTurner Classic Movies' article makes the same point: Bogart never said it in Casablanca, nor in the other Bogart films it mentions.\n\nOne likely booster of the misquotation is Woody Allen's stage comedy Play It Again, Sam, which opened at Broadway's Broadhurst Theatre on 12 February 1969; its hero treats the film's final scene as his guide to life. A play title is easily remembered as film dialogue.",
    "origin": "Casablanca came out in 1942 and has been quoted, parodied and honoured ever since. \"Again\" slipped into retellings because it sounds natural, and the 1969 Broadway title spread that version. No earliest source for the altered line has turned up here.",
    "instead": "For the real line, quote \"Play it, Sam. Play As Time Goes By\" and credit Ilsa. As a joke, \"Play it again, Sam\" is fine; just do not present it as the film's script.",
    "sources": [
      {
        "label": "Wikiquote: Casablanca (film), dialogue",
        "url": "https://en.wikiquote.org/wiki/Casablanca_(film)"
      },
      {
        "label": "TCM: Play it again, Sam",
        "url": "https://www.tcm.com/articles/90473/play-it-again-sam"
      },
      {
        "label": "Wikipedia: Play It Again, Sam (play), Broadway opening 12 February 1969",
        "url": "https://en.wikipedia.org/wiki/Play_It_Again,_Sam_(play)"
      }
    ]
  },
  "word-shizuo-yongzhe": {
    "belief": "\"Shi zuo yong zhe\" simply means the first person to start something, so you can use it for a pioneer.",
    "truth": "The idiom carries a clear negative judgement: it names the person who set a bad precedent.",
    "detail": "Taiwan's Ministry of Education Revised Dictionary defines it as the first person to make human figurines to bury with the dead, and by extension someone who set a bad example. Its illustrative quotation from the Qing novel Jinghua Yuan complains about a bad habit that misleads beginners.\n\nThe source is Mencius, Liang Hui Wang I. Mencius tells the king that fat meat in his kitchens and fat horses in his stables, while his people starve, amounts to leading beasts to eat people. He then recalls Confucius saying of the man who first made human-shaped burial figures: \"may he have no descendants\", because the figures looked like people and were used in their place.\n\nThat curse is where the word gets its weight. For a pioneer of something good, Chinese has plain words such as \"kai chuang zhe\" (founder) or \"dian ji ren\" (cornerstone figure). \"Shi zuo yong zhe\" is kept for whoever started a bad practice.",
    "origin": "A yong is a human-shaped burial figurine. Mencius borrowed Confucius's criticism of the first maker of such figures to attack a ruler's misrule, and the line hardened into an idiom meaning one who began a bad practice. Today it is sometimes read as just \"the one who started it\", which the literal wording invites.",
    "instead": "Use \"founder\" or \"pioneer\" words for good beginnings. Reserve \"shi zuo yong zhe\" for the source of a bad habit or practice.",
    "sources": [
      {
        "label": "Ministry of Education (Taiwan), Revised Chinese Dictionary: shi zuo yong zhe",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=128248"
      },
      {
        "label": "Wikisource: Mencius, Liang Hui Wang I",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E6%A2%81%E6%83%A0%E7%8E%8B%E4%B8%8A"
      }
    ]
  },
  "ice-water-hurts-stomach": {
    "belief": "Drinking ice water hurts your stomach — cold stuff 'freezes' your digestion",
    "truth": "Ice water briefly slows the stomach and gullet down a little, but no evidence turns up that it damages a healthy person's stomach.",
    "detail": "Small controlled experiments do show short-lived effects of cold water. In 11 healthy young men who drank 500 mL of water within 5 minutes, the 2 °C trial had a lower frequency of stomach contractions over the following hour than the 60 °C trial, and the meal that followed was about 19% smaller than after 37 °C water. A 10-person crossover trial found that after a 4 °C liquid meal the temporary slowing of stomach electrical rhythm was larger and lasted longer (about 16 minutes versus about 12 minutes at 37 °C). These are changes lasting minutes to an hour that reverse by themselves, and none of the studies measured damage to the stomach lining.\n\nThere is evidence on the other side too. In a randomised crossover trial of 12 runners running for 2 hours in 35 °C heat, drinking 0.4 °C ice water, 7 °C cool water or 22 °C water made no significant difference to markers of gut injury or to gut symptoms, and the cold drinks blunted the rise in body temperature. Cold water reduces the contraction strength of the oesophagus in healthy people and in people with non-obstructive dysphagia; people with achalasia did not show that response, and health-information sites note that cold water may worsen discomfort in people with achalasia.\n\nWhere to leave room: a 2024 paper proposed that long-term ice-water drinking might be linked to stomach cancer. Its author labels it a hypothesis, built on comparing regions of East Asia, and it presents no new population data. Comparisons like that carry many confounders and are not evidence of harm. No systematic review or long-term follow-up study has answered whether daily ice water hurts the stomach, so the honest summary is: no signal of harm has been seen, and long-term harmlessness has not been proven either.",
    "origin": "The idea that cold drinks injure the spleen and stomach comes from the hot-and-cold framework of traditional Chinese medicine and has been handed down by word of mouth until it became 'icy things hurt your stomach'. It often describes a real sensation: a cold drink on an empty stomach can feel like a tightening. That sensation has a real physiological counterpart (the stomach slows briefly), but no study connects 'briefly uncomfortable' to 'damaged'.",
    "instead": "Healthy people need not worry that ice water will 'freeze' the stomach. If cold drinks make your stomach uncomfortable, switching to room-temperature water is perfectly reasonable. People with oesophageal motility problems (such as achalasia), recurrent stomach pain or trouble swallowing should follow their doctor's advice; they are outside what this card covers.",
    "sources": [
      {
        "label": "Fujihira et al., Eur J Nutr 2020;59(1):103-109 — effect of water temperature on gastric motility and energy intake in healthy young men (11-person randomised crossover)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30617417/"
      },
      {
        "label": "Verhagen et al., Neurogastroenterol Motil 1998;10(2):175-181 — effect of meal temperature on gastric myoelectrical activity",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9614676/"
      },
      {
        "label": "Snipe & Costa, J Sci Med Sport 2018;21(8):771-776 — water temperature during exertional heat stress and gut injury and symptoms",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29371075/"
      },
      {
        "label": "Elvevi et al., J Neurogastroenterol Motil 2014;20(1):79-86 — cold water and oesophageal motility in achalasia and non-obstructive dysphagia",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24466448/"
      },
      {
        "label": "Taghizadeh-Hesary, Oncol Ther 2024;12(4):629-646 — is chronic ice-water ingestion a gastric cancer risk factor? (self-described hypothesis)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39231856/"
      },
      {
        "label": "Healthline (medically reviewed, updated May 2026) — is drinking cold water bad for you?",
        "url": "https://www.healthline.com/health/is-drinking-cold-water-bad-for-you"
      }
    ]
  },
  "free-range-egg-more-nutritious": {
    "belief": "Village free-range eggs (tu ji dan) are more nutritious than ordinary supermarket eggs, and the darker the yolk the better",
    "truth": "For the same breed of hen, protein and cholesterol are similar in free-range and caged eggs; the more extensive the system, the more some fatty acids, carotenoids and vitamins A and E tend to creep up, but the differences are small and depend on feed. No dedicated native-breed comparison was found, and yolk colour is no measure of nutrition.",
    "detail": "The most direct comparison comes from North Carolina State University: 500 Hy-Line Brown hens hatched together and given the same care, vaccination, lighting and feed, with the only difference being access to a range. Cholesterol was practically identical (about 165 versus 163 mg per 50 g egg), and vitamins A and E did not differ. Range eggs had somewhat more total and polyunsaturated fat, and n-3 fatty acids were 0.17% versus 0.14%. A small Nova Scotia comparison (one farm, one supermarket) of family-farm free-range eggs and supermarket caged eggs found no significant difference in protein (10.6% versus 9.7%, P = 0.3), and free-range yolks had slightly less cholesterol (about 253 versus 263 mg per extra-large yolk).\n\nA 2024 study of UK retail eggs (caged, free-range, organic, extensive organic) found that some desirable fatty acids, carotenoids and vitamins A and E fell as production intensity rose, which partly supports the folk belief, although caged and free-range mostly did not differ significantly, and vitamins D3, B2 and B9 were unaffected by the production system. A 2018 USDA study of minerals concluded that differences among housing systems were small and unlikely to have a substantial effect on human nutrition. Yolk colour can be adjusted through pigment sources in the feed (a 2026 Chinese Academy of Agricultural Sciences trial notes that marigold-derived lutein is widely used to enhance yolk pigmentation), so depth of colour does not tell you how nutritious an egg is.\n\nOne safety side note: within the same region, free-range eggs may carry more heavy metals. A 2026 study covering five Chinese cities and three mining areas found higher heavy-metal levels in free-range eggs than in commercial eggs in the same region, although every sample met China's national food safety standards; the authors flag polluted areas as the concern. These are mostly one-off sampling comparisons. There is no systematic review, and breeds (including local Chinese breeds), feed and location all vary, so there is no reliable single number for how much more nutritious 'village eggs' are overall.",
    "origin": "Hens that scratch around the village eat insects, greens and mixed grains, and their eggs often have a deeper yolk and stronger flavour than eggs from industrial feed. Add the higher price and small supply, and 'the expensive one must be the nourishing one' became common sense. Yolk colour can be adjusted with pigment sources in the feed, such as marigold-derived lutein, so a deep yellow does not mean more nutrition.",
    "instead": "Choose eggs for taste, price, animal welfare and origin, all of which are fair reasons. If the aim is 'more protein' or 'more nourishing', the evidence this site found does not support paying extra. With any type of egg, the general practice is to cook it through and keep it refrigerated. This is a general, population-level pattern and not personal medical advice.",
    "sources": [
      {
        "label": "Anderson KE, Poult Sci 2011;90(7):1600-1608 — fatty acid, cholesterol and vitamin A and E composition of eggs from caged and range hens",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21673178/"
      },
      {
        "label": "English MM, PeerJ 2021;9:e11357 — chemical composition of free-range and conventionally farmed eggs in rural Nova Scotia",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33987025/"
      },
      {
        "label": "Chatzidimitriou et al., Food Chem 2024;454:139783 — variation in nutritional quality in UK retail eggs",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38795627/"
      },
      {
        "label": "Heflin et al., Poult Sci 2018;97(5):1605-1613 — mineral content of eggs by hen strain, age and rearing environment",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29471499/"
      },
      {
        "label": "Li et al., PeerJ 2026;14:e20896 — heavy metal concentrations in Chinese chicken eggs, urban versus mining areas",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41836168/"
      },
      {
        "label": "Gao et al., Poult Sci 2026;105(12):107777 — dietary marigold-derived lutein and egg yolk pigmentation and deposition in laying hens",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42767188/"
      }
    ]
  },
  "washing-hair-often-hair-loss": {
    "belief": "Washing your hair too often makes it fall out — a handful in the shower means you have damaged it",
    "truth": "The dermatology bodies do not list shampooing as a cause of hair loss; the clump in the drain is mostly hair that was due to fall out anyway.",
    "detail": "Each hair cycles through growth, regression and resting phases, and resting hairs are eventually shed. The American Academy of Dermatology says shedding 50 to 100 hairs a day is normal, and the NHS likewise says we can lose between 50 and 100 hairs a day, often without noticing. The movement of fingers and water while washing dislodges hairs that were already loose, so they show up all at once in your hand and the drain. Cleveland Clinic, quoting a dermatologist, calls shedding while bathing normal routine shedding, and notes that people who wash less often may see a normal increase in shedding on wash days because several days' worth comes out together.\n\nThe things that do increase shedding, according to the AAD, include major weight loss, childbirth, intense stress, high fever, surgery, recovery from illness and stopping birth control pills; the NHS lists illness, stress, cancer treatment, weight loss and iron deficiency, plus inherited pattern baldness. When the AAD talks about wash-related damage it means technique (rubbing shampoo hard into the lengths, tugging while combing, which it says can lead to hair loss); it does not list how often you wash as a cause. Cleveland Clinic adds that if you wash every single day and shedding is unusually high, it is worth cutting down on washing and conditioning.\n\nThe limits of the evidence: this site found no randomised trial comparing washing frequencies with hair loss, and no systematic review, so the above rests mostly on health-organisation explainers. A 2026 Argentine case-control study (115 patients with frontal fibrosing alopecia versus 112 controls) found daily washers had lower odds of the condition (adjusted OR 0.31) and infrequent washers higher; that is observational, concerns one uncommon type of hair loss, and the authors stress that causation is unclear. So the fair summary is that no signal has been seen that frequent washing causes hair loss, and that does not mean more washing is better.",
    "origin": "A clump of hair in your hand is visually striking, and it is easy to blame whatever you were just doing. Add the older idea that scalp oil 'feeds' the hair so you should wash less, plus marketing for anti-hair-loss shampoos, and a normal daily shedding gets read as damage from washing.",
    "instead": "Set your washing frequency by how oily your scalp gets and what feels comfortable. Massage the shampoo into the scalp with your fingertips and let the lather rinse down through the lengths rather than pulling or scrubbing. If shedding suddenly increases, bald patches appear, or thinning keeps going for months, see a dermatologist or GP to find the real cause.",
    "sources": [
      {
        "label": "American Academy of Dermatology — Do you have hair loss or hair shedding? (50–100 hairs a day is normal; common triggers of heavier shedding)",
        "url": "https://www.aad.org/public/diseases/hair-loss/insider/shedding"
      },
      {
        "label": "American Academy of Dermatology — How to stop damaging your hair (washing technique and damage)",
        "url": "https://www.aad.org/public/diseases/hair-loss/insider/stop-damage"
      },
      {
        "label": "NHS — Hair loss (50–100 hairs a day; common causes)",
        "url": "https://www.nhs.uk/conditions/hair-loss/"
      },
      {
        "label": "Cleveland Clinic — How Much Hair Is Normal To Lose in the Shower?",
        "url": "https://health.clevelandclinic.org/how-much-hair-is-normal-to-lose-in-the-shower"
      },
      {
        "label": "Ko et al., Skin Appendage Disord 2026;12(2):142-147 — hair care habits and frontal fibrosing alopecia, case-control study (observational)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41409529/"
      }
    ]
  },
  "evening-exercise-ruins-sleep": {
    "belief": "Exercising in the evening winds you up, so you can't sleep afterwards",
    "truth": "Systematic reviews find that evening exercise generally leaves sleep intact; however, vigorous exercise ending within about an hour of bedtime, and evening moderate-to-vigorous exercise in general, may affect falling asleep, total sleep time or how continuous sleep is.",
    "detail": "A 2019 systematic review and meta-analysis from ETH Zurich pooled 23 studies of single evening exercise sessions against no exercise in healthy adults. Evening exercise lengthened REM latency by about 7.7 minutes, increased slow-wave (deep) sleep by about 1.3 percentage points and reduced stage 1 (light) sleep by about 0.9 points. The authors concluded that the studies do not support the hypothesis that evening exercise harms sleep, and if anything point the other way.\n\nThey also flagged two conditions. The higher the exercise intensity relative to a person's usual activity, the lower the sleep efficiency and the more time spent awake at night, and vigorous exercise ending 1 hour or less before bed might impair sleep onset, total sleep time and sleep efficiency. A 2026 systematic review and meta-analysis of 16 randomised trials comparing morning with evening exercise found no clear overall advantage of morning exercise for most sleep outcomes, but evening exercisers spent a little more time awake after falling asleep (SMD −0.51). The authors caution about small-study effects, say the difference was more evident at higher intensities, and suggest that evening moderate-to-vigorous exercise may impair sleep continuity.\n\nSo the overall picture is that timing itself matters little, while intensity and proximity to bedtime are what count. Most of these trials involved healthy adults observed over short periods, so the findings may not carry over to people with insomnia or other sleep disorders.",
    "origin": "Exercise raises heart rate, body temperature and adrenaline, so 'a workout at night keeps you wired' sounds logical, and it long featured in sleep-hygiene advice. The real variables are how hard you train and how close to bedtime, and in retelling those got squashed into 'don't exercise in the evening'.",
    "instead": "Most healthy adults do not need to give up evening exercise; the benefit of exercising at all usually outweighs the choice of time. A safer approach is to finish hard sessions more than an hour before bed and use gentle activity such as a walk or stretching close to bedtime, and to move the workout earlier if you notice you sleep badly after it. People with insomnia or a sleep disorder should follow their doctor's advice.",
    "sources": [
      {
        "label": "Stutz, Eiholzer & Spengler, Sports Med 2019;49(2):269-287 — effects of evening exercise on sleep in healthy participants: systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30374942/"
      },
      {
        "label": "Souabni et al., Sleep Med Rev 2026;90:102358 — morning versus evening exercise and sleep: systematic review with meta-analysis of RCTs",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42632303/"
      },
      {
        "label": "Pajareya et al., Sleep Breath 2025;29(5):304 — evening exercise, anthropometric indices, metabolic profiles and sleep health: systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41032147/"
      },
      {
        "label": "Sleep Foundation — Exercise and Sleep: How Working Out Affects Sleep (updated November 2026)",
        "url": "https://www.sleepfoundation.org/physical-activity/exercise-and-sleep"
      }
    ]
  },
  "why-lego-brick-hollow-tubes": {
    "belief": "Those hollow tubes under a LEGO brick are only there to save plastic",
    "truth": "In the 1961 patent for the LEGO brick, the tubes are coupling parts: each one sits at the centre of a square of four studs and clamps against them, so bricks can be joined in many offset positions.",
    "detail": "The patent is US 3,005,282, \"Toy Building Brick\", by Godtfred Kirk Christiansen of Denmark, filed on 28 July 1958 and granted on 24 October 1961, with a Danish priority date of 28 January 1958. The specification states its principal object up front: better coupling means for clamping bricks together in any desired relative position, giving a vast variety of combinations.\n\nThe structure is a row of studs (the patent's \"primary projections\") on top and a hollow cavity underneath, in which stand the \"secondary projections\", the tubes. Their position is deliberate: each tube is co-axial with the centre of a square defined by four studs, and its cross-section touches the four stud cross-sections. The patent adds that hollow blocks with internal projections were already known, but there the internal projections were co-axial with the studs; this design differs. When two bricks are joined, a tube is clamped between four studs of the other brick, or a pair of studs is clamped between a tube and a wall. The tubes may also have longitudinal slits, which the patent says increase the clamping effect.\n\nA note on scope: this is the 1958 patent text, and production bricks may have been refined since. The patent does not mention saving material as a reason; the reasons it gives are clamping and variety of assembly.",
    "origin": "An empty underside with a row of posts looks like a moulded part hollowed out to save material. That is a reasonable guess; no clear first source for the idea turned up.",
    "instead": "Next time, turn a LEGO brick over and look at the tubes in the middle: they are the clips between bricks, working in pairs with the studs above. For why a small part looks the way it does, the patent is often faster than guessing.",
    "sources": [
      {
        "label": "Christiansen / Interlego A.G., US Patent 3,005,282 \"Toy Building Brick\" (1961): stud and tube clamping structure",
        "url": "https://patents.google.com/patent/US3005282A/en"
      }
    ]
  },
  "why-convex-mirror-closer-warning": {
    "belief": "The line \"Objects in mirror are closer than they appear\" is just a legal disclaimer",
    "truth": "Under US federal safety standards, a car that uses a convex mirror on the passenger side must carry that sentence. The curve buys a wider view and costs a smaller image that looks farther away, which is what the warning is about.",
    "detail": "US Federal Motor Vehicle Safety Standard 111 (49 CFR 571.111) allows a passenger car's passenger-side outside mirror to be either unit magnification or convex. Where a convex mirror is used to meet the requirement, the words \"Objects in Mirror Are Closer Than They Appear\" must be permanently and indelibly marked at the lower edge of the reflective surface, in letters 4.8 to 6.4 mm high; the standard also sets the average radius of curvature between 889 and 1,651 mm.\n\nThe optics are not mysterious. A convex mirror forms an upright, reduced virtual image. A Plus magazine article notes that a typical flat wing mirror gives a field of view only 15 to 20 degrees wide; curving the mirror fits more of the scene into the same space, so everything shrinks and objects appear farther away than they are; the article lists distortion and the difficulty of judging distance as the price of a convex mirror. The Physics LibreTexts section \"The Driving Mirror\" says the passenger-side mirror is usually convex, forms an erect, diminished, virtual image, and carries this inscription.\n\nThis cites the US federal standard; other countries and regions have their own mirror rules and may not require the same wording.",
    "origin": "The line does look like the \"caution, hot\" disclaimers printed on many products, so plenty of people read it that way. But its content is an optical fact, and in the US a standard requires it in writing.",
    "instead": "Set the passenger-side mirror before you drive, and remember that a convex mirror gives a wide view, so leave extra margin when judging distance. Before changing lanes, a glance at the blind spot as well as the mirror is the safer habit.",
    "sources": [
      {
        "label": "U.S. eCFR, 49 CFR 571.111 (FMVSS 111): convex mirror allowed on passenger side; warning marking and radius of curvature",
        "url": "https://www.ecfr.gov/current/title-49/section-571.111"
      },
      {
        "label": "Marianne Freiberger, Plus magazine 2012: Watch out, it's behind you! (flat mirror 15-20 degree view; convex gives wider view, smaller image)",
        "url": "https://plus.maths.org/content/watch-out-its-behind-you"
      },
      {
        "label": "Jeremy Tatum, Geometric Optics, Physics LibreTexts: 3.1 The Driving Mirror",
        "url": "https://phys.libretexts.org/Bookshelves/Optics/Geometric_Optics_(Tatum)/03%3A_Optical_Instruments/3.01%3A_The_Driving_Mirror"
      }
    ]
  },
  "film-meteorite-lands-red-hot": {
    "belief": "In films a meteorite hits the ground glowing red-hot and smoking, too hot to touch",
    "truth": "A meteorite usually lands cold, or at most a little warm. Passing through the air melts only a thin outer layer, and the heat has no time to reach the interior; some freshly fallen stones have even been reported with frost on them.",
    "detail": "Randy Korotev, a meteorite scientist at Washington University in St. Louis, puts it plainly on his meteorite information site: meteorites land cold, or maybe a bit warm, but they do not land hot. His reasons: they come from the cold of space; the outer surface does melt on the way through the air (the University of Arizona's Lunar and Planetary Laboratory gives temperatures as high as about 1000 degrees C), but the molten material keeps ablating away so heat does not get deep; rock conducts heat poorly; and the stone stops glowing about 7 miles up, then falls through air that is not hot. He also notes that frost has been reported on the outside of some recently fallen meteorites.\n\nThe Meteoritical Society's page agrees, saying meteorites do not glow or feel unusually warm to the touch, and that this runs contrary to the image in movies and fiction. Christopher Baird, an associate professor of physics at West Texas A&M University, cites a meteoritics textbook: atmospheric transit takes only about a minute, while heat conduction through stone or even iron takes much longer, so the heating does not significantly affect the interior.\n\nSome room for nuance: the fusion crust itself can be briefly warm. Korotev records one case where a finder felt the interior icy cold while the crust-covered sides were warm, and the warmth soon faded. This is about meteorites you can pick up; a body big enough to blast a large impact crater is a different matter.",
    "origin": "The fireball streaking across the sky is so striking that screen stories carry it on past landing: red glow, smoke, scorched earth. No single film was traced as the source, so this is a reasonable inference.",
    "instead": "Next time, remember that the blazing fireball overhead usually ends as a cold, dark stone wrapped in a thin, glassy black crust.",
    "sources": [
      {
        "label": "Randy L. Korotev, Washington University in St. Louis, Some Meteorite Information: Hot rock",
        "url": "https://sites.wustl.edu/meteoritesite/items/hot-rock"
      },
      {
        "label": "The Meteoritical Society: Meteorites (they do not glow or feel unusually warm)",
        "url": "https://meteoritical.org/meteorites"
      },
      {
        "label": "Christopher S. Baird, Science Questions with Surprising Answers, 2012: What makes meteorites so hot that you can't touch them?",
        "url": "https://wtamu.edu/~cbaird/sq/2012/12/13/what-makes-meteorites-so-hot-that-you-cant-touch-them/"
      },
      {
        "label": "University of Arizona Lunar and Planetary Laboratory: Meteorite Physical Characteristics (how fusion crust forms)",
        "url": "https://lpl.arizona.edu/outreach/meteorites/meteorite-physical-characteristics"
      }
    ]
  },
  "film-jurassic-park-raptor-real-velociraptor": {
    "belief": "The big, scaly raptors in Jurassic Park are what a real Velociraptor looked like",
    "truth": "A real Velociraptor was about the size of a turkey and had feathers, with quill knobs on its forearm bone. The film's bigger animal is closer to its relative Deinonychus.",
    "detail": "The Natural History Museum in London says the real Velociraptor was around the size of a turkey, and that the cinematic star was more like the related Deinonychus. Materials from the American Museum of Natural History, carried by ScienceDaily in 2007, gave roughly 5 feet (about 1.5 metres) long and about 30 pounds (about 14 kg); estimates differ between studies.\n\nThere is direct fossil evidence for feathers. In 2007 Alan Turner, Peter Makovicky and Mark Norell reported in Science quill knobs on the forearm of Velociraptor mongoliensis, the attachment points for secondary feathers, direct evidence of feathers in a clearly flightless dinosaur. Dr Susie Maidment, one of the Museum's dinosaur experts, says that in 1993 people did think Velociraptor and Deinonychus looked naked, but since then so many feathered dinosaurs have turned up that it is now certain they were covered in feathers. One caveat: quill knobs prove feathers on the forearm, and the extent of the body covering is inferred from that and from relatives preserved with full plumage.\n\nThe film's animal came from a minority view of the time. Darren Naish writes on the Scientific American blog that novelist Michael Crichton followed a proposal in Greg Paul's 1988 book that folded Deinonychus into Velociraptor, so the film's \"Velociraptor\" is really a slightly enlarged Deinonychus. He adds that a featherless look matched the mainstream view back then.",
    "origin": "The 1990 novel and 1993 film made the name Velociraptor famous, and the animals on screen took their size from a minority classification of the day, while their scaly look came from the mainstream picture of dinosaurs at the time. Two decades of new fossils redrew that picture, but the screen image stuck.",
    "instead": "Next time you hear \"Velociraptor\", picture a turkey-sized animal with long feathers on its arms. The larger hunter from the film corresponds to Deinonychus, which by today's understanding was most likely feathered too.",
    "sources": [
      {
        "label": "Natural History Museum, London: Velociraptor facts (turkey-sized, feathered)",
        "url": "https://www.nhm.ac.uk/discover/velociraptor-facts.html"
      },
      {
        "label": "Natural History Museum, London: Debunking dinosaur myths and movie misconceptions",
        "url": "https://www.nhm.ac.uk/discover/debunking-dinosaur-myths-and-movie-misconceptions.html"
      },
      {
        "label": "Turner, Makovicky & Norell, Science 2007: Feather quill knobs in the dinosaur Velociraptor (PubMed abstract)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17885130/"
      },
      {
        "label": "Darren Naish, Scientific American Tetrapod Zoology: 25 Years after Jurassic Park, Part 1",
        "url": "https://www.scientificamerican.com/blog/tetrapod-zoology/25-years-after-jurassic-park-part-1/"
      },
      {
        "label": "ScienceDaily 2007: Velociraptor had feathers (length and weight)",
        "url": "https://www.sciencedaily.com/releases/2007/09/070920145402.htm"
      }
    ]
  },
  "quote-elementary-my-dear-watson": {
    "belief": "\"Elementary, my dear Watson.\" —Sherlock Holmes",
    "truth": "Holmes never says the full line anywhere in Conan Doyle's 56 short stories and four novels. It was stitched together from two separate habits of his, then spread by newspaper jokes, a novel and film.",
    "detail": "The nearest thing is in \"The Crooked Man\" (The Strand Magazine, July 1893). Holmes turns up late at night, guesses that Watson has had a busy day, and when Watson exclaims \"Excellent!\" he answers with a single word, \"Elementary,\" before explaining his reasoning. \"My dear Watson\" appears one paragraph earlier, in a different sentence, so the two phrases are separated by some dialogue and sit in the wrong order. Another line people sometimes recall comes from The Hound of the Baskervilles (1901): \"Interesting, though elementary.\"\n\nThe full sentence took much longer to reach print. Quote Investigator's earliest exact match is in The Globe (London) on 27 February 1908, and by 1909 to 1911 American newspapers were already using it as a stock quip. In P. G. Wodehouse's Psmith, Journalist (chapter 19), Psmith murmurs \"Elementary, my dear Watson, elementary\"; the novel ran as a magazine serial in 1909 to 1910 and came out as a book in 1915. Wikiquote records that the 1929 film The Return of Sherlock Holmes, the first Sherlock Holmes sound film, ends with Holmes saying it, and from then on the line was glued to his image.\n\nWho first joined the two phrases is unknown, so \"earliest found\" is as far as the record goes. No one can be named as its inventor.",
    "origin": "Holmes really does call his conclusions \"elementary\" and really does address Watson as \"my dear Watson\", so readers' memories merged the two. Newspaper parodies in the early 1900s treated it as a ready-made line, and later a novel and films fixed it in place. Quote Investigator's view is that it grew out of readers' recollections of the stories; the person who first put it together has not been found.",
    "instead": "Call it \"the line everyone associates with Holmes\" and note that it comes from later popular culture. If you want the original, quote the lone \"Elementary\" from \"The Crooked Man\" and give the story as the source.",
    "sources": [
      {
        "label": "Project Gutenberg, Arthur Conan Doyle, The Memoirs of Sherlock Holmes (full text of \"The Crooked Man\")",
        "url": "https://gutenberg.org/cache/epub/834/pg834-images.html"
      },
      {
        "label": "Quote Investigator, 2016: Elementary, My Dear Watson (timeline of earliest uses)",
        "url": "https://quoteinvestigator.com/2016/07/14/watson/"
      },
      {
        "label": "Wikiquote, Sherlock Holmes (no full line in Doyle; Wodehouse and the 1929 film)",
        "url": "https://en.wikiquote.org/wiki/Sherlock_Holmes"
      },
      {
        "label": "Project Gutenberg, P. G. Wodehouse, Psmith, Journalist (chapter 19)",
        "url": "https://gutenberg.org/cache/epub/2607/pg2607-images.html"
      },
      {
        "label": "Wikipedia, Psmith, Journalist (serial and book dates)",
        "url": "https://en.wikipedia.org/wiki/Psmith,_Journalist"
      }
    ]
  },
  "quote-houston-we-have-a-problem": {
    "belief": "\"Houston, we have a problem.\" —the Apollo 13 astronauts",
    "truth": "The real radio call used the past-perfect \"Houston, we've had a problem here\", meaning \"something just went wrong\". The present-tense \"we have a problem\" is the 1995 film's line.",
    "detail": "NASA's history page records what happened about 55 hours into Apollo 13, shortly after an oxygen tank failed. Command module pilot Jack Swigert reported first: \"Okay, Houston, we've had a problem here.\" The capsule communicator, Jack Lousma, asked them to say again, and Commander Jim Lovell followed with the detail that they had had a main B bus undervolt. Lovell's own chapter in NASA's Apollo Expeditions to the Moon is titled \"Houston, We've Had a Problem\".\n\nWikipedia's article notes that Ron Howard's 1995 film Apollo 13, with Tom Hanks as Lovell, shortened the line to \"Houston, we have a problem\". As the article relays it, the screenwriter, William Broyles Jr., felt the original past tense sounded less dramatic, as if the trouble were already over, while the present tense made the crisis feel live.\n\nThe two versions mean nearly the same thing, and either is fine in casual speech. What is worth knowing is that the film edited the line for drama, and the real call was much calmer.",
    "origin": "The film line is shorter and punchier, was quoted widely after release, and gradually replaced the version in the record. Wikipedia adds that the present-tense wording had already appeared a few times before the film, so the film seems to have carried it to its widest audience.",
    "instead": "To quote the real call, write \"Houston, we've had a problem\". If you mean the movie's line, say it is a line from the film Apollo 13.",
    "sources": [
      {
        "label": "NASA, 2020: 50 Years Ago: \"Houston, We've Had a Problem\"",
        "url": "https://www.nasa.gov/history/houston-weve-had-a-problem/"
      },
      {
        "label": "NASA SP-350, James A. Lovell, Apollo Expeditions to the Moon, chapter 13: Houston, We've Had a Problem",
        "url": "https://www.nasa.gov/wp-content/uploads/static/history/SP-350/ch-13-1.html"
      },
      {
        "label": "Wikipedia, Houston, we have a problem (original wording versus the film's)",
        "url": "https://en.wikipedia.org/wiki/Houston,_we_have_a_problem"
      }
    ]
  },
  "origin-cinco-de-mayo-independence-day": {
    "belief": "Cinco de Mayo, 5 May, is Mexican Independence Day",
    "truth": "Cinco de Mayo marks the Battle of Puebla on 5 May 1862, when Mexican forces beat an invading French army. Mexican Independence Day is 16 September.",
    "detail": "According to History.com, 5 May commemorates the 1862 Battle of Puebla, where a Mexican army led by Texas-born General Ignacio Zaragoza defeated better-equipped French forces. Estimates put the Mexican side at 2,000 to 5,000 fighters (the numbers are disputed) against about 6,000 French troops; the French lost nearly 500 soldiers and the Mexicans fewer than 100. Independence Day is 16 September, marking Miguel Hidalgo's 1810 call to arms against Spanish rule, more than 50 years before Puebla.\n\nInside Mexico the day is observed mainly in the state of Puebla, with parades and re-enactments of the battle. It is not a federal holiday, and for many Mexicans it is an ordinary day. National Geographic says it is celebrated only sporadically in Mexico, chiefly in Puebla and a few larger cities.\n\nIn the United States the picture is very different. According to National Geographic, the holiday became popular in the 1950s and 1960s, partly helped by the Good Neighbor policy; Chicano activists in the 1960s embraced it to build pride among Mexican Americans; and from the 1980s companies marketed it to a growing young Hispanic market, so it became a party day for many people.",
    "origin": "The day is much livelier in the United States than in Mexico, and its name is just a date, while the biggest national holiday looks to outsiders like it should be independence day. Mixing the two is an easy slip. That is a reasonable inference; no source we opened traces where the mix-up began.",
    "instead": "Say \"Cinco de Mayo commemorates the 1862 Battle of Puebla\", and give 16 September for Mexican Independence Day. When talking to Mexican friends, ask how their family marks the day; the answer is often more interesting than the party version.",
    "sources": [
      {
        "label": "History.com: Cinco de Mayo",
        "url": "https://www.history.com/topics/holidays/cinco-de-mayo"
      },
      {
        "label": "National Geographic: Why Cinco de Mayo is celebrated more in the U.S. than Mexico",
        "url": "https://www.nationalgeographic.com/history/article/cinco-de-mayo-history"
      }
    ]
  },
  "cranberry-juice-uti": {
    "belief": "Got a bladder infection? Drink cranberry juice and it will clear up",
    "truth": "No randomised trial of cranberry as a treatment for urinary tract infection has been found. The evidence is about prevention, and only in some groups of people.",
    "detail": "A Cochrane review published in December 2023 looked specifically at cranberries for treating UTIs. Its search ran to 1 August 2023 and found no randomised controlled trial that met the inclusion criteria (seven studies were excluded for wrong design, mixed interventions or no relevant outcomes, and one was ongoing with unknown status). The authors concluded there is currently no good-quality evidence that it works as a treatment. That is a gap in the evidence. It does not mean it was tested and failed.\n\nPrevention is the other half of the story. A Cochrane update published in November 2023 included 50 studies with 8857 participants. Twenty-six of them (6211 people) could be pooled, and cranberry products reduced the risk of symptomatic, culture-verified UTI (RR 0.70, 95% CI 0.58–0.84, moderate certainty, though results varied a lot between studies, I² = 69%). By group: women with recurrent UTIs RR 0.74 (0.55–0.99; 8 studies, 1555 people), children RR 0.46 (0.32–0.68; 5 studies, 504), and people prone to infection after a medical procedure RR 0.47 (0.37–0.61; 6 studies, 1434).\n\nThe same review found no clear benefit in other groups: elderly people in care facilities (RR 0.93, 0.67–1.30; 3 studies, 1489 people), pregnant women (RR 1.06, 0.75–1.50; 3 studies, 765), and adults with neuromuscular bladder dysfunction who cannot empty the bladder fully (RR 0.97, 0.78–1.19; 3 studies, 464; low certainty). Two studies (385 people) compared cranberry directly with antibiotics and saw no difference (RR 1.03, 0.80–1.33). Whether juice or tablets, or one dose or another, works better is unclear because the certainty is very low. Gastrointestinal side effects probably did not differ from the comparison groups (RR 1.33, 1.00–1.77).\n\nRoom for doubt: these findings are about preventing repeat infections in particular groups. They cannot be turned around into 'drink it once you are infected'. The UK's NHS page says the same: cranberry products may help prevent bladder infections in people who keep getting them, but there is no evidence they ease symptoms or treat an infection that has already started.",
    "origin": "The background section of the Cochrane review explains that cranberries contain proanthocyanidins (PACs), which inhibit a type of E. coli from sticking to the cells lining the bladder, and that cranberry products have been used widely for decades to prevent (and treat) UTIs. 'There is some evidence for prevention' is a half-sentence that easily slides into 'drink it when you have one'.",
    "instead": "When urinary symptoms appear, cranberry juice is not a treatment. The NHS lists when to contact a doctor or 111 promptly: men, people aged 65 or over, children aged 15 or under, pregnancy, diabetes, a catheter or a weakened immune system, a high or low temperature or shivering, lower tummy pain or pain in the back just under the ribs, blood in the urine, frequent recurrences, or symptoms that worsen quickly or do not improve within 48 hours. If infections keep coming back and you are considering cranberry for prevention, it is worth discussing with a doctor; it can be high in sugar, the NHS advises asking a doctor first in pregnancy, and people taking warfarin should avoid it.",
    "sources": [
      {
        "label": "Jepson, Mihaljevic & Craig, Cochrane Database Syst Rev 2023;12:CD001322 — Cranberries for treating urinary tract infections (no eligible randomised trials found)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38096261/"
      },
      {
        "label": "Williams et al., Cochrane Database Syst Rev 2023;11:CD001321 — Cranberries for preventing urinary tract infections (50 studies, 8857 people)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37947276/"
      },
      {
        "label": "NHS (UK) — Urinary tract infections (UTIs): when to get help; cranberry products",
        "url": "https://www.nhs.uk/conditions/urinary-tract-infections-utis/"
      }
    ]
  },
  "bed-rest-back-pain": {
    "belief": "If you wrench your back, the best thing is to lie in bed for a few days",
    "truth": "For acute low back pain, trials found advice to rest in bed no better than advice to stay active, and the latter slightly ahead. For sciatica the two were about the same.",
    "detail": "A Cochrane review published in 2010 (searched to May 2009) pooled ten randomised trials comparing advice to rest in bed with advice to stay active. For acute low back pain, two trials (401 people in all) showed small advantages for staying active in pain relief (standardised mean difference 0.22, 95% CI 0.02–0.41) and in functional status (0.29, 0.09–0.49). For sciatica, moderate-quality evidence showed little or no difference between the two kinds of advice in pain (-0.03, -0.24–0.18) or function (0.19, -0.02–0.41). Compared with exercises or physiotherapy, low-quality evidence (three trials with 931 people for acute low back pain; one trial with 250 people for sciatica) also showed little or no difference.\n\nSo the fair summary is that bed rest showed no benefit and staying active did slightly better, by a small margin. The evidence for that edge in acute low back pain is only moderate, and the authors themselves wrote that further research is very likely to change confidence in the estimate. What was compared was the advice given, and 'stay active' means carrying on with ordinary daily things as far as you can, not pushing through training.\n\nThese studies are about acute low back pain and sciatica. They cannot be stretched to back pain caused by fractures, infection or tumours. The UK's NHS page likewise advises continuing daily activities and not staying in bed for long periods, and lists when to get help immediately: pain, tingling, weakness or numbness in both legs, loss of feeling around the genitals or anus, bladder or bowel changes such as difficulty peeing, chest pain, or back pain after a serious accident. Back pain with feeling hot, cold, shivery or generally unwell, or pain that is suddenly severe or quickly worsening, also calls for prompt contact with a doctor. Pain that does not improve after a few weeks of home care, stops you doing everyday tasks, is worse at night, or comes with unexplained weight loss or a lump should be booked in.",
    "origin": "When moving hurts, the instinct to lie still is natural. The background section of the Cochrane review notes that acute low back pain is a common reason to see a GP and that debate has continued over whether advice to rest in bed or to stay active is better, which is why it was put to randomised trials.",
    "instead": "In the first days of a back-pain flare, lying down for a rest when tired is fine. What the research argues against is treating long stretches in bed as the treatment. If you can walk around, carrying on with ordinary tasks, to the extent that does not make the pain worse, is what the trials favoured. Numb or weak legs, numbness around the groin, bowel or bladder changes, fever and feeling unwell, a serious injury, or pain that has not eased in a few weeks or is worse at night are all reasons to see a doctor rather than wait it out.",
    "sources": [
      {
        "label": "Dahm, Brurberg, Jamtvedt & Hagen, Cochrane Database Syst Rev 2010;(6):CD007612 — Advice to rest in bed versus advice to stay active for acute low-back pain and sciatica",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20556780/"
      },
      {
        "label": "NHS (UK) — Back pain: staying active and when to get help",
        "url": "https://www.nhs.uk/conditions/back-pain/"
      }
    ]
  },
  "multivitamin-insurance": {
    "belief": "A multivitamin a day is health insurance",
    "truth": "In healthy adults with no known deficiency, vitamin and mineral supplements show little or no benefit for preventing cardiovascular disease, cancer or death. For multivitamins specifically, the US Preventive Services Task Force rated the evidence 'insufficient to assess' benefits and harms.",
    "detail": "A 2022 evidence review for the US Preventive Services Task Force (USPSTF) included 84 studies (739,803 people) of adults with no known vitamin or mineral deficiency and no cardiovascular disease or cancer. Multivitamin use was linked to a lower incidence of any cancer in 4 randomised trials (48,859 people; OR 0.93, 95% CI 0.87–0.99; absolute risk difference about -0.2% to -1.2% in adequately powered trials) and of lung cancer in 2 trials (36,052 people; OR 0.75, 0.58–0.95). The authors stressed that this evidence had important limitations.\n\nResults for single supplements were clearer. Beta carotene (with or without vitamin A) was linked to more lung cancer in 4 trials (94,830 people; OR 1.20, 1.01–1.42) and more cardiovascular deaths in 5 trials (94,506 people; OR 1.10, 1.02–1.19), a particular concern for people at high risk of lung cancer. Vitamin D showed no significant link with all-cause mortality (OR 0.96, 0.91–1.02; 27 trials, 117,082 people), cardiovascular events or cancer; neither did vitamin E (all-cause mortality OR 1.02, 0.97–1.07; 9 trials, 107,772 people). Limited evidence suggested that some supplements may raise the risk of serious harms: hip fracture (vitamin A), haemorrhagic stroke (vitamin E) and kidney stones (vitamin C, calcium).\n\nIn its recommendation statement the same year, USPSTF advised against beta carotene or vitamin E for preventing cardiovascular disease or cancer (grade D), and said the evidence on multivitamins was insufficient to assess the balance of benefits and harms (an 'I statement'). 'Insufficient evidence' and 'shown not to work' are different things: nobody is saying multivitamins are harmful here, only that there is no reliable evidence that they help.\n\nRoom for doubt: the statement covers community-dwelling, non-pregnant adults, and the outcomes are cardiovascular disease, cancer and death. People with a diagnosed deficiency, people who are pregnant, and people whose doctor prescribed a supplement for a specific reason are outside these conclusions.",
    "origin": "The USPSTF statement cites US survey data: 52% of adults had used at least one dietary supplement in the previous 30 days and 31% a multivitamin-mineral product, most often to support overall health and fill gaps in the diet. Inflammation and oxidative stress do play a part in heart disease and cancer, and supplements were proposed to have anti-inflammatory and antioxidant effects, so 'better than nothing' sounds reasonable.",
    "instead": "As a way to prevent heart disease or cancer, there is currently no reliable evidence of benefit, so 'insurance' overstates it. The clearest findings concern a few high-dose single products: USPSTF advises against beta carotene and vitamin E for prevention, and people at high risk of lung cancer, such as smokers, have particular reason to avoid beta carotene. If you have a diagnosed deficiency, are pregnant, or your doctor recommended a supplement for your situation, follow that plan; these conclusions do not apply to those cases.",
    "sources": [
      {
        "label": "O'Connor et al., JAMA 2022;327(23):2334-2347 — Vitamin and mineral supplements for primary prevention of cardiovascular disease and cancer: updated evidence report for the USPSTF",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35727272/"
      },
      {
        "label": "US Preventive Services Task Force, JAMA 2022;327(23):2326-2333 — Vitamin, mineral, and multivitamin supplementation to prevent cardiovascular disease and cancer: recommendation statement",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35727271/"
      }
    ]
  },
  "why-tyre-grooves-water-not-dry-grip": {
    "belief": "The grooves in a tyre's tread are there to help it grip the road",
    "truth": "The grooves mainly carry water out from between the tyre and the road. On a dry surface a smooth slick puts more rubber on the road, which is why racing cars and MotoGP bikes use them.",
    "detail": "MotoGP's own explainer says its slick tyres have no tread or grooves at all; on a dry track, tread reduces the area of rubber touching the surface and so reduces grip, while a slick puts the maximum possible area of rubber on the track. It adds that the \"one purpose\" of grooves is to channel water away from the contact patch and prevent aquaplaning, and that slicks are dangerous in the wet because their smooth surface cannot displace the water film. Pirelli's F1 article says the same from the racing side: slicks have no tread pattern to give optimal contact between rubber and road, but they cannot make water disappear, while the channels on wet-weather tyres do the dispersing. Its figure is that at 300 km/h a single intermediate tyre can disperse around 35 to 40 litres of water per second.\n\nRoad cars are a different case, and racing tyres are no model for them. Continental says a new tyre can disperse up to 30 litres of water a second at 50 mph, and that the main job of the tread pattern is to expel water. In its braking tests, a tyre worn to the 1.6 mm legal limit needed 6.8 metres more to stop than a full 8 mm tyre, against only 2.2 metres more at 3 mm, and the risk of hydroplaning rises sharply beyond that point. So the lesson here is that tread earns its keep in the wet. It does not mean a worn tyre is fine on a dry road.\n\nOne caution: grip does not come from contact area alone. Rubber compound, tyre temperature and road surface all play a part, and the sources above do not go into any of that. The claims here are limited to sealed roads and to what these published sources say.",
    "origin": "Tread looks a lot like the grippy sole of a boot, so people reasonably carry the idea across and assume deeper grooves bite harder. We could not find where the explanation first appeared.",
    "instead": "Think of tread as a drainage system. It does its work in the rain, and once it is worn close to the legal limit, wet stopping distances grow noticeably. Check tread depth against your vehicle handbook and local rules.",
    "sources": [
      {
        "label": "MotoGP.com, Why Do MotoGP Bikes Use Slick Tyres? The Science Behind Racing Rubber — slicks have no grooves; grooves exist only to clear water",
        "url": "https://www.motogp.com/en/blog-articles/why-do-motogp-bikes-use-slick-tyres-the-science-behind-racing-rubber/1089039"
      },
      {
        "label": "Pirelli, When it's time to change from slick to wet tyres in Formula 1 — slick contact and intermediate water dispersal",
        "url": "https://www.pirelli.com/global/en-ww/race/racingspot/formula-1/when-it-s-time-to-change-from-slick-to-wet-tyres-in-formula-1-52943/"
      },
      {
        "label": "Continental Tyres UK, Aquaplaning — tread depth, water dispersal and braking tests",
        "url": "https://www.continental-tyres.co.uk/b2c/tyre-knowledge/aquaplaning/"
      },
      {
        "label": "Tyresafe, Wet Traction — wet grip depends on grooves clearing water from the footprint",
        "url": "https://www.tyresafe.org/tyre-testing/wet-traction/"
      }
    ]
  },
  "why-left-pedal-reverse-thread": {
    "belief": "A bicycle's left pedal has a reverse thread because the pedal spins on its spindle and bearing friction would drag a normal thread loose",
    "truth": "The reverse thread works against precession. In engineer Jobst Brandt's account, the downward pedalling load circles the pedal spindle and would slowly unscrew a right-hand-threaded left pedal. Sheldon Brown's page says bearing friction would itself tend to unscrew a pedal threaded that way, so friction does not explain the reverse thread.",
    "detail": "The explanation comes from an article by the American engineer Jobst Brandt, \"Left Hand Threads\", hosted on Sheldon Brown's cycling site and cited by Wikipedia's entry on mechanical precession. It says the left pedal gets a left-hand thread because the mostly downward pedalling force effectively rotates about the spindle as the crank turns. Under load the threaded joint deforms slightly, enough to allow micro-motion, much like a round object rolling inside a ring, and that effect is called precession. Brandt writes that precession forces are strong enough that no thread-locking glue, short of welding, will stop them.\n\nSheldon Brown's pedals page addresses the usual misunderstanding head-on. The right pedal has a normal thread and the left pedal has a left (reverse) thread, and he says bearing friction would in fact tend to unscrew pedals threaded that way. What actually loosens them is precession. So the intuitive idea that the spinning pedal drags itself loose points the wrong way.\n\nTwo extra notes. Brandt says left-hand threads on bicycles appear mainly in three places: left pedals, the right-side bottom bracket bearing cups and freewheel cones. He also says a conical seat of the kind used on car wheels could have solved this on pedals too, and that the conical spindle face and crank eye matter mainly against fretting of the pedal eye, which he calls a worse problem than unscrewing. These are expert articles from the cycling world, not peer-reviewed papers.",
    "origin": "The pedal visibly spins, so it feels natural to think the spin shakes it loose and that a reverse thread cancels it. We could not find who first said this; we only know Sheldon Brown's page sets out to correct that instinct.",
    "instead": "When fitting pedals, tighten the right one in the usual direction and the left one the opposite way. The reverse thread is an engineering fix for the load, not a quirk. To understand why a screw is threaded as it is, start by asking what forces act on it.",
    "sources": [
      {
        "label": "Jobst Brandt, Left Hand Threads — precession loosens the left pedal, so it takes a left-hand thread (hosted on Sheldon Brown's site)",
        "url": "https://www.sheldonbrown.com/brandt/left.html"
      },
      {
        "label": "Sheldon Brown, Bicycle Pedals — bearing friction is not what unscrews pedals; precession is",
        "url": "https://www.sheldonbrown.com/pedals.html"
      },
      {
        "label": "Wikipedia, Precession (mechanical) — pedals as a worked example, citing Brandt",
        "url": "https://en.wikipedia.org/wiki/Precession_(mechanical)"
      }
    ]
  },
  "film-avalanche-shout": {
    "belief": "In the movies, a shout or a gunshot is enough to set off an avalanche",
    "truth": "Researchers at Switzerland's SLF concluded that the pressure from shouting or ordinary loud noise is about two orders of magnitude below known effective triggers, so sound can be ruled out as a trigger.",
    "detail": "The conclusion comes from Benjamin Reuter and Jürg Schweizer of the WSL Institute for Snow and Avalanche Research SLF in Davos, in a 2009 International Snow Science Workshop paper, \"Avalanche Triggering by Sound: Myth and Truth\". Its abstract opens by calling noise-triggered avalanches a popular myth. The authors compare sound, sonic booms from low-flying military aircraft, and explosives, which produce high pressures and high rates of acceleration. Shouting or loud noise produces pressure amplitudes of only a few pascals, at least about two orders of magnitude below known effective triggers, so they rule out triggering by sound.\n\nThe Swiss magazine Powderguide, summarising the study, gives numbers: about 2 Pa for a loud scream and about 20 Pa for a jet plane, while a skier puts a dynamic load of roughly 200 to 1200 Pa on the snow. It adds that blast-range calculations assume at least about 1500 Pa. A person walking onto the slope presses on it far harder than a voice can.\n\nA little room for nuance: sonic booms have been tested, though only a few times. In a 1972 study, explosives simulating a sonic boom triggered avalanches in 3 of 4 cases, but at loads well over 500 Pa, and in another series of flights only a few small loose-snow avalanches appeared on 1 of 20 flights. Powderguide says it knows of no confirmed avalanche definitely triggered by a sonic boom. Either way, a human voice is nowhere near. What counts is the load on the snow, and a skier's own weight is a common trigger.",
    "origin": "Films and comics often use a shout setting off an avalanche to build suspense. We did not check which work first did it. What we can confirm is that the 2009 paper calls the idea a popular myth.",
    "instead": "In the mountains, the thing to watch is how stable the snowpack is, how steep the slope is and your own weight. Speaking loudly will not bring a slope down. Read the local avalanche forecast before you go, which is worth far more than whispering.",
    "sources": [
      {
        "label": "Reuter & Schweizer (SLF), Avalanche Triggering by Sound: Myth and Truth, ISSW 2009 Proceedings pp. 330-333 (Montana State University archive page)",
        "url": "https://arc.lib.montana.edu/snow-science/item/252"
      },
      {
        "label": "Powderguide, World of science: avalanche discharge by sound — comparison of pressure figures",
        "url": "https://powderguide.com/en/magazine/bergwissen/world-of-science-avalanche-discharge-by-sound"
      }
    ]
  },
  "film-chloroform-handkerchief-knockout": {
    "belief": "In films, pressing a chloroform-soaked handkerchief over someone's face knocks them out in seconds",
    "truth": "The medical record does not bear this out. The 19th-century physician John Snow pointed out that chloroform stings the nose and throat and a victim can hold their breath and fight, and the 1911 Encyclopaedia Britannica describes clinical induction as taking two minutes or more.",
    "detail": "John Snow was one of the first physicians to study ether and chloroform anaesthesia systematically. In 1850, in an item reprinted from the London Medical Gazette in the Philadelphia Medical Examiner (now on PubMed Central), he answered two recent robbery cases in which newspapers claimed thieves had used chloroform to stupefy their victims. He wrote that there was no real evidence, yet the claim had gained great publicity and apparently made the sentences harsher. He argued that once the vapour is strong enough to affect anyone, the pungent sensation in the nose and throat is so distinctive that no one can take a single breath without knowing something unusual is happening; a person can hold their breath and resist, and since a 150-yard race can be run in one breath, the struggle would last long enough to draw a crowd.\n\nThe clinical record does not support \"seconds\" either. The 1911 Encyclopaedia Britannica article \"Anaesthesia\" says induction with chloroform is slow, occupying two or more minutes, with air freely admixed and the vapour strength raised gradually. A 2020 Wellcome Collection article likewise says chloroform would take longer than a few seconds to anaesthetise someone, and calls the rag-over-the-mouth scene in Conan Doyle's Sherlock Holmes story \"His Last Bow\" implausible.\n\nA note on scope: we read an 1850 commentary, a 1911 encyclopaedia entry and a popular history article. We did not find a modern controlled study giving a figure in minutes, so we give none. None of this makes chloroform harmless; it is a toxic substance and not something to try.",
    "origin": "Snow's 1850 piece was already rebutting newspaper stories of thieves stupefying victims with chloroform, and the Wellcome article discusses chloroform as a crime-fiction plot device, so the impression is an old one. We did not check which films later reused it.",
    "instead": "When a handkerchief drops someone in a single beat on screen, treat it as plot convenience. Real anaesthesia depends on a doctor controlling the dose and watching the breathing, which is why it stays in the operating theatre.",
    "sources": [
      {
        "label": "John Snow, The Alleged Employment of Chloroform by Thieves, Medical Examiner (Philadelphia) 1850 (reprinted from the London Medical Gazette)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10309840/"
      },
      {
        "label": "Encyclopaedia Britannica, 11th ed. (1911), vol. 1, \"Anaesthesia\" — chloroform induction takes two or more minutes (Wikisource page)",
        "url": "https://en.wikisource.org/wiki/Page:EB1911_-_Volume_01.djvu/961"
      },
      {
        "label": "David Jesudason, How chloroform shaped the murder mystery, Wellcome Collection, 2020",
        "url": "https://content.www.wellcomecollection.org/stories/how-chloroform-shaped-the-murder-mystery"
      }
    ]
  },
  "word-junzi-yuan-paochu": {
    "belief": "\"A gentleman keeps away from the kitchen\" (君子远庖厨): cooking is not a man's business",
    "truth": "In the Mencius the line is about compassion. A gentleman who has seen an animal alive cannot bear to watch it die, so he stays away from the place where animals are killed. Taiwan's Ministry of Education Revised Dictionary glosses the phrase as \"a metaphor for the gentleman's benevolent heart\" and says nothing about who should cook.",
    "detail": "The source is Mencius, Liang Hui Wang I. King Xuan of Qi had seen an ox being led off to be slaughtered for a bell-consecration ritual, trembling with fear, and ordered a sheep used instead. Mencius told him that this impulse was the root of benevolent government, and added: \"Where animals are concerned, a gentleman who has seen them alive cannot bear to see them die; having heard their cries, he cannot bear to eat their flesh. That is why the gentleman keeps away from the kitchen.\" The \"that is why\" ties the kitchen to the compassion in the sentence before it.\n\nThe Ministry of Education's Revised Dictionary has an entry for 君子远庖厨 and glosses it only as \"a metaphor for the gentleman's benevolent heart\", quoting the same passage. There is no mention of gender or of housework being beneath anyone. An article published on the Beijing Daily site on 25 October 2025 says the phrase is now often used as grounds for claiming that men need not do housework and that a gentleman should be above manual labour. It sums up the real point as not being able to bear the killing, and quotes the same Mencius passage as recorded in Zhu Xi's commentary on the Four Books.\n\nOne caution: Mencius says nothing about who should do the household chores, so the line cannot be turned around to claim he encouraged men to cook. All it shows is that the people using it as a shield are quoting a sentence about compassion.",
    "origin": "Lifted out of its passage, the phrase is left with three words: gentleman, keep away, kitchen. The ox and the sheep drop out, 庖厨 is read as \"where meals are made\" and 远 as \"too good for it\", and the line turns into a proverb that backs up \"men don't cook\". No reliable record of when that reading took hold could be found, so we put no date on it.",
    "instead": "Quote the first half as well, \"cannot bear to see them die\", so the meaning stays whole. The line is no help for an argument about who does the housework, but it works fine for saying a person has a compassionate heart.",
    "sources": [
      {
        "label": "Mencius, Liang Hui Wang I (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E6%A2%81%E6%83%A0%E7%8E%8B%E4%B8%8A"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Dictionary of Mandarin Chinese: 君子远庖厨",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%90%9B%E5%AD%90%E9%81%A0%E5%BA%96%E5%BB%9A"
      },
      {
        "label": "Beijing Daily site, Yao Wen Jiao Zi column, 25 Oct 2025: the misused \"君子远庖厨\"",
        "url": "https://news.bjd.com.cn/2025/10/25/11369884.shtml"
      }
    ]
  },
  "quote-churchill-five-minute-average-voter": {
    "belief": "\"The best argument against democracy is a five-minute conversation with the average voter.\" —Winston Churchill",
    "truth": "No one has found this line in Churchill's writings or speeches. The earliest record located is an August 1992 Usenet post that already credited him, with no source. Churchill died in 1965.",
    "detail": "Quote Investigator's July 2026 article traces it. The earliest exact match it found is a post by Michael A. Chary to the Usenet group rec.arts.comics.misc on 13 August 1992, using the word \"talk\" and crediting Churchill without a source. In February 1993 another poster used \"conversation\" and also credited Churchill. Among the printed instances it lists in date order is Gary W. Tooze's Insights, Insults and Insanity (1997), also crediting Churchill. Between 1906 and 1938 American newspapers, books and journals carried jokes and arguments about uninformed voters, a similar theme, but none of those texts is this sentence.\n\nWikiquote's Churchill page carries it in the Misattributed section and notes that Langworth's Churchill By Himself debunks the attribution; the line Quote Investigator takes from that book is \"Commonly quoted, but without attribution.\" Richard M. Langworth is a senior fellow of the Hillsdale College Churchill Project, and in an April 2015 post on his own site he calls the line an ever-popular red herring Churchill never said, and quotes the start of Churchill's House of Commons speech of 31 October 1944, \"At the bottom of all the tributes paid to democracy is the little man\", and argues that Churchill's view of the ordinary voter was more complicated than this line suggests.\n\nWhat can be shown is that no source exists and that the earliest record comes almost thirty years after his death. It cannot be shown that he never muttered something like it to anyone, which is why the confidence here is marked limited.",
    "origin": "The line sounds like Churchill: short, dry, a little cruel. The earliest version Quote Investigator found already carried his name and spread on an online forum, with no source. Later compilers copied it into quotation books, such as the 1997 one, and it was still turning up in newspapers on the eve of the 2015 British election.",
    "instead": "If you want to use it, say \"as the saying goes\" and leave out the name. If you want Churchill on democracy, quote the 1944 Commons speech Langworth cites, or check the original speech text first.",
    "sources": [
      {
        "label": "Quote Investigator, 2026: The Best Argument Against Democracy Is a Five-Minute Talk with the Average Voter",
        "url": "https://quoteinvestigator.com/2026/07/10/democracy-five/"
      },
      {
        "label": "Richard M. Langworth, 2015: Churchill's Average Voter",
        "url": "https://richardlangworth.com/voter"
      },
      {
        "label": "Wikiquote, Winston Churchill (Misattributed section)",
        "url": "https://en.wikiquote.org/wiki/Winston_Churchill"
      }
    ]
  },
  "omega3-fish-oil-heart": {
    "belief": "Taking a fish oil capsule every day protects your heart and prevents heart disease",
    "truth": "For the general population, the latest Cochrane review pooling large randomised trials finds little or no effect of fish oil supplements on all-cause mortality or total cardiovascular events. It does report small reductions in coronary heart disease events and deaths, but grades the evidence for those two as low-certainty.",
    "detail": "The current version is the Cochrane review updated in February 2020 (the fifth edition, which supersedes the 2018 one). It pooled 86 randomised controlled trials with 162,796 participants (searched to February 2019; trials ran 12 to 88 months, mostly using capsule supplements). Increasing EPA and DHA, the long-chain omega-3 fats in fish oil, made little or no difference to all-cause mortality (RR 0.97, 95% CI 0.93 to 1.01, high-certainty evidence) or to cardiovascular events (RR 0.96, 0.92 to 1.01, high-certainty evidence), and none to stroke (RR 1.02, 0.94 to 1.12) or arrhythmia (RR 0.99, 0.92 to 1.06). On the other side, this version reports that LCn3 may slightly reduce coronary heart disease mortality (RR 0.90, 0.81 to 1.00) and coronary heart disease events (RR 0.91, 0.85 to 0.97) — but the authors grade both as low-certainty evidence, and work out that 334 and 167 people respectively would need to take it for one extra person to benefit.\n\nThe argument has not completely settled. A 2019 meta-analysis of 13 trials with 127,477 participants reported that even after leaving out REDUCE-IT, marine omega-3 supplementation was linked to small reductions in myocardial infarction (RR 0.92, 0.86 to 0.99), coronary heart disease death (RR 0.92, 0.86 to 0.98) and total cardiovascular disease (RR 0.97, 0.94 to 0.99). On coronary heart disease the two are actually converging; they differ in how firmly they put it, with Cochrane grading those two outcomes low-certainty and this one stating a reduction outright. That is why this entry is marked as debated. What is settled is that any effect is small, and on all-cause mortality and total cardiovascular events neither one sees a difference.\n\nREDUCE-IT is the exception often quoted. It enrolled 8179 patients already taking statins, with raised triglycerides and either cardiovascular disease or diabetes plus other risk factors. They took 4 grams a day of a purified prescription drug, icosapent ethyl. The primary end point occurred in 17.2% of that group and 22.0% of the placebo group (HR 0.75, 0.68 to 0.83), while hospitalisation for atrial fibrillation or flutter was higher (3.1% vs 2.1%). That is a prescription medicine, a specific patient group and a large dose, so it cannot be carried over to healthy people buying ordinary fish oil capsules. The trial was funded by the drug maker, Amarin.\n\nOne distinction matters: this entry is about capsule supplements. The NHS still advises two portions of fish a week, one of them oily, and says the long-chain omega-3 in oily fish may help to prevent heart disease. That is advice about the whole diet and is a separate question from what supplement trials show; the same Cochrane review notes in passing that there is little evidence on the effects of eating fish itself.",
    "origin": "Fish oil's reputation grew from early observational research and some early trials. The background section of the Cochrane review says guidelines recommended omega-3-rich foods and sometimes supplements, but that recent trials had not confirmed the benefit. The step from 'people who eat fish have healthier hearts' to 'people who take capsules have healthier hearts' did not hold up in large trials.",
    "instead": "Treat eating fish and taking fish oil capsules as two different things. General dietary advice still includes fish each week (NHS: 2 portions, 1 of them oily). There is no reliable evidence that capsules clearly protect the heart, so it is worth asking what you are paying for. People who already have heart disease, very high triglycerides or who take medicines should leave the choice of prescription-grade products and doses to their doctor. This entry describes population-level results only.",
    "sources": [
      {
        "label": "Abdelhamid et al., Cochrane Database Syst Rev 2020;3:CD003177 pub5 — omega-3 fatty acids for the primary and secondary prevention of cardiovascular disease (2020 update, superseding the 2018 version)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32114706/"
      },
      {
        "label": "Hu et al., J Am Heart Assoc 2019;8(19):e013543 — Marine omega-3 supplementation and cardiovascular disease: an updated meta-analysis of 13 randomised controlled trials",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31567003/"
      },
      {
        "label": "Bhatt et al. (REDUCE-IT), N Engl J Med 2019;380(1):11-22 — Cardiovascular risk reduction with icosapent ethyl for hypertriglyceridemia",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30415628/"
      },
      {
        "label": "NHS (UK) — Fish and shellfish",
        "url": "https://www.nhs.uk/live-well/eat-well/food-types/fish-and-shellfish-nutrition/"
      }
    ]
  },
  "organic-more-nutritious": {
    "belief": "Organic food is more nutritious and healthier than ordinary food",
    "truth": "Reviews do not agree that organic food is more nutritious, and no difference in health outcomes has been found. The most consistent finding is fewer detectable pesticide residues, which is not the same as proven health benefit.",
    "detail": "A 2012 systematic review in the Annals of Internal Medicine pooled 17 human studies and 223 studies of nutrient and contaminant levels in food. Only 3 of the human studies looked at clinical outcomes, and they found no significant difference between organic and conventional eaters for allergic outcomes (eczema, wheeze, sensitisation) or symptomatic Campylobacter infection. Nutrient and biomarker levels in adults' blood, urine, breast milk and semen showed no clinically meaningful differences. The authors concluded that the literature lacks strong evidence that organic foods are significantly more nutritious. Estimates for most nutrients were highly inconsistent; phosphorus was the one reliably higher, and not by a clinically significant amount.\n\nThe same review did find lower odds of detectable pesticide residues in organic produce (risk difference 30%, CI -37% to -23%), though the difference in exceeding legal maximum limits was small. It also found a lower risk of bacteria resistant to three or more antibiotics in organic chicken and pork (risk difference 33%, CI 21% to 45%). The authors acknowledged that studies were limited in number and heterogeneous, and publication bias may be present.\n\nThe nutrition question itself is contested. A 2014 meta-analysis in the British Journal of Nutrition (343 published studies) reported higher polyphenol antioxidants in organic crops (phenolic acids about 19% higher and several other polyphenol groups about 26% to 69% higher), less of the toxic metal cadmium, and pesticide residues found about four times as often in conventional crops. Its funder, the Sheepdrove Trust, supports research on organic and sustainable farming; the paper states the trust had no influence on the research, and one author owns a smallholding farmed organically. Importantly, the paper did not test whether those compositional differences change anyone's health.\n\nVictoria's Better Health Channel summarises it cautiously: most studies show no significant difference in key vitamins and minerals, some organic foods have lower nitrate and slightly higher vitamin C and some minerals, and organic residues are considerably lower but not absent.",
    "origin": "'Organic means natural means better' is an easy chain of thought: no synthetic pesticides or fertilisers sounds cleaner and more nutritious. Better Health Channel notes that most people buy organic because they worry about pesticides, additives and antibiotics and believe it is healthier, with the environment and animal welfare as other common reasons. Some of those reasons have supporting evidence (lower residues), some are value judgements (environment, animal welfare), and 'more nutritious' has the weakest evidence.",
    "instead": "Pull the reasons for buying organic apart. If the aim is fewer pesticide residues, there is evidence organic produce has fewer detectable ones, although residues on conventional produce are mostly within legal limits too. If the aim is the environment or animal welfare, that is a values choice that does not need nutrition to justify it. On 'more nutritious' alone, current research gives no reliable answer and no human study shows better health outcomes. On a tight budget, the decision can rest on the reasons and the price that matter to you.",
    "sources": [
      {
        "label": "Smith-Spangler et al., Ann Intern Med 2012;157(5):348-366 — Are organic foods safer or healthier than conventional alternatives? A systematic review",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22944875/"
      },
      {
        "label": "Barański et al., Br J Nutr 2014;112(5):794-811 — Higher antioxidant and lower cadmium concentrations and lower incidence of pesticide residues in organically grown crops: a systematic literature review and meta-analyses",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24968103/"
      },
      {
        "label": "Better Health Channel (Victorian Government, Australia) — Organic food",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/organic-food"
      }
    ]
  },
  "film-knight-armour-cannot-get-up": {
    "belief": "A knight in full armour can barely move, and once he falls over he can never get up again.",
    "truth": "Field armour usually weighed 20–25 kg and was built from articulated plates. A Met Museum arms-and-armour curator calls the 'can't get up' idea groundless. Armour is tiring to wear, but a man in it can move, rise and mount a horse unaided.",
    "detail": "Dirk Breiding of the Metropolitan Museum of Art's Department of Arms and Armor, in a 2004 essay, lists the idea that a man in armour could hardly move and, once fallen, could not rise as being without foundation. His figures: a full suit of field armour usually weighed 20–25 kg (45–55 lb), the helmet 2–4 kg, which is less than a firefighter's gear with oxygen or what most modern soldiers have carried into battle since the nineteenth century. A well-fitted suit spreads its weight over the whole body, whereas modern kit hangs mostly from the shoulders and waist. Plate armour is built from separate elements for each limb, made of lames and plates joined by movable rivets and leather straps, so it allows practically all of the body's movements.\n\nBreiding adds that the French knight Boucicaut is recorded as climbing up the underside of a ladder in full armour using only his hands; that medieval and Renaissance pictures show men in full armour mounting horses with no ladder or crane; and that modern experiments with genuine and accurate copies show even an untrained man in well-fitted armour can mount and dismount, sit or lie on the ground, get up again and run, moving his limbs freely. A 2016 study in Historical Methods (reported by Smithsonian Magazine, led by Daniel Jaquet) put a volunteer in replica 15th-century-style armour on a treadmill with 3-D gait analysis, and he kept most of his range of motion. In the accompanying video he climbed a ladder and vaulted onto a pommel horse to mimic mounting. The report does not mention getting up from the ground.\n\nThat said, armour is not easy to wear. A 2012 study in Proceedings of the Royal Society B had four Royal Armouries fight-interpreters walk and run in replica 15th-century armour averaging about 35 kg. At the same speed the metabolic cost of walking was 2.1–2.3 times, and of running 1.9 times, the unarmoured cost, and the authors judged this a significant limit on a soldier's performance. That study measured energy, stride and breathing, not getting up. Breiding also notes exceptions: some tournament armour was extremely heavy and nearly locked the wearer into one posture, worn only for short periods with a squire's or a step's help to mount. So the fair picture is mobile and able to rise, but tiring.",
    "origin": "Breiding traces such legends to a lack of knowledge of genuine objects and their background. A suit standing alone in a gallery looks stiff and clumsy, and films that show a toppled knight needing help reinforce that look. A close cousin is the idea that a knight had to be winched onto his horse. Robert C. Woosnam-Savage of the Royal Armouries traces that to a satirical report in Punch of 23 November 1843 on London’s Lord Mayor’s Day, which mentions “Crane charges for hoisting the knights into their saddles”; Arthur Moreland’s cartoon in Humors of History (1898) fixed the image, and the 1931 film A Connecticut Yankee first put it on screen, played for laughs. The Met essay adds that Laurence Olivier’s Henry V (1944) is what lodged it in the popular mind. Woosnam-Savage also found only six crane scenes among more than 900 “medieval movies” made between about 1900 and 2006, and concludes that the crane story itself was never as common as people say; the belief that armour left a man unable to move or to rise is the one the Met essay calls widely held.",
    "instead": "Treat the upended knight on screen as a dramatic device. A fair mental picture of a field suit is a large hiking pack's worth of weight spread over the whole body: movement stays free, and it is hard work.",
    "sources": [
      {
        "label": "Robert C. Woosnam-Savage (Royal Armouries), Of knights and winches, cranes and hoists… The myths of how knights mounted their horses, in Middle Ages without borders (2021) — tracing the origin of the crane story",
        "url": "https://books.openedition.org/efr/28460"
      },
      {
        "label": "Dirk H. Breiding (Metropolitan Museum of Art, Arms and Armor), Heilbrunn Timeline of Art History, 2004: Arms and Armor: Common Misconceptions and Frequently Asked Questions",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "Askew GN, Formenti F, Minetti AE, Proc R Soc B 2012;279:640–644: Limitations imposed by wearing armour on Medieval soldiers' locomotor performance (PMC full text)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3248716"
      },
      {
        "label": "Smithsonian Magazine, 2016: Study Shows Knights Were Pretty Spry in Their Suits of Armor (reports Jaquet et al.'s replica-armour experiment)",
        "url": "https://www.smithsonianmag.com/smart-news/study-shows-knights-were-pretty-spry-their-suits-armor-180959699/"
      }
    ]
  },
  "film-medieval-sword-heavy-iron-bar": {
    "belief": "Medieval swords were crude, heavy iron bars that took brute strength to swing.",
    "truth": "Surviving medieval and Renaissance one-handed swords average roughly 0.9–1.8 kg. Even large war swords top out at roughly 3–4.5 kg by the sources' own figures, and a weighted pommel balances the blade so it handles lightly.",
    "detail": "Dirk Breiding of the Metropolitan Museum of Art devotes an item of his 2004 essay to the idea that swords were heavy and crude, and calls it wrong. His figures: a single-handed sword weighed on average 2–4 lb (about 0.9–1.8 kg), and even the large two-handed 'swords of war' of the fourteenth to sixteenth centuries rarely weighed more than 10 lb (about 4.5 kg). With the blade counterbalanced by the pommel, he says, these swords were light and sophisticated. He also explains where the impression comes from: genuine swords are rare, so few people have handled one, and nearly all survivors are excavated and corroded, which looks crude, like a burnt-out car that has lost its former glory.\n\nA compilation by J. Clements for ARMA, an enthusiasts' group (early 2000s), collects museum weighings and expert figures at second hand. It reports that in the Wallace Collection catalogue (London) it is hard to find a sword over 4 lb; that Ewart Oakeshott put normal-sized medieval swords at 2.5–3.5 lb; that Timothy Dawson's survey of three museum collections, including the Stibbert Museum in Florence, found no single-hand sword over 3.5 lb and no greatsword over 6 lb; and it quotes a private letter from Keith Ducklin of the Royal Armouries giving about 2 lb for a single-handed fighting sword and 4.5 lb for a two-handed one. The essay also disputes a televised claim of 40 lb swords and the notion that they weighed 10 or 15 pounds and more. These are secondhand figures from an enthusiasts' site, not the museums' own publications.\n\nOne caution: the sources disagree on the ceiling for big two-handed swords (the Met says they rarely exceeded 10 lb; the ARMA compilation gives lower figures), so the safe statement is that nearly all fighting swords fall under about 2 kg and even the biggest are nowhere near an iron bar. Parade and ceremonial swords and later heavy executioner's swords are a separate matter; this entry is about fighting swords.",
    "origin": "Breiding's explanation is rarity of genuine pieces and the crude look of excavated, corroded survivors. Screen swordplay that shows heavy, brute-force swings keeps the picture alive. No reliable record of a particular film that started it has been found.",
    "instead": "A medieval one-handed sword sits in the hand at about the weight of a 1.5-litre bottle of water, and the skill lay in timing and balance. When someone claims a sword weighed dozens of pounds, ask for a recorded weighing and a collection number.",
    "sources": [
      {
        "label": "Dirk H. Breiding (Metropolitan Museum of Art, Arms and Armor), Heilbrunn Timeline of Art History, 2004: Arms and Armor: Common Misconceptions and Frequently Asked Questions (item 16, swords are heavy and crude)",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "J. Clements (ARMA, an enthusiasts' group): What did Historical Swords Weigh? (a secondhand compilation of museum weighings and expert figures)",
        "url": "https://thearma.org/essays/weights.htm"
      }
    ]
  },
  "why-sword-blood-groove-fuller": {
    "belief": "The long groove down a sword blade is a 'blood groove', there to let blood out so the blade pulls free easily.",
    "truth": "The groove lightens the blade without weakening it or reducing its flexibility. A Met Museum arms-and-armour curator says it has nothing to do with blood flow or withdrawing the blade, and its proper name is a fuller.",
    "detail": "Dirk Breiding of the Metropolitan Museum of Art addresses this in his 2004 essay. Swords, and some daggers, European, Islamic or Asian, often carry one or more grooves down the faces of the blade. These have been wrongly called 'blood grooves' or 'blood channels', and the folk explanations are that they speed up bleeding or break suction so the blade comes out more easily. His verdict is blunt: however entertaining those theories are, the actual function of the groove is simply to lighten the blade, reducing its mass without weakening it or diminishing its flexibility. So 'groove' or 'fuller' is the correct term.\n\nA popular-history article from the UK site Tastes of History reaches the same view. It describes the groove as a sophisticated forging technique that lightens the blade and, on longer blades, stiffens it, and says there is no evidence that the suction in the story ever really happens, putting it plainly: if the blade can cut its way in, it can cut its way out again, groove or no groove. It names no testers, so it is supporting evidence only.\n\nOne more detail: some blades have perforations in the groove that are said to hold poison. Breiding's explanation is equally plain: the perforations also lose material, so they lighten the blade, and they are often arranged in decorative patterns. Most sit close to the hilt, which is not where you would put poison.",
    "origin": "The name does most of the work: 'blood groove' arrives with its own explanation built in, while 'fuller' means nothing to most people. Breiding traces misconceptions of this kind to a lack of knowledge of genuine objects and their background. Which book or period fixed the nickname in popular use has not been traced.",
    "instead": "Think of the groove as the same trick as an I-beam: less steel for the same stiffness. Calling it a fuller is more informative than calling it a blood groove.",
    "sources": [
      {
        "label": "Dirk H. Breiding (Metropolitan Museum of Art, Arms and Armor), Heilbrunn Timeline of Art History, 2004: Arms and Armor: Common Misconceptions and Frequently Asked Questions (item 17, blood grooves and poisoned blades)",
        "url": "https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions"
      },
      {
        "label": "Tastes of History: Dispelling Some Myths: Blood Grooves (popular-history article, supporting evidence)",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-blood-grooves"
      }
    ]
  },
  "why-space-no-gravity-float": {
    "belief": "Astronauts float inside the space station because there is no gravity in space.",
    "truth": "At the station's height, gravity is still about 90% of its strength on the ground. Astronauts float because they and the station are in continuous free fall around the Earth.",
    "detail": "NASA's microgravity page says outright that many people mistakenly think gravity does not exist in space. It gives the figure that, at about 250 miles (roughly 400 km) up, Earth's gravitational field is 88.8 percent of its strength at the surface; NASA's student material says the International Space Station orbits at 200 to 250 miles, where Earth's gravity is about 90 percent of its surface value. That is more than enough to hold the station in orbit.\n\nThe floating comes from free fall. NASA says microgravity occurs whenever an object is in free fall, and that objects in free fall or orbit are weightless. The station, its crew and everything aboard are falling toward the Earth while moving sideways so fast that the ground keeps curving away beneath them. Because everything accelerates together, nothing presses against anything else, which is why no weight is felt. ESA astronaut Tim Peake's FAQ makes the same point: 'We are not floating, we are actually falling.' It calls 'no gravity in space' a very common misconception and points to gravity holding the Moon in orbit as proof.\n\nAs for wording, NASA's page says objects aboard appear to float in a state called 'zero gravity' (0g), or more accurately microgravity. 'Weightless' or 'microgravity' describe what the crew feels. Neither phrase means the pull has gone.",
    "origin": "The mistake is easy to make: the pictures show people drifting, and the common names are 'zero gravity' and 'weightlessness'. NASA's own page admits the 0g label is in everyday use while noting microgravity is more accurate. No reliable record of when or through which film the idea took hold has been found.",
    "instead": "Say 'weightless' or 'in microgravity' to mean that the crew feel no weight. Gravity is still there, and the floating is the feeling of falling together with the station.",
    "sources": [
      {
        "label": "NASA: What Is Microgravity? (microgravity arises from free fall; gravity at about 250 miles is 88.8 percent of surface strength)",
        "url": "https://www.nasa.gov/general/what-is-microgravity/"
      },
      {
        "label": "NASA student material: What Is Microgravity? Grades 5-8 (station at 200-250 miles, gravity about 90 percent of surface, crew float because of free fall)",
        "url": "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/"
      },
      {
        "label": "ESA, Tim Peake blog, 2016: Frequently Asked Questions (calls 'no gravity in space' a common misconception; astronauts are falling)",
        "url": "https://blogs.esa.int/tim-peake/2016/03/27/frequently-asked-questions/"
      }
    ]
  },
  "quote-luke-i-am-your-father": {
    "belief": "“Luke, I am your father.” — Darth Vader, The Empire Strikes Back",
    "truth": "Vader never says Luke's name in that line, and never says the whole sentence. He says “No. I am your father.” The opening No answers the accusation Luke has just made.",
    "detail": "Lucasfilm's own “Defining Moments” feature states that the popular version, “Luke, I am your father”, is wrong. The line in the film is “No, I am your father” (Wikiquote sets the I in italics to mark the stress). The context runs like this: Vader says Obi-Wan never told Luke what happened to his father; Luke replies that Obi-Wan told him enough, that he said Vader killed him; and Vader answers, No. I am your father. Wikiquote's list of commonly misquoted lines sets out the exchange in full and marks the popular version as not the original.\n\nLucasfilm's piece also describes how tightly the twist was guarded. Director Irvin Kershner was not told until months into pre-production, David Prowse, inside the Vader costume, spoke placeholder dialogue, Mark Hamill learned the truth moments before the scene was shot, and James Earl Jones kept it inside his recording booth.\n\nThis entry compares the English original only. Subtitles and translations in other languages treat the line in their own ways.",
    "origin": "An April 2020 essay on Film Threat, written from the author's own memory of watching TV aged nine, places the birth of the misquote in Rick Overton's Star Wars routine on HBO's The 6th Annual Young Comedians special on New Year's Eve 1981. It is one person's recollection with no second independent source, so it counts as a lead only. Later comedy, advertising and online parodies kept repeating the shortened version until it replaced the real line.",
    "instead": "Quote the real line: “No. I am your father.” To describe the scene, simply say Vader reveals he is Luke's father; no quotation marks needed.",
    "sources": [
      {
        "label": "Lucasfilm, Defining Moments: “I Am Your Father”, official page giving the correct line and the misquote",
        "url": "https://www.lucasfilm.com/news/defining-moments-i-am-your-father/"
      },
      {
        "label": "Wikiquote, Misquotations: the “Luke, I am Your Father” entry, with the full exchange",
        "url": "https://en.wikiquote.org/wiki/Misquotations"
      },
      {
        "label": "Film Threat, The Secret Origin of “Luke, I am your father.” (2020): the author's own recollection of where the misquote began",
        "url": "https://filmthreat.com/features/the-secret-origin-of-luke-i-am-your-father/"
      }
    ]
  },
  "quote-beam-me-up-scotty": {
    "belief": "“Beam me up, Scotty!” — Captain Kirk, Star Trek",
    "truth": "Kirk never says that exact sentence in the original Star Trek series. The nearest lines are “Scotty, beam us up” in the live-action series, “Beam us up, Scotty” in the animated series, and “Scotty, beam me up” in Star Trek IV.",
    "detail": "Wikipedia's article is explicit: “Beam me up, Scotty” was never spoken word for word in any Star Trek episode or film. It lists the closest cases: in the original series' “The Gamesters of Triskelion” and “The Savage Curtain”, Kirk says “Scotty, beam us up”; in “This Side of Paradise” he says “Beam me up”; in “The Cloud Minders” it is “Mr. Scott, beam us up”; the animated series has “Beam us up, Scotty” in “The Lorelei Signal” and “The Infinite Vulcan”; and the film Star Trek IV has “Scotty, beam me up”.\n\nWikiquote agrees. The original series uses several wordings, such as “Energize”, “Beam me aboard” and “Two to beam up”, but never the full phrase. William Shatner did say the full phrase in the audio adaptation of his non-canon novel Star Trek: The Ashes of Eden, but that is neither a TV episode nor a film. James Doohan, who played Scotty, later used it as the title of his 1996 autobiography.\n\nOne caution: the conclusion rests on compilations of every episode and film, and the two sources agree with each other, but a claim of “never said” can only mean that nobody has found it.",
    "origin": "The phrase looks like a smoothed-over blend of several similar lines. It was later stretched into the bumper-sticker and T-shirt version, “Beam me up, Scotty, there's no intelligent life down here!”, which was never a line on the show either. An early printed use cited by Wikipedia appears in a British aeronautical society journal in the mid-1970s, about ten years after the series first aired, but nobody can say it is the earliest.",
    "instead": "Quote a line the show really has, such as “Scotty, beam us up”. Using the famous version as a joke is fine; just do not present it as Kirk's actual line.",
    "sources": [
      {
        "label": "Wikipedia, Beam me up, Scotty: never spoken verbatim; lists the closest episodes and films",
        "url": "https://en.wikipedia.org/wiki/Beam_me_up,_Scotty"
      },
      {
        "label": "Wikiquote, Misquotations: the “Beam me up, Scotty” entry",
        "url": "https://en.wikiquote.org/wiki/Misquotations"
      }
    ]
  },
  "origin-pizza-margherita-queen": {
    "belief": "Pizza Margherita was invented in Naples in 1889 for Queen Margherita, its red, white and green copying the Italian flag, and it was named in her honour",
    "truth": "The story has no contemporary record behind it, and the royal thank-you letter that supports it raises doubts. Pizzas with tomato and mozzarella are described in writing in the mid-19th century, and the name Margherita was only widely promoted in the 1930s and 1940s.",
    "detail": "National Geographic's history magazine first tells the legend: in 1889 King Umberto and Queen Margherita were in Naples, and the chef Raffaele Esposito was called to the palace to make three pizzas. The red, white and green one, with tomato, mozzarella and basil, was the queen's favourite, so he named it after her. A letter said to be from the royal household's Camillo Galli praising the pizzas is still displayed in the shop.\n\nThe same article lists the doubts. In the mid-19th century Emanuele Rocco was already writing about a pizza with basil, mozzarella and tomato (National Geographic gives 1853 and Wikipedia gives 1849; the entry only claims the mid-19th century). The Gazette of the Kingdom of Italy, which reported royal news, never mentions the visit or the letter, and no contemporary local record has been found. Samples of Galli's handwriting do not match the signature, and the letter is addressed to “Raffaele Esposito Brandi”, though Esposito's wife's maiden name was Brandi and two of her nephews took the pizzeria over in 1932. One theory is that the letter was forged later to drum up business. A similar tale of a queen praising a pizza maker had also appeared in the newspaper Il Bersagliere in 1880.\n\nSome parts do check out: the royals were in Naples in 1889, and Esposito had renamed his shop the Queen of Italy Pizzeria six years earlier. Wikipedia adds that later research puts the promotion of the story and of the name Margherita in the 1930s and 1940s, without a more precise date. The fair summary is that the tale is probably a later marketing legend, though nobody can prove whether the queen ever tasted the pizza.",
    "origin": "We could not find when the story was first written down. Three leads stand: a similar tale about a queen praising a pizza maker ran in Il Bersagliere in 1880; Esposito renamed his shop for the Queen of Italy six years before 1889; and later research places the promotion of the story and of the name Margherita in the 1930s and 1940s.",
    "instead": "Say “it is said to have been made for Queen Margherita”, and leave it as a story. The tomato-and-mozzarella combination and the flag colours were already around before 1889.",
    "sources": [
      {
        "label": "National Geographic, Pizza Margherita may be fit for a queen, but was it really named after one?: the legend and the doubts (Gazette, handwriting, recipient, earlier writing)",
        "url": "https://www.nationalgeographic.com/history/history-magazine/article/pizza-margherita-may-be-fit-for-a-queen-but-was-it-named-after-one"
      },
      {
        "label": "Wikipedia, Pizza Margherita: the legend, earlier tomato-and-mozzarella pizzas, when the story and name were promoted",
        "url": "https://en.wikipedia.org/wiki/Pizza_Margherita"
      }
    ]
  },
  "sea-salt-healthier-than-table-salt": {
    "belief": "Sea salt, rock salt and Himalayan pink salt contain minerals, so they are healthier than ordinary table salt",
    "truth": "They are all mostly sodium chloride, and the trace minerals are too small to change the fact that too much sodium is the issue.",
    "detail": "Victoria's Better Health Channel addresses this directly on its salt page: some people believe sea salt is a healthier alternative to table salt, but both are composed of sodium chloride. Australia's Healthdirect says some brands claim to be healthier because of added minerals, but those minerals may only be present in very small amounts, and other foods in your diet usually supply enough. The Harvard Nutrition Source likewise describes sea salt as mostly sodium chloride, sometimes with small amounts of minerals such as potassium, zinc and iron depending on where it was harvested.\n\nAn Italian study used mass spectrometry on 10 specialty salts sold in shops (including Atlantic grey, Guérande and Himalayan pink) and found that trace element levels varied widely by type and origin. The abstract also reports that lead exceeded the study's maximum level in all of the samples, and the authors call for more monitoring of specialty salts. The abstract gives no figures converted to a normal serving, so the fair reading is limited to this: 'unrefined' does not mean 'cleaner'. Nothing can be said about risk at normal serving sizes.\n\nOne detail is easy to miss. Harvard's table shows sodium per teaspoon varies with grain size (about 2,120 mg for fine sea salt, 1,560 mg for coarse sea salt, 2,300 mg for fine iodised table salt). That is a volume effect from grain size: the same weight of sodium chloride carries the same amount of sodium. One caution: no trials compare the health outcomes of different salt types, so these conclusions rest on composition data and the combined view of health agencies.",
    "origin": "Sea salt and rock salt are often described as natural, unrefined and rich in dozens of minerals, set against 'chemical' refined table salt. That fits a common wariness of processed food, and mineral lists and pink colouring on the packaging strengthen the impression. Health agencies in Victoria and across Australia have written pages responding to the claim, which suggests how widespread it is.",
    "instead": "Choose a salt for flavour and texture: coarse flakes give a crunch on finished dishes, fine salt suits cooking. What matters is total sodium, including the hidden salt in processed foods. People with high blood pressure or similar conditions should follow their doctor's or dietitian's advice.",
    "sources": [
      {
        "label": "Better Health Channel (Victoria, Australia) — Salt",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/salt"
      },
      {
        "label": "Healthdirect Australia — Salt (last reviewed October 2025)",
        "url": "https://www.healthdirect.gov.au/salt"
      },
      {
        "label": "Harvard T.H. Chan School of Public Health, The Nutrition Source — Salt and Sodium",
        "url": "https://nutritionsource.hsph.harvard.edu/salt-and-sodium/"
      },
      {
        "label": "Di Salvo et al., Toxics 2023 — Gourmet Table Salts: The Mineral Composition Showdown",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37624210/"
      }
    ]
  },
  "coconut-oil-superfood": {
    "belief": "Coconut oil is a 'superfood' and healthier than other cooking oils",
    "truth": "In trials, coconut oil raises LDL cholesterol more than non-tropical vegetable oils such as olive or canola oil, and no reliable trial supports the 'superfood' label.",
    "detail": "The Harvard Nutrition Source cites a survey in which 72% of Americans rated coconut oil as healthy but only 37% of nutrition experts agreed. Coconut oil is roughly 80–90% saturated fat. In May 2025 the Heart Foundation (Australia) wrote that it contains around 90% saturated fat and that, although some of its saturated fats behave differently in the body, it still raises LDL cholesterol; it recommends oils high in unsaturated fats instead.\n\nThe trial evidence needs to be read in layers. A 2020 systematic review in Circulation (Neelakantan et al.) pooled 16 clinical trials (searched to June 2019). Compared with non-tropical vegetable oils, coconut oil raised LDL cholesterol by 10.47 mg/dL (95% CI 3.01 to 17.94, I² = 84%) and HDL cholesterol by 4.00 mg/dL (2.26 to 5.73), with no significant effect on glycaemia, inflammation or body fat measures.\n\nThe picture is not one-sided. A 2022 review by Duarte and colleagues (7 randomised trials, 515 people, searched to April 2022, with mixed comparison fats) found no significant change in LDL (−1.67 mg/dL, 95% CI −6.93 to 3.59) or body weight (−0.24 kg, 95% CI −0.83 to 0.34), and a small HDL rise (3.28 mg/dL), but the authors rated the risk of bias as high and the certainty of evidence as very low. A late-2025 review of virgin coconut oil (14 randomised trials, 1,049 people) found triglycerides fell by 12.12 mg/dL (95% CI −23.14 to −1.09) and HDL rose by 7.91 mg/dL (4.41 to 11.40), with no significant change in the other lipid markers, and the authors called for larger, longer trials. These reviews pooled risk markers such as blood lipids and body measures, and did not look at heart attacks or strokes. On the wider question of swapping saturated fat for unsaturated fat, the American Heart Association’s 2017 presidential advisory concluded that randomised trials which lowered saturated fat and replaced it with polyunsaturated vegetable oil reduced cardiovascular disease by about 30%. The safest summary is that the evidence is divided, and none of it supports 'superfood'.",
    "origin": "Many of the touted benefits come from research on a specially made medium-chain triglyceride (MCT) oil. Harvard points out that ordinary coconut oil is mostly lauric acid, which is not an MCT and is metabolised more like other long-chain fats, so those results do not transfer. Traditional diets built around whole coconut also include plenty of fish, fruit and vegetables, so low heart disease rates in those populations could have many other explanations. Celebrity endorsements and the keto and paleo trends amplified the claim.",
    "instead": "Coconut oil has a distinctive flavour, and a spoonful in a curry or dessert is fine. As an everyday cooking oil, the reviews and the Heart Foundation's advice point towards oils rich in unsaturated fat, such as olive or canola. People with cholesterol problems should follow their doctor's advice.",
    "sources": [
      {
        "label": "Neelakantan, Seah & van Dam, Circulation 2020 — The Effect of Coconut Oil Consumption on Cardiovascular Risk Factors: A Systematic Review and Meta-Analysis of Clinical Trials",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31928080/"
      },
      {
        "label": "Duarte et al., Lipids in Health and Disease 2022 — The effects of coconut oil on the cardiometabolic profile: a systematic review and meta-analysis of randomized clinical trials",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36045407/"
      },
      {
        "label": "Zhang et al., Diabetology & Metabolic Syndrome 2025 — The effect of virgin coconut oil on cardiovascular disease risk factors: a systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41444640/"
      },
      {
        "label": "Heart Foundation (Australia), 2025 — Sorting fact from fiction: seed oils and coconut oil",
        "url": "https://www.heartfoundation.org.au/blog/seed-oils-coconut-oil"
      },
      {
        "label": "Harvard T.H. Chan School of Public Health, The Nutrition Source — Coconut Oil",
        "url": "https://nutritionsource.hsph.harvard.edu/food-features/coconut-oil"
      },
      {
        "label": "Sacks et al., Circulation 2017 — Dietary Fats and Cardiovascular Disease: A Presidential Advisory From the American Heart Association",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28620111/"
      }
    ]
  },
  "brown-eggs-more-nutritious": {
    "belief": "Brown-shelled eggs are more nutritious than white ones",
    "truth": "Shell colour is set by the hen's breed, and any nutritional differences are small and point in different directions, so neither colour comes out ahead.",
    "detail": "RSPCA Assured, a UK farm animal welfare assurance scheme, calls 'are brown eggs healthier?' one of the most common egg myths. Its article says shell colour has no influence on nutritional value, that all eggs contain similar amounts of protein, vitamins and minerals, fat and calories, and that the colour is mainly set by the hen's genetics.\n\nA controlled study by Anderson (North Carolina State University, Poultry Science 2013) compared cage-produced eggs from four commercial strains, two brown and two white, with each sample made from a pool of 12 eggs. It did find differences, but they were small and went both ways: white eggs had 0.70% more total fat and more vitamin A, while brown eggs had more vitamin E, and strains of the same colour also differed from one another. The author concluded that strain and moulting influence nutrient composition, which suggests the differences track the breed, and shell colour alone does not predict nutrition.\n\nA note of caution: this rests on one study plus an organisation's plain-language advice. No systematic review on shell colour and nutrition was found, and the result should not be stretched to say every breed's eggs are identical.",
    "origin": "Brown eggs look darker and more 'natural', which invites the idea that they must be more nutritious. RSPCA Assured says shell colour simply reflects the breed of hen, and that some producers are now moving to white-egg breeds because they can be more efficient and need less feed, which is why both colours sit on supermarket shelves. Treating colour as a sign of quality is a common way the misunderstanding persists.",
    "instead": "Freshness, storage and the farm information on the label tell you more than shell colour does. If you want to pay extra, check the label for how the hens were kept. Between brown and white, choose by preference and price.",
    "sources": [
      {
        "label": "RSPCA Assured — Why are eggs different colours?",
        "url": "https://www.rspcaassured.org.uk/blog/eggs-different-colours"
      },
      {
        "label": "Anderson, Poultry Science 2013 — Comparison of fatty acid, cholesterol, vitamin A and E composition, and trans fats in eggs from brown and white egg strains that were molted or nonmolted",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24235237/"
      }
    ]
  },
  "film-asteroid-belt-dodging": {
    "belief": "In sci-fi films the asteroid belt is a dense field of rocks, and a spaceship has to weave and dodge to get through.",
    "truth": "NASA says the asteroid belt is mostly empty space: asteroids a mile wide or more are on average about 1.9 million miles (roughly 3 million km) apart, and many spacecraft have crossed it without hitting one.",
    "detail": "NASA's Dawn mission FAQ has an entry on the average distance between individual asteroids. Its answer: for asteroids 1 mile in diameter or larger it is about 1.9 million miles, the belt is mostly empty space, the asteroids orbit the Sun largely in isolation, and encounters among them are rare. The same page notes that science fiction often shows asteroid belts as boulders of many sizes, while the real distances are much larger.\n\nThe first chapter of NASA's Basics of Space Flight lists spacecraft that have crossed the main belt: Pioneer 10 and 11, Voyagers 1 and 2, Ulysses, Galileo (twice), Cassini, New Horizons and Juno. It adds that none of them ever 'discovered' an asteroid by colliding with it.\n\nThe 1.9 million miles is an average for bodies of 1 mile or more, and the real distribution is uneven. What this corrects is the film picture of rocks whizzing past the window every second. The belt does hold a huge number of bodies; the space around them is simply enormous.",
    "origin": "The Dawn FAQ points out that science fiction often depicts asteroid belts as boulders of many sizes. A chase scene needs rocks close to the camera, and after enough of those scenes people assume the real belt looks the same.",
    "instead": "When a film ship threads through a rock field, treat it as space squeezed for drama. For scale, two neighbouring 1-mile-plus asteroids are on average about 1.9 million miles apart, so a probe crossing the belt is mostly travelling through empty space.",
    "sources": [
      {
        "label": "NASA Science, Dawn FAQ: What is the average distance between individual asteroids? (Q&A from 2010, page updated 2024)",
        "url": "https://science.nasa.gov/mission/dawn/faq/"
      },
      {
        "label": "NASA Science, Basics of Space Flight, Chapter 1: The Solar System: spacecraft that have crossed the main belt",
        "url": "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-3/"
      }
    ]
  },
  "film-eagle-scream-red-tailed-hawk": {
    "belief": "A bald eagle in flight lets out the loud, piercing scream you hear in films.",
    "truth": "The scream dubbed over bald eagles on screen is usually a red-tailed hawk. A real bald eagle's voice is higher and softer, closer to a short, chuckling chatter.",
    "detail": "Nicholas Lund wrote in Audubon in 2016 that nearly every time a bald eagle appears on screen, it is accompanied by the scream of a red-tailed hawk, and that bald eagles themselves have something like a dopey chuckle for a call.\n\nA 2022 note from the Missouri Department of Conservation says much the same: eagles have a softer, higher sound, so Hollywood editors tend to choose the stronger call of the red-tailed hawk, and as a result many people have the wrong impression of what bald eagles sound like.\n\nNothing sinister is going on; it is a common sound-design choice that viewers tend to take literally. Neither source says which film first used the swap, and no reliable record of that has been found.",
    "origin": "According to the Missouri Department of Conservation, editors prefer the hawk's stronger call to the eagle's real one. Audubon calls the swap close to a screen convention. No reliable record of the first film to do it has turned up.",
    "instead": "When a soaring eagle comes with a scream, think of it as a red-tailed hawk's voice. To hear the real thing, listen to a wildlife agency's field recording, such as the one linked from the Missouri Department of Conservation article.",
    "sources": [
      {
        "label": "Nicholas Lund, Audubon, 2016-12-29: Birdist Rule #50: Learn to Live with Bird Errors in TV and Movies",
        "url": "https://audubon.org/news/birdist-rule-50-learn-live-bird-errors-tv-and-movies"
      },
      {
        "label": "Peg Craft, Missouri Department of Conservation, 2022-02-07: Hollywood's Voice of Choice",
        "url": "https://mdc.mo.gov/blogs/discover-nature-notes/hollywoods-voice-choice-0"
      }
    ]
  },
  "why-airplane-wing-curved-top-equal-transit": {
    "belief": "A wing is curved on top and flat underneath, so the air over the top must travel farther to meet the air below, which makes it faster, and that lifts the plane.",
    "truth": "NASA lists this 'equal transit' story among the most widely circulated incorrect explanations of lift: a wing with equal top and bottom surfaces still lifts, planes fly upside down, and lift comes from the wing turning air downward.",
    "detail": "The story appears in many textbooks and explainers: the wing's upper surface is longer than its lower surface, the air has to rejoin at the trailing edge at the same time, so the air on top is faster and at lower pressure. NASA Glenn's Beginner's Guide to Aeronautics takes it apart: the Wright brothers' wings were thin curved plates whose upper and lower surface distances are exactly the same, yet they create plenty of lift, so the equal-transit theory must be incorrect. A symmetric airfoil also generates plenty of lift with an upper surface the same length as the lower. The theory does not explain how airplanes can fly upside down, and the lift it predicts is much less than the observed lift. NASA calls it one of the most widely circulated, incorrect explanations.\n\nNASA's own account runs through Newton's third law: the air moving past the wing is deflected downward by the shape and motion of the wing, an action and reaction pair: the wing pushes the air down and the air pushes the wing up.\n\nTo be precise, only the claim that the two flows must arrive together is rejected. The wing's shape and motion matter; NASA's page itself says the air is deflected by them.",
    "origin": "NASA Glenn's page labels it the 'Longer Path' or 'Equal Transit Time' theory and says it is one of the most widely circulated incorrect explanations. It does not say why it spread so well, and its first appearance in print is not on record.",
    "instead": "A fair short answer is that the wing pushes the oncoming air downward and the air pushes the wing up in return. If someone says the top is longer so the air is faster, point to the Wright brothers' thin curved wings: top and bottom distances equal, and they flew.",
    "sources": [
      {
        "label": "NASA Glenn, Beginner's Guide to Aeronautics: Lift (Wright brothers' airfoils, 'equal transit' must be incorrect)",
        "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-3"
      },
      {
        "label": "NASA Beginner's Guide to Aeronautics: Equal Transit Theory Interactive",
        "url": "https://www.nasa.gov/aeronautics/aeronautics-stem/bga/equal-transit-theory-interactive/"
      },
      {
        "label": "NASA Beginner's Guide to Aeronautics: Application of Newton's Third Law: Action and Reaction",
        "url": "https://www.nasa.gov/aeronautics/aeronautics-stem/bga/application-of-newtons-third-law/"
      }
    ]
  },
  "why-shuttle-tank-not-always-orange": {
    "belief": "The huge orange external tank on the side of the Space Shuttle was that orange from the very first launch.",
    "truth": "For the first two launches it was white. Those tanks were painted white against ultraviolet light; from the third flight on the paint was dropped, leaving the spray-on insulating foam its own colour and saving about 600 pounds.",
    "detail": "A NASA JPL lesson plan opens this way: most people know the external tank as the giant orange structure beside the shuttle — “But the tanks weren’t always orange.” On the earliest missions engineers worried that the Sun’s ultraviolet radiation might damage the insulating foam, so the tanks were painted white; because the white latex paint had to cover such a large surface, the paint alone added 600 pounds to an already hefty tank.\n\nA 2023 NASA history article fixes the dates. The first external tank flew on 12 April 1981, and for the first two launches workers painted it white to protect it from ultraviolet rays while the shuttle sat on the pad for possibly months at a time. Managers then decided that, with faster processing, the tank no longer needed the white coating. From STS-3 (ET-4) on, workers stopped applying the white paint, leaving the tank the orange colour of its spray-on insulation — that was the first tank to sport an orange colour. The JPL material adds that engineers found sunlight merely turned the foam from its original tan to the familiar dark orange without posing a structural risk, so the white paint was discontinued, and the 600 pounds saved let later missions carry that much more in science experiments.\n\nThe ‘always orange’ impression is easy to come by: by JPL’s own figures, 135 external tanks actually flew, and the white ones were only the first two. Only the colour is at issue here; the later foam-shedding questions are a separate matter.",
    "origin": "The shuttle flew for three decades, and almost every photograph, model and souvenir shows the orange-tank silhouette. By JPL’s figures only the first two of 135 flights carried a white tank, both in 1981. The version people saw constantly became ‘how it looked’, and the white pair turned into a piece of trivia.",
    "instead": "Next time you look at old shuttle photographs, check the colour of the tank: white on just STS-1 and STS-2 in 1981, orange after that. The orange is the insulating foam’s own colour, darkened by the Sun; dropping the paint saved 600 pounds and let later missions carry that much more science.",
    "sources": [
      {
        "label": "NASA History, 2023-08-16: 50 Years Ago: NASA Selects Contractor for Space Shuttle External Tank",
        "url": "https://www.nasa.gov/history/50-years-ago-nasa-selects-contractor-for-space-shuttle-external-tank/"
      },
      {
        "label": "NASA JPL Education, updated 2025: Street Math, Space Shuttle Style",
        "url": "https://www.jpl.nasa.gov/edu/resources/lesson-plan/street-math-space-shuttle-style/"
      }
    ]
  },
  "origin-nobel-no-math-prize-affair": {
    "belief": "Alfred Nobel left out mathematics because his wife had an affair with a mathematician.",
    "truth": "No evidence supports the love-triangle story, and Nobel never married. His will does not explain why there is no maths prize; the likelier guess is that he did not value mathematics for its practical benefit.",
    "detail": "The story comes in several versions: Nobel's wife, mistress or rejected proposal went to the Swedish mathematician Gösta Mittag-Leffler, and an angry Nobel then refused to fund a maths prize. Some versions swap in the mathematician Sofia Kovalevskaya. The University of Waterloo's maths FAQ calls this one of the most common and unfounded reasons given, and says there is no historical evidence for it: Nobel was never married. He did have a Viennese mistress named Sophie Hess. The English Wikipedia article on Nobel Prize controversies likewise says the spouse-affair story has been debunked because Nobel never married.\n\nSo why is there no maths prize? The will gives no reason, and what exists is conjecture. The Waterloo FAQ offers two points: Nobel did not care much for mathematics, and the subject was not regarded as a practical science from which humanity could benefit; and a well-known prize for mathematicians, funded by King Oscar II, already existed. Wikipedia lists the same two points. A Spektrum science blog adds that Nobel and Mittag-Leffler did not get along and had testy exchanges during the dispute over Kovalevskaya's professorship, so personal friction is discussed as a factor too, but that remains speculation.\n\nMathematics later got its own top honours: the Fields Medal and, since 2003, the Abel Prize.",
    "origin": "The tale circulates as wife, mistress, rejected proposal or a female mathematician; the Spektrum blog says the French version blames Nobel's wife. Who first made it up is not on record in any reliable source.",
    "instead": "You can say: Nobel's will gives no reason for omitting mathematics, the popular love-triangle story has no evidence and he never married; the usual guesses are that he saw little practical value in mathematics and that Sweden already had a king-sponsored maths prize.",
    "sources": [
      {
        "label": "University of Waterloo (A. López-Ortiz), Math FAQ — Why is there no Nobel in mathematics? (Nobel never married; mistress Sophie Hess; Oscar II's maths prize)",
        "url": "https://cs.uwaterloo.ca/~alopez-o/math-faq/mathtext/node21.html"
      },
      {
        "label": "Wikipedia — Nobel Prize controversies (spouse-affair story debunked; likelier reasons)",
        "url": "https://en.wikipedia.org/wiki/Nobel_Prize_controversies"
      },
      {
        "label": "Spektrum SciLogs (Heidelberg Laureate Forum) — No Nobel Prize for Mathematics? Is it Kovalevskaya’s Fault?",
        "url": "https://scilogs.spektrum.de/hlf/?p=2912"
      }
    ]
  },
  "origin-tomato-courthouse-johnson": {
    "belief": "In 1820 Colonel Johnson ate a tomato on the courthouse steps in Salem, New Jersey, proving it was not poisonous and persuading Americans to eat them.",
    "truth": "No record from the time shows this stunt. A historian combed Salem's old newspapers and documents and found nothing, and the story first appears in print in the 1930s and 1940s.",
    "detail": "When the food historian Andrew F. Smith came across the story in 1982, he found it in encyclopedias, books, academic journals and even Scientific American. Details varied, but none offered primary-source evidence. He then went to Salem and examined old newspapers, nineteenth-century local books, hundreds of magazine and agricultural-journal articles, memoirs and letters. Robert Gibbon Johnson was a prominent local figure about whom much had been written, Smith says, yet he found no evidence that any such tomato incident ever occurred.\n\nThe story's trail can be followed. National Geographic says it first appeared in 1937, when Salem's postmaster Joseph Sickler put it in a book on Salem County history. English Wikipedia carries the chain on from there: Sickler told it to the writer Harry Emerson Wildes, who published it in The Delaware in 1940; Stewart Holbrook added dialogue in Lost Men of American History in 1946, and CBS radio's You Are There re-enacted it in 1949 with Sickler as consultant.\n\nSome room is left. Johnson did grow tomatoes, and Smith allows that his growing may have encouraged neighbours. Tomatoes were already eaten in Europe and Central and South America, and many other places tell similar eat-it-in-public tales. The conclusion is 'no evidence', which is weaker than proof that nothing happened; the Salem County Historical Society's director says only that the story may have a lot of half-truths.",
    "origin": "The story spread in the mid-twentieth century through a local history book, a popular writer's book and a 1949 radio re-enactment, then was copied by encyclopedias and newspapers. Smith calls this fakelore turned national lore through repetition.",
    "instead": "You can say: a popular story has Johnson eating a tomato on the courthouse steps in 1820, but there is no contemporary record and the earliest written version appears more than a century later. For the real history of tomato fears, look for sourced accounts.",
    "sources": [
      {
        "label": "Andrew F. Smith, University of Illinois Press blog — Following a Hunch about Tomatoes (first-hand account: no evidence of any such incident)",
        "url": "https://www.press.uillinois.edu/wordpress/following-a-hunch-about-tomatoes-by-andrew-f-smith/"
      },
      {
        "label": "National Geographic — Sinful. Poisonous. Stinky? How tomatoes overcame their wicked reputation (no record; first appears 1937; 1949 radio)",
        "url": "https://www.nationalgeographic.com/history/article/tomato-history-salem-new-jersey"
      },
      {
        "label": "Wikipedia — Robert Gibbon Johnson (Sickler, Wildes 1940, Holbrook 1946, CBS 1949)",
        "url": "https://en.wikipedia.org/wiki/Robert_Gibbon_Johnson"
      }
    ]
  },
  "quote-wilde-be-yourself-everyone-else-taken": {
    "belief": "\"Be yourself; everyone else is already taken.\" — Oscar Wilde",
    "truth": "No evidence shows Wilde said it. The earliest verbatim match Quote Investigator found is an unattributed newsgroup post from December 1999.",
    "detail": "The line appears on posters, cards and social media almost always under Wilde's name. Quote Investigator concludes there is no substantive evidence that Wilde said it, and it is absent from Ralph Keyes's collection The Wit & Wisdom of Oscar Wilde.\n\nThe documented timeline is much later. On 27 December 1999 a newsgroup post carried the line in quotation marks with no attribution, the earliest exact match found. In September 2000 an insert for the US hardware chain Menards printed it in several newspapers (with slightly different wording), again without a name. A web page dated September 2000 and a newsgroup post of April 2001 credit it to a person named Gilbert Perreira, though the web page's date is hard to verify. Later versions were pinned on other celebrities. Wikiquote also lists it among Wilde's misattributed sayings.\n\nWilde's own related thoughts point nearly the opposite way. In The Picture of Dorian Gray (1890) Lord Henry says: \"Being natural is simply a pose, and the most irritating pose I know.\" In De Profundis, written in prison and published in 1905, he writes: \"Most people are other people.\" The finding here is 'no source found', so confidence is limited: an earlier source could still turn up.",
    "origin": "The earliest verbatim records appear in 1999 to 2001 in online posts and an advertising insert, none naming Wilde; his name was attached later. The sources give no firm year for when the Wilde attribution began.",
    "instead": "Quote it as 'a line that circulates online' without a name. To quote Wilde himself, use the line from De Profundis, 'Most people are other people', and cite it.",
    "sources": [
      {
        "label": "Quote Investigator — Quote Origin: Be Yourself. Everyone Else Is Already Taken",
        "url": "https://quoteinvestigator.com/2014/01/20/be-yourself/"
      },
      {
        "label": "Wikiquote — Oscar Wilde (Misattributed section)",
        "url": "https://en.wikiquote.org/wiki/Oscar_Wilde"
      }
    ]
  },
  "post-exercise-stretch-soreness": {
    "belief": "After a workout you must stretch and cool down, or you will be much sorer tomorrow",
    "truth": "Pooled randomised trials find no clinically important drop in soreness from stretching before or after exercise, and cool-downs show little benefit for soreness either.",
    "detail": "The achy feeling that peaks a day or two after unaccustomed exercise is called delayed-onset muscle soreness (DOMS). A Cochrane systematic review pooled 12 randomised or quasi-randomised studies. One day after exercise, post-exercise stretching lowered soreness by about 1 point on a 100-point scale on average (95% CI -6.88 to 4.79, which spans zero, so no detectable difference). The one large field trial, with 2,377 participants, stretched people both before and after exercise and found peak soreness over a week about 4 points lower. That was statistically significant, but the authors called it very small. Their conclusion: stretching before, after, or both does not produce clinically important reductions in DOMS in healthy adults.\n\nA 2021 systematic review and meta-analysis looked only at post-exercise stretching in randomised trials: 10 studies, 229 participants. Compared with resting passively, there was no detectable difference in soreness at 24, 48 or 72 hours. The authors also warn that the studies were small, about 70% had a high risk of bias and confidence in the evidence was very low, so the fair reading is 'no evidence it helps', which is weaker than 'proven useless'.\n\nFor active cool-downs such as easy walking or cycling, a 2018 narrative review concluded that most evidence shows no meaningful reduction in muscle soreness and no clear injury prevention, though they may help heart rate and breathing settle. One thing worth separating: these trials measured soreness ratings over the half day to three days after exercise, not how a stretch feels at the time. Feeling loose and comfortable during a stretch is a different thing from how sore the next day is. Stretching has other uses, such as improving range of motion; only the soreness claim is at issue here.",
    "origin": "Gym classes and fitness routines have long ended with a cool-down, backed by an easy intuition: muscles worked hard should be 'stretched out' and 'loosened'. The routine feels good afterwards, and that good feeling got mistaken for proof that it prevents soreness.",
    "instead": "If you like to stretch or walk for a few minutes afterwards, keep doing it, because it feels pleasant and has other uses. Just do not expect it to decide how sore you are tomorrow. Soreness mostly follows unfamiliar movements or sudden jumps in intensity, so building up gradually is the more reliable lever.",
    "sources": [
      {
        "label": "Herbert RD, de Noronha M, Kamper SJ, Cochrane Database Syst Rev 2011 —— Stretching to prevent or reduce muscle soreness after exercise",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21735398/"
      },
      {
        "label": "Afonso J et al., Front Physiol 2021 —— Post-exercise stretching and recovery of strength, range of motion and DOMS: systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34025459/"
      },
      {
        "label": "Van Hooren B, Peake JM, Sports Med 2018 —— Do We Need a Cool-Down After Exercise? (narrative review)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29663142/"
      }
    ]
  },
  "frozen-vegetables-less-nutritious": {
    "belief": "Frozen vegetables have lost their nutrition, only fresh ones count",
    "truth": "In a head-to-head experiment, frozen produce had vitamin and mineral levels broadly similar to fresh, and some measures were higher in the frozen samples.",
    "detail": "Food scientists at the University of California, Davis took eight crops (corn, carrots, broccoli, spinach, peas, green beans, strawberries and blueberries), split each harvest into a refrigerated batch and a frozen batch, and measured nutrients at three storage times. For vitamins, vitamin C showed no significant difference in five of the eight, and was higher in frozen samples for the other three. Riboflavin mostly did not differ, and alpha-tocopherol was higher in frozen samples for three crops and similar for the rest. The authors concluded that vitamin content of the frozen produce was comparable to, and occasionally higher than, the fresh. For minerals, fibre and total phenolics, most crops showed no significant difference.\n\nThree caveats matter. Beta-carotene was not always preserved: peas and carrots were lower after freezing, and in some the drop was large. The work was funded by the Frozen Food Foundation, part of the American Frozen Food Institute; Barrett, who led it, told NPR that the foundation did not dictate the study, and that she designed it, chose the analytical methods and interpreted the results. Readers can weigh that for themselves. And this is a laboratory study of eight crops and a set of nutrients, so it cannot speak for every frozen product. Frozen mixes with added sauce, salt or sugar are a different matter.\n\nA dietitian at the British Heart Foundation likewise says there is very little difference, and sometimes frozen can be more nutritious because it is preserved shortly after harvest. The NHS counts frozen fruit and vegetables towards 5 A Day.",
    "origin": "'Fresh is best' is a natural instinct. Freezing sounds like processing and long storage, and supermarkets put 'fresh' front and centre, so frozen gets treated as the second-best option.",
    "instead": "Frozen vegetables and fruit are a sound everyday choice. Pick plain bags without added salt, sugar or sauce. Overcooking trims nutrients from fresh and frozen vegetables alike.",
    "sources": [
      {
        "label": "Allison Aubrey, NPR The Salt, 2018-05-17 — frozen produce is as healthy as fresh (states that the study was funded by the Frozen Food Foundation, with Barrett’s response)",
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
        "label": "British Heart Foundation (dietitian Tracy Parker) —— Frozen fruit and veg",
        "url": "https://www.bhf.org.uk/informationsupport/heart-matters-magazine/nutrition/ask-the-expert/frozen-fruit-and-veg"
      },
      {
        "label": "NHS —— 5 A Day: what counts",
        "url": "https://www.nhs.uk/live-well/eat-well/5-a-day/5-a-day-what-counts/"
      }
    ]
  },
  "snooze-button-bad-for-everyone": {
    "belief": "Hitting snooze is bad for everyone; you should get straight up when the alarm goes off.",
    "truth": "It depends on the person. In the experiments, people who sleep enough and have no sleep problems showed no clear harm; snoozing does drag out the early-morning grogginess, and it suits some people less than others.",
    "detail": "A 2024 explainer from University of Utah Health lays out both sides: sleep experts have typically advised against hitting the snooze button, as it was thought to be harmful to sleep health, but a recent study suggests that for healthy sleepers without a history of sleep disorders, snoozing a bit in the morning might not actually be so bad. That study came out of Stockholm University. A survey of 1,732 people found that habitual snoozers more often reported morning drowsiness and shorter sleep, which is an association that cannot say which way the causation runs. A laboratory arm with polysomnography then compared 30 minutes of repeated snoozing against one abrupt awakening in 31 habitual snoozers: cognitive test scores on rising were equal or better, about 6 minutes of sleep was lost, awakenings out of slow-wave sleep were avoided, and there were no clear effects on the cortisol awakening response, morning sleepiness, mood or overnight sleep architecture.\n\nThe other side has support too. In a smaller experiment at Hiroshima University, 10 university students using a snooze alarm spent longer awake and in light N1 sleep over the final 20 minutes, and the authors concluded that a snooze alarm prolongs sleep inertia, the foggy, slowed-down state just after waking. The Utah page says the same thing in its own words: snoozing can prolong sleep inertia. The complaint that snoozing leaves you groggier is not baseless.\n\nBoth experiments are small (31 and 10 people), mostly young, and measured only the period shortly after waking, with no long-term follow-up and no systematic review. What does not hold is the blanket claim that snoozing is bad for everyone; the evidence that it helps is thin as well. The Utah page also lists groups for whom snoozing may be a poor idea: people with sleep disorders such as sleep apnoea, shift workers and those on irregular hours, people who get up in the night to care for children or others, and people whose health conditions wake them during the night.",
    "origin": "Sleep coverage makes an easy leap from ‘fragmented sleep is poor sleep’ to ‘every extra doze is wrecking your rest’. The Utah page notes that experts had long given this advice, and only in recent years has anyone run experiments on the snooze button itself.",
    "instead": "As the Utah page puts it: tailor the snooze button to your own needs and circumstances, even if that means resisting it altogether; but if you are a generally good sleeper and simply are not ready to leave the bed, a press or two is nothing to feel guilty about. For heavy grogginess, the clinical psychologist quoted there suggests light, a shower and a little caffeine, allowing yourself some boot-up time. If you cannot start the day without it, the question worth asking is whether you are getting enough sleep and keeping regular hours.",
    "sources": [
      {
        "label": "University of Utah Health, 2 Jan 2024 — The Snooze Button: Is It Really All That Bad? (experts’ long-standing advice, the new study on healthy sleepers, who it may not suit, and handling sleep inertia)",
        "url": "https://healthcare.utah.edu/healthfeed/2024/01/snooze-button-it-really-all-bad"
      },
      {
        "label": "Sundelin T, Landry S, Axelsson J, J Sleep Res 2024;33(3):e14054 — Is snoozing losing? (survey of 1,732 plus a 31-person polysomnography study)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37849039/"
      },
      {
        "label": "Ogawa K, Kaizuma-Ueyama E, Hayashi M, J Physiol Anthropol 2022;41(1):43 — effects of a snooze alarm on sleep inertia (10-person laboratory study)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36587230/"
      }
    ]
  },
  "film-lemming-mass-suicide": {
    "belief": "Lemmings march to the cliff and throw themselves off in a mass suicide",
    "truth": "Lemmings do not commit mass suicide. The cliff scene that made the idea famous was staged by the film crew.",
    "detail": "Disney's 1958 nature documentary White Wilderness has a famous sequence: a crowd of lemmings reaches a cliff edge and plunges into the water one after another. The Alaska Department of Fish and Game puts it plainly: lemmings do not commit mass suicide. A 1983 investigation by Canadian Broadcasting Corporation producer Brian Vallee found the scenes were faked. The lemmings going over the cliff had been thrown off by the filmmakers, and the great 'migration' was a few dozen lemmings running on a snow-covered turntable, shot and edited to look like a horde.\n\nThe location does not fit either. It was filmed in landlocked Alberta, in an area with no lemmings, so the crew bought them from Inuit children in Manitoba.\n\nThere is a grain of truth behind the legend. When numbers boom and food runs short, lemmings spread out, swim across water on the way, and some drown. That is an accident on the road, a long way from choosing to die.",
    "origin": "One Alaska state wildlife biologist thinks Disney likely mistook dispersal for migration and then inflated a kernel of fact into drama. The images were so striking that people found them hard to forget.",
    "instead": "When a nature film delivers a moment with an unusually neat storyline, it is fair to ask whether it was observed or arranged. And for blind conformity, pick another comparison: the lemming has not earned it.",
    "sources": [
      {
        "label": "Alaska Department of Fish and Game, Riley Woodford, 2003 — Lemming Suicide Myth",
        "url": "https://www.adfg.alaska.gov/index.cfm?adfg=wildlifenews.view_article&articles_id=56"
      },
      {
        "label": "Live Science — Do lemmings actually jump off of cliffs?",
        "url": "https://www.livescience.com/animals/land-mammals/do-lemmings-actually-jump-off-of-cliffs"
      }
    ]
  },
  "film-tumbleweed-russian-immigrant": {
    "belief": "The tumbleweeds bouncing through Westerns are old natives of the American West",
    "truth": "The best-known tumbleweed comes from the Eurasian steppes and only reached the United States in the 1870s, mixed in with flax seed.",
    "detail": "An empty street before a showdown, a howling wind, a ball of dry brush rolling past: tumbleweed is standard issue in a Western. The one most of us picture is Russian thistle (Salsola tragus), a plant native to the dry steppes of Eurasia. It is generally thought to have arrived in South Dakota around 1873 in flax seed brought by immigrants from Russia, with its own seeds mixed in.\n\nIt spread remarkably fast. A mature plant dries out, snaps off at the base and rolls with the wind, scattering seed as it goes, around 250,000 per plant. By 1900 it had reached California.\n\nSome famous Western towns are older than its arrival. Dodge City was founded in 1872, and Laramie and Cheyenne date from the 1860s, when there was no Russian thistle to roll down their streets.",
    "origin": "Westerns needed an instant sign for desolation, and tumbleweed moves and is easy to recognise. Film after film used it until it stood for the West as firmly as a cowboy hat. By then it really was everywhere out there, so few people wondered whether it had come from somewhere else.",
    "instead": "Next time you watch a Western, check what year the story is set. For a plant that truly belongs to the old West, cactus and sagebrush are safer picks. Tumbleweed is a later migrant.",
    "sources": [
      {
        "label": "Natural History Museum, London, Emily Osterloff — Tumbleweeds: the fastest plant invasion in the USA's history",
        "url": "https://www.nhm.ac.uk/discover/tumbleweeds-fastest-plant-invasion-in-usa-history.html"
      },
      {
        "label": "University of Colorado Boulder, Arts and Sciences Magazine, 2018 — Tumbleweeds, despised icons of the West",
        "url": "https://www.colorado.edu/asmagazine/2018/02/09/tumbleweeds-despised-icons-west"
      },
      {
        "label": "TodayIFoundOut, 2023 — So What Actually is a Tumbleweed?",
        "url": "https://www.todayifoundout.com/index.php/2023/03/so-what-actually-is-a-tumbleweed-anyway-and-how-did-it-become-associated-with-the-american-west/"
      }
    ]
  },
  "film-t-rex-motion-vision": {
    "belief": "If you meet a T. rex, stay perfectly still and it can't see you",
    "truth": "Reconstructions from fossil skulls point to very good eyesight in T. rex, and the fossils offer no support for the stand-still trick.",
    "detail": "Jurassic Park has a classic scene: a T. rex closes in on a jeep in a downpour and the palaeontologist hisses at everyone not to move, because it cannot see them if they stay still.\n\nKent Stevens of the University of Oregon built head reconstructions based on fossils and mapped how much several theropods could see with both eyes at once, publishing in the Journal of Vertebrate Paleontology in 2006. Tyrannosaurus and its relatives in the study had binocular fields about 45 to 60 degrees wide, similar to modern birds of prey, and in tyrannosaurids the overlap grew broader than that of a modern hawk. A wider binocular field helps with judging distance and picking out things that are not moving. The most generous estimate of its visual sharpness is 13 times a human's.\n\nThese figures come from models and from living relatives, since nobody can give a live T. rex an eye test. Still, the evidence points to excellent sight, and the fossils offer no support for an animal that loses track of anything motionless.",
    "origin": "The idea travelled the world with the 1993 film. The rain-soaked scene is so tense and memorable that many people have taken one line of dialogue for a fact about dinosaurs.",
    "instead": "Enjoy it as a great piece of film-making. If you are curious what a dinosaur could see, look at how palaeontologists work it out from skulls and eye sockets.",
    "sources": [
      {
        "label": "Stevens KA. Journal of Vertebrate Paleontology 2006;26(2):321–330 — Binocular vision in theropod dinosaurs"
      },
      {
        "label": "Kent Stevens, University of Oregon — project page on theropod binocular vision",
        "url": "https://ix.cs.uoregon.edu/~kent/paleontology/binocularVision/index.html"
      },
      {
        "label": "JSTOR Daily — Five things you probably have wrong about the T. rex",
        "url": "https://daily.jstor.org/five-things-you-probably-have-wrong-about-the-t-rex/"
      },
      {
        "label": "TodayIFoundOut, 2014 — Is it true that a T-Rex couldn't see you if you didn't move?",
        "url": "https://www.todayifoundout.com/index.php/2014/05/true-t-rex-couldnt-see-didnt-move/"
      }
    ]
  },
  "why-marathon-distance-42195": {
    "belief": "A marathon is 42.195 km because that is how far the Greek messenger ran",
    "truth": "The odd figure comes from the 1908 London Olympics course, which started at Windsor Castle and finished in front of the royal box.",
    "detail": "In the legend, a Greek messenger runs from Marathon to Athens, announces the victory and collapses. The first modern Olympics in 1896 created a long-distance race in honour of that story, over about 40 km. The length then varied from one Games to the next, roughly between 40 and a little over 42 km.\n\nToday's figure was set at London in 1908. Organisers put the start on the East Lawn of Windsor Castle and the finish at White City stadium, directly in front of the royal box. The distance came to 26 miles 385 yards, which is 42.195 km. A widely told detail is that the start let the royal children watch from the nursery.\n\nThe finish of that race was high drama: the Italian leader, Dorando Pietri, fell several times, was helped across the line and was disqualified. Rematches over the following years kept the same distance, and in the 1920s it was formally adopted as the standard.",
    "origin": "The race is called a marathon and it honours the messenger, so it seems natural that the length was measured from his run. Historians have doubts about parts of the legend itself.",
    "instead": "If you finish a full marathon, you can tell it this way: the story comes from ancient Greece, and the extra 2.195 km can be blamed on London in 1908.",
    "sources": [
      {
        "label": "World Athletics — Marathon discipline page",
        "url": "https://www.worldathletics.org/en/disciplines/road-running/marathon"
      },
      {
        "label": "IOC Olympic Studies Centre newsletter — the 1908 marathon programme",
        "url": "https://oscnewsletter.olympics.com/article/34/hidden-treasures_lang=en.html"
      },
      {
        "label": "AIMS, Hugh Jones, 2008 — Going the distance",
        "url": "https://aims-worldrunning.org/articles/678.html"
      }
    ]
  },
  "why-golf-18-holes": {
    "belief": "Golf has 18 holes because a bottle of whisky pours exactly 18 shots",
    "truth": "The number comes from a change at St Andrews in 1764, when holes were combined and a 22-hole round became 18.",
    "detail": "The bottle story paints a great picture: a Scottish golfer takes one nip per hole, the bottle runs dry after 18, and the round is over. The records tell a different tale.\n\nBefore 1764 the St Andrews links had 12 holes strung along the coast, played out and back, with 10 of them played twice for a round of 22. On 4 October 1764 the golfing society met, and its minute records the members' opinion that it would improve the Links if the first four holes were converted into two. Because the same ground was used going out and coming in, the round dropped from 22 holes to 18. The reason given in that recorded line is the improvement of the course.\n\nNor did 18 catch on overnight. Courses then had all sorts of totals, such as 5, 7 or 12 holes, and it took about a century for others to follow. The St Andrews society later became the Royal and Ancient Golf Club, whose influence helped make the number standard.",
    "origin": "The whisky tale has circulated for years as an old golfing legend. The numbers match and it gets a laugh, which makes it far easier to remember than a minute from more than two centuries ago.",
    "instead": "Tell your golfing mates both: the bottle as the joke, the 1764 change as the answer.",
    "sources": [
      {
        "label": "Golf Business News, 2014 — St Andrews marks 250 years of 18 holes (quotes the 1764 minute)",
        "url": "https://golfbusinessnews.com/news/management-topics/st-andrews-links-celebrates-250th-anniversary-of-18-holes-at-the-old-course/"
      },
      {
        "label": "Scottish Golf History — 18 Hole Round",
        "url": "https://www.scottishgolfhistory.org/origin-of-golf-terms/18-hole-round/"
      },
      {
        "label": "Your Golf Travel — 18 shots for 18 holes",
        "url": "https://www.yourgolftravel.com/19th-hole/18-shots-for-18-holes/"
      }
    ]
  },
  "world-darwin-most-adaptable": {
    "belief": "\"It is not the strongest of the species that survives, nor the most intelligent, but the one most adaptable to change.\" — Charles Darwin",
    "truth": "Darwin never wrote it. It grew out of a 1963 summary of his ideas by an American management professor.",
    "detail": "Cambridge's Darwin Correspondence Project keeps a list of things Darwin never said, and this one heads it. You won't find it in On the Origin of Species.\n\nThe earliest source found so far is a 1963 speech by Leon C. Megginson, a management professor at Louisiana State University. In his own words, he said that according to the Origin, the species that survives is the one best able to adapt and adjust to its changing environment. He used no quotation marks.\n\nIn 1964 he wrote it again in a petroleum management journal, adding \"so says Charles Darwin\". Over the following decades the sentence was trimmed, given quotation marks and signed with Darwin's name alone.",
    "origin": "The line took off in business books and training courses as a lesson about embracing change. It was even set into the stone floor of the California Academy of Sciences, though the attribution has since been removed.",
    "instead": "Say \"as the management scholar Leon Megginson summed up Darwin\". If you want Darwin himself, quote from the Origin.",
    "sources": [
      {
        "label": "Darwin Correspondence Project, University of Cambridge — Six things Darwin never said",
        "url": "https://www.darwinproject.ac.uk/people/about-darwin/six-things-darwin-never-said"
      },
      {
        "label": "Darwin Correspondence Project — The evolution of a misquotation",
        "url": "https://www.darwinproject.ac.uk/people/about-darwin/six-things-darwin-never-said/evolution-misquotation"
      },
      {
        "label": "Quote Investigator, 2014 — origin of the \"adaptable to change\" line",
        "url": "https://quoteinvestigator.com/2014/05/04/adapt/"
      }
    ]
  },
  "zh-tianxia-xingwang-gu-yanwu": {
    "belief": "\"The rise and fall of All-under-Heaven is every commoner's duty.\" — Gu Yanwu's own words",
    "truth": "Gu Yanwu wrote a longer sentence about protecting All-under-Heaven. The famous eight characters are a later condensation.",
    "detail": "The passage is in Gu's Rizhilu (Record of Daily Knowledge). He first separates two things: a state can perish, and All-under-Heaven can perish. A change of ruling house is the fall of a state. When humaneness and rightness are blocked and people prey on one another, that is the fall of All-under-Heaven.\n\nHe goes on: protecting the state is for the ruler and ministers, who live on its salaries, to plan; protecting All-under-Heaven is something even the humblest person has a share in. His \"state\" means one family's dynasty. What everyone shares is the duty to keep basic morality alive.\n\nThe late Qing scholar Zhang Taiyan argued that Gu's \"state\" matched a single imperial house, and that his \"All-under-Heaven\" should, in Zhang's day, be read as the nation. So the patriotic reading has a history, while Gu's own focus was morals and social conduct.",
    "origin": "The eight characters were already in print in the late Qing: Liang Qichao used them in an 1897 appeal for a girls' school, and in a 1915 essay he explicitly credited them to Gu. Readers came to take those eight characters as Gu's original text.",
    "instead": "Quote the original sentence, or say the eight-character line is \"based on Gu Yanwu's Rizhilu\".",
    "sources": [
      {
        "label": "Gu Yanwu, Rizhilu, entry on the Zhengshi era (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E6%97%A5%E7%9F%A5%E9%8C%84_(%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC)/%E5%8D%B717"
      },
      {
        "label": "Liang Qichao, appeal for a girls' school, 1897 (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%80%A1%E8%A8%AD%E5%A5%B3%E5%AD%B8%E5%A0%82%E5%95%9F"
      },
      {
        "label": "Liang Qichao, Tong ding zui yan, 1915 (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E7%97%9B%E5%AE%9A%E7%BD%AA%E8%A8%80"
      },
      {
        "label": "Zhang Taiyan, On Revolutionary Morality (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%A4%AA%E7%82%8E%E6%96%87%E9%8C%84%E5%88%9D%E7%B7%A8/%E9%9D%A9%E5%91%BD%E9%81%93%E5%BE%B7%E8%AA%AC"
      }
    ]
  },
  "world-edison-inspiration-second-half": {
    "belief": "Edison's line has a hidden second half: \"but that 1% inspiration matters most, more than the 99% perspiration.\"",
    "truth": "No known record of Edison has that second half. What he did say kept putting the weight on perspiration.",
    "detail": "The familiar half is well recorded. In Harper's in 1932, M. A. Rosanoff, who had worked in Edison's lab, quoted him: \"Genius is one per cent inspiration, ninety-nine per cent perspiration.\" In a letter of 1927 he wrote that he had indeed made the statement that genius is one percent inspiration and 99 percent perspiration, and that he was still of the same opinion. Neither goes on to rank inspiration higher.\n\nHis other remarks point the same way. An American magazine in 1898 quoted him: \"Inspiration is perspiration.\" In a biography published in 1910, when someone praised his genius, he replied that genius is hard work, sticking to it and common sense.\n\nThe second half circulates mainly on the Chinese internet. One person who traced it found an early version in a 2005 reposted forum thread which said textbooks had cut the second half, with no original source given.",
    "origin": "The idea that schoolbooks chopped off the second half is very appealing, because it feels like uncovering something hidden. So this line often travels in bundles of \"the missing half\" of famous sayings.",
    "instead": "Stop at \"ninety-nine per cent perspiration\". If you think inspiration matters too, say it as your own view.",
    "sources": [
      {
        "label": "Quote Investigator, 2012 — the genius ratio",
        "url": "https://quoteinvestigator.com/2012/12/14/genius-ratio/"
      },
      {
        "label": "Wikiquote — Thomas Edison (the 1927 letter and the 1932 Harper's record)",
        "url": "https://en.wikiquote.org/wiki/Thomas_Edison"
      },
      {
        "label": "Sohu article, 2017 (Chinese) — records the circulating second half",
        "url": "https://www.sohu.com/a/203020355_99933273"
      },
      {
        "label": "Sina blog (Chinese) — an attempt to trace the second half",
        "url": "https://blog.sina.com.cn/s/blog_627f41230100oaot.html"
      }
    ]
  },
  "world-ford-faster-horses": {
    "belief": "\"If I had asked people what they wanted, they would have said faster horses.\" — Henry Ford",
    "truth": "There's no good evidence Ford said it. Writing that links him to the line appears decades after his death.",
    "detail": "Ford died in 1947. According to Quote Investigator, the earliest link between the idea and Ford is from a cruise industry periodical in 1999: a ship designer supposed that if Ford had surveyed people about building a car, they would probably have asked for a faster horse. He was speculating, and did not say Ford had said it.\n\nThe first direct attribution found is a reader's letter in Britain's Marketing Week in 2001. Ford's great-grandson, Bill Ford, also used it in 2006 as his forebear's words, on what basis is unclear.\n\nThe comparison itself is older. A biology journal used a similar image about breeding faster horses in 1930.",
    "origin": "It is a perfect innovation story: a famous carmaker and a vivid picture. So it passes from business books to product launches to training courses.",
    "instead": "Call it \"a line often credited to Ford\". When arguing about whether to listen to users, a concrete case will persuade better.",
    "sources": [
      {
        "label": "Quote Investigator, 2011 — the faster horse",
        "url": "https://quoteinvestigator.com/2011/07/28/ford-faster-horse/"
      },
      {
        "label": "Wikiquote — Henry Ford (listed under Misattributed)",
        "url": "https://en.wikiquote.org/wiki/Henry_Ford"
      }
    ]
  },
  "world-franklin-tell-me-involve-me": {
    "belief": "\"Tell me and I forget, teach me and I remember, involve me and I learn.\" — Benjamin Franklin",
    "truth": "There's no solid evidence Franklin said it. A related passage appears in the Chinese philosopher Xunzi over two thousand years ago.",
    "detail": "The line is usually credited to Franklin, sometimes to Confucius. Quote Investigator found no substantive evidence that Franklin wrote it. The attribution to him shows up by the 1980s.\n\nThe earliest partial match known is in Xunzi, a Confucian text from the third century BCE: not hearing is not as good as hearing, hearing is not as good as seeing, seeing is not as good as knowing, knowing is not as good as doing; learning reaches its goal in doing.\n\nThe match isn't word for word. Xunzi was writing about putting the Confucian way into practice, while the modern three-liner is about hands-on teaching. Quote Investigator thinks the Chinese passage probably seeded the later variants.",
    "origin": "From the mid-twentieth century, English writers passed around \"Chinese proverb\" versions: I hear and forget, I see and remember, I do and understand. After many rewrites it picked up Franklin's name and travelled on through teaching and training materials.",
    "instead": "For learning by doing, quote Xunzi directly. For the three-line version, call it a popular teaching maxim.",
    "sources": [
      {
        "label": "Quote Investigator, 2019 — Tell me and I forget",
        "url": "https://quoteinvestigator.com/2019/02/27/tell/"
      },
      {
        "label": "Xunzi, chapter 8, The Achievements of the Ru (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E8%8D%80%E5%AD%90/%E5%84%92%E6%95%88%E7%AF%87"
      }
    ]
  },
  "raw-chicken-washing": {
    "belief": "You should rinse raw chicken before cooking to get it clean",
    "truth": "Raw chicken doesn't need washing. Rinsing can splash germs around; thorough cooking is what kills them.",
    "detail": "Raw chicken can carry Campylobacter, Salmonella and other germs. The US Centers for Disease Control and Prevention puts it plainly: it is ready to cook and doesn't need to be washed first. The UK Food Standards Agency warns that washing can splash Campylobacter onto hands, work surfaces, clothing and cooking equipment, and that only a small number of these bacteria can make someone ill.\n\nCleaning the sink afterwards doesn't always finish the job. The CDC cites a US Department of Agriculture study in which 1 in 7 people who cleaned their sink after washing chicken still had germs in it. A 2008 experiment by the Dutch public health institute (RIVM) also found that ordinary home-style washing of hands and chopping boards generally did not stop Campylobacter moving from raw chicken into a salad.\n\nHeat does the real work. Cooking kills these bacteria; a rinse under the tap does not.",
    "origin": "Washing things before cooking is a deeply ingrained kitchen habit. The liquid on the surface of meat looks unappealing, and a rinse feels reassuring. The bacteria are invisible, and so is where the splashes carry them.",
    "instead": "Take the chicken from the pack straight to the pan or tray. Wash hands, knives and boards with hot soapy water and keep raw and ready-to-eat food apart. Cook until no pink remains at the thickest part and the juices run clear, or to 74°C at the centre if you have a food thermometer. If you still choose to rinse it, run the water gently, then clean and sanitise the sink and surrounds at once.",
    "sources": [
      {
        "label": "US CDC — Chicken and Food Poisoning",
        "url": "https://www.cdc.gov/food-safety/foods/chicken.html"
      },
      {
        "label": "UK Food Standards Agency — Campylobacter",
        "url": "https://www.gov.uk/government/publications/campylobacter/campylobacter"
      },
      {
        "label": "de Jong et al., Journal of Applied Microbiology 2008 — cross-contamination in the kitchen",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18341559/"
      }
    ]
  },
  "handwashing-hot-water": {
    "belief": "You need hot water to wash the germs off your hands",
    "truth": "Cold and warm water remove the same number of germs. Soap, rubbing and rinsing do the job.",
    "detail": "The US CDC answers this directly: use whichever temperature you prefer, because warm and cold water remove the same number of germs. Water itself doesn't usually kill germs, and water hot enough to do so would scald you. Warmer water can also irritate skin more and costs more energy.\n\nExperiments point the same way. In a 2017 Rutgers University study, 20 volunteers had a harmless strain of E. coli put on their hands before washing, and water temperatures from 15°C to 38°C made no significant difference to how much was removed. The study was small and some authors worked for GOJO, a maker of hand hygiene products; its finding matches the CDC's position.",
    "origin": "Boiling water disinfects and hot water cuts grease on dishes, so it seems natural that hotter means cleaner hands. Many government and health bodies have also long advised warm or hot water. In a 2013 survey of 510 US adults, about 69% believed a higher temperature made handwashing more effective.",
    "instead": "Pick a temperature that feels comfortable. Wet your hands, lather with soap, and scrub palms, backs, between the fingers and under the nails for at least 20 seconds, then rinse under running water and dry. Warm water on a cold day is fine if it keeps you scrubbing longer.",
    "sources": [
      {
        "label": "US CDC — Hand Hygiene FAQs",
        "url": "https://www.cdc.gov/clean-hands/faq/index.html"
      },
      {
        "label": "US CDC — Clean Hands: Facts and Stats",
        "url": "https://www.cdc.gov/clean-hands/data-research/facts-stats/index.html"
      },
      {
        "label": "Jensen et al., Journal of Food Protection 2017 — water temperature, soap volume and lather time",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28504614/"
      },
      {
        "label": "Carrico et al., International Journal of Consumer Studies 2013 — public beliefs about water temperature",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23814480/"
      }
    ]
  },
  "rinse-after-brushing": {
    "belief": "After brushing, rinse well until all the toothpaste is gone",
    "truth": "Spit out the extra toothpaste and skip the water rinse, so the fluoride stays on your teeth longer.",
    "detail": "The UK's National Health Service advises spitting out excess toothpaste and not rinsing straight afterwards, because water washes away the concentrated fluoride left behind and reduces its protective effect. The UK government's oral health toolkit likewise stresses keeping fluoride in the mouth without rinsing it away, and tells children to spit and not rinse.\n\nThe strength of the evidence matters here. The toolkit says that a combination of habits — higher-fluoride paste, brushing twice a day and not rinsing — appears to be associated with less new decay in teenagers. One often-cited study followed 3,005 Scottish schoolchildren for three years and found more new cavities in those who rinsed with a cup of water. That was an observation of habits, and it was run by researchers at Unilever, a toothpaste maker. Two two-year randomised trials (in Saudi adults, and in orthodontic patients studied by a Swedish group) found fewer cavities with a package of steps that included not rinsing, although they cannot show how much of that came from skipping the rinse.\n\nA 2026 crossover trial in 18 Thai six-year-olds found fluoride in saliva was much higher at first without rinsing, but similar either way from five minutes on, and the children swallowed slightly more fluoride when they didn't rinse. The advice is sensible and costs almost nothing; how many cavities it prevents on its own is still not firmly established.",
    "origin": "A mouth free of foam feels properly clean. Many of us learned to brush with a rinsing cup in the other hand, and since clothes and dishes get rinsed until clear, teeth seem to deserve the same.",
    "instead": "Brush twice a day for about two minutes with fluoride toothpaste, spit, and don't rinse. If you use mouthwash, use it at another time, such as after lunch. Young children need only a little paste (a smear under 3, pea-sized from 3 to 6), with an adult watching and teaching them to spit it out.",
    "sources": [
      {
        "label": "UK government, Delivering Better Oral Health, chapter 8 — oral hygiene (children should spit out excess toothpaste and not rinse with water after brushing)",
        "url": "https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-8-oral-hygiene"
      },
      {
        "label": "NHS — How to keep your teeth clean",
        "url": "https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/"
      },
      {
        "label": "UK Government, Delivering Better Oral Health, chapter 9 — Fluoride",
        "url": "https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-9-fluoride"
      },
      {
        "label": "Chesters et al., Caries Research 1992 — oral care habits and caries in adolescents",
        "url": "https://pubmed.ncbi.nlm.nih.gov/1423447/"
      },
      {
        "label": "Sitthisettapong et al., International Journal of Paediatric Dentistry 2026 — salivary fluoride with and without rinsing",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42104582/"
      },
      {
        "label": "Sonbul et al., Community Dental Health 2011 — two-year trial of a modified fluoride toothpaste technique",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22320068/"
      },
      {
        "label": "Al Mulla et al., Am J Orthod Dentofacial Orthop 2010 — two-year trial in orthodontic patients",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20816297/"
      }
    ]
  },
  "swim-after-eating": {
    "belief": "Don't swim straight after eating — you'll cramp and drown",
    "truth": "There's no compelling evidence for a long wait. A big meal can make hard swimming uncomfortable; alcohol and weak swimming skills matter far more.",
    "detail": "A 2023 Harvard Health column says research gives no compelling support for a long wait after eating, although no study clearly refutes the advice either. If people have got into trouble because they didn't wait long enough, it is rare.\n\nThe worry has a basis: after a meal more blood flows to the gut, so hard exercise may bring on a stitch, and movements such as diving may cause reflux or an unsettled stomach. Professor Peter Milburn of Griffith University argues that we have enough blood to supply digestion and limbs at once, and noted in 2012 that several years of Royal Life Saving drowning reports in Australia mentioned no deaths linked to eating.\n\nOne caution: drowning records usually don't document the last meal. So the fair statement is that no evidence of the danger has been found, which falls short of proof that there is none.",
    "origin": "The usual explanation sounds tidy: blood rushes to the stomach to digest the meal, the limbs run short, they cramp, and a cramp in the water is dangerous. Parents have long told children to wait half an hour or an hour.",
    "instead": "After a snack there's no need to watch the clock. After a big meal, waiting a while before swimming hard will feel better, and if you get pain, cramp or unusual fatigue, get out. The bigger safeguards: no alcohol before swimming, lifejackets for weak swimmers, swim where someone is watching, and never take your eyes off children in the water.",
    "sources": [
      {
        "label": "Harvard Health — The truth about eating and swimming, 2023",
        "url": "https://www.harvardhealth.org/column/the-truth-about-eating-and-swimming"
      },
      {
        "label": "Peter Milburn, The Conversation 2012 — Wait 30 minutes after eating before you swim",
        "url": "https://theconversation.com/mondays-medical-myth-wait-30-minutes-after-eating-before-you-swim-10653"
      }
    ]
  },
  "film-missing-person-24-hours": {
    "belief": "You have to wait 24 hours before reporting someone missing",
    "truth": "There is no waiting period. If you can't find someone and you're worried about their safety, report it straight away.",
    "detail": "Victoria Police put it plainly: make an immediate report, you do not have to wait 24 hours, and there is no time limit. The Australian Federal Police say the same: if you're concerned for someone's safety or welfare and don't know where they are, file a report at your local police station.\n\nIn China, the head of the Ministry of Public Security's anti-trafficking office stated publicly in 2014 that when a child or teenage girl goes missing, guardians should report at once and police will open a case immediately, with no 24-hour wait.\n\nThe line did have a basis in practice. A commentary at the time noted that some local police had long waited 24 hours before opening a case, and that compliance was still uneven after orders in 2009 and 2011 that missing-child cases be opened immediately. It should no longer stop anyone from reporting.",
    "origin": "Screen dramas like the 24-hour wait because it builds tension. In 2014 the Chinese film Dearest included a line saying police only open a case after 24 hours, and the public security ministry stepped in to correct it. A detective in Tennessee who works missing-person cases also blames Hollywood for keeping the idea alive. A newspaper commentary of the time mentioned a mother in Yinchuan who waited 24 hours to report her missing six-year-old because she had heard this rule.",
    "instead": "Report as soon as you are worried (000 in Australia for emergencies, or your local police station). Bring a recent photo and say when and where the person was last seen, what they were wearing and where they might go. Be especially quick for children, older people and anyone who needs care. If you're told to wait, say clearly why you're concerned and ask for the report to be taken.",
    "sources": [
      {
        "label": "Victoria Police — Report a missing person",
        "url": "https://www.police.vic.gov.au/report-missing-person"
      },
      {
        "label": "Australian Federal Police — Missing persons",
        "url": "https://afp.gov.au/our-services/national-policing-services/missing-persons"
      },
      {
        "label": "China News Service (from The Beijing News), 2014 — commentary on the 24-hour misunderstanding (Chinese)",
        "url": "https://www.chinanews.com.cn/fz/2014/10-06/6651016.shtml"
      },
      {
        "label": "China National Radio, 2021 — Remember: don't wait 24 hours for this (reposted on The Paper by Duocai Guizhou, in Chinese)",
        "url": "https://m.thepaper.cn/newsDetail_forward_11434942"
      },
      {
        "label": "Police Magazine — No Waiting: Detective Busts Missing Persons Myth",
        "url": "https://www.policemag.com/digital-cover-features/no-waiting-detective-busts-missing-persons-myth"
      }
    ]
  },
  "film-snakebite-cut-and-suck": {
    "belief": "If a snake bites you, cut the wound and suck the venom out",
    "truth": "Don't cut and don't suck. Call an ambulance first, keep the person calm and still, and get medical care.",
    "detail": "MedlinePlus, from the US National Library of Medicine, says not to cut into a snake bite and not to try to suck the venom out by mouth. Australia's healthdirect likewise lists cutting and suction as things to avoid.\n\nPurpose-built suction devices don't work either. In a 2004 study, researchers injected radioactively labelled mock venom into the lower legs of eight volunteers, then ran a popular suction pump for 15 minutes. It recovered about 0.04% of what went in. A pig experiment found no reduction in swelling, and some suctioned sites developed dead skin.\n\nA cut simply adds a second wound.",
    "origin": "This used to be official advice. According to a Texas Parks and Wildlife article, incision and suction had become the most widely used snakebite treatment in the United States by the 1850s, and thousands of kits with a razor blade and suction cups were sold. American Red Cross guidelines in 1978 still called for it in severe cases. Research later overturned it, but the scene from old westerns stuck.",
    "instead": "Call emergency services first (000 in Australia, 911 in the US, 120 in mainland China). Move away from the snake and keep the person sitting or lying still. No cutting, sucking, ice or tourniquet, and don't try to catch the snake. Bandaging advice differs between countries, so follow the call-taker and local guidelines.",
    "sources": [
      {
        "label": "MedlinePlus (US National Library of Medicine) — Snake bites",
        "url": "https://medlineplus.gov/ency/article/000031.htm"
      },
      {
        "label": "healthdirect (Australia) — Snake bites",
        "url": "https://www.healthdirect.gov.au/accidents-and-injuries/bites-and-stings/snake-bites"
      },
      {
        "label": "Alberts et al., Annals of Emergency Medicine 2004 — Suction for venomous snakebite: a mock venom study",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14747805/"
      },
      {
        "label": "Bush et al., Wilderness & Environmental Medicine 2000 — Extractor device in a porcine model",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11055564/"
      },
      {
        "label": "Texas Parks & Wildlife — Snake Bit! (1995, revised 2008)",
        "url": "https://tpwd.texas.gov/education/resources/texas-junior-naturalists/snakes-alive/snake-bit"
      },
      {
        "label": "Mental Floss — Can You Actually Suck the Poison Out of a Snakebite?",
        "url": "https://www.mentalfloss.com/columns/survival-tactics/can-you-suck-poison-out-snakebite"
      }
    ]
  },
  "why-camel-hump-fat": {
    "belief": "A camel's hump is a water tank",
    "truth": "The hump is made of fat. No water is stored in it.",
    "detail": "London's Natural History Museum is clear: camels don't store water in their humps, which are made of fat. Where food and water are scarce, that reserve can be turned into energy.\n\nWhy pile it on the back? Fat spread all over a body acts like a blanket. By keeping most of it in the hump, a camel can shed heat more easily from the rest of its body, which suits a hot climate.\n\nIts tolerance for thirst comes from other tricks: thick urine, very dry droppings, little sweating and a body temperature that rises and falls with the day. It can cope with losing water equal to 30% of its body weight. When it does drink, it drinks a lot, fast, and the water goes into the digestive and circulatory systems to replace what was lost.",
    "origin": "Humps are often linked with the camel's ability to go long periods without drinking, so a tank of water sounds logical. A science article by an associate professor of physics at West Texas A&M University suggests the huge amounts camels drink in one go may also have fed the idea.",
    "instead": "Think of the hump as a packed lunch carried on board. Dromedaries have one and Bactrian camels have two.",
    "sources": [
      {
        "label": "Natural History Museum, London — How do camels survive in deserts?",
        "url": "https://www.nhm.ac.uk/discover/how-do-camels-survive-in-deserts.html"
      },
      {
        "label": "Christopher S. Baird, West Texas A&M University — How much water can a camel store in its hump?",
        "url": "https://www.wtamu.edu/~cbaird/sq/2013/09/18/how-much-water-can-a-camel-store-in-its-hump/"
      }
    ]
  },
  "why-zebra-stripes-flies": {
    "belief": "A zebra's stripes are camouflage to hide it from lions",
    "truth": "The stripes do little to hide a zebra from lions. The best-supported use is making it hard for biting horseflies to land.",
    "detail": "In 2016 researchers filtered zebra photos to show them as lions and hyenas would see them. Beyond about 50 metres in daylight and 30 metres at twilight, these hunters would struggle to make out the stripes, though humans can. On the open plains where zebras spend most of their time, a lion would pick one out as clearly as a similar-sized grazer. The authors concluded that stripes are highly unlikely to be anti-predator camouflage.\n\nFlies tell a livelier story. At a British farm in a 2019 study, significantly fewer horseflies landed on zebras than on plain horses. Horses wearing striped cloth coats got far fewer touches and landings on the coat, with no difference on their bare heads. Video showed flies failing to slow down as they reached stripes, often bumping and leaving.\n\nThe puzzle isn't fully solved. A 2025 review found fly deterrence has the strongest support but can't explain every feature of the stripes, and a 2026 study suggests the broad rump stripes may still play a role against predators.",
    "origin": "The idea that stripes hide zebras from hunters has been around for more than a century, and it sounds plausible: bold bands seem to break up the body against grass and tree shadows. Human eyes, though, resolve much finer detail than a lion's, so patterns we see may be a blur to a lion at a distance.",
    "instead": "Picture a horsefly coming in to land, meeting black and white bands and fluffing the braking. When telling children, add that scientists are still studying what else the stripes might do.",
    "sources": [
      {
        "label": "Melin et al., PLOS ONE 2016 — Zebra stripes through the eyes of their predators, zebras, and humans",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0145679"
      },
      {
        "label": "Caro et al., PLOS ONE 2019 — Behaviour of tabanid flies around zebras and horses",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210831"
      },
      {
        "label": "Ireland & Ruxton, Biological Reviews 2025 — Zebra stripes: the questions raised by the answers",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40745963/"
      },
      {
        "label": "Muhl-Richardson et al., Perception 2026 — Perceiving zebra rump stripes through the eyes of their predators",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41295970/"
      }
    ]
  },
  "origin-nero-fiddle": {
    "belief": "While Rome burned, the tyrant Nero watched the flames and played the violin.",
    "truth": "The violin appeared in Italy in the 16th century, about 1,500 years later. The ancient writers talk about singing, and they disagree even on that.",
    "detail": "The Great Fire of Rome broke out in AD 64. Violins were first built in Italy in the early 16th century, so Nero could not have owned one.\n\nThe historian Tacitus writes that Nero was at the seaside town of Antium when the fire started, and came back only as it neared his own house. He then opened the Campus Martius and his gardens to the homeless, brought in food and cut the price of grain. A rumour still went round that while the city burned, the emperor had stepped onto a private stage and sung of the destruction of Troy. Tacitus records it as a rumour.\n\nSuetonius, another historian, states it as fact: Nero watched from the tower of Maecenas and sang the whole of the 'Sack of Ilium' in his stage costume. So the singing is disputed in the ancient sources, while the violin is simply centuries too early.",
    "origin": "Nero loved performing, and ancient writers held it against him, so the picture of an emperor putting on a show while his city burned is very old. In the old rumour the instrument was a lyre. The English phrase 'fiddle while Rome burns', meaning to ignore a crisis, fixed the picture of a violin in people's minds.",
    "instead": "The idiom is fine as a figure of speech. For the history, say: 'Nero was rumoured to have sung about the fall of Troy during the fire. Tacitus calls it a rumour; Suetonius believed it.'",
    "sources": [
      {
        "label": "Tacitus, Annals, Book 15 (English translation, Wikisource)",
        "url": "https://en.wikisource.org/wiki/The_Annals_(Tacitus)/Book_15"
      },
      {
        "label": "Suetonius, Life of Nero, ch. 38 (English translation, Wikisource)",
        "url": "https://en.wikisource.org/wiki/The_Lives_of_the_Twelve_Caesars/Nero"
      },
      {
        "label": "Wikipedia — History of the violin",
        "url": "https://en.wikipedia.org/wiki/History_of_the_violin"
      },
      {
        "label": "Wikipedia — Great Fire of Rome",
        "url": "https://en.wikipedia.org/wiki/Great_Fire_of_Rome"
      },
      {
        "label": "Wiktionary — fiddle while Rome burns",
        "url": "https://en.wiktionary.org/wiki/fiddle_while_Rome_burns"
      }
    ]
  },
  "origin-croissant-vienna-siege": {
    "belief": "Viennese bakers invented the croissant in 1683 to celebrate beating back the Ottoman army.",
    "truth": "The croissant's ancestor, a crescent-shaped Austrian pastry called the kipferl, was on record in the 13th century, more than four hundred years before the siege.",
    "detail": "The croissant takes its shape from the Austrian kipferl. This crescent pastry goes back to at least the 13th century, with a record from 1227, long before the 1683 siege of Vienna.\n\nIn the popular tale, bakers working before dawn heard the enemy tunnelling, raised the alarm, and later shaped a bread after the crescent on the enemy's flags. One version even names the baker, Peter Wendler. Austria's register of traditional foods points out that he died in 1680, three years before the siege.\n\nThe flaky croissant we eat today came much later. In the late 1830s an Austrian officer, August Zang, opened a Viennese bakery in Paris, and by the early 20th century French bakers had swapped the kipferl's dough for a yeasted, layered one.",
    "origin": "A crescent shape easily suggests the crescent on a flag. Add a baker who saves the city at night, and a breakfast pastry gets a hero story. Such tales have circulated since the 19th century.",
    "instead": "Try: 'The croissant descends from the Austrian kipferl and took its present form in France.' Tell the siege story as a legend.",
    "sources": [
      {
        "label": "Austrian agriculture ministry, register of traditional foods: Kipfel (in German)",
        "url": "https://www.bmluk.gv.at/themen/lebensmittel/trad-lebensmittel/backerzeugnisse/kipfel.html"
      },
      {
        "label": "Wikipedia — Croissant",
        "url": "https://en.wikipedia.org/wiki/Croissant"
      },
      {
        "label": "Wikipedia — Kipferl",
        "url": "https://en.wikipedia.org/wiki/Kipferl"
      }
    ]
  },
  "zh-hegel-existence-is-reasonable": {
    "belief": "'Whatever exists is reasonable.' — Hegel",
    "truth": "Hegel wrote about what is rational and what is actual, and he explained that things which merely happen to exist do not deserve to be called actual.",
    "detail": "The line comes from the preface to Hegel's Philosophy of Right: 'What is rational is real; and what is real is rational.' The popular Chinese version boils it down to five characters meaning 'to exist is to be reasonable'.\n\nThe key word is 'actual' (wirklich). Answering his critics in the introduction to the Encyclopaedia Logic, Hegel said existence is partly mere appearance. In everyday talk any error, evil or passing thing gets called actual, but a chance existence has not earned that name.\n\nThe sentence does have a side that affirms things as they are: Engels noted that every stage of history has its justification for its own time and conditions. When the conditions change, so does the verdict. In his reading, actuality belongs to what is also necessary. The French monarchy of 1789 had lost its necessity, so the revolution became the actual thing. He even drew the reverse conclusion: all that exists deserves to perish.",
    "origin": "The sentence caused a stir from the start because it sounded like a blessing on things as they were. In Chinese, 'actual' is easily read as 'existing', and after several rounds of shortening it became a handy way to tell people to accept whatever is in front of them.",
    "instead": "Quote both halves: 'What is rational is actual, and what is actual is rational.' If you mean that everything has a cause, just say that.",
    "sources": [
      {
        "label": "Engels, Ludwig Feuerbach and the End of Classical German Philosophy (Chinese text, marxists.org)",
        "url": "https://www.marxists.org/chinese/marx-engels/21/020.htm"
      },
      {
        "label": "Hegel, Encyclopaedia Logic, Introduction §6 (English translation, marxists.org)",
        "url": "https://www.marxists.org/reference/archive/hegel/works/sl/slintro.htm"
      },
      {
        "label": "Zhao Miaofa, 'Is whatever exists reasonable?' (Aisixiang, in Chinese)",
        "url": "https://www.aisixiang.com/data/28905.html"
      }
    ]
  },
  "world-galileo-and-yet-it-moves": {
    "belief": "Forced to recant, Galileo muttered, 'And yet it moves.'",
    "truth": "No record from his lifetime has him saying it. The earliest known printed version is from 1757, more than a century after he died.",
    "detail": "The historian of science Antonio Favaro, who spent decades on Galileo, traced the earliest printed mention to The Italian Library, published in London in 1757 by the Italian writer Giuseppe Baretti. The scene there is vivid: the moment Galileo was set free, he looked up at the sky and down at the ground, stamped his foot and said the words.\n\nThe astrophysicist Mario Livio, writing in Scientific American, notes that saying this in front of the inquisitors would have been insanely risky. A painting bearing the motto later surfaced in Belgium and was claimed to date from the 1640s, but that date has never been confirmed, and a nearly identical picture was painted in 1837.\n\nHis verdict is that the motto is likely apocryphal. Whether Galileo ever said it in private, nobody can tell.",
    "origin": "Baretti's anecdote is short and dramatic: one stamp of the foot gives you the unbowed scientist. Biographies, textbooks and paintings have retold it ever since.",
    "instead": "Try: 'Galileo is said to have muttered \"And yet it moves\", a story first recorded in the mid-18th century.'",
    "sources": [
      {
        "label": "Mario Livio, Scientific American 2020 — Did Galileo truly say 'And yet it moves'?",
        "url": "https://www.scientificamerican.com/blog/observations/did-galileo-truly-say-and-yet-it-moves-a-modern-detective-story/"
      },
      {
        "label": "Wikiquote — Galileo Galilei (Misattributed section)",
        "url": "https://en.wikiquote.org/wiki/Galileo_Galilei"
      }
    ]
  },
  "coffee-sobers-you-up": {
    "belief": "A strong coffee and a shower will sober you up",
    "truth": "Coffee can take the edge off sleepiness, but your judgement and coordination are still affected. Sobering up takes time.",
    "detail": "The US National Institute on Alcohol Abuse and Alcoholism (NIAAA) lists 'coffee will sober you up' as a myth: caffeine may help with drowsiness, but it does not help with alcohol's effects on decision-making or coordination. Your body needs time to break the alcohol down.\n\nLab work points the same way. In a small double-blind trial from 2001, 15 adults drank alcohol and then did tests including simulated driving. Caffeine won back some braking speed, though braking was still slower than without alcohol. A separate reaction-time test and body sway did not improve.\n\nNIAAA also says there is no way to sober up faster and that only time helps, so a shower leaves you waiting just the same. For someone who has had a dangerous amount, NIAAA says cold showers, hot coffee and walking do not reverse the effects of alcohol and could make things worse.",
    "origin": "The lift from coffee is real, and feeling more awake is easy to mistake for being sober. Film and TV scenes of black coffee and cold water make the routine look like common sense.",
    "instead": "If you've been drinking, don't drive, coffee or no coffee. Arrange a lift or public transport beforehand. If someone can't be woken, is breathing slowly or irregularly, or has a seizure: call emergency services first, then stay with them and roll them onto their side if they're lying down. Don't wait for every warning sign.",
    "sources": [
      {
        "label": "US National Institute on Alcohol Abuse and Alcoholism (NIAAA): The Truth About Holiday Spirits (updated December 2025)",
        "url": "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/truth-about-holiday-spirits"
      },
      {
        "label": "NIAAA: Understanding the Dangers of Alcohol Overdose",
        "url": "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose"
      },
      {
        "label": "Liguori & Robinson, Drug and Alcohol Dependence 2001: caffeine and alcohol-impaired simulated driving",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11376916/"
      }
    ]
  },
  "kids-strength-training-height": {
    "belief": "Strength training will stunt a child's growth",
    "truth": "With proper supervision and technique, studies have found no sign that strength training affects how tall children grow.",
    "detail": "A 2006 evidence-based review looked at 22 reports of strength training in children before and in early puberty. The programmes did not affect growth in height or weight, and the children got noticeably stronger. It concluded that supervised training with weights and machines, with few children per instructor, is relatively safe and does not harm growth and maturation.\n\nThose conditions matter. Most of the programmes ran for only 8 to 12 weeks, and someone was watching. The American Academy of Pediatrics also warns that unsupervised lifting can injure the discs and growth plates of the spine, and that weights falling on the chest have occasionally caused deaths.",
    "origin": "Children's bones have growth plates near the ends that are still developing, and parents worry that heavy loads will crush them. Unsupervised lifting does carry real injury risk, and that worry has hardened into 'lifting stops you growing'.",
    "instead": "Find a qualified coach and keep an adult watching. Learn the movements first, add weight gradually, and favour lighter loads with more repetitions. No maximum lifts before the skeleton has matured, and stop if something hurts. Children with conditions such as high blood pressure, seizures or heart disease should see a doctor before starting.",
    "sources": [
      {
        "label": "Malina, Clinical Journal of Sport Medicine 2006: evidence-based review of youth weight training, growth and maturation",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17119361/"
      },
      {
        "label": "American Academy of Pediatrics, HealthyChildren.org: Strength Training (2011)",
        "url": "https://www.healthychildren.org/English/healthy-living/sports/Pages/Strength-Training.aspx"
      }
    ]
  },
  "yawn-brain-oxygen": {
    "belief": "We yawn because the brain is short of oxygen",
    "truth": "In an experiment, breathing pure oxygen did not reduce yawning. The experiment gave no support to the low-oxygen explanation.",
    "detail": "In 1987 the psychologist R. R. Provine and colleagues put the idea to the test. College-age volunteers breathed ordinary compressed air, pure oxygen, or gas with extra carbon dioxide (3% or 5%). If too little oxygen or too much carbon dioxide triggered yawns, the yawn rate should have shifted. Neither pure oxygen nor the extra carbon dioxide made a significant difference, although both made people breathe faster.\n\nThe team also had people exercise hard enough to double their breathing rate. Yawning was unaffected.\n\nIt is a small, old study. A 2022 review notes that there is still no agreement on what yawning is mainly for; that review puts forward its own hypothesis, that yawning may help long-term oxygenation by repositioning muscles and widening the airway, and that idea remains untested.",
    "origin": "A yawn looks like one long, deep breath, as if the body were topping up on air. The explanation is tidy and easy to repeat, and it was widely cited before anyone had tested it.",
    "instead": "Treat a yawn as an ordinary bit of body behaviour. If you're sleepy, take a break and get enough sleep at night. Open the window if you like, but don't expect extra air to switch the yawns off.",
    "sources": [
      {
        "label": "Provine et al., Behavioral and Neural Biology 1987: Yawning: no effect of 3-5% CO2, 100% O2, and exercise",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3120687/"
      },
      {
        "label": "Doelman & Rijken, Sleep and Breathing 2022: scoping review of yawning and airway physiology",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35122606/"
      }
    ]
  },
  "film-pirates-walk-the-plank": {
    "belief": "Pirates loved making their captives walk the plank",
    "truth": "There's no record of plank-walking in the Golden Age of Piracy, which ended around 1730. Novels, plays and films made it famous.",
    "detail": "Royal Museums Greenwich is blunt about it: pirates never made their victims walk the plank. They threw them overboard or left them on desert islands. Marooning was also a punishment a captain could use to keep discipline among the crew.\n\nThe documented cases of plank-walking are few, and all come well after the Golden Age, including reports from 1822 and 1829. So it did get recorded now and then, but it was never a pirate trademark.",
    "origin": "The phrase was in print by the second half of the 18th century. Stevenson's Treasure Island mentions the practice several times, J. M. Barrie's Peter Pan made it a set piece for Captain Hook, and pirate films kept repeating it.",
    "instead": "Enjoy the scene as a classic bit of storytelling. For what really happened, look up marooning: Alexander Selkirk, a privateer's sailor left on a lonely island in 1704, helped inspire Robinson Crusoe.",
    "sources": [
      {
        "label": "Royal Museums Greenwich — Pirates: fact or fiction?",
        "url": "https://www.rmg.co.uk/stories/topics/pirates-fact-or-fiction"
      },
      {
        "label": "Wikipedia — Walking the plank",
        "url": "https://en.wikipedia.org/wiki/Walking_the_plank"
      }
    ]
  },
  "film-gladiator-thumbs-down": {
    "belief": "In the Roman arena, thumbs down from the crowd meant the fallen gladiator should die",
    "truth": "The sources don't say which way the thumb went. The familiar down-for-death, up-for-mercy version owes a lot to a 19th-century painting.",
    "detail": "The Latin phrase that survives, pollice verso, only means 'with a turned thumb'. It doesn't say which way or how. Thumb up, thumb down, sideways and tucked into the fist have all been proposed.\n\nOne reading is that it was the other way round from what we picture: a thumb pressed onto the closed fist meant mercy, and a raised thumb meant death. The classicist Anthony Corbeill argues this, and an 1880 Latin dictionary defines the words the same way, but the question is still open. Pliny the Elder also records a saying that bids people turn their thumbs down to show approval. The poet Martial also mentions crowds waving handkerchiefs or shouting to ask for mercy.",
    "origin": "In 1872 the French painter Jean-Léon Gérôme painted Pollice Verso, usually called Thumbs Down, with Vestal Virgins in the stands pointing their thumbs downwards. The picture spread widely and fixed the gesture in people's minds. It later inspired the 2000 film Gladiator, in which the emperor spares the hero with a thumbs up.",
    "instead": "Treat the thumbs in films as a modern visual shorthand. If you're explaining Rome to someone, 'they signalled with the thumb, and the exact gesture is still debated' is accurate.",
    "sources": [
      {
        "label": "James Grout, Encyclopaedia Romana (University of Chicago site) — The Gladiator and the Thumb",
        "url": "https://penelope.uchicago.edu/~grout/encyclopaedia_romana/gladiators/polliceverso.html"
      },
      {
        "label": "Wikipedia — Pollice verso",
        "url": "https://en.wikipedia.org/wiki/Pollice_verso"
      }
    ]
  },
  "why-moths-circle-lights": {
    "belief": "Moths fly into flames because they love light and head straight for it",
    "truth": "Filming shows that insects near a lamp mostly turn their backs to it, which sends them circling and unable to get away.",
    "detail": "In a 2024 study, researchers used motion capture in the lab and stereo video in Costa Rica to reconstruct the 3D flight of moths, dragonflies and other insects around lights. The insects did not steer straight at the lamp. They commonly circled it side-on, climbed until they stalled, or flipped over and dived when they passed above it. Through all of this they kept their backs to the light.\n\nThis comes from an old way of staying upright. In nature the brightest part of the view is usually the sky, so keeping your back to it tells you which way is up. A nearby lamp passes itself off as the sky, the insect corrects its posture to match, and its flight path goes wrong.\n\nThe authors call this the most plausible explanation so far. Some questions remain: oleander hawkmoths were barely affected in the lab, and how much lamps matter from far away still needs more data.",
    "origin": "'Like a moth to a flame' is a very old saying. Suggested causes have included insects navigating by the moon, trying to escape towards brightness, being drawn by heat, or being blinded. Tracking the posture of small insects in the dark was very hard, so these ideas went largely untested.",
    "instead": "To draw and trap fewer insects, switch off lights you don't need, shield lamps so they shine downwards, avoid pointing light at the sky and cut down ground glare.",
    "sources": [
      {
        "label": "Fabian et al., Nature Communications 2024 — Why flying insects gather at artificial light (NSF public access copy)",
        "url": "https://par.nsf.gov/servlets/purl/10503365"
      },
      {
        "label": "Imperial College London news, 2024 — Flying insects become disorientated and trapped by artificial light",
        "url": "https://www.imperial.ac.uk/news/251217/"
      }
    ]
  },
  "why-chameleons-change-colour": {
    "belief": "Chameleons evolved their dramatic colour change so they could match the background and hide",
    "truth": "A comparative study found that this talent for dramatic change evolved mainly for signalling to other chameleons.",
    "detail": "Males facing off, or courting a female, often switch to very showy colours. A comparative study of southern African dwarf chameleons found that species with the greatest ability to change colour display signals that stand out most to other chameleons. The researchers found no evidence that the ability evolved to match a range of backgrounds.\n\nTemperature plays a part too: turning dark soaks up more light and heat, and turning pale reflects more.\n\nCamouflage does happen. One dwarf chameleon responds with different colours to birds and to snakes. Still, the dramatic changes are usually about communication.\n\nAs for how they do it, a University of Geneva team found that panther chameleons have a layer of tiny, neatly arranged crystals in the skin. Changing the spacing between the crystals changes the colour reflected.",
    "origin": "The colour change of chameleons and animals such as octopuses has featured in legend and popular culture since Aristotle described it in his History of Animals. The authors of the 2008 study note that the popular belief is that the ability evolved for camouflage.",
    "instead": "If a chameleon suddenly turns bright, it's probably dealing with another chameleon, squaring up or courting, though body temperature can also play a part.",
    "sources": [
      {
        "label": "Stuart-Fox & Moussalli, PLoS Biology 2008 — Selection for social signalling drives the evolution of chameleon colour change",
        "url": "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.0060025"
      },
      {
        "label": "Teyssier et al., Nature Communications 2015 — Photonic crystals cause active colour change in chameleons (PMID 25757068)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25757068/"
      },
      {
        "label": "Stuart-Fox et al., Biology Letters 2008 — Predator-specific camouflage in chameleons (PMID 18492645)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18492645/"
      },
      {
        "label": "Wikipedia — Chameleon",
        "url": "https://en.wikipedia.org/wiki/Chameleon"
      }
    ]
  },
  "origin-salary-salt-soldiers": {
    "belief": "Roman soldiers were paid in salt, and that is where the word 'salary' comes from.",
    "truth": "No ancient text says the Roman army paid its soldiers in salt. 'Salary' is related to the Latin word for salt, and how the two came to be linked is still unsettled.",
    "detail": "Half of it holds up. 'Salary' comes from the Latin salarium, a regular payment of money, and that word is related to sal, salt.\n\nThe passage usually offered as proof is in Book 31 of Pliny the Elder's Natural History. He says salt plays a part in public office and military service, and that the word salarium comes from it. That is all he says about pay, with nothing about soldiers being handed salt, or about money meant for buying it.\n\n'Salt money' is a guess made by later dictionary writers. The phrase they had in mind, salarium argentum, does not turn up in any ancient text. The guess is reasonable but unproven, and payment in actual salt goes further still.",
    "origin": "The classicist Peter Gainsford has traced the trail: Latin dictionaries of the 18th and 19th centuries, trying to explain the word, supposed that salarium first meant money given to soldiers to buy salt. His Google Books searches suggest that writers began saying soldiers were paid in salt around the 1860s, and the story grew more detailed from there.",
    "instead": "Try: 'Salary comes from the Latin salarium, which has something to do with salt, though nobody knows exactly what.' Treat the salt wages as a popular story.",
    "sources": [
      {
        "label": "Peter Gainsford (Kiwi Hellenist), 2017 — Salt and salary: were Roman soldiers paid in salt?",
        "url": "https://kiwihellenist.blogspot.com/2017/01/salt-and-salary.html"
      },
      {
        "label": "Pliny the Elder, Natural History 31.89 (Latin text, Wikisource)",
        "url": "https://la.wikisource.org/wiki/Naturalis_Historia/Liber_XXXI"
      },
      {
        "label": "Wiktionary — salary, etymology",
        "url": "https://en.wiktionary.org/wiki/salary"
      }
    ]
  },
  "origin-kangaroo-i-dont-understand": {
    "belief": "'Kangaroo' is what an Aboriginal man said when he meant 'I don't understand you'.",
    "truth": "'Kangaroo' is the Guugu Yimidhirr name for a kind of large kangaroo. Cook's party wrote down the right word.",
    "detail": "The popular version is vivid. In 1770 Captain Cook's party, ashore in north-east Australia, pointed at a hopping animal and asked a local man what it was called. He answered 'kangaroo', meaning 'I don't understand you', and the English took that for its name.\n\nCook's journal records that the local people called the animal Kangooroo or Kanguru. A linguist working in the region much later confirmed that gangurru in Guugu Yimidhirr means a large kind of kangaroo. A Macquarie Dictionary article likewise says it refers to the male of a large black or grey species, one of several kinds the language tells apart.",
    "origin": "The doubt began around 1820. The navigator Phillip King collected words in the same area. His list agreed with Cook's except for the kangaroo, which he recorded as menuah, possibly minha, a general word for an edible animal. The mismatch set people wondering whether Cook had misheard, and the 'I don't understand' story had room to grow. Language research in the 1970s overturned it, yet it is still told.",
    "instead": "Say: 'Kangaroo comes from gangurru in Guugu Yimidhirr, a language of north-east Australia.' It is worth remembering whose word it is.",
    "sources": [
      {
        "label": "Macquarie Dictionary, 2019 — The origin of kangaroo: getting to the bottom of an Australian furphy",
        "url": "https://www.macquariedictionary.com.au/the-origin-of-kangaroo-getting-to-the-bottom-of-an-australian-furphy/"
      },
      {
        "label": "Captain Cook's Journal During His First Voyage Round the World (Project Gutenberg)",
        "url": "https://www.gutenberg.org/cache/epub/8106/pg8106.txt"
      },
      {
        "label": "Wikipedia — Kangaroo (terminology)",
        "url": "https://en.wikipedia.org/wiki/Kangaroo"
      }
    ]
  },
  "world-lincoln-sharpen-the-axe": {
    "belief": "'Give me six hours to chop down a tree and I will spend the first four sharpening the axe.' — Abraham Lincoln",
    "truth": "No reliable source shows Lincoln said this. The earliest version found so far is a 1944 speech in which a minister quoted an unnamed lumberjack.",
    "detail": "Lincoln died in 1865. The earliest version found so far is from December 1944, when the Reverend W. H. Alexander of Oklahoma City, speaking about preparation, quoted an unnamed lumberjack. The time was counted in minutes, and for some years the line still went round as the wisdom of an anonymous woodsman.\n\nThe idea is older. In 1901 Josiah Strong wrote in a book for young men that time spent sharpening the axe may well be spared from swinging it. Lincoln is not mentioned there either.",
    "origin": "The first credit to Lincoln found so far is a 1960 advertisement for drilling equipment in a trade journal, still speaking of minutes. Minutes later grew into hours, the form printed in a self-help book in 1983, and Lincoln's name travelled with it.",
    "instead": "Use the idea freely: 'As the old saying goes, sharpen the axe before you start.' No name needed.",
    "sources": [
      {
        "label": "Quote Investigator, 2014 — the sharpen-the-axe quotation",
        "url": "https://quoteinvestigator.com/2014/03/29/sharp-axe/"
      },
      {
        "label": "Abraham Lincoln Research Site (Roger J. Norton) — Unproven quotations attributed to Abraham Lincoln",
        "url": "https://rogerjnorton.com/Lincoln56.html"
      },
      {
        "label": "Josiah Strong, The Times and Young Men, 1901 (Internet Archive full text)",
        "url": "https://archive.org/download/timesyoungmen00stroiala/timesyoungmen00stroiala_djvu.txt"
      }
    ]
  },
  "world-churchill-going-through-hell": {
    "belief": "'If you're going through hell, keep going.' — Winston Churchill",
    "truth": "No one has found this in anything Churchill said or wrote. The earliest version known so far dates from 1943 and names no famous author.",
    "detail": "Churchill specialists are clear. The International Churchill Society lists it among false quotations and says it appears nowhere in his writings or speeches. The journal Finest Hour wrote in 2009 that it could not be verified in the roughly 50 million published words by and about him.\n\nThe earliest version found so far is in a dialogue printed in October 1943 in the Christian Science Sentinel, between people who are not named. It turned up in the same magazine in 1969, again with no famous name.",
    "origin": "In the 1990s it circulated in newspapers and books with endings such as 'keep going' and 'don't stop'. The first link to Churchill found so far is a 1995 American newspaper report of a company's shareholder meeting, thirty years after his death.",
    "instead": "Keep the line if it helps you, and introduce it with 'as the saying goes'. To quote Churchill, pick a sentence you can trace to a named speech or book.",
    "sources": [
      {
        "label": "International Churchill Society — Quotes falsely attributed to Winston Churchill",
        "url": "https://winstonchurchill.org/resources/quotes/quotes-falsely-attributed/"
      },
      {
        "label": "Quote Investigator, 2014 — If you're going through hell, keep going",
        "url": "https://quoteinvestigator.com/2014/09/14/keep-going/"
      }
    ]
  },
  "spinach-tofu-stones": {
    "belief": "Spinach and tofu shouldn't be eaten together, or you'll get kidney stones",
    "truth": "Calcium binds oxalate in the gut first, so your body absorbs less of it. Spinach with calcium-containing tofu is fine to cook.",
    "detail": "Spinach is high in oxalate and tofu often contains calcium, and the two do join up as calcium oxalate. What matters is where that happens. Calcium oxalate formed in the gut is poorly absorbed, and most of it leaves in your stools.\n\nHuman trials back this up. In a 1997 study, people swallowed a dose of oxalate with calcium, and absorption fell from about 18% with oxalate alone to 7–8%. In a 2003 trial with 10 people, spinach eaten with sour cream and calcium-enriched milk led to less oxalate in the urine than spinach on its own. These trials used calcium supplements and dairy. We have found no direct human trial with tofu so far, so the verdict on tofu rests on what calcium does. A German study in 2004 also showed that, between 200 and 1,200 mg of calcium a day, the more calcium people took in, the less oxalate they absorbed.\n\nThe cost falls on the calcium side: the calcium tied up with oxalate is hard for your body to absorb too. So don't count on this dish as a main source of calcium.\n\nSpinach itself is worth a thought. A study following more than 200,000 people found a somewhat higher risk of kidney stones in men and older women who ate it often, with no such link in younger women. The authors also state that their data do not implicate dietary oxalate as a major risk factor for stones. Soy foods also carry some oxalate, and the amount varies a lot between products. If you've had stones, ask your doctor or dietitian how much is right for you.",
    "origin": "Spinach leaves a chalky, puckery feeling in the mouth, which is linked to oxalic acid. Oxalate plus calcium makes calcium oxalate, the main ingredient of the most common kidney stones. Join those steps and you get the warning.",
    "instead": "Eat it as usual. You can boil the spinach briefly and tip the water out: tests on a range of vegetables show that boiling lowers soluble oxalate. Get your calcium mainly from foods such as milk and yoghurt. If you've had calcium oxalate stones, go easy on spinach itself and check with your doctor.",
    "sources": [
      {
        "label": "Liebman & Chai, Am J Clin Nutr 1997: effect of dietary calcium on oxalate absorption",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9129476/"
      },
      {
        "label": "Brogren & Savage, Asia Pac J Clin Nutr 2003: oxalate from spinach eaten with and without milk products",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12810415/"
      },
      {
        "label": "Taylor & Curhan, J Am Soc Nephrol 2007: oxalate intake and the risk for kidney stones",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17538185/"
      },
      {
        "label": "von Unruh et al., J Am Soc Nephrol 2004: dependence of oxalate absorption on daily calcium intake",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15153567/"
      },
      {
        "label": "Chai & Liebman, J Agric Food Chem 2005: cooking methods and vegetable oxalate content",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15826055/"
      },
      {
        "label": "Massey et al., J Agric Food Chem 2001: oxalate content of soybeans and soyfoods",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11559120/"
      },
      {
        "label": "US National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK): eating, diet and nutrition for kidney stones",
        "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition"
      },
      {
        "label": "UK National Health Service (NHS): calcium sources in a vegan diet",
        "url": "https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/the-vegan-diet/"
      }
    ]
  },
  "strength-training-makes-stiff": {
    "belief": "Lifting weights makes you stiff and less flexible",
    "truth": "In controlled studies, people who did strength training gained range of motion on average.",
    "detail": "A 2023 analysis pooling 55 studies found that ongoing strength training increased joint range of motion, with bigger gains in people who had not been exercising. Compared with stretching programmes, no difference showed up.\n\nAnother analysis in 2025, covering 36 studies and about 1,500 healthy adults, pointed the same way. It also cautioned that the studies were generally of limited quality and varied widely, so the matter isn't settled.\n\nThere are two limits. Training with body weight alone brought no clear improvement in the 2023 analysis; the gains came with external loads. And these studies looked at ordinary training over a period of time, so the very large muscle mass of competitive bodybuilders falls outside the finding.",
    "origin": "Very muscular people can look restricted, and the soreness and tightness after a session feel a lot like stiffening up. Together they make strength and flexibility seem like a trade-off.",
    "instead": "Lift if you want to, moving through as full a range as feels comfortable and controlled. If your activity needs a lot of flexibility, such as dance or gymnastics, keep your dedicated stretching. If a joint is injured or a movement hurts, see a doctor or physiotherapist first.",
    "sources": [
      {
        "label": "Alizadeh et al., Sports Medicine 2023: resistance training improves range of motion, systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36622555/"
      },
      {
        "label": "Favro et al., Journal of Strength and Conditioning Research 2025: resistance training and joint flexibility in healthy adults",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39787531/"
      },
      {
        "label": "Afonso et al., Healthcare 2021: strength training versus stretching for range of motion",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33917036/"
      }
    ]
  },
  "coffee-stunts-growth": {
    "belief": "Coffee stunts children's growth",
    "truth": "There is no sound evidence that coffee makes anyone shorter. Limiting caffeine for children still makes sense, for other reasons.",
    "detail": "Harvard Medical School's health publisher puts it plainly: there is no scientifically valid evidence that coffee stunts growth. Height depends largely on your parents' height and on diet and general health while you're growing.\n\nThe idea seems to have come by way of osteoporosis. Early studies found a higher risk in coffee drinkers, and the likelier explanation turned out to be that they got less milk and calcium. A study that followed 81 girls from age 12 to 18 also found no link between caffeine intake and the bone they gained. None of them had much caffeine, so it says nothing about heavy use. MedlinePlus also cautions that large amounts of caffeine may hinder calcium absorption and lead to thinning bones. That is a matter of bone health; there is still no evidence about height.\n\nThere are other reasons to limit it. MedlinePlus, from the US National Library of Medicine, notes that the American Academy of Pediatrics discourages caffeine for children and teenagers, especially energy drinks. Caffeinated drinks can harm nutrition if they replace drinks such as milk, and caffeine dampens appetite.",
    "origin": "An old impression that coffee is bad for bones met a parent's need for a reason a child would take seriously, and \"you won't grow\" did the job.",
    "instead": "If a child wants a pick-me-up, give the real reasons: it can upset sleep and appetite, and it can crowd out milk. Milk tea, cola and energy drinks contain caffeine too, so count them. Adults who sipped coffee as children needn't wonder whether it cost them any height.",
    "sources": [
      {
        "label": "Harvard Health Publishing: Can coffee really stunt your growth? (2020)",
        "url": "https://www.harvardhealth.org/healthy-aging-and-longevity/can-coffee-really-stunt-your-growth"
      },
      {
        "label": "Lloyd et al., Journal of the American College of Nutrition 1998: caffeine intake and adolescent bone gain",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9791842/"
      },
      {
        "label": "MedlinePlus (US National Library of Medicine): Caffeine in the diet",
        "url": "https://medlineplus.gov/ency/article/002445.htm"
      }
    ]
  },
  "why-porcupine-cannot-shoot-quills": {
    "belief": "A frightened porcupine shoots its quills like arrows",
    "truth": "Porcupines can't shoot their quills. The quills are loosely attached and come away when another animal touches them.",
    "detail": "Quills are modified hairs made of keratin, the same material as our hair and fingernails. Muscles at the base of each one let the animal raise them when alarmed, so it suddenly looks much bigger. San Diego Zoo and the State University of New York's College of Environmental Science and Forestry agree: a porcupine can erect its quills, and it has no way to fire or throw them.\n\nThe clever part is how loosely they're attached. When another animal touches them, the quills stay behind in its skin, and New World porcupines also lash out with their quill-covered tails. Like other hair, quills are shed naturally, and a good shake can send a few loose ones flying, though not with any deadly force.",
    "origin": "The idea is very old. In his Natural History, the Roman writer Pliny the Elder said a porcupine could send its spines flying by drawing its skin tight, striking the mouths of hounds that closed in and reaching those further off. The New York college suggests one likely source: when the tail hits something hard such as a rock, quills can break free and fly through the air.",
    "instead": "Think of the quills as armour that comes away on contact: the other animal has to get close for it to work. If you see a porcupine raise its quills, it's asking for space, so stay back and watch quietly.",
    "sources": [
      {
        "label": "San Diego Zoo Wildlife Alliance — Porcupine",
        "url": "https://animals.sandiegozoo.org/animals/porcupine"
      },
      {
        "label": "SUNY College of Environmental Science and Forestry — Porcupine",
        "url": "https://www.esf.edu/aec/adks/mammals/porcupine.php"
      },
      {
        "label": "Pliny the Elder, Natural History 8.125 (Rackham et al. translation, Wikisource)",
        "url": "https://en.wikisource.org/wiki/Natural_History_(Rackham,_Jones,_%26_Eichholz)/Book_8"
      }
    ]
  },
  "why-ostrich-head-in-sand": {
    "belief": "When an ostrich is in danger it buries its head in the sand and thinks it's safe",
    "truth": "Ostriches don't dodge danger by burying their heads. They run, or they lie down with head and neck flat on the ground.",
    "detail": "With long, powerful legs, the ostrich is among the fastest animals on two feet and can top 70 km/h. When it needs to hide, it drops down and stretches its head and neck along the ground, so from a distance it looks like a mound of earth. Heat haze over its hot, dry habitat adds to the effect, and with head and neck pressed to the ground, the head can seem to have gone under.\n\nAnother sight is easy to misread. An ostrich nest is a shallow pit scraped in the ground, and the parents lower their heads into it to turn the eggs. The Smithsonian's National Zoo says this behaviour may account for the myth. Ostriches also swallow sand and pebbles to help grind their food, another head-down moment.",
    "origin": "The Roman writer Pliny the Elder wrote that ostriches thrust their head and neck into a bush and imagine their whole body is hidden. His version has a bush, while the one most people know today has sand; the idea is thought to have likely begun with him. The misconception also gave us the term \"ostrich effect\", for avoiding unwelcome information.",
    "instead": "The saying still works as a metaphor. When you're talking about the real bird, picture it keeping low and still, or sprinting away.",
    "sources": [
      {
        "label": "Smithsonian's National Zoo — Ostrich",
        "url": "https://nationalzoo.si.edu/animals/ostrich"
      },
      {
        "label": "Wikipedia — Common ostrich",
        "url": "https://en.wikipedia.org/wiki/Common_ostrich"
      },
      {
        "label": "Pliny the Elder, Natural History 10.1 (Bostock and Riley translation, Perseus)",
        "url": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.02.0137%3Abook%3D10%3Achapter%3D1"
      }
    ]
  },
  "film-hollywood-frog-ribbit": {
    "belief": "The frogs you hear in a film's night scene are the ones that live where the story is set",
    "truth": "Not necessarily. That 'ribbit' belongs to a few chorus frogs from North America's west coast, and Hollywood has dubbed it onto night scenes set all over the world.",
    "detail": "Frogs around the world make a huge range of sounds. The call that English writes as 'ribbit' belongs to the Pacific chorus frog of North America's west coast and its close relatives. California Herps, a site on western reptiles and amphibians, says one of the Baja California treefrog's calls is a two-part one, often described as \"rib-it\", and that the frog's call has been widely used as night-time background sound in Hollywood films, including ones set far outside its range. Two close relatives sound identical.\n\nSo the frog turns up in odd places. A reader's letter in High Country News gives an example: in O Brother, Where Art Thou? (2000), a leopard frog in Mississippi goes 'ribbit'.",
    "origin": "The reason is practical: these frogs are common around Hollywood, so sound recordists could capture them close to home. A University of Puget Sound museum page notes that because so many films were made there, this became what many people think of as the typical frog call. According to the same letter, Stanford professor George Myers was writing about how the film industry had spread the call as early as 1951.",
    "instead": "Try it as a film-night game: if a story set in Africa, Asia or the American South has 'ribbit' in the background, a West Coast chorus frog may well be making a guest appearance. To meet your own local frogs, listen near water after dark.",
    "sources": [
      {
        "label": "California Herps — Sounds of the Baja California Treefrog",
        "url": "https://www.californiaherps.com/frogs/pages/p.hypochondriaca.sounds.html"
      },
      {
        "label": "Puget Sound Museum of Natural History — Pacific Treefrog",
        "url": "https://www.pugetsound.edu/puget-sound-museum-natural-history/exhibits/terrestrial-panel/pacific-treefrog"
      },
      {
        "label": "High Country News, letter from Richard G. Zwiefel, 2011 — The “ribbit” heard ’round the world",
        "url": "https://www.hcn.org/issues/43-7/the-ribbit-heard-round-the-world/"
      },
      {
        "label": "KQED — Michael Ellis, Hollywood Frogs",
        "url": "https://www.kqed.org/perspectives/201601135544/hollywood-frogs"
      }
    ]
  },
  "film-cavemen-with-dinosaurs": {
    "belief": "Cave people lived alongside dinosaurs and often had to fight them",
    "truth": "Humans and non-bird dinosaurs never lived at the same time. Those dinosaurs disappeared about 66 million years ago, long before people appeared.",
    "detail": "London's Natural History Museum says non-bird dinosaurs lived between about 245 and 66 million years ago, many millions of years before the first modern humans. When the US Geological Survey answers whether people and dinosaurs lived at the same time, its first word is 'No'.\n\nTwo footnotes are rather lovely. Mammals were already around in the age of dinosaurs, including shrew-sized early primates, so our distant relatives did see them. And many palaeontologists think birds are the direct descendants of dinosaurs, which makes dinosaur descendants our everyday neighbours.",
    "origin": "Putting cave people and dinosaurs in the same shot is an old film habit. The 1966 British picture One Million Years B.C. is the classic case: a remake of a 1940 film, with stop-motion dinosaurs by the effects master Ray Harryhausen. It was made as a fantasy adventure and doesn't follow the geological timeline.",
    "instead": "Enjoy these films as fantasy. To explain it to children, draw a timeline: the dinosaurs leave the stage far back at one end, and humans walk on in the last little stretch near today. For a living relative of the dinosaurs, look up at a bird.",
    "sources": [
      {
        "label": "US Geological Survey — Did People and Dinosaurs Live at the Same Time?",
        "url": "https://pubs.usgs.gov/gip/dinosaurs/people.html"
      },
      {
        "label": "Natural History Museum, London — When did dinosaurs live?",
        "url": "https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html"
      },
      {
        "label": "Wikipedia — One Million Years B.C.",
        "url": "https://en.wikipedia.org/wiki/One_Million_Years_B.C."
      }
    ]
  },
  "origin-nylon-new-york-london": {
    "belief": "The word “nylon” joins New York (NY) and London (LON)",
    "truth": "DuPont, an American company, developed the fibre with no London organisation involved, and reworked the name in-house from hundreds of candidates.",
    "detail": "Nylon came out of DuPont's laboratories in the United States. Writing in the Journal of Chemical Education in 2005, William B. Jensen noted that there were more than 350 candidate names and that company managers and executives made the choice. “New York plus London” is one of the meanings outsiders later read into it.\n\nOne account from inside DuPont traces the steps. According to Ernest Gladding, who managed the Nylon Division in 1941, the name began as Nuron, which is “no run” spelled backwards. It sat too close to existing trademarks, so it became Nilon, and the i was then swapped for a y to settle the pronunciation.\n\nThere is a second version of the details: in 1940 a DuPont employee explained that the letters “nyl” were arbitrary and that “on” was borrowed from the endings of cotton and rayon. Neither version involves New York or London.",
    "origin": "Nylon reached the public around the time of the 1939 New York World's Fair. Jensen records that some visitors thought it was named after the fair's Trylon tower, while others read it as New York and London. The second reading fits the letters and uses two famous cities, so it has stuck.",
    "instead": "Try: “Nylon is a name DuPont made up. The word has no particular meaning, though the idea of ‘no run’ was in the mix while they were choosing it.”",
    "sources": [
      {
        "label": "William B. Jensen, J. Chem. Educ. 82 (2005) 676 — The origin of the name “nylon”",
        "url": "https://homepages.uc.edu/~jensenwb/reprints/112.%20Nylon.pdf"
      },
      {
        "label": "Science History Institute, Distillations — Nylon: A Revolution in Textiles",
        "url": "https://www.sciencehistory.org/stories/magazine/nylon-a-revolution-in-textiles/"
      },
      {
        "label": "Wikipedia — Nylon (etymology section)",
        "url": "https://en.wikipedia.org/wiki/Nylon"
      }
    ]
  },
  "origin-chop-suey-li-hongzhang": {
    "belief": "Chop suey was invented during Li Hongzhang's 1896 visit to the United States",
    "truth": "“Chow chop suey” was already being written about in American print before Li Hongzhang ever set foot in America.",
    "detail": "The Chinese American writer Wong Chin Foo mentioned chop suey in the Brooklyn Eagle in 1884, saying it might justly be called China's national dish. In 1888 he described “chow chop suey” as a staple for Chinese diners, made with chicken giblets, mushrooms, bamboo shoots and bean sprouts among other things. That is eight to twelve years before Li's 1896 visit.\n\nThe historian Renqiu Yu looked into the story. Li travelled with his own cooks. He missed the banquet hosted by New York's Chinese merchants because his finger had been caught in a carriage door. Yu went through the New York Times coverage of the tour and found no mention of chop suey at all.\n\nAs for where the dish came from, some researchers link it to tsap seui from the Taishan area of Guangdong. Li's visit did make it far better known, which is a separate matter from inventing it.",
    "origin": "Li's 1896 tour caused a sensation. Yu suggests that restaurant owners made the most of the publicity by promoting chop suey as Li's favourite. Liang Qichao, touring the United States in 1903, noted that menus often advertised “Li Hongzhang chop suey”. Later retellings added banquets, venues and a quick-thinking old chef.",
    "instead": "Try: “Chop suey is a dish early Chinese migrants brought to America and kept adapting, and Li Hongzhang's visit helped make it famous.”",
    "sources": [
      {
        "label": "Renqiu Yu, A study of chop suey (in Chinese; reposted on Wenxuecity)",
        "url": "https://www.wenxuecity.com/blog/201109/7358/31006.html"
      },
      {
        "label": "Wikipedia — Chop suey",
        "url": "https://en.wikipedia.org/wiki/Chop_suey"
      }
    ]
  },
  "world-yeats-filling-of-a-pail": {
    "belief": "“Education is not the filling of a pail, but the lighting of a fire.” — W. B. Yeats",
    "truth": "There is no good evidence Yeats said it; the image goes back about 1,900 years to an essay by Plutarch.",
    "detail": "Quote Investigator found no substantive evidence that Yeats ever said or wrote the line.\n\nThe idea is clearly set out in Plutarch's essay On Listening. In the 1927 Loeb Classical Library translation, the mind does not require filling like a bottle; like wood, it only requires kindling, which stirs an urge to think for oneself and a longing for the truth. So the original image is a bottle and firewood. The popular “pail” and “fire” version is a later, tighter rewording.\n\nPlutarch wrote in Greek in the first and second centuries. The passage encourages young people not to sit waiting to be fed at lectures, and to carry the thinking further themselves.",
    "origin": "Quote Investigator traced a likely path. In a 1968 book by James Johnson Sweeney, a remark by Yeats sits right beside the pail-and-fire sentence, which is credited to Plutarch. In 1987 the Barnes & Noble Book of Quotations printed the same wording under Yeats's name. Names slipping between neighbouring quotations is a common way for attributions to go astray.",
    "instead": "Try: “As Plutarch put it, the mind is less like a bottle waiting to be filled and more like wood waiting to be kindled.”",
    "sources": [
      {
        "label": "Quote Investigator, 2013 — Quote Origin: The Mind Is Not a Vessel That Needs Filling, But Wood That Needs Igniting",
        "url": "https://quoteinvestigator.com/2013/03/28/mind-fire/"
      },
      {
        "label": "Plutarch, On Listening to Lectures (Loeb, 1927), LacusCurtius, University of Chicago",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Moralia/De_auditu*.html"
      }
    ]
  },
  "zh-zhaopu-half-analects": {
    "belief": "“With half of the Analects one can govern the world.” — Zhao Pu, Song dynasty chancellor",
    "truth": "Nothing from Zhao Pu's lifetime or the Northern Song records it; the early versions we know appear more than 180 years after he died.",
    "detail": "Zhao Pu died in 992. According to the historian William Hung, the earliest known book to tell the “half the Analects” story is the Le'an Yulu of 1178. In it, Zhao is mocked for reading only the Analects and replies that he used half of it to help the first Song emperor win the empire, and has the other half to help the second. Luo Dajing's Helin Yulu, compiled in 1252, tells much the same story. Another account names Lin Jiong's Gujin Yuanliu Zhilun, also from the Southern Song, as the earliest source.\n\nBoth have him say he had used half and had half left. The neat line about governing the world with half a book is a later condensation.\n\nThe official History of Song, compiled under the Yuan dynasty, does connect Zhao with the Analects: he often read behind closed doors, and after his death his family opened his book box and found the twenty chapters of the Analects. It says nothing about governing with half of it. Jiang Feifei of Peking University goes further and argues that Southern Song Neo-Confucians made the saying up during their political disputes; that step is a scholar's inference.",
    "origin": "Southern Song scholars held the Analects in high regard, and the tale of a great chancellor relying on that one book travelled well. A Yuan dynasty play also refers to it, and later dictionaries cited the Helin Yulu as its source, which fixed it as Zhao Pu's own saying.",
    "instead": "Try: “Tradition has Zhao Pu governing with half the Analects, a story first recorded in the Southern Song.” To encourage someone to read the Analects, quoting the book itself works well.",
    "sources": [
      {
        "label": "Nankai University News, 2007 (in Chinese) — on the “half the Analects” story, summarising William Hung and Jiang Feifei",
        "url": "https://news.nankai.edu.cn/rwsd/system/2007/12/05/000012685.shtml"
      },
      {
        "label": "Central Commission for Discipline Inspection website (in Chinese) — Where does the saying come from?",
        "url": "https://m.ccdi.gov.cn/content/9d/c2/2585.html"
      },
      {
        "label": "History of Song, chapter 256, biography of Zhao Pu (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7256"
      }
    ]
  },
  "blood-type-diet": {
    "belief": "You should eat for your blood type: type O needs meat, type A should go vegetarian",
    "truth": "Research so far does not support choosing food by blood type. How well a diet works shows no clear link to your blood group.",
    "detail": "A 2013 systematic review in the American Journal of Clinical Nutrition screened more than 1,400 references and found no study showing that eating by ABO blood type improves health. At that point the idea had simply not been properly tested.\n\nTests came later. A Canadian study of 1,455 people found that those whose eating resembled the 'type A diet' did have better BMI, blood pressure and blood fats, but this held across blood groups. The same team then analysed six months of dietary intervention data from 973 overweight adults, and matching the diet to the blood group again added no benefit. A secondary analysis of a low-fat vegan diet trial (68 people) also found no significant differences between blood types in weight or cholesterol changes.\n\nThe limits matter: these are mostly observational studies and secondary analyses, and trials that group people by blood type and randomly assign diets are still lacking. The fair summary is that the central claim of the blood type diet has no supporting evidence, and the checks made so far have gone against it.",
    "origin": "P. J. D'Adamo popularised the method with the 1996 book Eat Right 4 Your Type, arguing that blood groups reflect ancestral diets: O is the oldest, so those people should eat meat like hunters, while A arose with farming and suits a vegetarian diet. The book went on to sell millions of copies. Some genetic research suggests A is in fact the older group.",
    "instead": "Choose food by your taste, your health and the overall balance. Plenty of vegetables, fruit and whole grains suits every blood group. If a blood type menu made you feel good, the likely reason is that it nudged you towards a more balanced way of eating. With a chronic condition, or before cutting out whole food groups, ask a doctor or dietitian.",
    "sources": [
      {
        "label": "Cusack et al., Am J Clin Nutr 2013 — Blood type diets lack supporting evidence: a systematic review",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23697707/"
      },
      {
        "label": "Wang et al., PLoS One 2014 — ABO genotype, 'blood-type' diet and cardiometabolic risk factors",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0084749"
      },
      {
        "label": "Wang et al., J Nutr 2018 — ABO genotype does not modify the association between the 'blood-type' diet and cardiometabolic biomarkers",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29659952/"
      },
      {
        "label": "Barnard et al., J Acad Nutr Diet 2021 — Blood type is not associated with changes in response to a plant-based diet",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33288495/"
      }
    ]
  },
  "charcoal-toothpaste-whitening": {
    "belief": "Charcoal toothpaste will whiten your teeth",
    "truth": "The evidence so far shows charcoal toothpastes and powders do little for whitening, and scrubbing with something too abrasive can harm teeth.",
    "detail": "A 2024 randomised controlled trial had 56 people use their assigned product for two weeks. Activated charcoal toothpaste and powder changed tooth colour about as much as ordinary fluoride toothpaste did. A carbamide peroxide whitener worked far better, though the risk of sensitivity also rose after the first week.\n\nOn safety, a 2023 systematic review of laboratory studies (using extracted teeth and the like) concluded that activated charcoal toothpastes whiten less than other options, and most studies found them more abrasive. An earlier 2017 literature review found the clinical and laboratory data too thin to back the claims of either effectiveness or safety. The American Dental Association takes the same view.\n\nThis is a case of insufficient evidence. Charcoal may well rub off some surface stain, and long-term clinical studies are scarce. What is clear is that the whitening promises in the ads run well ahead of the research.",
    "origin": "Some people do brush with raw charcoal or soot, and a 2017 review collected 13 studies reporting the practice. Charcoal toothpastes and powders later surged onto the online market, with some advertising adding unsupported claims such as antibacterial or 'detox' effects.",
    "instead": "Use a fluoride toothpaste day to day, clean between your teeth, and limit the time coffee, tea, red wine and tobacco have to stain. For a real change in shade, see a dentist first and then pick a tested whitening method. Harsh scrubbing can even make teeth look yellower, because thinner enamel lets the yellowish dentine underneath show through.",
    "sources": [
      {
        "label": "Ribeiro et al., J Dent 2024 — Whitening efficacy of activated charcoal-based products: a randomised controlled clinical trial",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38316199/"
      },
      {
        "label": "Tomás et al., Ann Anat 2023 — Effectiveness and abrasiveness of activated charcoal as a whitening agent: a systematic review of in vitro studies",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36183933/"
      },
      {
        "label": "Brooks et al., J Am Dent Assoc 2017 — Charcoal and charcoal-based dentifrices: a literature review",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28599961/"
      },
      {
        "label": "American Dental Association — Whitening (oral health topic page)",
        "url": "https://www.ada.org/resources/ada-library/oral-health-topics/whitening"
      },
      {
        "label": "ADA MouthHealthy — Natural teeth whitening: fact vs. fiction",
        "url": "https://www.mouthhealthy.org/all-topics-a-z/natural-teeth-whitening"
      }
    ]
  },
  "nuts-do-not-mean-weight-gain": {
    "belief": "Nuts are fatty and full of kilojoules, so eating them will make you put on weight",
    "truth": "Pooled studies show no weight gain from eating nuts. They are energy-dense, so a modest serve swapped for other snacks works best.",
    "detail": "A 2021 meta-analysis in Obesity Reviews combined 6 long-term cohort studies (about 570,000 people) with 86 randomised controlled trials (5,873 people). In the trials, body weight differed by about 0.09 kg between the nut groups and the comparison groups, which is effectively nothing. In the cohorts, people who ate nuts were slightly less likely to become overweight or obese. The certainty of evidence was rated high for the first finding and moderate for the second.\n\nThere are some likely reasons. Nut cell walls are tough, so part of the fat is never fully absorbed, and the protein and fibre are filling, so you may eat a little less later.\n\nTwo cautions apply. The findings apply to the amounts eaten in these studies. Nuts are energy-dense, and eating far more than that is a separate question. Some of the review's authors have also received funding or fees from nut industry bodies, which is worth bearing in mind.",
    "origin": "Nuts are high in fat and energy-dense, and the figures on the nutrition label stand out, so it seems to follow that they must be fattening.",
    "instead": "Have a small handful (about 30 g) of plain nuts a day in place of snacks such as chips or sweets, so your overall intake does not keep climbing. Go easy on salted, candied or fried varieties. This does not apply to anyone with a nut allergy.",
    "sources": [
      {
        "label": "Nishi et al., Obesity Reviews 2021 — Are fatty nuts a weighty concern? A systematic review and meta-analysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34494363/"
      },
      {
        "label": "Neale, Tan and Probst, University of Wollongong (republished from The Conversation) 2019 — Health check: will eating nuts make you gain weight?",
        "url": "https://www.uow.edu.au/media/2019/health-check-will-eating-nuts-make-you-gain-weight.php"
      },
      {
        "label": "Harvard Health Publishing 2020 — Eating nuts: a strategy for weight control?",
        "url": "https://www.harvardhealth.org/staying-healthy/eating-nuts-a-strategy-for-weight-control"
      }
    ]
  },
  "raw-vegetables-not-always-better": {
    "belief": "Raw vegetables are always more nutritious than cooked ones",
    "truth": "It depends on the nutrient. Some are lost in cooking, while others become easier to absorb. A mix of raw and cooked works well.",
    "detail": "Cooking does cost something. Vitamin C and some B vitamins dissolve in water, so long boiling in plenty of water can leave much of them in the pot.\n\nOther nutrients go the other way. Heat softens plant cells, which makes the beta-carotene in carrots and the lycopene in tomatoes easier for the body to use. In a small absorption study of 8 people, about 65% of the beta-carotene was absorbed from cooked, puréed carrot and about 41% from raw, chopped carrot (cooking and puréeing were combined there). An Italian experiment compared cooking methods for carrots, zucchini and broccoli, and found that boiling and steaming kept carotenoids better than frying, concluding that each vegetable has methods that suit it.\n\nA 2014 review of more than 100 papers concluded that cooking works both ways: heat breaks down some compounds, while softened tissue releases more of others, and the result depends on the method, the vegetable and the compound.\n\nNo single way of eating wins on everything. A nutrition expert at Tufts University puts it practically: eating your vegetables matters more than whether they are raw or cooked.",
    "origin": "'Heat destroys nutrients' holds for things like vitamin C. Stretched to cover every nutrient, it becomes 'raw is always better'. Raw food diets have reinforced the impression.",
    "instead": "To keep water-soluble vitamins, use little water and short times: steam, stir-fry, blanch or microwave. Carrots and tomatoes are great cooked, and a little oil helps you absorb fat-soluble nutrients. Keep enjoying raw the vegetables you like that way, washed well.",
    "sources": [
      {
        "label": "Palermo, Pellegrini and Fogliano, J Sci Food Agric 2014 — The effect of cooking on the phytochemical content of vegetables (review)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24227349/"
      },
      {
        "label": "Tufts Now, Tufts University 2024 — The benefits of raw versus cooked vegetables",
        "url": "https://now.tufts.edu/2024/09/30/benefits-raw-versus-cooked-vegetables"
      },
      {
        "label": "Miglio et al., J Agric Food Chem 2008 — Effects of different cooking methods on nutritional and physicochemical characteristics of selected vegetables",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18069785/"
      },
      {
        "label": "Livny et al., Eur J Nutr 2003 — Beta-carotene bioavailability from differently processed carrot meals",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14673607/"
      }
    ]
  },
  "antibacterial-soap-no-proven-edge": {
    "belief": "Antibacterial soap protects you from getting sick better than ordinary soap",
    "truth": "For everyday home use, there isn't enough evidence that antibacterial soap prevents illness any better than plain soap and water.",
    "detail": "The US Food and Drug Administration (FDA) is direct about it: there currently isn't sufficient evidence that over-the-counter antibacterial soaps prevent illness better than plain soap and water. In 2016 it ruled that 19 ingredients, including triclosan and triclocarban, could no longer be sold in consumer antiseptic washes, because manufacturers had not provided the data to show they were both safe for long-term daily use and more effective.\n\nA 2007 systematic review of 27 studies found that soaps with triclosan, at the strengths used in the community, did no better than plain soap at preventing infection symptoms or reducing bacteria on hands. Some laboratory studies also suggested triclosan could make bacteria more tolerant of certain antibiotics.\n\nThe scope matters. The FDA rule does not cover hand sanitisers, hand wipes or antibacterial soaps used in hospitals and other health-care settings, and three other antibacterial ingredients were left out of it. This is about washing at home.",
    "origin": "The word 'antibacterial' on a label is reassuring. The FDA's consumer page opens by describing exactly that: people reach for these products hoping to keep their family safer.",
    "instead": "At home, plain soap and running water will do. What counts is washing thoroughly: palms, backs, between fingers and fingertips for about 20 seconds, then rinse and dry. In health-care settings, follow their rules.",
    "sources": [
      {
        "label": "US FDA — Antibacterial soap? You can skip it, use plain soap and water (content current as of December 2024)",
        "url": "https://www.fda.gov/consumers/consumer-updates/antibacterial-soap-you-can-skip-it-use-plain-soap-and-water"
      },
      {
        "label": "Aiello, Larson and Levy, Clinical Infectious Diseases 2007 — Consumer antibacterial soaps: effective or just risky?",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17683018/"
      },
      {
        "label": "NHS — How to wash your hands",
        "url": "https://www.nhs.uk/live-well/best-way-to-wash-your-hands/"
      }
    ]
  },
  "base-tan-does-not-prevent-sunburn": {
    "belief": "Get a base tan first and you won't burn so easily",
    "truth": "A tan blocks very little UV, only about as much as SPF 3, and getting it already damages your skin.",
    "detail": "Better Health Channel, run by the Victorian Government in Australia, says many people mistakenly believe a tan protects their skin against sunburn. In fact it offers only about the equivalent of SPF 3 (depending on skin type), and it will not protect your skin cells' DNA from later UV damage.\n\nCancer Council Australia's position page adds that tans produced by UVA give no photoprotection, and those produced by UVB give only minimal protection. Worse, a false sense of protection from a base tan encourages people to stay in the sun longer, which raises the risk of burning.\n\nThe tan itself is a sign of skin damage. Whether it comes from sunlight or a solarium, there is no such thing as a safe tan.",
    "origin": "After a few outings the skin darkens and seems to cope with sun better, so it is easy to think a base coat gives protection.",
    "instead": "When the UV index is 3 or higher, combine the lot: covering clothes, a broad-brimmed hat, sunglasses, shade, and a high-SPF, broad-spectrum, water-resistant sunscreen on exposed skin, reapplied on time. If you like the bronzed look, fake tan can colour your skin, but it gives little or no sun protection, so keep protecting it.",
    "sources": [
      {
        "label": "Better Health Channel (Victorian Government) — Skin cancer and tanning",
        "url": "https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/skin-cancer-tanning"
      },
      {
        "label": "Cancer Council Australia — Tanning (position statement page)",
        "url": "https://www.cancer.org.au/about-us/policy-and-advocacy/prevention/uv-radiation/related-resources/tanning"
      }
    ]
  },
  "film-pyramids-built-by-slaves": {
    "belief": "Just like in the movies, the pyramids were built by crowds of slaves under the whip",
    "truth": "The digs at Giza point to a different picture: builders who worked in teams and ate well, and who researchers say weren't slaves in today's sense.",
    "detail": "Near the Giza pyramids, the archaeologist Mark Lehner uncovered the 'city' where the builders lived. Harvard Magazine reported in 2003 that the site held huge amounts of cattle bone, much of it from young males under two, a sign that many people there were eating prime beef. There were scores of bakeries too.\n\nInside the monuments, work gangs left graffiti with names such as 'Friends of Khufu' and 'Drunkards of Menkaure'. Many Egyptologists think the pyramids were built by a rotating labour force organised into teams.\n\nThe fuller picture matters. There were slaves in Egypt, and the work was hard: remains from a workers' cemetery show that pyramid building was hazardous. Lehner thinks almost everyone then owed labour to someone higher up, so people may not have had much choice. That is still a long way from the screen image of a slave horde.",
    "origin": "The idea of slave builders is deeply rooted. Harvard Magazine notes that Hollywood helped popularise it, for instance in Cecil B. DeMille's The Ten Commandments, where captives labour in the scorching sun under the overseers' whips.",
    "instead": "Treat those scenes as film drama. When talking about the real pyramids, you can say they were raised by organised work teams who had team names, places to sleep, bread and meat.",
    "sources": [
      {
        "label": "Harvard Magazine, Jonathan Shaw 2003 — Who Built the Pyramids?",
        "url": "https://www.harvardmagazine.com/2003/07/who-built-the-pyramids-html"
      },
      {
        "label": "PBS NOVA — Who Built the Pyramids? (interview with Mark Lehner)",
        "url": "https://www.pbs.org/wgbh/nova/article/who-built-the-pyramids/"
      }
    ]
  },
  "film-frankenstein-is-the-monster-name": {
    "belief": "Frankenstein is the name of the big man-made monster",
    "truth": "In the original novel, Frankenstein is Victor, the young man who makes it. The being he creates has no name.",
    "detail": "Mary Shelley's Frankenstein appeared in 1818. Its Frankenstein is a young student of science. After bringing a being to life he calls it things like 'wretch' and 'monster', and never gives it a proper name.\n\nThe best-known screen version comes from Universal's 1931 film, with Boris Karloff. It doesn't name the creature either: the opening credits list it simply as 'The Monster', with a question mark in place of the actor's name, and Karloff is named in the closing credits.\n\nLanguage moves on, and some usage commentators say 'Frankenstein' for the monster is well established and fine. Knowing who's who in the novel just adds to the fun.",
    "origin": "The name began drifting early: within ten years of the novel, people were using 'Frankenstein' for the creature. Films helped. In the 1935 sequel Bride of Frankenstein a narrator calls it that, and in Van Helsing (2004) the hero addresses it as 'Frankenstein' to its face.",
    "instead": "For precision, say 'Frankenstein's monster' or 'the creature' and keep 'Frankenstein' for its maker. If a friend mixes them up, it's a nice excuse to talk about the book.",
    "sources": [
      {
        "label": "Mary Shelley, Frankenstein, full text (Project Gutenberg)",
        "url": "https://www.gutenberg.org/cache/epub/84/pg84.txt"
      },
      {
        "label": "Wikipedia — Frankenstein's monster",
        "url": "https://en.wikipedia.org/wiki/Frankenstein%27s_monster"
      }
    ]
  },
  "origin-potato-chips-angry-customer": {
    "belief": "Potato chips were invented by a chef who sliced them paper-thin to spite a fussy customer",
    "truth": "The story is set in 1853, but crisp, salted fried potato slices were already in a cookbook printed in London in 1817.",
    "detail": "The 1817 edition of William Kitchiner's The Cook's Oracle has a recipe for potatoes fried in slices: peel them, cut them the thickness of a twopenny coin, dry and flour them, fry in lard until crisp, drain and add a little salt. An 1822 edition offers another cut, round and round in shavings, as you would peel a lemon.\n\nThe popular tale says that in 1853 a cook in Saratoga Springs, New York, George Crum (born George Speck), grew tired of a diner sending his potatoes back, sliced them extra thin, and the diner loved them. Historians point to problems: the Moons, who ran the lakeside restaurant in the story, didn't buy it until 1854.\n\nSpeck was a successful local cook, and 'Saratoga chips' did help make the snack famous.",
    "origin": "The claim that Crum invented them appears in newspapers and local histories after his death. National advertising in the 1970s spread the story further, and the version with the railway tycoon Vanderbilt as the diner caught on around then.",
    "instead": "Try it this way: people were already frying potato slices, and 'Saratoga chips' made them famous. Enjoy the spiteful-chef scene as a legend.",
    "sources": [
      {
        "label": "William Kitchiner, The Cook's Oracle, London 1817, scan (Internet Archive)",
        "url": "https://archive.org/details/b21533908"
      },
      {
        "label": "The Cook's Oracle, Boston 1822, scan (Internet Archive)",
        "url": "https://archive.org/details/cooksoraclecont04kitcgoog"
      },
      {
        "label": "Wikipedia — Potato chip (History)",
        "url": "https://en.wikipedia.org/wiki/Potato_chip"
      },
      {
        "label": "Wikipedia — George Speck (Crum)",
        "url": "https://en.wikipedia.org/wiki/George_Crum"
      }
    ]
  },
  "origin-adidas-all-day-i-dream": {
    "belief": "adidas stands for 'All Day I Dream About Sports'",
    "truth": "The name comes from the founder, Adi Dassler. The acronym was fitted to it afterwards.",
    "detail": "Adi was the name Adolf Dassler went by. He and his brother Rudolf registered a shoe company, the Dassler Brothers Shoe Factory, in 1924.\n\nThe brothers later went separate ways. According to the company's own history, on 18 August 1949 Adi registered a new sports-shoe factory under the name 'Adolf Dassler adidas' and set to work with 47 employees in the small town of Herzogenaurach. The Adi and das in the name match Adi Dassler.\n\nRudolf started his own firm, the brand we now know as Puma.",
    "origin": "'What it stands for' versions have circulated in English, and the sporty daydream is one of them. An expansion invented after the name already exists is called a backronym.",
    "instead": "Remember it as a name made from a name: Adi + Das. Enjoy the English sentence as a catchy joke.",
    "sources": [
      {
        "label": "adidas Group — History",
        "url": "https://www.adidas-group.com/en/about/history"
      },
      {
        "label": "Wikipedia — Adidas",
        "url": "https://en.wikipedia.org/wiki/Adidas"
      }
    ]
  },
  "why-ocean-blue-not-sky-mirror": {
    "belief": "The sea looks blue because it reflects the blue sky",
    "truth": "The surface does mirror the sky, but the sea's blue comes mainly from the water itself, which soaks up the reddish light.",
    "detail": "Sunlight is a mix of colours from red to violet. In water, the longer wavelengths are absorbed first, so reds and oranges fade and more blue is left. The US National Oceanic and Atmospheric Administration likens the ocean to a filter.\n\nThe Woods Hole Oceanographic Institution offers an easy test: go below the surface and the blue is still there, where the water isn't mirroring any sky.\n\nReflection plays a part too. From the shore the sea can look deep blue on a sunny day, grey in a storm and pink at sunrise or sunset. Sediment and algae can tint it green or red. Water in a glass looks clear because there's too little of it to show the faint blue.",
    "origin": "From the shore, the sea often changes colour along with the sky, so it's natural to think of it as one big mirror. That explanation gets part of the surface story right.",
    "instead": "You could tell a child: part of the story is the sky mirrored on the surface, and the bigger part is the water itself. Watch some diving footage and notice that it's still blue below the surface.",
    "sources": [
      {
        "label": "NOAA National Ocean Service — Why is the ocean blue?",
        "url": "https://oceanservice.noaa.gov/facts/oceanblue.html"
      },
      {
        "label": "Woods Hole Oceanographic Institution — Why is the ocean blue?",
        "url": "https://whoi.edu/ocean-learning-hub/ocean-facts/why-is-the-ocean-blue/"
      },
      {
        "label": "Christopher S. Baird, West Texas A&M University — Science Questions with Surprising Answers, 2012",
        "url": "https://wtamu.edu/~cbaird/sq/2012/12/20/what-is-it-about-the-ocean-that-makes-it-look-blue-when-it-reflects-the-sky"
      }
    ]
  },
  "world-gandhi-eye-for-eye-blind": {
    "belief": "\"An eye for an eye makes the whole world blind.\" — Gandhi",
    "truth": "Gandhi may have said something like it, but no reliable record of him saying or writing it has been found.",
    "detail": "The quotation-research site Quote Investigator has traced the line. The Yale Book of Quotations notes that, according to a Gandhi institute for nonviolence, the Gandhi family believes it is his, yet no example of him using it has ever been discovered.\n\nThe earliest known link to Gandhi is in Louis Fischer's 1947 book Gandhi and Stalin. Fischer was explaining Gandhi's approach to conflict in his own words and didn't present the line as a quotation from him.\n\nA close relative turns up even earlier. In 1914 the Canadian politician George Perry Graham told parliament that if they went back to an eye for an eye and a tooth for a tooth, few members would not, figuratively speaking, be blind and toothless.",
    "origin": "Quote Investigator suggests some readers may have misread Fischer and taken his explanation for Gandhi's own words. The 1982 film Gandhi then gave its hero a line with the same meaning, which helped the attribution travel.",
    "instead": "Say it's 'often attributed to Gandhi', or quote it as Fischer's summary of Gandhi's thinking. Its plea to let go of revenge is still worth holding on to.",
    "sources": [
      {
        "label": "Quote Investigator 2010 (format updated 2025) — An Eye for an Eye Will Make the Whole World Blind",
        "url": "https://quoteinvestigator.com/2010/12/27/eye-for-eye-blind/"
      }
    ]
  },
  "origin-greek-statues-pure-white": {
    "belief": "Ancient Greek and Roman statues were meant to be pure white marble; plain white was the classical taste",
    "truth": "Many ancient marble statues were originally painted, some of them gilded, and most of the colour has since disappeared.",
    "detail": "Traces of paint survive on many ancient works. Even where no pigment is visible, ultraviolet light can bring out 'paint ghosts': different paints left the stone weathered differently, which often reveals the old patterns.\n\nThe archaeologist Vinzenz Brinkmann and colleagues used such evidence to make colour reconstructions, with patterned clothes and coloured hair. When Harvard Magazine covered them in 2007, a curator of ancient art at the Harvard University Art Museums said it is now assumed that almost all Greek marble sculpture was painted.\n\nThe reconstructions have limits. The colorants can be identified scientifically, but finish, shading and some details are informed guesses, so treat each one as a best approximation.",
    "origin": "The Liebieghaus sculpture museum in Frankfurt notes that ancient writers amply describe painted statues, that this fact was suppressed during the Italian Renaissance, recalled in the nineteenth century and faded from view again in the twentieth. Harvard Magazine likewise says plain white was not treated as the ideal until the Renaissance.",
    "instead": "Next time you meet a white ancient statue in a museum, ask what colour it used to be, and look for traces in the folds of the clothing and in the hair.",
    "sources": [
      {
        "label": "Harvard Magazine, 2007 — Dazzlers (on the Gods in Color exhibition)",
        "url": "https://www.harvardmagazine.com/2007/11/dazzlers-html"
      },
      {
        "label": "Liebieghaus Skulpturensammlung, Frankfurt — Gods in Color",
        "url": "https://www.liebieghaus.de/en/exhibitions/gods-color"
      }
    ]
  },
  "film-ninja-black-outfit": {
    "belief": "In the movies, a ninja on a mission is always dressed head to toe in black with a masked face",
    "truth": "The all-black ninja look comes largely from Edo-period theatre; real ninja aimed to go unnoticed, wearing ordinary colours or passing as ordinary people.",
    "detail": "A ninja's first job was to avoid being recognised. A feature by Japan's National Diet Library says ninja originally had no such distinctive black costume: an outfit that announced 'I am a ninja' would only draw attention.\n\nSo what did they wear? The ninja manual Shoninki lists brown, persimmon, black and dark blue, all common, unremarkable colours at the time. Black is on the list, as one option among several.\n\nMie University began studying ninja in 2012. According to an account of that research, they usually dressed as farmers, and when gathering information they might pose as travelling entertainers or monks.",
    "origin": "A stage play cannot label a character 'this man is a ninja' the way a novel can, so the black costume told the audience at a glance. The National Diet Library believes it spread from kabuki and puppet theatre into fiction and picture books. A Mie University publication on its research says the image of the black-clad, shuriken-throwing ninja arose from mid-eighteenth-century theatre and took hold from there.",
    "instead": "Think of the black outfit and mask as the ninja's stage costume. To picture a real one, imagine someone in a crowd whom you would forget as soon as you had seen them.",
    "sources": [
      {
        "label": "National Diet Library of Japan, Kaleidoscope of Books no. 33 — ninja (in Japanese)",
        "url": "https://www.ndl.go.jp/kaleido/entry/33/3.html"
      },
      {
        "label": "Mie University magazine X46 — how the fictional ninja image arose (in Japanese)",
        "url": "https://www.mie-u.ac.jp/about/pr/item/X46_5-6.pdf"
      },
      {
        "label": "PRESIDENT Online — on Mie University's ninja research (in Japanese)",
        "url": "https://president.jp/articles/-/65904"
      },
      {
        "label": "nippon.com — feature on ninja (in Japanese)",
        "url": "https://www.nippon.com/ja/articles/-/910"
      }
    ]
  },
  "film-piranha-instant-skeleton": {
    "belief": "In the movies, anyone who falls into a piranha river is swarmed and eaten up in moments",
    "truth": "Piranhas are mostly rather timid: they eat fish, insects and plants, scavenge too, and group together largely for safety.",
    "detail": "Anne Magurran of the University of St Andrews and colleagues studied red-bellied piranhas in the Amazon. Fish in small shoals showed more signs of stress, and after a mock cormorant attack, piranhas in groups of eight calmed down faster than those in pairs. The researchers concluded that shoaling serves to provide cover. Caiman, river dolphins and large fish all prey on piranhas.\n\nAs for diet, Magurran describes them as omnivorous scavengers that mostly eat fish, plants and insects.\n\nThey do have very sharp teeth, and the people most often bitten are fishermen taking them off the hook. Local advice about swimming still matters.",
    "origin": "One famous push came from the former US president Theodore Roosevelt, who travelled in South America in 1913. His 1914 book Through the Brazilian Wilderness called the piranha the most ferocious fish in the world and said the shoal would attack a wounded animal once there was blood, though the same passage notes that cattle entering the water are commonly left alone. The first half travelled much further. Later tellings, including one from the Greater Cleveland Aquarium, add that locals wanted to impress their guest, stocked a stretch of river with unfed piranhas and then threw a cow in.",
    "instead": "When the river boils on screen, remember the show with the hungry fish. A real piranha shoal is more like a group sticking together and watching out for predators.",
    "sources": [
      {
        "label": "Queiroz & Magurran, Biology Letters 2005 — Safety in numbers? Shoaling behaviour of the Amazonian red-bellied piranha",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17148153/"
      },
      {
        "label": "NBC News (Reuters) 2007 — Piranhas' secret is out: They're wimps!",
        "url": "https://www.nbcnews.com/id/wbna19569845"
      },
      {
        "label": "Greater Cleveland Aquarium — How a president propagated a piranha myth",
        "url": "https://www.greaterclevelandaquarium.com/how-a-president-propagated-a-piranha-myth/"
      },
      {
        "label": "Theodore Roosevelt, Through the Brazilian Wilderness, 1914 (Project Gutenberg)",
        "url": "https://www.gutenberg.org/cache/epub/11746/pg11746.txt"
      },
      {
        "label": "Scientific American blog, Amy Deacon — The bare bones of piranha behaviour",
        "url": "https://www.scientificamerican.com/blog/not-bad-science/disproving-hollywood-stereotypes-the-bare-bones-of-piranha-behaviour/"
      }
    ]
  },
  "zh-mencius-shiren-not-siren": {
    "belief": "\"Heaven, about to place a great task on si ren (斯人)…\" — the line as many Chinese speakers recite Mencius",
    "truth": "The text of Mencius reads shi ren (是人), \"this person\".",
    "detail": "In Mencius, Gaozi II, the line reads 故天将降大任于是人也: when Heaven is about to place a great task on this person, it first tests their resolve and works their body hard. Here 是 (shi) means \"this\".\n\nIn 2022 this single character became a national talking point, as many people remembered reciting 斯人 (si ren). The school Chinese editors at People's Education Press replied that their textbooks had printed 是人 in every series since the piece was first included in 1961. The scholar Zhang Limin, working from a 1982 study guide, infers that the junior-high textbook in use in 1981 did print 斯人. The two accounts differ; the text of Mencius itself is clear.\n\n斯 also means \"this\", so both versions carry the same sense. Even the Ming scholar He Mengchun wrote 斯人 when quoting the line, so it is an easy one to remember that way. When quoting the original, use 是人.",
    "origin": "The 斯人 version has travelled widely. Writing in China Reading Weekly, the scholar Zhang Limin noted that a 1982 study guide for junior high used it in a chapter title, and that it also appears in works by Cai Yuanpei, Zou Taofen and Ji Xianlin.",
    "instead": "Quote it as 故天将降大任于是人也. The lines that follow are as encouraging as ever.",
    "sources": [
      {
        "label": "Chinese Wikisource — Mencius, Gaozi II (original text)",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E5%91%8A%E5%AD%90%E4%B8%8B"
      },
      {
        "label": "China Writers Net (from China Reading Weekly), Zhang Limin 2022 — on how 'si ren' arose",
        "url": "https://www.chinawriter.com.cn/n1/2022/1110/c442005-32563078.html"
      },
      {
        "label": "China News Service 2022 — why so many people misremember the line",
        "url": "https://www.chinanews.com.cn/cul/2022/10-28/9882076.shtml"
      }
    ]
  },
  "world-money-root-of-all-evil": {
    "belief": "\"Money is the root of all evil.\" — the Bible",
    "truth": "The verse says \"the love of money\": it speaks about the craving for money.",
    "detail": "The source is 1 Timothy 6:10. The World English Bible reads: \"For the love of money is a root of all kinds of evil.\" The King James Version has \"the root of all evil\", and both begin with the love of money.\n\nThe Greek word is philargyria, love of money. The same verse goes on to say that some who coveted it pierced themselves through with many sorrows.\n\nLater in the chapter (verses 17–19), people who are rich are encouraged to do good and be willing to share. The warning concerns the heart, and money can do a great deal of good.",
    "origin": "The popular version drops \"the love of\", so the leading role moves from the human heart to money itself. The sources here do not say when the shorter form began to circulate.",
    "instead": "Quote it as \"the love of money is a root of all kinds of evil\". It is a good prompt to ask whether money is serving you or you are circling around it.",
    "sources": [
      {
        "label": "King James Version — 1 Timothy 6:10 (\"the root of all evil\")",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A10&version=KJV"
      },
      {
        "label": "Chinese Union Version — 1 Timothy 6:10",
        "url": "https://www.biblegateway.com/passage/?search=%E6%8F%90%E6%91%A9%E5%A4%AA%E5%89%8D%E4%B9%A6+6%3A10&version=CUVMPS"
      },
      {
        "label": "World English Bible — 1 Timothy 6:10",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A10&version=WEB"
      },
      {
        "label": "Bible Hub — 1 Timothy 6:10, Greek interlinear",
        "url": "https://biblehub.com/text/1_timothy/6-10.htm"
      },
      {
        "label": "Bible Hub — Is money the root of all evil?",
        "url": "https://biblehub.com/q/is_money_the_root_of_all_evil.htm"
      },
      {
        "label": "World English Bible — 1 Timothy 6:17–19",
        "url": "https://www.biblegateway.com/passage/?search=1+Timothy+6%3A17-19&version=WEB"
      }
    ]
  },
  "why-lightning-strikes-twice": {
    "belief": "Lightning never strikes the same place twice.",
    "truth": "Lightning often hits the same place again and again, especially tall, pointed, isolated objects.",
    "detail": "The US National Weather Service lists this saying as a lightning myth: lightning often strikes the same place repeatedly. The Empire State Building is hit an average of 23 times a year.\n\nThe National Severe Storms Laboratory explains that an object on the ground typically sends a faint channel upward to meet the flash coming down, and taller objects are more likely to do so. Ground conductivity and terrain can also make one spot more likely to be struck.\n\nSo a place that has been hit can certainly be hit again.",
    "origin": "It is also an English idiom. The Cambridge Dictionary says it is used to show that something bad or unusual is unlikely to happen to the same person twice. It works as a pep talk and fails as a way to avoid lightning.",
    "instead": "When you hear thunder, get into a substantial building or a hard-topped vehicle. A spot that was just struck is no shelter.",
    "sources": [
      {
        "label": "US National Weather Service — Lightning Myths and Facts",
        "url": "https://www.weather.gov/safety/lightning-myths"
      },
      {
        "label": "NOAA National Severe Storms Laboratory — Lightning FAQ",
        "url": "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/"
      },
      {
        "label": "Cambridge Dictionary — lightning never strikes twice",
        "url": "https://dictionary.cambridge.org/dictionary/english/lightning-never-strikes-twice"
      }
    ]
  },
  "window-sun-vitamin-d": {
    "belief": "Sitting in the sun behind a window tops up your vitamin D",
    "truth": "Your skin needs ultraviolet B (UVB) to make vitamin D, and ordinary window glass blocks most of it, so sunning yourself indoors usually does not help.",
    "detail": "The part of sunlight that lets skin make vitamin D is short-wave ultraviolet B (UVB). In a 1995 review, the vitamin D researcher Michael Holick noted that window glass absorbs UVB, so sun coming through it produces no vitamin D3. Tufts University's nutrition newsletter likewise says typical car, home and office windows block most UVB. Health New Zealand is just as clear: sunlight through glass does not work, because the glass blocks the UVB you need.\n\nA sunny windowsill still feels bright and warm because visible light and heat get into the room. Feeling warm and making vitamin D are two separate things.",
    "origin": "Sunlight through glass can be seen and felt, so it seems natural to assume all its benefits come through too.",
    "instead": "For vitamin D from the sun, step outside. Cancer Council Australia advises that when the UV Index is 3 or above, most people keep adequate levels with a few minutes outdoors on most days of the week, and that sun protection is also recommended at those levels. If you are worried about being low, ask a doctor whether a blood test or supplement makes sense.",
    "sources": [
      {
        "label": "Holick, Am J Clin Nutr 1995 — Environmental factors that influence the cutaneous production of vitamin D",
        "url": "https://pubmed.ncbi.nlm.nih.gov/7879731/"
      },
      {
        "label": "Tufts Health & Nutrition Letter — Does sun through a window make vitamin D?",
        "url": "https://www.nutritionletter.tufts.edu/gi-health/q-if-you-sit-in-front-of-a-window-with-sunlight-coming-through-will-your-body-produce-vitamin-d-or-do-you-have-to-be-outdoors-with-direct-sunlight/"
      },
      {
        "label": "Health New Zealand — Your daily vitamin D",
        "url": "https://www.healthnz.govt.nz/health-topics/keeping-healthy/eating-well/your-daily-vitamin-d"
      },
      {
        "label": "Cancer Council Australia — Vitamin D and sun safety",
        "url": "https://www.cancer.org.au/cancer-information/causes-and-prevention/sun-safety/vitamin-d"
      }
    ]
  },
  "older-adults-strength-training": {
    "belief": "Once you're older, strength training is best skipped, and you won't gain anything from it anyway",
    "truth": "Older people who do strength training do get stronger, including study participants over 80.",
    "detail": "A 2009 Cochrane review pooled 121 randomised controlled trials with about 6,700 older people. Progressive resistance training clearly improved muscle strength, and also helped everyday actions such as walking speed and getting up from a chair.\n\nA 2020 meta-analysis looked only at people aged 75 and over and found gains in both strength and muscle size. Among those aged 80 and over, strength rose too. The included studies reported very few adverse events from training.\n\nOne caution: many trials did not record adverse events thoroughly. Joint soreness and muscle aches were among those reported, and people with long-term conditions or injuries need a tailored approach.",
    "origin": "Worry about falls or a strained back, plus the sense that fading strength is simply part of age, leads many families to tell older relatives to take it easy.",
    "instead": "The UK's NHS advises people aged 65 and over to do activities that improve strength, balance and flexibility on at least 2 days a week, such as carrying shopping, using resistance bands, bodyweight exercises or tai chi. Start light and build up slowly. If you have heart disease, joint problems or have had a fall, check with a doctor or physiotherapist first.",
    "sources": [
      {
        "label": "Liu & Latham, Cochrane 2009 — Progressive resistance strength training for improving physical function in older adults",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19588334/"
      },
      {
        "label": "Grgic et al., Sports Medicine 2020 — Resistance training and muscle size and strength in very elderly adults",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32740889/"
      },
      {
        "label": "NHS — Physical activity guidelines for older adults",
        "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
      }
    ]
  },
  "head-heat-loss-winter": {
    "belief": "Your head is the body's main heat leak and loses far more than other parts exposed to the same cold",
    "truth": "The head is only about 7% of your skin surface, and even dunking the whole head in cold water raised total heat loss by only about a tenth.",
    "detail": "Researchers at the University of Manitoba had 8 healthy men sit in 17°C water, comparing head out with the whole head submerged. The head is about 7% of body surface, and submerging it raised total heat loss by about 10 to 11%, roughly in line with its size.\n\nNote that these tests used 17°C water and did not measure winter air directly.\n\nThe same experiments also found that the body's core cooled noticeably faster with the head under cold water, so protecting your head in cold water matters.\n\nA physiologist writing for the University of Wollongong also concluded that covering your head keeps you about as warm as covering most other parts of the body. These experiments were small and involved adult men, so read them as a general guide.",
    "origin": "The idea is often traced to a US Army field manual, which said an uncovered head could account for more than 40% of heat loss. In winter, when the rest of you is wrapped up, putting on a hat makes a noticeable difference, which helps the idea feel right.",
    "instead": "A hat still helps. Any exposed skin is worth covering, so bring gloves, socks and a scarf too. The experiments here involved adults, so for babies follow the advice of your child health nurse or doctor.",
    "sources": [
      {
        "label": "Pretorius et al., J Appl Physiol 2006 — Thermal effects of whole head submersion in cold water",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16614357/"
      },
      {
        "label": "Pretorius et al., Aviat Space Environ Med 2008 — Shivering heat production and core cooling during head-in and head-out immersion",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18500046/"
      },
      {
        "label": "Nigel Taylor, The Conversation 2013 — Monday's medical myth: you lose most heat through your head",
        "url": "https://theconversation.com/mondays-medical-myth-you-lose-most-heat-through-your-head-10834"
      },
      {
        "label": "BBC Science Focus 2025 — The great cold head myth",
        "url": "https://www.sciencefocus.com/science/the-great-cold-head-myth-where-you-really-lose-your-body-heat-from"
      }
    ]
  },
  "houseplants-remove-formaldehyde": {
    "belief": "A few pothos or spider plants will soak up the formaldehyde in your home",
    "truth": "At real-life ventilation rates, a few pot plants remove pollutants far too slowly to matter, so tackle formaldehyde by controlling its sources and airing the place out.",
    "detail": "The idea that pot plants clean the air comes largely from sealed-chamber tests: a volatile organic compound is put into a small box, and its level falls over hours or days. A real home is constantly exchanging air with outdoors, which is a very different situation.\n\nIn a review released in 2019, researchers at Drexel University converted 196 results from 12 studies into the measure used for air cleaners. To match the natural air exchange of a typical building, you would need 10 to 1,000 plants per square metre of floor. The US Environmental Protection Agency also says there is no evidence that a reasonable number of houseplants removes significant amounts of pollutants in homes and offices.\n\nThose figures cover volatile organic compounds in general. A 2023 review focused on formaldehyde also notes that how well plants work outside the laboratory, in real rooms with people in them, is still in question.\n\nThis is about ordinary pot plants. Fan-driven plant filters that push air through the root zone are a different kind of device and need to be judged separately.",
    "origin": "In 1989 NASA, looking for ways to clean the air on space stations, reported from sealed-chamber tests that plants could remove some harmful chemicals. The finding was then carried straight into living rooms.",
    "instead": "After renovating or buying new furniture, focus on sources and ventilation: choose low-emission materials, open windows or run ventilation, and keep rooms from getting hot and humid. Keep your plants because you enjoy them. If you are concerned about levels, have the air tested by a qualified service.",
    "sources": [
      {
        "label": "Cummings & Waring, J Expo Sci Environ Epidemiol 2020 — Potted plants do not improve indoor air quality",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31695112/"
      },
      {
        "label": "Khalifa et al., Int J Phytoremediation 2023 — Phytoremediation of indoor formaldehyde by plants and plant material",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35771032/"
      },
      {
        "label": "Drexel University 2019 — Actually, potted plants don't improve air quality",
        "url": "https://drexel.edu/news/archive/2019/November/potted-plants-do-not-improve-air-quality"
      },
      {
        "label": "US EPA — Improving indoor air quality",
        "url": "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
      },
      {
        "label": "US EPA — Formaldehyde and indoor air quality",
        "url": "https://www.epa.gov/indoor-air-quality-iaq/what-should-i-know-about-formaldehyde-and-indoor-air-quality"
      }
    ]
  },
  "why-sunflower-mature-faces-east": {
    "belief": "Sunflowers follow the sun all their lives",
    "truth": "Growing sunflowers swing from east to west with the sun; once the flower heads mature they stop and stay facing east.",
    "detail": "Young sunflowers really do track the sun: they face east in the morning, swing west through the day and turn back east at night. Researchers at the University of California, Davis found that the plant's internal clock helps run this rhythm, with the east side of the stem growing faster by day and the west side faster by night.\n\nAs the flower matures and opens, overall growth slows, the swinging fades and the head settles facing east.\n\nFacing east pays off. The researchers turned some potted sunflowers to the west for comparison and found that east-facing heads warmed up faster in the morning and attracted five times as many pollinating insects.",
    "origin": "'Following the sun' describes the growing plant, a behaviour scientists had written about as early as 1898. It is easy to carry that picture over to a whole field in full bloom.",
    "instead": "In a blooming sunflower field, check which way the heads point: mature flowers mostly face the sunrise. To watch them chase the sun, visit while they are still growing.",
    "sources": [
      {
        "label": "UC Davis News, 2016 — Sunflowers move by the clock",
        "url": "https://www.ucdavis.edu/news/sunflowers-move-clock"
      },
      {
        "label": "UC Davis — Why sunflowers face east",
        "url": "https://www.ucdavis.edu/curiosity/news/why-sunflowers-face-east"
      },
      {
        "label": "Ripley's Believe It or Not! — Do sunflowers always face the sun?",
        "url": "https://www.ripleys.com/stories/sunflowers-face-the-sun"
      }
    ]
  },
  "why-woodpecker-head-stiff-hammer": {
    "belief": "Woodpeckers don't get headaches because they have shock absorbers built into their heads",
    "truth": "High-speed video shows a woodpecker's head works like a stiff hammer with next to no cushioning, and its small brain stays within safe limits in ordinary pecking.",
    "detail": "Sam Van Wassenbergh of the University of Antwerp and colleagues filmed three woodpecker species at high speed. Beak and head came to a stop together, so the impact was not being soaked up along the way.\n\nTheir computer models showed that adding a 'spring' between beak and head would sharply weaken each peck, forcing the bird to work harder for the same hole. For an animal that pecks to feed and to nest, stiff is the better design.\n\nAnd the brain? Each peck slows the head more abruptly than the concussion threshold for people and monkeys, yet the researchers calculate that the woodpecker's much smaller brain can take it. Ordinary pecking on tree trunks stays generally well below the danger line. Scientists are still studying what else may help protect the bird.",
    "origin": "The built-in safety helmet explanation has been popular in the media, books and zoos, and engineers have even looked to the woodpecker skull when designing shock-absorbing materials and helmets. Van Wassenbergh says that while filming in zoos he heard parents telling their children exactly this.",
    "instead": "Next time you hear that rapid tapping, picture a good hammer: no wasted effort, and a small head that is part of the secret.",
    "sources": [
      {
        "label": "EurekAlert news release on Van Wassenbergh et al., Current Biology 2022 — Woodpeckers' heads act more like stiff hammers",
        "url": "https://www.eurekalert.org/news-releases/957444"
      },
      {
        "label": "Audubon — New study shakes up long-held belief on woodpecker hammering",
        "url": "https://www.audubon.org/magazine/new-study-shakes-long-held-belief-woodpecker-hammering"
      }
    ]
  },
  "why-swiss-cheese-hole-starting-points": {
    "belief": "Bacterial gas alone is what makes the holes in Swiss cheese",
    "truth": "Carbon dioxide from bacteria is only half of it: tiny specks of hay in the milk give the bubbles the starting points they need.",
    "detail": "The Swiss research institute Agroscope and the materials science centre EMPA used X-ray CT scans to watch holes form over 130 days of ripening. Depending on how much hay dust they added, they could control the number of holes almost at will.\n\nIt takes two things together. Microscopic hay particles carry tiny air bubbles, and the carbon dioxide made by bacteria inflates them into the visible 'eyes'. Without the particles most of the gas escapes and hardly any holes form.\n\nThe dose is minute, about 5 to 10 milligrams per 1,000 kilograms of milk. The institute stresses that fine cheese still needs hygienically clean milk, and this trace does not affect it.",
    "origin": "Bacteria give off gas and the bubbles become holes: that explanation is widely told, and some popular articles stop there. In 1917 even this was still a hypothesis. Much later, open milking pails gave way to closed systems, Emmental developed a hole shortage, and fewer hay specks in the milk turned out to be the reason.",
    "instead": "Tell it this way: bacteria blow the bubbles and hay dust gives them somewhere to start. A cheese without holes can be perfectly normal, as with Gruyère, where the bacteria give off very little gas.",
    "sources": [
      {
        "label": "Agroscope press release and supplement, 28 May 2015 — Riddle of hole formation in cheese solved",
        "url": "https://www.newsd.admin.ch/newsd/message/attachments/39613.pdf"
      },
      {
        "label": "Mental Floss — Why does Swiss cheese have holes? (an example of the bacteria-only explanation)",
        "url": "https://www.mentalfloss.com/food/why-does-swiss-cheese-have-holes"
      }
    ]
  },
  "film-barrel-cactus-water": {
    "belief": "In the movies, a thirsty traveller slices open a cactus and finds clear water inside",
    "truth": "A barrel cactus holds no ready supply of clear water, only slimy, juicy tissue that is unfit to drink.",
    "detail": "Saguaro National Park says it plainly: old movies showing a Westerner cutting open a barrel cactus for handfuls of clear, cold water are Hollywood fantasy. The liquids in a cactus are rich in organic acids and the stored water is not fit to drink.\n\nCacti really are expert water keepers. Their accordion-like pleats let them swell after rain and shrink in dry spells. But that water is held inside living tissue, a far cry from a canteen. Tonto National Monument likewise describes a slimy juice and calls the barrel-cactus water source a myth.",
    "origin": "It is true that cacti store water. Old Westerns turned that into a jug you can open whenever you like.",
    "instead": "Before hiking in desert or hot, dry country, carry all the drinking water you need and count on none from plants. Enjoy the cactus for its pleats and spines.",
    "sources": [
      {
        "label": "US National Park Service, Saguaro National Park — Cacti and desert succulents",
        "url": "https://www.nps.gov/sagu/learn/nature/cacti-and-desert-succulents.htm"
      },
      {
        "label": "US National Park Service, Tonto National Monument — Cacti and desert succulents",
        "url": "https://www.nps.gov/tont/learn/nature/cacti.htm"
      }
    ]
  },
  "origin-chocolate-chip-cookie-accident": {
    "belief": "The chocolate chip cookie was invented by a lucky kitchen accident",
    "truth": "Ruth Wakefield was a seasoned food professional, and she is reported to have said that adding chopped chocolate to her batter was deliberate.",
    "detail": "Two versions are common: she ran out of nuts and chopped up a chocolate bar instead, or she ran out of cocoa and expected the chunks to melt into the dough.\n\nA Library of Congress blog relays research by the reporter Nick O'Malley: in the 1970s Wakefield dismissed the accident stories and said she had set out to make a new cookie. A Henry Ford museum article likewise says her inn was serving a much-loved butterscotch cookie and she wanted to give guests something different.\n\nShe chopped a Nestlé semi-sweet bar with an ice pick and stirred the bits into a butter cookie batter. The recipe was published in 1938, first under the name Chocolate Crunch Cookie.",
    "origin": "A happy accident makes a good story, and food writing still tells it that way. Nestlé later partnered with Wakefield, printed the recipe on its packaging and brought out ready-made chips, carrying the cookie far and wide.",
    "instead": "Tell it this way: a skilled hostess wanted to offer her guests something new and tried her way to a classic. Your next batch could use a bold idea of your own.",
    "sources": [
      {
        "label": "Library of Congress blog Inside Adams, 2025 — Ruth Wakefield and the chocolate chip cookie",
        "url": "https://blogs.loc.gov/inside_adams/2025/12/ruthwakefield/"
      },
      {
        "label": "The Henry Ford — Inventing America's favorite cookie",
        "url": "https://www.thehenryford.org/explore/blog/inventing-america-s-favorite-cookie"
      },
      {
        "label": "New England Today (Yankee) — Toll House cookies (an example of the accident version)",
        "url": "https://newengland.com/today/food/toll-house-cookies/"
      }
    ]
  },
  "zh-shaonian-yi-lao-not-zhu-xi": {
    "belief": "\"Youth passes quickly and learning is hard to master; do not take an inch of time lightly.\" — Zhu Xi",
    "truth": "The poem is missing from Zhu Xi's collected works, and the oldest known text is in a Japanese Zen monk's collection.",
    "detail": "Many readers in China and Japan know this little poem, often titled \"Impromptu\", as the work of Zhu Xi of the Southern Song. It does not appear in his collected writings.\n\nFrom around 1990, scholars in Japan have found nearly identical poems in several older collections of Chinese-style verse, under different titles and names. In 2005 the scholar Asakura (朝倉和) pointed out that it appears in the 青嶂集, the collected writings of Kanchu Chutai (1342–1406), a Zen monk of the Muromachi period. That is the oldest text known so far.\n\nThe question of authorship is not fully closed. What can be said is that the link to Zhu Xi lacks support.",
    "origin": "Japanese classical Chinese textbooks of the Meiji era printed it under Zhu Xi's name, for example a middle school reader of 1901. Many later textbooks followed.",
    "instead": "Call it an old poem, or say it is traditionally attributed to Zhu Xi. Its advice to treasure your time is still worth keeping.",
    "sources": [
      {
        "label": "Japanese Wikipedia — on the source of the poem",
        "url": "https://ja.wikipedia.org/wiki/%E5%B0%91%E5%B9%B4%E8%80%81%E3%81%84%E3%82%84%E3%81%99%E3%81%8F%E5%AD%A6%E3%81%AA%E3%82%8A%E3%81%8C%E3%81%9F%E3%81%97"
      },
      {
        "label": "JapanKnowledge column, \"Nihongo, do desho?\" no. 160 (2013)",
        "url": "https://japanknowledge.com/articles/blognihongo/entry.html?entryid=160"
      },
      {
        "label": "NetEase article crediting the poem to Zhu Xi (example of the common attribution)",
        "url": "https://m.163.com/dy/article/L9M4LNUG0518E673.html"
      }
    ]
  },
  "world-twain-twenty-years-disappointed": {
    "belief": "\"Twenty years from now you will be more disappointed by the things you didn't do than by the ones you did do.\" — Mark Twain",
    "truth": "Mark Twain never wrote it; the earliest version found so far is in a book from 1990.",
    "detail": "The line often continues: throw off the bowlines, sail away from the safe harbor, explore, dream, discover. It is signed Mark Twain.\n\nQuote Investigator states that Twain never wrote it. The earliest appearance it found is from 1990, in P.S. I Love You by H. Jackson Brown Jr. The book collects advice from his mother, Sarah Frances Brown, and this line is on page 13.\n\nThe Center for Mark Twain Studies has also written that it is not something Twain said.",
    "origin": "According to Quote Investigator, the mother's advice was reassigned to Twain some time between 1990 and 1998. A full-page advertisement in The New Yorker in 1998 and newspaper pieces that year used his name.",
    "instead": "Credit it as a mother's advice to her son, from Sarah Frances Brown. If there is something good you want to do, today is a fine day for the first step.",
    "sources": [
      {
        "label": "Quote Investigator 2011 — origin of the \"Twenty years from now\" line",
        "url": "https://quoteinvestigator.com/2011/09/29/you-did/"
      },
      {
        "label": "Center for Mark Twain Studies — The Apocryphal Twain: \"The things you didn't do\"",
        "url": "https://marktwainstudies.com/the-apocryphal-twain/the-apocryphal-twain-the-things-you-didnt-do/"
      }
    ]
  },
  "light-weights-build-muscle": {
    "belief": "You need heavy weights to build muscle, so light dumbbells are a waste of time",
    "truth": "Lighter weights can grow muscle too when each set is taken to the point of fatigue, while heavier weights have the edge for building strength.",
    "detail": "A 2021 network meta-analysis pooled 28 studies with 747 healthy adults, all of which had people lift until they could not do another repetition. It found no clear difference in muscle growth between light, moderate and heavy loads, while strength improved more with moderate and heavy loads.\n\nA trial published in 2025 had 20 healthy young men train one side with heavier weights and the other with lighter ones for 10 weeks, taking every set to fatigue. Muscle growth was unaffected by the load.\n\nThe American College of Sports Medicine 2026 position stand, drawing on 137 systematic reviews, found that heavy loads help strength, while muscle growth depends more on the number of sets per week.",
    "origin": "Gyms offer a familiar picture of big barbells and big bodies, and strength and muscle size are often treated as the same thing, so light weights came to look like no training at all.",
    "instead": "Small dumbbells, resistance bands or your own body weight are worth starting with. Move with control, make each set clearly challenging, work the major muscle groups on at least 2 days a week, and build up gradually. If you have heart disease, joint problems or an injury, check with a doctor or physiotherapist first.",
    "sources": [
      {
        "label": "Lopez et al., Med Sci Sports Exerc 2021 — Resistance training load effects on hypertrophy and strength (network meta-analysis)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/"
      },
      {
        "label": "Lees et al., J Physiol 2025 — Resistance training load does not determine hypertrophy",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41474371/"
      },
      {
        "label": "ACSM Position Stand, Med Sci Sports Exerc 2026 — Resistance training prescription",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41843416/"
      },
      {
        "label": "NHS — Physical activity guidelines for adults aged 19 to 64",
        "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/"
      }
    ]
  },
  "wet-phone-rice": {
    "belief": "Dropped your phone in water? Bury it in a bag of rice",
    "truth": "Apple says plainly not to put an iPhone in a bag of rice, because small particles of rice could damage it.",
    "detail": "Apple has a support page on what to do when an iPhone detects liquid in its connector. It lists things to avoid: drying the phone with an external heat source or compressed air, pushing items such as cotton swabs or paper towels into the connector, and putting the phone in a bag of rice.\n\nThe official steps are simple. Tap the phone gently against your hand with the connector facing down to remove excess liquid, then leave it somewhere dry with some airflow. After a connector alert, wait at least 30 minutes before trying again. If the phone has been exposed to liquid, Apple’s water-resistance page advises waiting at least 5 hours before using a cable or accessory.",
    "origin": "Rice looks dry and thirsty, and nearly every kitchen has some, so in a rush it becomes the handiest drying agent.",
    "instead": "Unplug the charger, tap the phone with the connector facing down, and let it dry somewhere airy. For other brands, follow the maker’s official instructions. If it will not turn on or keeps misbehaving, take it to a reputable repairer.",
    "sources": [
      {
        "label": "Apple Support — If you see a liquid-detection alert on your iPhone (2024)",
        "url": "https://support.apple.com/en-us/102643"
      },
      {
        "label": "Apple Support — About splash, water, and dust resistance on iPhone",
        "url": "https://support.apple.com/en-us/108039"
      }
    ]
  },
  "waking-at-night-normal": {
    "belief": "Good sleepers sleep straight through, so waking at night means something is wrong",
    "truth": "Brief awakenings are a very normal part of a night’s sleep, and what matters is getting back to sleep reasonably easily.",
    "detail": "Sleep does not stay at one depth all night. The US National Heart, Lung, and Blood Institute explains that we cycle through sleep stages, with a new cycle every 80 to 100 minutes and usually four to six a night, and that you may wake briefly between cycles.\n\nAustralia’s Sleep Health Foundation likewise describes the night as a rollercoaster of lighter and deeper sleep in which brief awakenings are very normal. The key is getting back to sleep within a reasonable time.\n\nIf you often lie awake for a long time and feel it during the day, it is worth talking to a doctor.",
    "origin": "Sleeping right through until morning is a common way of describing a good night, so opening your eyes even once can feel like a failure.",
    "instead": "If you wake, leave the clock alone and rest. If lying there gets frustrating, get up, keep the lights dim, do something quiet, and go back when you feel sleepy. See a doctor if poor sleep keeps going or you are very sleepy by day.",
    "sources": [
      {
        "label": "US NHLBI — Sleep phases and stages",
        "url": "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep"
      },
      {
        "label": "Sleep Health Foundation — Understanding and helping poor sleep",
        "url": "https://www.sleephealthfoundation.org.au/sleep-topics/understanding-and-helping-poor-sleep"
      }
    ]
  },
  "protein-30g-per-meal": {
    "belief": "Your body can only absorb about 30 g of protein per meal, and the rest is wasted",
    "truth": "Protein beyond 30 g is still digested and absorbed, and in one trial a 100 g serving kept being used by the body for more than 12 hours.",
    "detail": "In 2023, researchers in the Netherlands gave 36 healthy young men 0, 25 or 100 g of milk protein after a whole-body strength session and followed them for 12 hours. The 100 g group had more food-derived amino acids in the blood and built more of them into muscle protein, for longer than 12 hours.\n\nThe idea that 20 to 30 g per meal is enough comes largely from shorter experiments using fast-digesting proteins.\n\nThe question is still being discussed. A published commentary cautioned against concluding that meal distribution no longer matters, that the volunteers were all young men, and that the “no upper limit” finding does not appear to apply to resistance-trained young women. A 2018 review suggested that people trying to build muscle spread protein fairly evenly over at least four meals.",
    "origin": "Earlier experiments found that about 20 to 25 g of good-quality protein after training brought muscle protein synthesis close to its peak. In retelling, that peak turned into the most the body can absorb.",
    "instead": "A bigger serving of meat or soy at one meal is no cause to worry about waste. Spreading protein across your meals is still a sensible habit. If you have kidney disease or another reason to limit protein, follow your doctor or dietitian.",
    "sources": [
      {
        "label": "Trommelen et al., Cell Reports Medicine 2023 — The anabolic response to protein ingestion has no upper limit",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38118410/"
      },
      {
        "label": "Witard & Mettler, IJSNEM 2024 — A commentary on that study",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38991545/"
      },
      {
        "label": "Schoenfeld & Aragon, JISSN 2018 — How much protein can the body use in a single meal for muscle-building?",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29497353/"
      }
    ]
  },
  "why-old-window-glass-thicker-bottom": {
    "belief": "Old church windows are thicker at the bottom because glass has been slowly flowing down for centuries",
    "truth": "The uneven thickness mainly comes from how the panes were made: they were never uniform to begin with.",
    "detail": "One common medieval method was 'crown glass': a lump of molten glass was blown, flattened and spun into a large disc, then cut into panes. The disc was thicker towards its edge, and glaziers usually set the heavier side at the bottom.\n\nCalculations based on measured glass viscosity show that glass should not noticeably deform even over many centuries. Roman glassware that has lasted nearly two thousand years is good supporting evidence.\n\nWhether glass counts as a solid or a liquid can be argued from different angles in physics; in the everyday sense, it is a solid.",
    "origin": "The atoms in glass are not arranged in the neat lattice of a crystal, and glass is often described as a 'supercooled liquid'. Put that next to a window that is thicker at the bottom and the story of flowing glass almost writes itself.",
    "instead": "Read the ripples and uneven thickness in an old window as fingerprints of handwork: traces of glass that was blown and spun.",
    "sources": [
      {
        "label": "UC Riverside Physics FAQ — Is glass liquid or solid?",
        "url": "https://math.ucr.edu/home/baez/physics/General/Glass/glass.html"
      }
    ]
  },
  "why-moon-phases-not-earth-shadow": {
    "belief": "The Moon waxes and wanes because Earth's shadow covers part of it",
    "truth": "Phases come from the angle at which we see the Moon's sunlit half; Earth's shadow only falls on the Moon during a lunar eclipse.",
    "detail": "The Sun always lights half of the Moon. As the Moon circles Earth, the share of that lit half we can see keeps changing: more of it looks round, less of it looks like a sliver.\n\nDuring a crescent, for instance, most of the side facing us is in night, while the far side is mostly sunlit.\n\nEarth's shadow does reach the Moon sometimes, and that is a lunar eclipse. NASA states that eclipses are the only time Earth's shadow affects our view of the Moon.",
    "origin": "During an eclipse people watch Earth's shadow creep across the Moon, and it is easy to carry that explanation over to the monthly phases. Astronomy teaching materials list it as a very common misconception.",
    "instead": "Use a ball as the Moon and a lamp as the Sun, stand in as Earth, and move the ball around you. You can watch the phases change for yourself.",
    "sources": [
      {
        "label": "NASA — Top Moon Questions: are Moon phases caused by shadows from Earth?",
        "url": "https://science.nasa.gov/moon/top-moon-questions/"
      },
      {
        "label": "Astronomical Society of the Pacific / NASA Night Sky Network — Shadows & Silhouettes manual (common misconceptions)",
        "url": "https://nightsky.jpl.nasa.gov/media/documents/resources/0ShadowsManual.pdf"
      },
      {
        "label": "NASA Goddard, Cosmic Times — eclipse lesson (common misconception and lamp-and-ball activity)",
        "url": "https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/downloads/lessons/1919/eclipse.pdf"
      }
    ]
  },
  "film-penguins-polar-bears-neighbours": {
    "belief": "Penguins and polar bears live on the same ice, just as cartoons show",
    "truth": "In the wild they never meet: polar bears live around the Arctic, while penguins live in the Southern Hemisphere, reaching north only to the equator.",
    "detail": "Polar bears live on the sea ice of the Arctic, where they mainly hunt seals. There are no penguins in the Arctic.\n\nPenguins belong to the south. Many live along the coasts of Antarctica, and others are found elsewhere in the Southern Hemisphere. The northernmost is the Galápagos penguin, living on islands at the equator; it is the only penguin found north of the line, and still very far from any polar bear.\n\nThe Arctic does have black-and-white diving birds, such as the Atlantic puffin with its bright orange beak.",
    "origin": "Cartoons, picture books and holiday decorations like to gather all the 'snow animals' in one cheerful scene. National Geographic lists penguins in the Arctic among the most common mistakes.",
    "instead": "When reading a picture book with a child, spin a globe: polar bears at the top, Antarctic penguins at the bottom. One small question becomes a geography lesson.",
    "sources": [
      {
        "label": "University of Connecticut Earth Sciences, Robert Thorson 2021 — What Are Penguins Doing Here?",
        "url": "https://earthsciences.uconn.edu/2021/07/19/what-are-penguins-doing-here/"
      },
      {
        "label": "National Geographic — Arctic and Antarctic wildlife myths explained",
        "url": "https://www.nationalgeographic.com/animals/article/arctic-antarctica-wildlife-myths-explained"
      },
      {
        "label": "Wikipedia — Galapagos penguin",
        "url": "https://en.wikipedia.org/wiki/Galapagos_penguin"
      }
    ]
  },
  "origin-baseball-doubleday": {
    "belief": "Baseball was invented in Cooperstown in 1839 by a young man named Abner Doubleday",
    "truth": "The story rests on one man's recollection decades later; baseball was already on record well before 1839.",
    "detail": "As the legend goes, young Abner Doubleday invented baseball in Cooperstown, New York, in the summer of 1839. That year he was at West Point, and he never claimed to have anything to do with the game.\n\nA local ordinance from Pittsfield, Massachusetts, found in 2004, shows that a game called baseball existed by at least 1791: it banned playing it near the meeting house.\n\nBaseball grew step by step out of older ball games, so it is hard to name a single inventor.",
    "origin": "In 1907 a commission set up by sporting goods magnate A.J. Spalding looked into the game's origins. It relied on the account of a mining engineer, Abner Graves, who had been five years old in 1839, and credited Doubleday. When the Baseball Hall of Fame was established in Cooperstown in the 1930s, the story spread further.",
    "instead": "When telling the history, say that baseball has no single inventor; it took shape as generations played it. The Hall of Fame in Cooperstown is still well worth a visit.",
    "sources": [
      {
        "label": "HISTORY.com — Who Invented Baseball?",
        "url": "https://www.history.com/articles/who-invented-baseball"
      },
      {
        "label": "Wikipedia — Doubleday myth",
        "url": "https://en.wikipedia.org/wiki/Doubleday_myth"
      }
    ]
  },
  "world-plant-tree-best-time": {
    "belief": "\"The best time to plant a tree was 20 years ago; the second best is now.\" — ancient Chinese proverb",
    "truth": "There is no solid evidence that it is Chinese; the earliest close match known is from a US newspaper in 1967, author unknown.",
    "detail": "This nudge to get started is often introduced in English as a Chinese proverb, and sometimes credited to Confucius.\n\nThe research site Quote Investigator found an early version in a Cleveland, Ohio newspaper in 1967. A city councilman said the best time to plant a tree was \"30 years ago\" and the second best is now, and disclaimed credit for the line.\n\nIts example of the \"Chinese proverb\" label dates from 1985, and its example of a \"ten years\" version credited to Confucius from 2002. Both are very late, and it found no substantive evidence for a Chinese source. The first author is still unknown.",
    "origin": "An anonymous saying circulated in newspapers and later picked up the labels Chinese proverb and Confucius.",
    "instead": "\"As the old saying goes\" works fine. The useful part is the ending: you can make a start today.",
    "sources": [
      {
        "label": "Quote Investigator (2021) — origin of the plant-a-tree saying",
        "url": "https://quoteinvestigator.com/2021/12/29/plant-tree/"
      }
    ]
  },
  "world-plato-be-kind-hard-battle": {
    "belief": "\"Be kind, for everyone you meet is fighting a hard battle.\" — Plato",
    "truth": "It traces to a Christmas message by the Scottish author Ian Maclaren, probably from late 1897 and in print by early 1898.",
    "detail": "This warm sentence is often credited to Plato, and sometimes to Philo of Alexandria.\n\nQuote Investigator followed it back through newspapers and books to Ian Maclaren, the pen name of the Scottish writer John Watson. Probably just before Christmas 1897, a British religious weekly asked well-known people for a message, and he sent one short line: \"Be pitiful, for every man is fighting a hard battle.\"\n\n\"Pitiful\" then meant compassionate. That sense became rare, and later versions say \"kind\". Watson developed the same thought in a book in 1903.",
    "origin": "Newspapers kept repeating Maclaren's message, the wording shifted, and a far more famous ancient name was later attached.",
    "instead": "Credit Ian Maclaren. When someone is short-tempered, the line is a good reason to give them a little room.",
    "sources": [
      {
        "label": "Quote Investigator (2010) — Be Kind; Everyone You Meet is Fighting a Hard Battle",
        "url": "https://quoteinvestigator.com/2010/06/29/be-kind/"
      }
    ]
  },
  "why-summer-closer-to-sun": {
    "belief": "Summer is hot because Earth is closer to the Sun then",
    "truth": "Seasons come from the tilt of Earth's axis; in July, the northern summer, Earth is near its farthest point from the Sun.",
    "detail": "Earth's orbit is slightly oval, so the distance to the Sun changes. We are closest in January, about 91.4 million miles, and farthest in July, about 94.5 million miles. The difference is small compared with the whole distance.\n\nWhat matters is that the axis is tilted. Over the year each hemisphere takes its turn leaning toward the Sun. The half leaning in gets more direct sunlight and has summer, while the other half has winter.\n\nThat is why Melbourne has summer while Beijing has winter. If distance alone set the seasons, both would be hot or cold together.",
    "origin": "Closer to a heat source usually means warmer, so the idea sounds sensible. NASA's education page notes that many people think this way.",
    "instead": "To show a child, shine a torch on a sheet of paper. Straight on, the spot is small and bright; at a slant, it spreads out and dims. Direct and slanted sunlight work the same way.",
    "sources": [
      {
        "label": "NASA Space Place — What Causes the Seasons?",
        "url": "https://spaceplace.nasa.gov/seasons/en/"
      }
    ]
  },
  "why-bats-not-blind": {
    "belief": "Bats are blind and find their way only by sonar",
    "truth": "Bats can see, and many species use ears and eyes together.",
    "detail": "Bats are not blind. The US Geological Survey says their eyes are small but very sensitive, helping them see in conditions we would call pitch black, though without the sharp, colourful vision humans have.\n\nMany bats echolocate: they call out and read the echoes to find objects and prey. Echolocation only reaches so far, and eyes are still needed beyond that range.\n\nSpecies differ. Large fruit bats have big eyes and rely heavily on sight to fly and find food.",
    "origin": "English has the saying \"blind as a bat\". The physicist Christopher Baird suggests it may come from their rapid, erratic flight, which looks like groping about.",
    "instead": "Tell children that bats have working eyes plus a way of \"seeing\" with their ears. Enjoy watching them at dusk from a distance and do not try to handle them.",
    "sources": [
      {
        "label": "US Geological Survey — Are bats blind?",
        "url": "https://www.usgs.gov/faqs/are-bats-blind"
      },
      {
        "label": "Christopher S. Baird, West Texas A&M University (2013) — Why are bats blind?",
        "url": "https://www.wtamu.edu/~cbaird/sq/2013/04/09/why-are-bats-blind/"
      }
    ]
  },
  "word-wangqi-xiangbei": {
    "belief": "The Chinese idiom 望其项背 (to see someone's neck and back) means trailing far behind",
    "truth": "It means being close enough to nearly catch up; to say someone cannot, add a negative such as 难以 (hardly).",
    "detail": "项 is the neck and 背 is the back. If you can make out the neck and back of the person ahead, they are not far away. Two Ministry of Education dictionaries in Taiwan define it as being close in level.\n\nIt usually appears as 难以望其项背 or 无人能望其项背, \"hardly anyone can get near\". The sense of a wide gap comes from the negative in front, yet some people come to think the four characters alone mean falling short.\n\nSo writing 同行都望其项背 to praise a leading company says that its rivals are all nearly level with it. A language column in the People's Daily Overseas Edition discussed a similar sentence and advised adding 难以.",
    "origin": "In daily use the idiom mostly appears in negative sentences such as \"hard even to see their back\". The whole sentence means \"far behind\", so it is easy to carry that sense over to the four characters on their own.",
    "instead": "To praise a leader, write 难以望其项背 or 望尘莫及. To say someone is closing in, write 已能望其项背.",
    "sources": [
      {
        "label": "Ministry of Education (Taiwan), Revised Mandarin Dictionary — 望其項背",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=162969"
      },
      {
        "label": "Ministry of Education (Taiwan), Concise Mandarin Dictionary — 望其項背",
        "url": "https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%9C%9B%E5%85%B6%E9%A0%85%E8%83%8C"
      },
      {
        "label": "Du Yongdao, People's Daily Overseas Edition (18 Feb 2017) — the correct use of 望其项背",
        "url": "https://paper.people.com.cn/rmrbhwb/html/2017-02/18/content_1751252.htm"
      }
    ]
  },
  "running-shoes-foot-type": {
    "belief": "Choose running shoes to match your foot type — get flat feet or high arches paired correctly and you'll get fewer injuries",
    "truth": "In the trials so far, matching shoes to foot type did not reduce injuries, and those trials were all in military recruits.",
    "detail": "A 2022 Cochrane review looked at whether running shoes can prevent lower-limb running injuries. In 3 studies with 7,203 recruits in basic training, some were given shoes based on their standing foot posture and others were not. Injury rates showed no difference, and the authors rated this evidence as moderate certainty.\n\nAll three studies were military, so recreational runners may differ.\n\nThe same review compared cushioned, minimalist, motion control, soft and hard midsole shoes. Most comparisons showed no clear reduction in injuries, but that evidence is low or very low certainty and far from settled.",
    "origin": "US military researchers noted in 2014 that before 2007, running magazines and shoe companies suggested using footprints to judge arch height and pick a shoe type. In a 2014 interview study of 95 recreational runners, \"wearing the wrong shoes\" was among the most cited outside causes of injury. In a 2020 online survey, runners also leaned slightly towards agreeing that choosing by foot type helps prevent injury, while health professionals tended to disagree.",
    "instead": "Fit and comfort are a sensible main guide, so there is no need to put up with an awkward shoe just because it matches a foot type. Give your feet time when switching styles. If you already have pain or an old injury, see a doctor or physiotherapist.",
    "sources": [
      {
        "label": "Relph et al., Cochrane Database Syst Rev 2022 — Running shoes for preventing lower limb running injuries in adults",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35993829/"
      },
      {
        "label": "Dhillon et al., BMJ Open Sport Exerc Med 2020 — Perceptions of runners and healthcare professionals on footwear and injury risk",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7328975/"
      },
      {
        "label": "Knapik et al., J Orthop Sports Phys Ther 2014 — Prescribing running shoes by foot arch height: military investigations",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25155917/"
      },
      {
        "label": "Saragiotto et al., J Orthop Sports Phys Ther 2014 — What recreational runners think causes injuries",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25155860/"
      }
    ]
  },
  "shrimp-vitamin-c-arsenic": {
    "belief": "Don't eat vitamin C-rich fruit with shrimp, because together they turn into arsenic poison",
    "truth": "The shrimp and fruit in a normal meal cannot produce enough arsenic trioxide to poison anyone.",
    "detail": "Taiwan's Food and Drug Administration explains that shrimp, crabs and shellfish do contain arsenic, but more than 90% is organic arsenic, which is nearly non-toxic and quickly excreted. The toxic kind, inorganic arsenic, is present in small amounts.\n\nIn theory, purified vitamin C under laboratory catalysis might turn pentavalent arsenic into the trivalent form. The shrimp and lemon on a plate contain very little of either, and the conditions for that reaction are absent.\n\nOn a conservative assumption, the agency estimates that reaching the lowest possible lethal dose would take about 50 kg of shrimp at once. China's joint online rumour-refuting platform puts the figure at no less than 40 kg.",
    "origin": "The rumour borrows some plausible-sounding chemistry: shrimp contain arsenic, and vitamin C can turn it into poison. It leaves out the two things that matter, the amounts and the reaction conditions. Who first said it is unclear.",
    "instead": "Pair shrimp with fruit as you like. People allergic to shrimp should still avoid it, and shrimp should be cooked through.",
    "sources": [
      {
        "label": "Taiwan Food and Drug Administration — Does vitamin C with shrimp produce arsenic trioxide? (in Chinese)",
        "url": "https://www.fda.gov.tw/tc/newsContent.aspx?cid=5049&id=13601"
      },
      {
        "label": "China Joint Internet Rumour-Refuting Platform 2022 — Do shrimp and fruit together produce arsenic? (in Chinese)",
        "url": "https://www.piyao.org.cn/2022-01/11/c_1211524977.htm"
      }
    ]
  },
  "plant-protein-combine-each-meal": {
    "belief": "Vegetarians need to pair beans and grains in the same meal, or the protein doesn't count",
    "truth": "Eating a variety of plant proteins across the day is enough; each meal does not need to be paired.",
    "detail": "Many plant foods are relatively low in one or another essential amino acid, often lysine. The pairing does not have to happen within one meal, though. Victoria's Better Health Channel says it was once thought vegetarians had to combine foods at every meal, that research has found this is not the case, and that various sources over the day should provide what is needed.\n\nA 2019 review of protein in vegetarian diets found no evidence that a single plant protein has to be topped up with another at the same meal, and judged a reasonable variety over the day appropriate. The authors add that same-meal mixing can be a practical safeguard when total protein intake is low.",
    "origin": "Australia's Better Health Channel notes that it was once thought vegetarians and vegans needed to combine plant foods at each meal to get complete proteins, and that research has since found this is not the case.",
    "instead": "Include beans, whole grains, nuts and soy foods as usual and rotate them through the day. People who eat very little, vegans, children, older people and anyone recovering from illness should watch their total protein, with a dietitian's help if needed.",
    "sources": [
      {
        "label": "Better Health Channel (Victoria) — Vegetarian and vegan eating",
        "url": "https://www.betterhealth.vic.gov.au/health/healthyliving/vegetarian-and-vegan-eating"
      },
      {
        "label": "Mariotti & Gardner, Nutrients 2019 — Dietary protein and amino acids in vegetarian diets (review)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6893534/"
      }
    ]
  },
  "film-dilophosaurus-frill-venom": {
    "belief": "Dilophosaurus flared a neck frill and spat venom, just like in Jurassic Park",
    "truth": "Neither the frill nor the venom has any support in the fossils, and an adult was far bigger than the film's animal.",
    "detail": "In the 1993 film the dinosaur stands no taller than a person, then suddenly spreads a frill, hisses and spits venom. Palaeontologists say there is no fossil evidence for either trick. In fact there is no evidence that any dinosaur could produce venom.\n\nA detailed study published in 2020 showed that an adult Dilophosaurus was about 6 metres long, had strong jaws, and was one of the largest land animals in Early Jurassic North America, well able to tackle big prey head on.\n\nThe film did get one thing right: the pair of crests on its head really are in the fossils.",
    "origin": "Early research suggested the animal had weak jaws, which may have influenced novelist Michael Crichton to make it a venom spitter in his 1990 book. The film added the frill, which appears to be borrowed from today's frill-necked lizard. The scene was so vivid that many people filed it as fact.",
    "instead": "Enjoy the scene and remember it is movie invention. To meet the real animal, look at a museum reconstruction based on the fossils: a large hunter with two crests.",
    "sources": [
      {
        "label": "Natural History Museum (London) — Debunking dinosaur myths and movie misconceptions",
        "url": "https://www.nhm.ac.uk/discover/debunking-dinosaur-myths-and-movie-misconceptions.html"
      },
      {
        "label": "National Geographic, 2020 — Jurassic Park got almost everything wrong about this iconic dinosaur",
        "url": "https://www.nationalgeographic.com/science/article/jurassic-park-got-almost-everything-wrong-about-iconic-dinosaur-dilophosaurus"
      }
    ]
  },
  "origin-diamond-from-coal": {
    "belief": "Diamonds are coal that has been squeezed under great pressure underground",
    "truth": "Most natural diamonds grow in the mantle, some 150 km or more down, and coal has almost nothing to do with them.",
    "detail": "Coal and diamond both contain carbon, and the family tie ends about there. Coal forms from plant debris laid down at the surface and is rarely buried deeper than about 3 km. The heat and pressure diamonds need are found mainly in the mantle, around 150 km down or deeper.\n\nThe ages do not fit either: most diamonds that have been dated are older than the first land plants, so the raw material for coal did not exist yet. Diamonds are thought to grow gradually as carbon-bearing fluids react with rock, and rare deep-source eruptions later carry them up.\n\nThere are other routes. An asteroid impact can make tiny diamonds in an instant, and coal at the impact site could in theory supply the carbon, but that is a very minor source.",
    "origin": "Both are carbon, so 'enough pressure turns coal into diamond' sounds sensible. Geologists note that the idea is still taught in many science classrooms, and a Scientific American article calls this picture of diamond-making 'Superman-style'.",
    "instead": "Think of a diamond as a letter from deep inside the Earth: many are hundreds of millions to billions of years old and carry clues from places we cannot reach. 'Pressure makes diamonds' still works nicely as a figure of speech.",
    "sources": [
      {
        "label": "Hobart M. King, PhD, Geology.com — How do diamonds form? They don't form from coal",
        "url": "https://geology.com/articles/diamonds-from-coal/"
      },
      {
        "label": "Scientific American guest blog — Some facets of the geology of diamonds",
        "url": "https://www.scientificamerican.com/blog/guest-blog/some-facets-of-the-geology-of-diamonds/"
      }
    ]
  },
  "origin-magellan-first-circumnavigation": {
    "belief": "Magellan was the first person to sail all the way around the world",
    "truth": "Magellan died in the Philippines in 1521, about halfway round; Elcano brought the ship home and completed the circle.",
    "detail": "In 1519 Magellan left Spain with five ships, sailed west through the strait now named after him and crossed the Pacific. In April 1521 he died in the Philippines.\n\nThe others carried on. The Basque navigator Juan Sebastián Elcano took the Victoria across the Indian Ocean and round the Cape of Good Hope, reaching Spain in September 1522 and completing the first recorded circumnavigation. More than two hundred people had set out; only a small fraction came home on that ship. In Spain it is known as the Magellan-Elcano expedition.\n\nAs for the first individual to go all the way round, there is another candidate: Enrique, a Malay man Magellan had seized in Malacca and enslaved, who served as interpreter. When Magellan died, Enrique was only a few hundred miles short of home. If he ever got back, the title may be his, but nobody knows what became of him.",
    "origin": "Magellan organised and led the fleet and the strait carries his name, so the phrase 'Magellan's voyage round the world' may well suggest he made the whole trip. Elcano is far less known outside Spain; one explanation is that the chronicle by crew member Pigafetta does not mention him, while another holds that the original did and a French translation cut it.",
    "instead": "Saying 'Magellan's expedition made the first circumnavigation' is accurate. For children, tell it as a relay: the one who opened the way did not reach the finish, and a shipmate carried it home.",
    "sources": [
      {
        "label": "HISTORY — Was Magellan the first person to circumnavigate the globe?",
        "url": "https://www.history.com/articles/was-magellan-the-first-person-to-circumnavigate-the-globe"
      },
      {
        "label": "National Geographic History Magazine, 2022 — Magellan got the credit, but this man was first to sail around the world",
        "url": "https://www.nationalgeographic.com/history/history-magazine/article/this-man-was-actually-first-to-sail-around-the-world"
      },
      {
        "label": "Ohio State University, Origins — Magellan's circumnavigation of the Earth",
        "url": "https://origins.osu.edu/index.php/milestones/magellan-circumnavigation-earth"
      }
    ]
  },
  "why-statue-of-liberty-green": {
    "belief": "The Statue of Liberty has always been that blue-green colour",
    "truth": "At its 1886 unveiling it was copper-coloured, like a penny; the green grew on the metal over the following decades.",
    "detail": "The statue's skin is copper sheet about 2.5 mm thick. When it first stood, it was a reddish-gold-brown, close to an American penny.\n\nYears of air, salt water and rain first dulled the copper to a darker brown. Around 1903 people began to notice green, and the change took some two to three decades; by about 1920 the whole statue was green. This patina sits on the surface and helps protect the metal underneath.\n\nIn 1906 there were calls to paint it back to a copper colour, and Congress even set aside money, but protests ended the plan.",
    "origin": "Everyone alive today has only seen a green statue, and so are the photos, souvenirs and cartoons, so it is easy to assume the colour was chosen by design.",
    "instead": "When you see green on an old copper roof or statue, read it as a protective coat left by time. And picture the first few years after 1886, when people sailing into the harbour saw a copper-coloured Liberty.",
    "sources": [
      {
        "label": "U.S. National Park Service — Statue of Liberty FAQ",
        "url": "https://www.nps.gov/stli/faqs.htm"
      },
      {
        "label": "HISTORY, 2025 — The Statue of Liberty wasn't always green",
        "url": "https://www.history.com/articles/statue-of-liberty-green-color-change"
      }
    ]
  },
  "why-mirror-reverses-front-to-back": {
    "belief": "A mirror swaps your left and right but leaves up and down alone",
    "truth": "A flat mirror flips front to back, along the line into the glass; the left-right feeling comes from mentally turning yourself round.",
    "detail": "Stand facing a mirror. Wave to your right and the reflection's hand moves to your right too. Raise it and the reflection raises it. Only when you reach towards the mirror does the image move the opposite way, towards you. The direction being flipped is front to back.\n\nSo why does it feel like left and right? Our bodies are roughly symmetrical, so we picture the reflection as a person who has turned round to face us. A real person facing you has their right hand on your left, and judging the reflection by that standard makes the sides seem swapped.\n\nBackwards writing works the same way: you turn the page round to face the mirror, and the flip happens when you turn it. Write on clear film and hold it up without turning it, and the mirror shows the words just as you see them.",
    "origin": "'Mirrors reverse left and right' is an everyday phrase and even appears in some textbooks. Purdue's demonstration notes point it out as a common misconception. A physics FAQ adds that whether left and right are swapped depends on how you define them.",
    "instead": "Write a few letters on a clear sheet and try it: look without turning the sheet, then turn it over. In a minute you can tell apart what the mirror did and what you did.",
    "sources": [
      {
        "label": "Purdue University Physics Demos, 7A-03 — Left-to-right reversal",
        "url": "https://www.physics.purdue.edu/demos/display_page.php?item=7A-03"
      },
      {
        "label": "Physics FAQ (hosted at UC Riverside) — Do mirrors reverse left and right?",
        "url": "https://math.ucr.edu/home/baez/physics/General/Mirrors/mirrors.html"
      }
    ]
  },
  "word-cengji-heshi": {
    "belief": "The Chinese idiom 曾几何时 (céng jǐ hé shí) means 'once upon a time, long, long ago'",
    "truth": "It means 'not long after': a sigh at how quickly things have changed.",
    "detail": "Taiwan's Ministry of Education dictionaries agree. The Revised Mandarin Dictionary defines it as 'only a short while, said with feeling'; the Concise dictionary says 'not much time had passed, with a note of regret'; the appendix entry in the idiom dictionary matches the Revised one.\n\nThe Song-dynasty writer Wang Anshi used it in a memorial essay: the official he mourned retired home, and céng jǐ hé shí, the messenger with news of his death was at the door. The sense is 'all too soon'.\n\nA list of commonly misused idioms from the journal News and Writing singles it out: people tend to read it as 'long ago' or 'after a long time'.",
    "origin": "Jǐ hé means 'how much', hé shí on its own looks like 'some time or other', and céng suggests 'once'. Reading the characters one by one easily gives 'at some point in the past'.",
    "instead": "Use it for a quick before-and-after contrast: céng jǐ hé shí this was an empty lot, and now it is lined with towers. For something truly ancient, say 'long ago' (很久以前) or 'back then' (当年).",
    "sources": [
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Chinese Dictionary: 曾幾何時",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=142096"
      },
      {
        "label": "Taiwan Ministry of Education, Concised Mandarin Chinese Dictionary: 曾幾何時",
        "url": "https://dict.concised.moe.edu.tw/dictView.jsp?ID=38236"
      },
      {
        "label": "Taiwan Ministry of Education, Dictionary of Chinese Idioms (appendix entry)",
        "url": "https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=8716"
      },
      {
        "label": "Wang Anshi, memorial essay for Vice Minister Sheng (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E7%A5%AD%E7%9B%9B%E4%BE%8D%E9%83%8E%E6%96%87"
      },
      {
        "label": "News and Writing, 150 most often misused idioms (reposted on Sohu, 2020)",
        "url": "https://www.sohu.com/a/429511187_375507"
      }
    ]
  },
  "why-polaris-not-brightest": {
    "belief": "The North Star is the brightest star in the night sky",
    "truth": "The brightest star at night is Sirius; Polaris ranks somewhere around 50th.",
    "detail": "Polaris is famous for where it sits. It lies almost exactly where Earth's spin axis points, so it stays put while the other stars circle around it. Spot it and you know which way is north.\n\nIn brightness it is modest. EarthSky lists it as the 47th brightest star, and another reference puts it at about 50th. It is still usually easy to find, even from a city.\n\nThe title of pole star also changes hands. Earth's axis wobbles like a spinning top, once in about 26,000 years. Around 14,000 years ago the celestial pole pointed toward bright Vega, and it will again in about 12,000 years.",
    "origin": "It turns up so often in navigation and storytelling that people naturally assume a star that important must also be the brightest.",
    "instead": "Don't hunt for it by brightness. Find the Big Dipper, then follow the line through the two stars at the end of its bowl about five times their spacing. In the Southern Hemisphere, use the Southern Cross to find south instead.",
    "sources": [
      {
        "label": "NASA Science: What is the North Star and how do you find it?",
        "url": "https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/"
      },
      {
        "label": "EarthSky (2026): Polaris is the present-day North Star",
        "url": "https://earthsky.org/brightest-stars/polaris-the-present-day-north-star/"
      },
      {
        "label": "The Christian Science Monitor (2013): 10 common scientific misconceptions",
        "url": "https://m.csmonitor.com/Science/2013/1031/10-common-scientific-misconceptions/The-North-Star-Polaris-is-the-brightest-in-the-sky"
      }
    ]
  },
  "why-moon-far-side-not-dark": {
    "belief": "The far side of the Moon is in permanent darkness",
    "truth": "The far side has day and night too, and gets about as much sunlight as the near side.",
    "detail": "The Moon takes as long to spin once as to orbit Earth once, so the same face is always turned toward us. The face we can't see is the far side.\n\nThe Sun is another matter. As the Moon turns and circles, every part of it takes its turn facing the Sun. When we see a new moon, the far side is the one facing the Sun, at its brightest.\n\nNASA's StarChild page puts it plainly: the side we don't see gets just as much sunlight. The truly dark half at any moment is the one facing away from the Sun, and it keeps changing. The near side does have one extra at night: light reflected from Earth.",
    "origin": "English often calls it the 'dark side'. Dark can mean remote and unknown, but it is easily heard as 'without light'. A 2011 NASA blog noted that, from Pink Floyd to a Transformers film, popular culture has imagined what lies on the side 'in perpetual darkness'.",
    "instead": "'Far side' says it exactly. Next time you see a thin crescent, you can tell a child that most of the far side is in daylight right now.",
    "sources": [
      {
        "label": "NASA StarChild: The Dark Side of the Moon",
        "url": "https://starchild.gsfc.nasa.gov/docs/StarChild/solar_system_level2/dark_side.html"
      },
      {
        "label": "BBC Sky at Night Magazine: There is no dark side of the Moon",
        "url": "https://www.skyatnightmagazine.com/space-science/dark-side-of-the-moon"
      },
      {
        "label": "PBS NewsHour (2015): Why we never see the far side of the Moon",
        "url": "https://pbs.org/newshour/science/never-see-far-side-moon"
      },
      {
        "label": "NASA Watch the Skies blog (2011): Traveling to the Dark Side",
        "url": "https://www.nasa.gov/blogs/watch-the-skies/2011/07/28/traveling-to-the-dark-side/"
      }
    ]
  },
  "origin-einstein-failed-math": {
    "belief": "Einstein failed maths as a boy",
    "truth": "He was strong at maths from the start; what did happen is that at 16 he was not admitted to the Zurich Polytechnic.",
    "detail": "In 1935 someone showed Einstein a Ripley's Believe It or Not clipping headed 'Greatest living mathematician failed in mathematics'. He laughed and said he had never failed in mathematics, and had mastered calculus before he was fifteen. TIME also notes he was top of his class in primary school.\n\nThere is a grain of truth. In 1895, aged 16, he sat the entrance exam for the Zurich Polytechnic early and was not admitted. According to Australia's SBS, he did fine in maths but had not had much French, the language of the exam; accounts differ on exactly which subjects he failed.\n\nHe then finished school at the cantonal school in Aarau and entered the Polytechnic in 1896.",
    "origin": "'Even geniuses fail' is a comforting story. By 1935 it was already in Ripley's column.",
    "instead": "To encourage a child, tell the true version: he did miss out on one entrance exam, finished school and got in. An uneven report or a failed attempt is not the end.",
    "sources": [
      {
        "label": "TIME: Did Einstein flunk math?",
        "url": "https://content.time.com/time/specials/packages/article/0,28804,1936731_1936743_1936758,00.html"
      },
      {
        "label": "American Institute of Physics, Einstein exhibit: Formative Years II",
        "url": "https://history.aip.org/exhibits/einstein/early2.htm"
      },
      {
        "label": "SBS News (2016, from The Washington Post): Was Albert Einstein really a bad student who failed math?",
        "url": "https://www.sbs.com.au/news/article/was-albert-einstein-really-a-bad-student-who-failed-math/152sh8433"
      }
    ]
  },
  "darker-sunglasses-more-uv": {
    "belief": "The darker the sunglasses, the better they block UV",
    "truth": "Tint controls how bright things look; UV protection comes from the lens material, so check the label.",
    "detail": "Australia's radiation protection agency, ARPANSA, puts it plainly: UV protection comes from the UV-absorbing properties of the lens material, not from its colour or tint, and dark sunglasses are not necessarily more protective than lightly tinted ones. A darker lens cuts more visible light and glare.\n\nThe American Academy of Ophthalmology likewise says colour and darkness tell you nothing about UV blocking, and advises choosing lenses labelled as blocking 100% of UV. Some labels say 'UV400' or absorption up to 400 nm, which means the same. Polarisation mainly cuts reflected glare and is a separate feature.",
    "origin": "Put on a dark pair and everything dims at once, so it feels as if more is being kept out. UV light is invisible, so your eyes cannot judge it.",
    "instead": "Read the label first: blocks 99–100% of UV, UV400, or meets your local sunglasses standard. Larger, wraparound frames let less light in from the sides. Choose the tint for comfort and for what you are doing.",
    "sources": [
      {
        "label": "ARPANSA — sun protection using sunglasses",
        "url": "https://www.arpansa.gov.au/understanding-radiation/radiation-sources/more-radiation-sources/sun-protection-sunglasses"
      },
      {
        "label": "American Academy of Ophthalmology — recommended types of sunglasses",
        "url": "https://aao.org/eye-health/glasses-contacts/sunglasses-recommended-types"
      }
    ]
  },
  "smoking-by-window-protects-family": {
    "belief": "Smoking by the window, or with a fan running, keeps it away from the family",
    "truth": "Open windows and ventilation do not get rid of second-hand smoke; to protect the family, keep smoking outdoors.",
    "detail": "The World Health Organization's European smoke-free homes fact sheet lists this as a myth: smoking near or leaning out of an open window does not protect your family, and ventilation, air conditioning or open windows do not remove second-hand smoke and may even spread it. The same sheet says there is no safe level of exposure, and that children and pregnant women are especially affected.\n\nThe Vermont Department of Health agrees: smoking in another room, opening a window, or using a fan or air filter does not get rid of it. Smoke travels under doors, through windows and heating or cooling systems. Fresh air may thin the smell while people indoors are still breathing it.",
    "origin": "The smell really does fade with the window open, and watching smoke drift out makes it look as if it has all gone. Many smokers move to the window out of real care for their family.",
    "instead": "Agree on no smoking inside the home or the car. Go outdoors, well away from doors and windows. If you want to quit, a doctor or a local quitline can help. The care that sends someone to the window only needs to go one step further.",
    "sources": [
      {
        "label": "WHO Regional Office for Europe — smoke-free homes fact sheet (myths and facts)",
        "url": "https://www.who.int/docs/librariesprovider2/default-document-library/smokefree-homes-fs-general-public.pdf"
      },
      {
        "label": "Vermont Department of Health — secondhand smoke",
        "url": "https://www.healthvermont.gov/wellness/tobacco/secondhand-smoke"
      }
    ]
  },
  "baby-walker-walk-sooner": {
    "belief": "A baby walker helps a baby learn to walk sooner",
    "truth": "Research shows no sign that walkers bring walking on earlier, while the risk of falling down stairs is very real.",
    "detail": "The American Academy of Pediatrics tells parents that walkers have no benefits: many think they help children learn to walk, yet they can actually delay it. A small systematic review from 2002 found two randomised trials and two cohort studies. The trials showed no significant difference in when walking began; the cohort studies found walker users started later, and pooling all four suggested a delay of about 11 to 26 days. The studies were weak and the meaning of such a delay is unclear, but none supports earlier walking.\n\nSafety matters more. Wheels let a child who cannot yet walk move very fast and tumble down stairs, which can cause broken bones and serious head injuries. The Academy has called for a ban on wheeled walkers, and Canada already bans them.",
    "origin": "The name says it helps with walking, and a baby pushing off with both feet and zooming around looks exactly like practice. It also gives adults a chance to free their hands.",
    "instead": "Give your baby plenty of time on a clean, safe floor to lie on their tummy, crawl and pull up to stand. When you need free hands, use a stationary activity centre without wheels or a playpen. Put away any wheeled walker. If you are worried about development, ask at a child health check.",
    "sources": [
      {
        "label": "American Academy of Pediatrics, HealthyChildren.org — baby walkers: a dangerous choice (updated 2022)",
        "url": "https://www.healthychildren.org/English/safety-prevention/at-home/Pages/Baby-Walkers-a-Dangerous-Choice.aspx"
      },
      {
        "label": "Burrows & Griffiths, Br J Community Nurs 2002 — do baby walkers delay onset of walking? (mini-review)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12447120/"
      }
    ]
  },
  "film-silencer": {
    "belief": "Put a silencer on a gun and all you hear is a soft 'pfft' — nobody nearby can hear a thing",
    "truth": "A suppressor makes a gunshot quieter, not quiet; the shooter's ears are still in a range that can damage hearing.",
    "detail": "A measurement study in the International Journal of Audiology (Campbell et al., 2018) tested guns with and without suppressors. At the shooter's ear, noise dropped by roughly 17–24 dB; one metre behind the shooter it dropped by about 20–28 dB; overall sound power fell by 2–23 dB. Those are real reductions, but a long way from 'inaudible'.\n\nThe study also found that low-velocity (subsonic) ammunition gave the biggest reduction, because there is no sharp supersonic crack from the bullet. The authors' conclusion is restrained: even with suppressors, cumulative exposure can still pose a significant hearing risk, and shooters should always wear hearing protection.",
    "origin": "Films often use a soft sound effect to signal 'silent', and after enough viewings that effect starts to feel like how things really sound. That is a reasonable inference only; we did not trace it to any one film.",
    "instead": "Treat the movie 'pfft' as sound design. In reality a suppressor is a noise-reduction device, not a silencing device, and hearing protection is still needed whenever firearms are used.",
    "sources": [
      {
        "label": "Campbell AR et al., International Journal of Audiology 2018;57(Suppl 1):S28–S41 — Reduction of gunshot noise and auditory risk with firearm suppressors and low-velocity ammunition",
        "url": "https://stacks.cdc.gov/view/cdc/211059"
      }
    ]
  },
  "film-cpr-always-works": {
    "belief": "On TV, a few chest compressions bring the person back — CPR saves most people",
    "truth": "Screen CPR works far better than real CPR: out-of-hospital cardiac arrest survival to discharge in the US has hovered around one in ten.",
    "detail": "In 1996 Diem and colleagues counted CPR in 97 episodes of ER, Chicago Hope and Rescue 911 in the New England Journal of Medicine: 60 CPR events, 75% of patients survived the immediate arrest and about 67% appeared to survive to discharge. The authors concluded this was significantly higher than the most optimistic survival rates in the medical literature and could give viewers an unrealistic impression.\n\nReal numbers: 2024 CARES registry data, as cited alongside the American Heart Association's 2025 statistics update, put median adult survival to hospital discharge after out-of-hospital arrest at about 10.4%, essentially unchanged for 30 years. Bystander CPR was given in about 41.7% of cases, and survival was about 13.0% with it versus 7.6% without. CPR is not magic, but it is one of the few things that can buy someone a better chance before an ambulance arrives.",
    "origin": "Medical dramas need tight, hopeful plots, so successful resuscitations are filmed far more often than failed ones. On screen the patients are also mostly young people with trauma, unlike real arrests, which mostly involve older people with heart disease. Both push expectations up.",
    "instead": "Lower real-world odds are a reason to act, not to hold back. If someone collapses, does not respond and is not breathing normally, call emergency services first (China 120 / Australia 000 / US 911), follow the dispatcher's instructions, and get an AED if one is available. This is also the CDC's sequence.",
    "sources": [
      {
        "label": "Diem SJ, Lantos JD, Tulsky JA, NEJM 1996 — Cardiopulmonary resuscitation on television: miracles and misinformation"
      },
      {
        "label": "Sudden Cardiac Arrest Foundation — latest statistics (citing AHA 2025 Heart and Stroke Statistics and the 2024 CARES annual report)",
        "url": "https://sca-aware.org/about-sudden-cardiac-arrest/latest-statistics"
      },
      {
        "label": "CDC — out-of-hospital cardiac arrest and what to do",
        "url": "https://www.cdc.gov/heart-disease/about/cardiac-arrest.html"
      }
    ]
  },
  "film-quicksand": {
    "belief": "Quicksand swallows people whole, and the more you struggle the deeper you sink",
    "truth": "Experiments show a person cannot be completely sucked under; at most you sink about halfway. The hard part is getting out, not being swallowed.",
    "detail": "In 2005 Khaldoun and colleagues studied the rheology of quicksand in Nature. Nature's news report says quicksand is denser than a human body: aluminium beads of human density never sank more than halfway, so the probability of a person being completely sucked in is 'nil'.\n\nThe real problem is escape. The report says the force needed to pull a foot out is comparable to lifting a medium-sized car, but if you wait long enough the grains settle and buoyancy floats you back toward the surface.",
    "origin": "Adventure films like quicksand because it is a slow-acting trap: it gives the hero time for dialogue and the rescuers time to arrive. Decades of that imagery turned it into 'common knowledge'.",
    "instead": "Think of quicksand as a mire that is very hard to pull a leg out of, not a monster that eats people. For how to get free in practice, follow local rescue-agency guidance; we are not offering personal safety instructions here.",
    "sources": [
      {
        "label": "Nature News, 28 Sep 2005 — report on Khaldoun et al.'s quicksand study (Nature 2005, 'Liquefaction of quicksand under stress')",
        "url": "https://www.nature.com/news/2005/050926/full/news050926-9.html"
      }
    ]
  },
  "film-coma-wakeup": {
    "belief": "In films a person who has been in a coma for years wakes up neatly groomed, with no wasting, and quickly recovers fully",
    "truth": "Neurologists reviewed 30 films with prolonged comas and found only 2 portrayed it reasonably accurately.",
    "detail": "Mayo Clinic neurologist Eelco Wijdicks and Coen Wijdicks reviewed 30 films in the 9 May 2006 issue of Neurology. Common distortions: people waking after years with no physical or cognitive problems; 'Sleeping Beauty' patients with no feeding tubes, no muscle loss and perfect grooming; and eyes closed in all but one film, whereas people in prolonged comas often have their eyes open or able to open.\n\nThey also showed clips to 72 people without medical training: more than a third of the time viewers could not spot important inaccuracies, 31% thought a comatose person could tap out Morse code, and 39% said such scenes would influence decisions about their own family members. That influence is what worried the authors.",
    "origin": "'Miraculous awakening after a long sleep' is a ready-made, heart-warming, dramatic plot that is easy to write. Real recovery is long, uncertain and not very cinematic, so it is rarely filmed.",
    "instead": "If a relative is actually in a coma, ask the treating doctors and care team about their specific situation and outlook rather than using film plots as a guide.",
    "sources": [
      {
        "label": "American Academy of Neurology press release — Wijdicks E, Wijdicks C, Neurology 9 May 2006: portrayal of coma in films",
        "url": "https://www.aan.com/pressroom/home/pressrelease/391"
      },
      {
        "label": "HealthDay — coverage of the study",
        "url": "https://www.healthday.com/health-news/neurology/it-s-not-a-real-coma-it-just-looks-like-one-532556.html"
      }
    ]
  },
  "film-amnesia-second-blow": {
    "belief": "A second knock on the head cures amnesia, and amnesiacs otherwise get on fine with life",
    "truth": "A neuropsychologist's review of film amnesia found it bears little relation to reality, and a 'second blow cure' makes no neurological sense.",
    "detail": "Sallie Baxendale of the National Hospital for Neurology and Neurosurgery in London analysed amnesia in films in the BMJ in 2004. According to coverage of the paper, film amnesiacs typically function on a 'clean slate' with few everyday problems, whereas real patients have significant difficulty taking in new information, making many everyday tasks extremely hard.\n\nOther common errors: amnesia changing someone's personality (for example bad characters turning good), when in reality personality and identity are usually unaffected; and a second serious head injury reversing the first, which the author calls one of the most neurologically bizarre features of film amnesia. Hypnosis or seeing familiar things curing amnesia is also rarely effective in reality.",
    "origin": "Amnesia is a handy dramatic device: it gives a hero a fresh start, suspense and an identity mystery. Writers need not respect neuroscience, and audiences rarely get to compare with real cases.",
    "instead": "Enjoy amnesia as a plot device. If someone you know has real memory problems, or is confused after a head injury, have a doctor assess them rather than relying on 'another knock' or similar ideas.",
    "sources": [
      {
        "label": "Baxendale S, BMJ 2004;329(7480):1480–1483 — Memories aren't made of this: amnesia at the movies"
      },
      {
        "label": "ScienceDaily, Dec 2004 — coverage of Baxendale's paper",
        "url": "https://www.sciencedaily.com/releases/2004/12/041219161255.htm"
      }
    ]
  },
  "film-vacuum-explode": {
    "belief": "A person exposed to the vacuum of space explodes or instantly freezes solid",
    "truth": "The body does not explode or flash-freeze; the real danger is lack of oxygen, with unconsciousness in roughly 15 seconds.",
    "detail": "A Harvard Science in the News article says space has no 'temperature' of its own and, with radiation the only way to shed heat in a vacuum, you would not freeze instantly. The real hazards are expanding air damaging the lungs, body fluids forming gas bubbles at low pressure (ebullism), and hypoxia: deoxygenated blood reaches the brain in about 15 seconds, causing unconsciousness.\n\nAn aerospace explainer summarises 1950s–60s NASA and US Air Force animal experiments and incidents such as a 1965 NASA pressure-suit leak: a person stays conscious for roughly 10–15 seconds, may survive about 90 seconds with relatively minor, reversible effects if recompressed in time, and death becomes unavoidable after roughly two to four minutes.",
    "origin": "Science fiction wants a striking image, and 'bursting' and 'flash freezing' are the most vivid. 'Vacuum' also sounds like an extreme force, so it is easy to imagine the body being torn apart.",
    "instead": "Treat such scenes as visual effects. Real spacesuits and cabin-pressure design address oxygen and pressure change, not 'explosion'.",
    "sources": [
      {
        "label": "Harvard Science in the News — The human body in space: Distinguishing fact from fiction (2013)",
        "url": "https://sites.harvard.edu/sitn/flash/2013/space-human-body"
      },
      {
        "label": "Aerospaceweb.org — Human Exposure to the Vacuum of Space",
        "url": "https://aerospaceweb.org/question/atmosphere/q0291.shtml"
      }
    ]
  },
  "film-concussion-knockout": {
    "belief": "In movies a blow to the head either knocks you out or does nothing; if you did not pass out, your brain is fine",
    "truth": "Most sport-related concussions occur without loss of consciousness, and passing out is not a reliable measure of how serious the injury is.",
    "detail": "The consensus statement from the 4th International Conference on Concussion in Sport (Zurich, 2012; McCrory et al., 2013) notes that most sports-related concussions occur without loss of consciousness and that loss of consciousness is not a reliable predictor of severity. It also notes that 80% to 90% of concussions resolve within 7–10 days.\n\nThe CDC's HEADS UP page lists loss of consciousness with increasing drowsiness, inability to wake up, or inability to stay awake as a danger sign needing emergency care. In other words, whether someone blacked out is not the only thing to look at, and danger signs call for immediate help.",
    "origin": "Film's 'one blow and down' is tidy: passed out means hurt, awake means fine. That binary saves screen time and is easily taken for medical fact.",
    "instead": "After a blow to the head, if the person is confused, getting increasingly sleepy or cannot be woken, or shows other danger signs listed by the CDC, call emergency services at once (China 120 / Australia 000 / US 911). Otherwise have a health professional assess them rather than relying on whether they blacked out.",
    "sources": [
      {
        "label": "McCrory P et al., Journal of Athletic Training 2013 — Consensus Statement on Concussion in Sport: the 4th International Conference, Zurich, 2012",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3715021/"
      },
      {
        "label": "CDC HEADS UP — concussion signs, symptoms and danger signs",
        "url": "https://www.cdc.gov/heads-up/signs-symptoms/index.html"
      }
    ]
  },
  "film-csi-effect": {
    "belief": "Jurors who watch crime dramas expect high-tech evidence in every case and acquit without it (the 'CSI effect')",
    "truth": "A study supported by the US Department of Justice's research arm found little evidence for a CSI effect.",
    "detail": "In 2008, Judge Donald Shelton and two criminology professors, with National Institute of Justice support, surveyed 1,027 randomly summoned prospective jurors in Ann Arbor, Michigan. Yes, 46% expected some scientific evidence in every criminal case, with especially high expectations for DNA in rape cases (73%).\n\nBut they found scant evidence that heavy CSI viewers were more likely to acquit without such evidence: only 4 of 13 scenarios showed any difference between viewers and non-viewers, and results were inconsistent. Higher expectations did not turn into a demand for scientific evidence as a prerequisite for conviction; jurors would convict on eyewitness testimony alone in most scenarios. The authors suggest a broader 'tech effect' from 30 years of technological change rather than a TV-show effect.",
    "origin": "In the early 2000s, media and prosecutors popularised the claim that 'the CSI effect makes the prosecution's job harder'; it was only later that anyone tested it empirically. The claim became a widely told story with little checking behind it.",
    "instead": "A fair statement: TV may raise expectations of scientific evidence, but there is no reliable evidence that it makes jurors let guilty people go. Keep 'expectations' and 'verdicts' separate.",
    "sources": [
      {
        "label": "National Institute of Justice, 2008 — 'The CSI effect': does it really exist? (Shelton, Barak, Kim)",
        "url": "https://nij.ojp.gov/topics/articles/csi-effect-does-it-really-exist"
      }
    ]
  },
  "film-bullet-knockback": {
    "belief": "A person who is shot is thrown backwards by the bullet's impact, crashing through windows or doors",
    "truth": "By conservation of momentum, a bullet can impart only centimetres to a few decimetres per second to a body, nowhere near enough to knock someone over.",
    "detail": "In 1996 Karger (Institute of Legal Medicine, Münster) and Kneubuehl (Defence Procurement Agency's ammunition test centre, Thun) worked through the physics in the International Journal of Legal Medicine. Transferring the bullet's momentum to an 80 kg target in the worst case (bullet stays in the body) gives a backward velocity of only 0.01–0.18 m/s, versus 1–2 m/s for an ordinary walking pace. Their table runs from .22 rimfire to a .375 magnum rifle and a 12-gauge shotgun, all within that range.\n\nThey add a simple argument: a gun's recoil momentum is at least that of the bullet, so if a bullet could throw the target backwards the shooter would be thrown backwards too. For empirical evidence they point to hunters' experience and a video documentary of a person in body armour hit twice by a rifle bullet without noticeable movement. When people do fall, the cause is normally the wound or a psychological reaction, not momentum.",
    "origin": "Film needs a punchy visual for a 'hit', and a body flung backwards reads more dramatically than one that simply drops. The authors also note that the belief persists partly because some expert witnesses repeat it, which in one case risked a miscarriage of justice.",
    "instead": "Treat the 'flung backwards' shot as a special effect. If you are writing or explaining, the more realistic picture is that a person falls because of injury or shock, not because they were pushed.",
    "sources": [
      {
        "label": "Karger B, Kneubuehl BP, Int J Legal Med 1996;109:147–149 — On the physics of momentum in ballistics: can the human body be displaced or knocked down by a small arms projectile? (web copy of the full paper)",
        "url": "https://www.jfk-assassination.net/pdf/fisicamomento.pdf"
      }
    ]
  },
  "film-flatline-shock": {
    "belief": "When the heart monitor goes to a flat line, a defibrillator shock restarts the heart",
    "truth": "In resuscitation guidelines a flat line (asystole) is a 'non-shockable' rhythm; defibrillators are not used to 'restart' it.",
    "detail": "The Resuscitation Council UK's 2025 adult advanced life support algorithm splits cardiac arrest rhythms into shockable (VF / pulseless VT) and non-shockable (PEA / asystole). For the latter the pathway is adrenaline, then immediately resume 2 minutes of CPR, not a shock.\n\nThe influence of TV is measurable: Alismail and colleagues (Advances in Medical Education and Practice, 2018) surveyed 170 non-medical college students and found that the more medical shows people watched, the more likely they were to choose a shock for asystole; more than half thought it needed defibrillation. It is a small, student-only study.\n\nOne emergency-medicine commentary adds a caveat: what looks like a flat line on a monitor can sometimes be a lead problem, low amplitude or very fine ventricular fibrillation, so real teams check leads and rhythm. That is a clinical judgement issue and does not change the guideline position that true asystole is not shocked.",
    "origin": "'Flat line, charge, clear, zap, heartbeat returns' is the classic emergency-room shot: clear image, strong rhythm, a physical action. The real process of continuous CPR, drugs and looking for reversible causes looks far duller.",
    "instead": "Take such scenes as dramatisation. In real life, if someone collapses, does not respond and is not breathing normally, call emergency services first (China 120 / Australia 000 / US 911) and, if an AED is available, follow its voice prompts; the machine decides whether a shock is appropriate.",
    "sources": [
      {
        "label": "Resuscitation Council UK, Guidelines 2025 — Adult advanced life support algorithm",
        "url": "https://www.resus.org.uk/sites/default/files/2025-10/Adult%20ALS%20algorithm%202025.pdf"
      },
      {
        "label": "Alismail A, Meyer NC, Almutairi W, Daher NS, Advances in Medical Education and Practice 2018 — CPR in medical TV shows: non-health care student perspective",
        "url": "https://www.dovepress.com/cpr-in-medical-tv-shows-non-health-care-student-perspective-peer-reviewed-fulltext-article-AMEP"
      },
      {
        "label": "resus.com.au — Should cardiac arrest patients in asystole be shocked? (clinical discussion of apparent flat lines)",
        "url": "https://resus.com.au/shock-patients-asystole/"
      }
    ]
  },
  "film-space-sound": {
    "belief": "In space, exploding ships and laser cannons make deafening noises",
    "truth": "Sound needs a medium to travel through, and most of space is essentially a vacuum, so an explosion there would be silent.",
    "detail": "Sound is a pressure wave carried by a medium such as air. A NASA science page explains that the popular idea that there is no sound in space comes from the fact that most of space is essentially a vacuum, which gives sound waves nothing to propagate through.\n\nElectromagnetic waves (light, radio) need no medium, so we can see an explosion's light and receive radio, but that is not the same as hearing it. NASA's data sonification projects translate astronomical data into audible sound; that is scientists' translation, not sound that space itself makes.",
    "origin": "An explosion with sound hits harder and is easier for sound designers to make immersive. A few deliberately quiet science-fiction films are the exception.",
    "instead": "Take space-battle sound as an artistic choice. If you want to 'hear' space, listen to NASA's data sonifications, which turn data into sound.",
    "sources": [
      {
        "label": "Smithsonian National Air and Space Museum — How Things Fly: how does sound travel in space?",
        "url": "https://howthingsfly.si.edu/ask-an-explainer/how-does-sound-travel-space"
      },
      {
        "label": "NASA Science — Data Sonifications: Black Holes",
        "url": "https://science.nasa.gov/learners/highlights/data-sonifications"
      }
    ]
  },
  "film-water-breaking": {
    "belief": "In films, a pregnant woman's 'water breaks' as a big gush at the start of labour and she must rush to hospital",
    "truth": "Water breaking before labour starts at term happens in only about 8% of pregnancies, and the NHS describes it as either a slow trickle or a sudden gush.",
    "detail": "ACOG Practice Bulletin No. 217 says prelabor rupture of membranes at term occurs in approximately 8% of pregnancies, and preterm prelabor rupture complicates about 2–3% of pregnancies in the US. So the film idea that waters breaking is the first sign of birth reflects only a minority of cases.\n\nThe NHS describes it as 'a slow trickle or a sudden gush of water you cannot control', and says waters can break before labour starts or during labour. Its advice is to call your midwife or maternity unit urgently if your waters break; if labour does not start within 24 hours, induction may be offered because of a small increased risk of infection.",
    "origin": "Breaking waters is a visual, instantly readable signal that 'the baby is coming', especially handy in comedies, so it was repeated until it became the default opening.",
    "instead": "Enjoy it as drama. In real life, if you suspect your waters have broken, whether gush or trickle, follow your local maternity service's guidance and contact your midwife or maternity unit promptly (the NHS says urgently), and call emergency services if needed (China 120 / Australia 000 / US 911).",
    "sources": [
      {
        "label": "ACOG Practice Bulletin No. 217 — Prelabor Rupture of Membranes, Obstet Gynecol 2020 (summary page quoting about 8% at term, 2–3% preterm)",
        "url": "https://opqic.org/?p=11100"
      },
      {
        "label": "NHS — Signs of labour",
        "url": "https://www.nhs.uk/pregnancy/labour-and-birth/signs-of-labour/"
      }
    ]
  },
  "film-truth-serum": {
    "belief": "Inject a spy or suspect with a 'truth serum' and he will honestly tell you everything",
    "truth": "No drug reliably makes people tell the truth; what people say under sedating drugs can be a mix of fact and fantasy.",
    "detail": "The CIA's declassified article 'Truth' Drugs in Interrogation (Bimmerle) says 'truth serum' is a misnomer twice over: the drugs are not sera, and they do not necessarily bring forth probative truth. It recounts early-20th-century scopolamine experiments: in 1922 an obstetrician interviewed two suspects under the drug, both denied the charges and were later found not guilty, yet the idea of a 'truth drug' took off.\n\nA Discover Magazine article sums up that nearly a century of scientific literature has not confirmed that any chemical compound can without doubt coax out the truth: subjects may recall facts, imagination or suggestion, often indistinguishably.",
    "origin": "Spy and thriller plots need a shortcut to 'make him talk', and from the 1920s press coverage of 'truth serum' gave that shortcut a scientific look.",
    "instead": "Treat truth serum as a movie prop. In real interviews and investigations, reliability comes from checking against evidence, not from a drug.",
    "sources": [
      {
        "label": "Bimmerle G, CIA Studies in Intelligence — 'Truth' Drugs in Interrogation (CIA Historical Review Program release)",
        "url": "https://cia.gov/resources/csi/static/Truth-Drugs-in-Interrogation.pdf"
      },
      {
        "label": "Discover Magazine — The Truth About Truth Serum",
        "url": "https://www.discovermagazine.com/the-truth-about-truth-serum-42882"
      }
    ]
  },
  "film-cyanide-almond-smell": {
    "belief": "In the movies the detective smells bitter almonds and knows it is cyanide — because everyone can smell it",
    "truth": "Not everyone can smell it: a large share of people cannot detect hydrogen cyanide, so its odor is not a reliable warning.",
    "detail": "The NIOSH emergency response card says hydrogen cyanide gas does have a distinctive bitter-almond odor (some people describe a musty 'old sneakers' smell), but that a large proportion of people cannot detect it, so the odor does not give adequate warning of hazardous concentrations.\n\nThe same card gives the time course: after inhalation, symptoms begin within seconds to minutes and death may occur within minutes; after skin exposure, symptoms may be immediate or delayed by 30 to 60 minutes. Early signs are lightheadedness, rapid breathing, nausea and confusion — not a single instant collapse.",
    "origin": "'Bitter almonds means cyanide' recurs so often in detective fiction and film that it became a ready-made clue. This is a reasonable inference only; we did not trace it to one earliest source.",
    "instead": "Treat the almond smell as a literary symbol, not a detection method. If you suspect toxic gas or a chemical leak, do not rely on smell: leave at once for fresh air and call emergency services (China 120 / Australia 000 / US 911).",
    "sources": [
      {
        "label": "NIOSH — Emergency Response Card: Hydrogen Cyanide (AC)",
        "url": "https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750038.html"
      }
    ]
  },
  "film-polygraph-lie-detector": {
    "belief": "Hook someone up to a lie detector and, if they lie, the machine will accurately expose it",
    "truth": "A polygraph measures arousal, not lies: it beats guessing but is far from perfect, and it can be deliberately gamed.",
    "detail": "The US National Academies' 2003 report The Polygraph and Lie Detection reviewed the research and reached a restrained conclusion: for specific-incident investigations, polygraph tests can discriminate lying from truth-telling 'at rates well above chance, though well below perfection' in the populations studied.\n\nThe report also notes that all the physiological indicators a polygraph measures can be altered by conscious cognitive or physical effort, so a deceptive person may appear non-deceptive. For employee security screening, accuracy was judged insufficient to justify reliance: because real violators are rare, even a fairly accurate test falsely flags many loyal employees or misses real threats — in the report's words, 'an unacceptable choice'.",
    "origin": "Films often turn an instrument that records heart rate, breathing and skin conductance into a machine that 'goes off when you are guilty', which makes plots tidy. That is an inference; we did not trace it to one film.",
    "instead": "Treat a polygraph result as an error-prone lead, not as proof itself; real investigations and screening rely on other verifiable facts.",
    "sources": [
      {
        "label": "National Research Council, 2003 — The Polygraph and Lie Detection (read online)",
        "url": "https://www.nationalacademies.org/read/10420/chapter/2"
      }
    ]
  },
  "film-cold-water-minutes": {
    "belief": "Fall into freezing water and within a few minutes you freeze solid and die",
    "truth": "In icy water the first killers are cold shock in the opening minutes and then loss of use of your limbs — not freezing to death within minutes; hypothermic unconsciousness usually takes 30 minutes to an hour.",
    "detail": "The Canadian Safe Boating Council describes the '1-10-1' rule from Manitoba's Gordon Giesbrecht: in the first minute comes cold shock — a sudden gasp, then hyperventilation that can reach 600–1000% of normal breathing; the priority is keeping your airway clear and your breathing under control. Over roughly 10 minutes you lose effective use of fingers, arms and legs, swimming fails, and without a lifejacket drowning becomes likely; and even in ice water it takes about an hour before hypothermia causes unconsciousness.\n\nA 2020 narrative review of cold-water swimming (Knechtle et al., IJERPH) splits immersion into three stages too: cold shock in roughly the first three minutes (skin cooling, hyperventilation, fast heart rate, gasp reflex); neuromuscular cooling after three minutes; and hypothermia after about 30 minutes. It says unadapted people can die from the initial cold shock, from progressive loss of swimming efficiency, or from hypothermia, and that durations vary considerably with water temperature and other factors. The real timetable is earlier and more nuanced than movie 'freezing'.",
    "origin": "Films often compress death in icy water into a few minutes of slowly freezing and sinking, which works dramatically. That is an inference; we did not trace it to one film.",
    "instead": "This is a general population-level pattern, not personal medical advice. The practical point: the danger is in the first minutes, so wear a lifejacket near cold water; if someone falls into icy water, shout for help and call emergency services (China 120 / Australia 000 / US 911) rather than going in yourself.",
    "sources": [
      {
        "label": "Canadian Safe Boating Council — 1-10-1 Principle",
        "url": "https://csbc.ca/1-10-1-principle/"
      },
      {
        "label": "Knechtle B et al., Int J Environ Res Public Health 2020 — Cold Water Swimming: Benefits and Risks, A Narrative Review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7730683/"
      }
    ]
  },
  "film-fingerprint-zero-error": {
    "belief": "In the movies a fingerprint match is ironclad — 100% accurate, never wrong",
    "truth": "Fingerprint comparison is a valuable lead, but the US National Academies found 'zero error rate' claims scientifically implausible, and the standard ACE-V procedure is not a validated method.",
    "detail": "In the fingerprint (friction ridge) section's 'Summary Assessment', the National Academies committee's 2009 report Strengthening Forensic Science in the United States: A Path Forward says the technique has historically helped to identify the guilty and exclude the innocent; because ridges contain so much detail it seems plausible that a careful comparison can tell whether two impressions share a source; but information on accuracy and reliability is limited, and claims of zero error rates are not scientifically plausible.\n\nIt adds that ACE-V (analysis, comparison, evaluation, verification) is only a broadly stated framework, not specific enough to qualify as a validated method: it does not guard against bias, is too broad to ensure repeatability and transparency, and does not guarantee that two analysts will reach the same result — so following its steps does not by itself mean the work is scientific or reliable. The report accepts there is some scientific support for fingerprints being unique and persistent, but stresses this does not mean anyone can reliably tell whether two impressions came from the same finger, since impressions from one finger vary with pressure. Note that the report dates from 2009 and research has continued since; this entry reflects only that report's conclusions.",
    "origin": "The report recalls that US courts long treated fingerprinting as the premier identification science without citing studies of its reliability; when DNA first appeared it was even called 'DNA fingerprinting' to suggest it was as reliable. Only in validating DNA evidence did it become apparent that assumptions about fingerprints had never had the same scientific scrutiny. It also notes that the 2004 Mayfield case refuelled the debate.",
    "instead": "Read 'fingerprint match' as 'a trained expert judges the two impressions may share a source', not as mathematical proof; in real cases fingerprints are best supported by independent evidence.",
    "sources": [
      {
        "label": "National Research Council, 2009 — Strengthening Forensic Science in the United States: A Path Forward (Chapter 5, friction ridge analysis and its 'Summary Assessment'; PDF hosted by the US DOJ/NIJ)",
        "url": "https://www.ojp.gov/pdffiles1/nij/grants/228091.pdf"
      }
    ]
  },
  "film-electric-shock-thrown-back": {
    "belief": "In the movies a person who touches live electricity is blasted backwards — so you can always pull free",
    "truth": "The commoner and more dangerous outcome is muscles locking so you cannot let go; being thrown clear is only one possibility, and the fall itself can be deadly.",
    "detail": "The OSHA construction eTool page on electrical incidents (cited here as an archived copy hosted by UAH) tabulates current against effect: about 5 mA, slight shock, the average person can let go; 6–16 mA, painful shock with beginning loss of muscular control — the 'freezing current' or 'let-go' range; 17–99 mA, extreme pain, respiratory arrest and severe muscle contraction, the person cannot let go and death is possible; 100–2000 mA, ventricular fibrillation.\n\nThe same page covers being thrown: if the extensor muscles are excited, the person may be thrown away from the circuit, often causing a fall from elevation that can kill even when the shock does not. But when muscle contraction prevents the victim freeing themselves, even relatively low voltages can be extremely dangerous because injury grows with time in the circuit — 'low voltage does not imply low hazard'. Wet skin lowers body resistance sharply: the page's worked example is about 1 mA at 120 V when dry versus 120 mA when wet.",
    "origin": "A person flung backwards is a crisp, one-frame way to show what happened, so it is common on screen. That is an inference; we did not trace it to one film.",
    "instead": "If you see someone being electrocuted, call emergency services (China 120 / Australia 000 / US 911) and follow the dispatcher's instructions; do not grab a person who may still be in the circuit with bare hands. And never count on 'I would just pull away': stay clear of damaged cords and appliances, especially in wet places.",
    "sources": [
      {
        "label": "OSHA Construction eTool — Electrical Incidents: How Electrical Current Affects the Human Body (archived PDF hosted by UAH, printed 2013)",
        "url": "https://www.uah.edu/images/administrative/facilities/oehs/how_electrical_current_affects_the_human_body.pdf"
      }
    ]
  },
  "film-adrenaline-heart-needle": {
    "belief": "In the movies a needle of adrenaline plunged straight into an unconscious person's chest makes them jolt awake",
    "truth": "Current resuscitation guidelines use intravenous or intraosseous drug delivery; injecting directly into the heart has been abandoned, and the antidote for an opioid overdose is naloxone, not adrenaline.",
    "detail": "A 2025 systematic review and meta-analysis in the Journal of Clinical Medicine (Zagalioti et al., open access) says current resuscitation guidelines recommend intravenous access as the first-line route, with intraosseous access as the alternative when IV is delayed or not feasible, and that intracardiac injection of adrenaline 'was once explored but has since been abandoned due to practical limitations and risks'.\n\nThe Pulp Fiction scene — intracardiac adrenaline for a heroin overdose — is described in the relevant Wikipedia article as far from normal treatment; the article calls intracardiac injection 'considered obsolete' and 'rarely used in modern practice', declining from the 1970s as intravenous injection proved equally effective and less risky. For opioid overdose, the US MedlinePlus entry says naloxone works by blocking the effects of opioids, relieving dangerous symptoms such as stopped breathing and loss of consciousness, and that after giving it you should call 911 immediately and stay watching the person closely.",
    "origin": "The scene is dramatically powerful: one needle and the person is back from the dead. We found no clear real-world source for it; the Wikipedia article says the technique did exist in medical history and was later discarded.",
    "instead": "If someone may have overdosed or has collapsed, do not inject anything yourself: call emergency services at once (China 120 / Australia 000 / US 911) and follow the dispatcher's instructions, such as CPR; if naloxone is on hand, use it as directed while calling.",
    "sources": [
      {
        "label": "Zagalioti SC et al., J Clin Med 2025 — Does the Injection Site Matter During CPR? A Systematic Review and Meta-Analysis of Drug Pharmacokinetics and Pharmacodynamics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12609464/"
      },
      {
        "label": "MedlinePlus — Naloxone Injection",
        "url": "https://medlineplus.gov/druginfo/meds/a612022.html"
      },
      {
        "label": "Wikipedia — Intracardiac injection",
        "url": "https://en.wikipedia.org/wiki/Intracardiac_injection"
      }
    ]
  },
  "film-time-of-death-to-the-minute": {
    "belief": "In the movies the medical examiner takes one temperature reading and announces 'time of death: 10:17 last night'",
    "truth": "Time of death can only be estimated as a range: in a 76-case validation study, the common Henssge method's 95% prediction interval contained the true time in only about 37% of cases.",
    "detail": "Heinrich et al. (2025, International Journal of Legal Medicine) tested the widely used Henssge compound method — body temperature combined with other post-mortem signs — on 76 deceased people with known times of death at the Hamburg-Eppendorf institute of legal medicine. The 95% prediction interval matched the actual time of death in 36.8% of cases (95% CI 26.1–48.7%); 61.9% for warm-stored bodies versus 27.3% for cold-stored; body mass index and body surface area also mattered. The authors call the agreement 'low to moderate' and recommend larger external validation. This is a single-centre convenience sample: it shows these methods carry substantial error, not that forensic estimates are worthless.\n\nA deputy medical examiner writing on a laboratory-medicine blog says the same in plain words: time of death 'will be an estimate'; body temperature is affected by body habitus, clothing, wind and more; once livor is fixed it only separates 'less than' from 'more than' about 8–12 hours; and the best estimate usually comes from thorough scene investigation, such as mail dates and calendar marks.",
    "origin": "A to-the-minute number moves a detective plot along, so screens love it. That is an inference; we did not trace it to one film.",
    "instead": "When you read or watch an 'estimated time of death', treat it as a range with error, to be cross-checked against scene clues, CCTV, phone records and other evidence — not a single reading.",
    "sources": [
      {
        "label": "Heinrich F et al., Int J Legal Med 2025 — An assessment of the Henssge method for forensic death time estimation in the early post-mortem interval",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11732859/"
      },
      {
        "label": "Krywanczyk A, Lab Medicine Blog 2023 — Determining Time of Death: Separating Science from Pseudoscience",
        "url": "https://labmedicineblog.com/2023/01/25/determining-time-of-death-separating-science-from-pseudoscience/"
      }
    ]
  },
  "film-heart-attack-collapse": {
    "belief": "In the movies a heart attack means clutching your chest, crying out and collapsing",
    "truth": "On screen heart attacks are mostly falls and fainting; real symptoms are more often chest pressure or tightness, breathlessness, nausea and sweating, and may not be dramatic — especially in women.",
    "detail": "A 2024 study in the Journal of the American Heart Association (Shaw et al.) analysed heart attack scenes in the 100 most popular films portraying them. The two most common on-screen signs were falling and loss of consciousness: all 10 women and 88% of men fell, and 68% of men lost consciousness. Chest pain was actually portrayed less often — 67% of men and 50% of women — while 29% of men and 40% of women screamed or yelled. The authors conclude that films portray more severe, even unusual presentations, which may perpetuate false beliefs about typical symptoms that can be more subtle, particularly in women.\n\nThe UK NHS is plainer: chest pain may feel like crushing or squeezing and may spread to the arm, neck and jaw, with possible breathlessness, nausea or vomiting, sweating, and pale, blue or grey skin. Its advice is to call emergency services for tight or squeezing chest pain or pain spreading to the arms, neck or jaw, and not to drive yourself to A&E.",
    "origin": "A screen needs to tell the audience at a glance that something is wrong, so clutching and collapsing is the cheapest visual shorthand. That is an inference; the study shows how concentrated the screen portrayal is but does not trace the trope's origin.",
    "instead": "Do not wait for symptoms to 'look like the movies'. Chest pressure or tightness, pain spreading to the arm, neck or jaw, breathlessness, nausea or sweating — even if not severe — warrant calling emergency services at once (China 120 / Australia 000 / US 911 / UK 999), and not driving yourself to hospital.",
    "sources": [
      {
        "label": "Shaw KE et al., J Am Heart Assoc 2024 — Portrayal of Acute Myocardial Infarction in Popular Film: A Review of Gender, Race, and Ethnicity",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11963949/"
      },
      {
        "label": "NHS — Heart attack: Symptoms",
        "url": "https://www.nhs.uk/conditions/heart-attack/symptoms/"
      }
    ]
  },
  "film-shark-smell-blood-miles": {
    "belief": "A shark can smell a single drop of blood from miles away — in the movies, blood hits the water and sharks arrive from afar",
    "truth": "Sharks smell well, but measured sensitivity is comparable to ordinary bony fish; there is no evidence for 'one drop of blood from miles away'.",
    "detail": "Meredith and Kajiura (2010, Journal of Experimental Biology) compared the olfactory organs of five distantly related elasmobranchs, including sharks: the number of lamellae and lamellar surface area varied, but neither correlated with olfactory threshold; thresholds to amino acid odorants — the main olfactory stimuli of all fishes — ranged from about 10^-9.0 to 10^-6.9 mol per litre, comparable to bony fishes. The idea that a large olfactory surface makes sharks exceptionally sensitive had lacked direct evidence.\n\nThe American Institute of Physics' Inside Science covered the study and quoted its lead author saying that, from what is known now, sharks can't smell a drop of anything in an Olympic-sized swimming pool. Note that the study measured thresholds to amino acids, not how far blood can be smelled in real seawater; odor spreads with currents, so distance depends on the water movement, not on a fixed number of miles.",
    "origin": "'One drop of blood draws the shark' is a staple of shark and horror films: it gives danger a visible trigger. That is an inference; we did not trace it to one film.",
    "instead": "Take it as 'sharks smell well, but not magically'. For real beach safety, follow local lifeguards and beach signage.",
    "sources": [
      {
        "label": "Meredith TL, Kajiura SM, J Exp Biol 2010 — Olfactory morphology and physiology of elasmobranchs",
        "url": "https://europepmc.org/article/MED/20889825"
      },
      {
        "label": "AIP Inside Science, 2010 — Shark Smell Myth Found Fishy",
        "url": "https://www.aip.org/inside-science/shark-smell-myth-found-fishy"
      }
    ]
  },
  "origin-kongming-lantern": {
    "belief": "Zhuge Liang invented Kongming lanterns to send military messages",
    "truth": "The name ‘Kongming lantern’ does not establish Zhuge Liang as the inventor. That attribution remains a legend, and the original inventor is uncertain.",
    "detail": "Taiwan’s Ministry of Education dictionary explicitly calls the attribution a legend. Taiwan Historica gives two traditional explanations: Zhuge Liang invented the lantern for military communication, or its shape resembled the hat in his portraits. Neither story verifies the other.\n\nDated descriptions tell us something more limited. Taiwan Historica reproduces the preface to Yang Tingli’s poem ‘Foreign Lanterns,’ written in Yili in 1803. It describes a paper-covered bamboo frame that rises when lit. This documents such a device at that time; it does not establish 1803 as its invention date or identify an inventor in the Three Kingdoms era.\n\nThe article also quotes Lian Heng’s childhood recollection of Kongming lanterns. His link to Zhuge Liang’s military campaigns is explicitly something he had heard. These accounts show the name and the attribution circulating together, but do not settle who first invented the device.",
    "origin": "Taiwan Historica notes that inventions with unclear origins are often attached to famous historical figures. The name ‘Kongming lantern’ invites later writers to explain the object through Zhuge Liang. In retelling, the qualifier ‘according to legend’ can easily disappear.",
    "instead": "Say: ‘Sky lanterns are also called Kongming lanterns. Tradition links them to Zhuge Liang, but their inventor is not securely established.’ Keep the qualifier when telling the story, and distinguish it from a documented invention history.",
    "sources": [
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Chinese Dictionary — Kongming lantern, explicitly described as a legend",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=78986&la=0&powerMode=0"
      },
      {
        "label": "Taiwan Historica — Pingxi Sky Lanterns: invention and hat-shape traditions",
        "url": "https://www.th.gov.tw/Epaper_Content/237/8493/"
      },
      {
        "label": "Taiwan Historica — Sky Lanterns in Historical Records: Yang Tingli and Lian Heng",
        "url": "https://www.th.gov.tw/Epaper_Content/238/7786/"
      }
    ]
  },
  "origin-kite-inventor": {
    "belief": "Mozi invented the kite, and Lu Ban later improved it",
    "truth": "Ancient texts tell wooden-bird stories about Mozi and Gongshu Zi, but they do not establish a sole inventor of the kite or a complete chain of development.",
    "detail": "The Han Feizi tells of Mozi taking three years to make a wooden bird that broke after one day of flight. The Mozi describes Gongshu Zi making a magpie from bamboo and wood, supposedly staying aloft for three days. Both passages turn to whether craftsmanship is useful. Their characters and details differ, and neither sets out a complete ‘Mozi invented it, then Lu Ban improved it’ sequence.\n\nAncient readers also questioned the embellishment. In the Lunheng, Wang Chong discusses the wooden-bird stories about Lu Ban and Mozi and treats the three-day flight claim as an exaggeration. The spectacular detail should not be presented as a verified flight record.\n\nThese passages describe wooden birds without explaining tethering or a wind-driven design. They are relevant to discussions of kite origins, but cannot by themselves establish exactly what devices were involved, still less who single-handedly invented the kite as we understand it today.",
    "origin": "The neat sequence of Mozi making a wooden bird and Lu Ban improving it with bamboo still appears in cultural tourism writing. Visit Beijing recounts it explicitly as a legend. Drop that qualifier in retelling, and an ancient story begins to sound like an established invention history.",
    "instead": "Say: ‘Early Chinese texts describe wooden birds made by Mozi and Gongshu Zi, often linked to kite origins. The devices and the original inventor remain uncertain.’ Keep the interesting accounts, along with the questions they leave unanswered.",
    "sources": [
      {
        "label": "Han Feizi, Wai chu shuo zuo shang — the story of Mozi’s wooden bird",
        "url": "https://zh.wikisource.org/zh-hant/韓非子/外儲說左上"
      },
      {
        "label": "Mozi, Lu wen — Gongshu Zi’s bamboo-and-wood magpie",
        "url": "https://zh.wikisource.org/zh-hans/墨子/魯問"
      },
      {
        "label": "Wang Chong, Lunheng, Ru zeng (Siku Quanshu edition, volume 8) — skepticism about a three-day wooden-bird flight",
        "url": "https://zh.wikisource.org/zh-hant/論衡_(四庫全書本)/卷08"
      },
      {
        "label": "Visit Beijing — Chinese Kites, Emblems of the Auspicious (a modern example of the legend)",
        "url": "https://english.visitbeijing.com.cn/article/47ON6NxIbtF"
      }
    ]
  },
  "origin-empty-fort": {
    "belief": "After losing Jieting, Zhuge Liang played a zither on the city wall and frightened Sima Yi into retreat",
    "truth": "The zither-playing scene is a classic episode in Romance of the Three Kingdoms. A similar earlier story appears in Pei Songzhi’s annotations, immediately followed by his objections.",
    "detail": "Chapter 95 of Romance of the Three Kingdoms gives the familiar scene: after Jieting is lost, Zhuge Liang has only 2,500 troops at Xicheng. He opens the gates and plays a zither on the tower. Suspecting an ambush, Sima Yi withdraws. This is a passage in a novel, not a battle report.\n\nYet the story predates the novel. Pei Songzhi’s annotations to Zhuge Liang’s biography in the Records of the Three Kingdoms preserve an account attributed to Guo Chong. It places Zhuge Liang at Yangping with 10,000 men against Sima Yi’s 200,000. Open gates and concealed military activity make Sima Yi suspect a trap. The outline is similar, but the details differ.\n\nPei then challenges the account: when Zhuge Liang first stayed at Yangping, Sima Yi was stationed at Wancheng; they confronted one another in Guanzhong only after Cao Zhen’s death. He also questions the troop deployments. A historian can preserve a story to criticize it. Omitting those objections turns evidence that a story circulated into apparent proof that it happened.",
    "origin": "The anecdote becomes a vivid confrontation in the novel. The Beijing opera sequence ‘Losing Jieting, the Empty Fort Strategy, and Executing Ma Su’ likewise presents open gates, a composed Zhuge Liang playing his instrument, and Sima Yi’s retreat. Its literary and theatrical familiarity does not resolve the historical problems.",
    "instead": "Introduce it as ‘the scene in Romance of the Three Kingdoms.’ For history, explain that an earlier account exists and Pei explicitly challenged it. This entry concerns Zhuge Liang’s zither-playing encounter with Sima Yi, not whether commanders ever used apparent weakness to suggest a trap.",
    "sources": [
      {
        "label": "Romance of the Three Kingdoms, chapter 95 — the fictional zither-playing episode",
        "url": "https://zh.wikisource.org/zh-hans/三國演義/第095回"
      },
      {
        "label": "Records of the Three Kingdoms, volume 35, Pei Songzhi’s annotations — Guo Chong’s account and the rebuttal immediately after it",
        "url": "https://zh.wikisource.org/zh-hans/三國志/卷35"
      },
      {
        "label": "China’s Ministry of Culture and Tourism — synopsis of the Beijing opera Jieting / Empty Fort / Ma Su sequence",
        "url": "https://www.mct.gov.cn/ggfw/zyjzzt/yanchu/yanchujqrm/202101/t20210111_920679.html"
      }
    ]
  },
  "origin-railway-gauge": {
    "belief": "Railway track width comes from Roman chariot wheels, and even the Space Shuttle's rocket boosters were sized by it",
    "truth": "The standard gauge (1,435 mm) can be traced to English colliery horse-drawn wagonways and George Stephenson's railways; no documentary chain links it to Roman chariots.",
    "detail": "The traceable chain runs like this: coal mines in north-east England used horse-drawn wagons on wooden and iron ways. George Stephenson, working at those collieries, adopted the roughly 4 ft 8 in gauge common there, then fixed 4 ft 8.5 in for the Liverpool and Manchester Railway (opened 1830). The extra half inch is said to have eased curves.\n\nAs for the 'Roman chariot': a cart's wheel spacing is set largely by how wide a draught horse standing between two shafts needs to be, so horse-drawn vehicles around the world sit near five feet. That is a practical coincidence, not an inherited standard. One historian of wagonways has also noted that English horse railways never had a single uniform gauge.\n\nThe claim that the Shuttle's boosters were limited by track gauge has been challenged too: the constraint on rail transport is more plausibly the loading gauge (tunnel and bridge clearances) than the distance between the rails. The story's neat 'link by link' feel has no document behind most of its links.",
    "origin": "The tale spread as a 'horse's behind decides the Space Shuttle' anecdote; according to Wikipedia, versions of it have circulated since at least 1937, and the internet kept repeating it. Its charm is chaining unrelated things into one cause.",
    "instead": "Say: 'Standard gauge mostly comes from early English colliery wagonways and was spread by Stephenson; cart widths were similar because they had to fit a horse.' Don't say it 'is' the chariot width unless someone produces a source.",
    "sources": [
      {
        "label": "Wikipedia — Standard-gauge railway (history: Stephenson and colliery wagonways; spread of the chariot story)",
        "url": "https://en.wikipedia.org/wiki/Standard-gauge_railway"
      },
      {
        "label": "Tastes of History — Dispelling some myths: Romans, railways and NASA rockets (2023; cites Baxter 1966 on the lack of a standard wagonway gauge)",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-romans-railways-and-nasa-rockets"
      },
      {
        "label": "Network Rail — George Stephenson (1781–1848): cart wheel spacing and early trackways of about 4 ft 8 in",
        "url": "https://www.networkrail.co.uk/who-we-are/our-history/eminent-engineers/george-stephenson/"
      }
    ]
  },
  "origin-coca-cola-santa": {
    "belief": "Santa's red suit was invented by Coca-Cola to sell soda",
    "truth": "A red-coated Santa existed before Coca-Cola's 1931 ads; the company popularised the image but did not invent it.",
    "detail": "Coca-Cola's own history page says Santa appeared in a red coat before artist Haddon Sundblom painted him. It adds that cartoonist Thomas Nast drew Santa for Harper's Weekly for about thirty years from 1862, and that the coat's colour shifted from tan to the red we know.\n\nWikipedia's Santa Claus article notes that Puck magazine covers in the first years of the 20th century already showed Santa in red and white, essentially in his current form, and that White Rock Beverages used Santa in monochrome ads in 1915 and colour ads in 1923–25 — all before Coca-Cola's big series.\n\nThe accurate version: in 1931 Coca-Cola commissioned Sundblom to paint a warm, plump, human-looking Santa, and decades of repeated ads fixed that look in public memory. 'Invented the red suit' does not hold up.",
    "origin": "The idea probably grew out of how famous and long-running those ads were: people reasoned backwards from 'the best-known red Santa was Coke's' to 'Coke chose the red'. Wikipedia records this as an urban legend.",
    "instead": "Say: 'Coca-Cola's ads made the red-suited Santa a household image in the mid-20th century, but red coats appear in 19th-century illustrations.' For earlier examples, look at Thomas Nast's Santa drawings.",
    "sources": [
      {
        "label": "The Coca-Cola Company — Haddon Sundblom and the Coca-Cola Santas (company history page)",
        "url": "https://www.coca-colacompany.com/about-us/history/haddon-sundblom-and-the-coca-cola-santas"
      },
      {
        "label": "Wikipedia — Santa Claus (Coca-Cola urban legend; Puck covers; White Rock ads)",
        "url": "https://en.wikipedia.org/wiki/Santa_Claus"
      },
      {
        "label": "The Ferret — No, Santa Claus was not first dressed in red by Coca-Cola (earlier red Santas, 1868, 1881)",
        "url": "https://theferret.scot/fact-check-coca-cola-red-santa-claus-christmas/"
      }
    ]
  },
  "origin-napoleon-short": {
    "belief": "Napoleon was a tiny man, barely five feet tall",
    "truth": "Napoleon stood about 1.68–1.70 m, average or slightly above for a Frenchman of his time; the 'short' image comes from a unit mix-up and British caricature.",
    "detail": "A Fondation Napoléon article cites the measurement taken at his death: Antommarchi recorded '5 pieds 2 pouces 4 lignes' in old French units, about 1.686 m. An English upholsterer, Andrew Darling, measured 5 ft 7 in in English units, about 1.70 m. An English visitor in 1802 also put the First Consul at roughly 5 ft 7 in.\n\nThe confusion lies in units: the old French inch was longer than the English one. Read '5 ft 2 in' as English measure and you get about 1.57 m — hence 'tiny Napoleon'. Wikipedia's Napoleon complex entry likewise puts his height in imperial terms at just under 5 ft 6 in to 5 ft 7 in, about average for the era.\n\nThe other half is propaganda: the Foundation's article argues that after the 1802 Peace of Amiens, British satirists (Gillray in 1803, Cruikshank in 1814) deliberately drew him as a miniature 'Little Boney', and the tall, flamboyantly dressed officers around him made him look smaller by comparison.",
    "origin": "British cartoons shrank a political enemy, French units were misread as English ones, and later the psychological term 'Napoleon complex' deepened the impression.",
    "instead": "Say: 'Napoleon was around 1.68 m, normal to slightly tall for his day; the 'short' legend comes from British caricature and unit conversion.' When quoting a figure, say whether it is French or English measure.",
    "sources": [
      {
        "label": "Fondation Napoléon — La taille de Napoléon (measurements, unit conversion, role of British caricature)",
        "url": "https://www.napoleon.org/histoire-des-2-empires/articles/la-taille-de-napoleon"
      },
      {
        "label": "Wikipedia — Napoleon complex (height conversion; Gillray caricatures)",
        "url": "https://en.wikipedia.org/wiki/Napoleon_complex"
      }
    ]
  },
  "origin-viking-horned-helmets": {
    "belief": "Viking warriors wore helmets with bull horns",
    "truth": "No horned helmet from the Viking Age has ever been found; the image largely comes from 19th-century stage and book illustration, especially Wagner's 1876 costumes.",
    "detail": "The National Museum of Denmark is explicit: only one Viking Age helmet survives (the Gjermundbu helmet from Norway, c. 950–975), and it has no horns, only a face guard; no contemporary source mentions Vikings wearing horned headgear. ScienceNorway quotes an archaeologist saying helmets with horns have never been found from the Viking Age.\n\nGenuinely horned helmets are Bronze Age, such as the Veksø helmets found in a Danish bog in 1942, some two thousand years before the Vikings and more likely ritual objects. To be fair, the Danish museum notes that Iron Age and Viking-period images (the Golden Horns, the Oseberg tapestry) do show figures with horned headgear, and suggests that if such gear existed it belonged to ritual or special figures rather than ordinary battle dress.\n\nThe popular image is usually traced to the 1876 Bayreuth premiere of Wagner's Ring cycle, where costume designer Carl Emil Doepler gave characters horned helmets; illustrators, children's books and films then copied them.",
    "origin": "19th-century Nordic romanticism wanted an instantly recognisable 'barbarian'; stage costume supplied the horns and later artists and filmmakers copied them.",
    "instead": "Say: 'No horned helmets have been found from the Viking Age; horns belong to the Bronze Age or to later stage design.' Avoid claiming nobody ever wore horns in ritual — the accurate claim is that there's no evidence Vikings routinely fought that way.",
    "sources": [
      {
        "label": "National Museum of Denmark — Viking Age helmets",
        "url": "https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/weapons/helmets/"
      },
      {
        "label": "ScienceNorway — No, the Vikings didn't wear helmets with horns (interview with archaeologist Ingrid Ystgaard)",
        "url": "https://sciencenorway.no/bronze-age-viking-age/no-the-vikings-didnt-wear-helmets-with-horns/1995364"
      },
      {
        "label": "Wikipedia — Horned helmet (origin of the Viking image; Veksø Bronze Age helmets)",
        "url": "https://en.wikipedia.org/wiki/Horned_helmet"
      },
      {
        "label": "Wikipedia — Carl Emil Doepler (costumes for the 1876 Bayreuth Ring)",
        "url": "https://en.wikipedia.org/wiki/Carl_Emil_Doepler"
      }
    ]
  },
  "origin-flat-earth-columbus": {
    "belief": "In Columbus's day everyone thought the Earth was flat, and he sailed to prove it was round",
    "truth": "Medieval scholars generally knew the Earth was a sphere; what Columbus's critics doubted was its size, not its shape.",
    "detail": "According to Wikipedia's 'Myth of the flat Earth', most medieval scholars, including those Columbus read, held the Earth to be spherical, and sphericity appeared in standard university textbooks; Christian thinkers from Augustine to Aquinas accepted it. Historian Jeffrey Burton Russell is quoted by HISTORY.com: no educated person in Western history from the third century BC onward believed the Earth was flat.\n\nThe real 1490s dispute was about distance: Columbus underestimated the planet's circumference and thought Asia was close to the west; Spanish scholars thought it was much farther — and on that point they were right. The existence of the Americas is what kept his voyage from ending in disaster.\n\nThe story's popularity is mostly due to Washington Irving's 1828 biography of Columbus, which invented scenes of clerics arguing about the Earth's shape; later writers such as Draper and White used it in their 'conflict of science and religion' narratives.",
    "origin": "Irving's 1828 bestseller embellished the tale, the 'science versus religion' storyline adopted it, textbooks repeated it.",
    "instead": "Say: 'Educated people knew the Earth was round; the argument was how big it was and how far Asia lay.' Replace 'proved the Earth round' with 'bet the Earth was smaller than the experts calculated'.",
    "sources": [
      {
        "label": "Wikipedia — Myth of the flat Earth (Irving 1828; Draper and White; the 1490s dispute was about size)",
        "url": "https://en.wikipedia.org/wiki/Myth_of_the_flat_Earth"
      },
      {
        "label": "HISTORY.com — Christopher Columbus never set out to prove the Earth was round (quotes Jeffrey Burton Russell)",
        "url": "https://www.history.com/news/christopher-columbus-never-set-out-to-prove-the-earth-was-round"
      }
    ]
  },
  "origin-newton-apple-head": {
    "belief": "An apple hit Newton on the head and he instantly discovered gravity",
    "truth": "The apple story comes from Newton's own late-life recollection recorded by his friend Stukeley; in the account we read, he watched an apple fall and began to think — no blow to the head, and no instant revelation.",
    "detail": "The Newton Project's introduction says William Stukeley was the first to record the anecdote, in his Memoirs of Sir Isaac Newton's Life: Newton told him the notion of gravitation was occasioned by the fall of an apple. Stukeley's manuscript was written after Newton's death and published only in 1752.\n\nIn the Stukeley text reproduced by Scientific American, Newton and Stukeley are having tea in the garden under apple trees when Newton recalls watching an apple fall and wondering why it always descended perpendicularly to the ground. There is no mention of it hitting his head.\n\nTo leave room: this is Newton's recollection decades later, passed on by someone else, and his theory of gravitation took years of mathematical work, not a single moment. We did not check every contemporary version (for example Conduitt's), so the safe claim is that the earliest account we read has no blow to the head.",
    "origin": "Once Stukeley's account circulated, the story became famous; we did not find the 'hit on the head' detail in the earliest account, so it was presumably added in later popular retellings.",
    "instead": "Say: 'Late in life Newton said watching an apple fall set him thinking about gravity; the theory itself took years of calculation.' Don't say an apple hit him and he discovered gravity.",
    "sources": [
      {
        "label": "The Newton Project, University of Oxford — Introduction (Stukeley first recorded the apple anecdote)",
        "url": "https://newtonproject.ox.ac.uk/view/texts/normalized/OTHE00017"
      },
      {
        "label": "Scientific American — What's the real story with Newton and the apple? See for yourself (Stukeley's manuscript text)",
        "url": "https://www.scientificamerican.com/blog/observations/whats-the-real-story-with-newton-and-the-apple-see-for-yourself/"
      }
    ]
  },
  "origin-great-wall-from-space": {
    "belief": "The Great Wall of China is the only man-made structure visible from space with the naked eye",
    "truth": "The Wall cannot be seen from the Moon, and from low Earth orbit it is difficult or impossible to see without a powerful lens.",
    "detail": "NASA's caption says the Wall isn't visible from the Moon and is 'difficult or impossible' to see from Earth orbit without the high-powered lenses used for the photo taken from the International Space Station. ESA astronaut Thomas Pesquet says it is not possible to see it with the naked eye; photographing it needs particular techniques and a lens of about 1,150 mm.\n\nBoth agencies stress that capturing it takes a long lens and deliberate technique, not unaided sight.\n\nThis entry relies only on the official NASA and ESA statements and does not weigh individual claimed sightings.",
    "origin": "The claim was circulating long before crewed spaceflight and has been repeated in textbooks and children's books for generations. This entry did not verify its earliest appearance, so it makes no claim about that.",
    "instead": "Say: 'NASA and ESA both say you can't reliably see it from orbit with the naked eye.' If someone says they saw it, ask what lens and what altitude.",
    "sources": [
      {
        "label": "NASA — Great Wall (image caption: not visible from the Moon; difficult or impossible from Earth orbit without high-powered lenses)",
        "url": "https://www.nasa.gov/image-article/great-wall/"
      },
      {
        "label": "ESA — Great Wall of China from space (astronaut Thomas Pesquet: not visible to the naked eye; special techniques and a ~1,150 mm lens)",
        "url": "https://www.esa.int/ESA_Multimedia/Images/2021/05/Great_Wall_of_China_from_space"
      }
    ]
  },
  "origin-sos-save-our-souls": {
    "belief": "SOS stands for 'Save Our Souls'",
    "truth": "SOS was never originally an abbreviation, just a distinctive Morse sequence; 'Save Our Souls' was invented afterwards as a memory aid.",
    "detail": "Wikipedia's SOS article says that when the 1906 International Radiotelegraph Convention adopted it, SOS was merely a distinctive Morse code sequence (three dots, three dashes, three dots sent continuously) and was not initially an abbreviation. Germany had mandated the signal in 1905; the 1906 Berlin convention made it the international distress signal, in force from 1 July 1908.\n\nMental Floss adds that it was chosen because it was fast to send, distinct and hard to misread, beating rival proposals such as Italy's SSSDDD. Three dots make an 'S' and three dashes an 'O', so operators came to say 'SOS' to remember the rhythm; only afterwards did people attach phrases like 'Save Our Souls' and 'Save Our Ship'.\n\nOn the Titanic in 1912, operators first used the Marconi company's older CQD call before also sending SOS.",
    "origin": "The after-the-fact explanation (a backronym) is easier to remember and more dramatic than the technical reason, so it travelled further.",
    "instead": "Say: 'SOS is a signal pattern, three dots-three dashes-three dots, not an abbreviation; 'Save Our Souls' is a later mnemonic.'",
    "sources": [
      {
        "label": "Wikipedia — SOS (Germany 1905; Berlin convention 1906; not originally an abbreviation)",
        "url": "https://en.wikipedia.org/wiki/SOS"
      },
      {
        "label": "Mental Floss — What SOS stands for (Germany 1905; Berlin 1906; Italy's SSSDDD proposal; Titanic and CQD)",
        "url": "https://www.mentalfloss.com/history/what-sos-stands-for"
      }
    ]
  },
  "origin-marco-polo-pasta": {
    "belief": "Marco Polo brought pasta to Italy from China",
    "truth": "Italy (Sicily) was already producing pasta commercially before Marco Polo returned to Venice in 1295.",
    "detail": "Wikipedia's History of pasta records earlier evidence: in 1154 the Arab geographer al-Idrisi, writing for Norman Sicily, described a food called itriyya being made and exported there; a Genoese will of 1279 mentions pasta, about 16 years before Marco Polo's return. Scientific American also cites al-Idrisi: the Sicilian town of Trabia made flour into strings, dried them in the sun and shipped them to other parts of Italy and abroad.\n\nWikipedia adds that noodle-making most likely spread gradually along the Silk Road and through the Arab world to Sicily, rather than being 'brought back' by one person. Polo's book (as written down by Rustichello) does mention a food similar to lagana, but that is something he saw on his travels, not an introduction of pasta to Italy.\n\nOn the legend's source, writer Jane Grigson believed it came from a 1920s–30s advertisement by a Canadian spaghetti company — Wikipedia's report of her view; we did not find the original advertisement.",
    "origin": "Reportedly a 20th-century marketing story: pairing pasta with a famous explorer made it romantic and sellable.",
    "instead": "Say: 'Pasta was already made in Sicily before Marco Polo, probably arriving via the Arab world; the Marco Polo story is a 20th-century legend.'",
    "sources": [
      {
        "label": "Wikipedia — History of pasta (al-Idrisi 1154; Genoese will 1279; Grigson on the legend's origin)",
        "url": "https://en.wikipedia.org/wiki/History_of_pasta"
      },
      {
        "label": "Scientific American — Noodling the Noodles (al-Idrisi 1154 on Trabia's pasta industry)",
        "url": "https://www.scientificamerican.com/article/noodling-the-noodles"
      }
    ]
  },
  "origin-forbidden-fruit-apple": {
    "belief": "The forbidden fruit Adam and Eve ate was an apple",
    "truth": "Genesis says only 'fruit of the tree' and never names it; the apple is a later development in art and language.",
    "detail": "Genesis 3:3 and 3:6 speak only of 'fruit' (in the NIV), without naming a kind. Early commentators proposed figs, grapes, pomegranates, citrons and others.\n\nAzzan Yadin-Israel, professor of Jewish Studies and Classics at Rutgers, argues that depicting the fruit as an apple first appears in 12th-century French art. Linguistically, Latin 'pomum' meant fruit in general and became Old French 'pom', which narrowed to mean 'apple'.\n\nThe popular 'malum pun' explanation (Latin mālum, evil, and mâlum, apple) lacks support: he found that medieval Latin commentators almost never used the pun, and even in the 14th century commentators still spoke of figs and grapes.\n\nThis entry deals only with the text and its history, not with religious interpretation.",
    "origin": "From the 12th century onward, French art and the evolution of a word gradually fixed 'fruit' as 'apple' in Europe's imagination.",
    "instead": "Say: 'Genesis never says which fruit; the apple comes from medieval art and language change.'",
    "sources": [
      {
        "label": "Rutgers University — How the Forbidden Fruit Became an Apple (Azzan Yadin-Israel)",
        "url": "https://www.rutgers.edu/news/how-forbidden-fruit-became-apple"
      },
      {
        "label": "Wikipedia — Forbidden fruit (Genesis doesn't specify; apple first in 12th-century French art)",
        "url": "https://en.wikipedia.org/wiki/Forbidden_fruit"
      },
      {
        "label": "BibleGateway — Genesis 3:1-6 (NIV text, 'fruit' only)",
        "url": "https://www.biblegateway.com/passage/?search=Genesis+3%3A1-6&version=NIV"
      }
    ]
  },
  "origin-iron-maiden": {
    "belief": "The 'iron maiden' was a common medieval torture device",
    "truth": "No record of an iron maiden is known from before the 19th century; the earliest description dates to 1793 and the surviving objects are mostly 19th-century exhibits.",
    "detail": "Wikipedia's article says there is no evidence of iron maidens before the 19th century. The earliest account is in a Nuremberg guidebook by Johann Philipp Siebenkees (1759–1796), who in 1793 claimed a coin forger was executed with one in 1515. History.co.uk notes that historians have found no other contemporary record of that execution or any evidence of an iron maiden in Nuremberg then.\n\nMedievalists.net likewise says Siebenkees likely just invented the story, and that by the early 19th century the device was displayed in museums and later at the 1893 Chicago World's Fair. Wikipedia adds that Professor Wolfgang Schild theorises that 19th-century exhibitors assembled such objects from assorted older items to draw crowds.\n\nTo leave room: these sources differ on whether Siebenkees invented the tale or believed it, but agree there is no medieval record of the device.",
    "origin": "An 1793 guidebook, a set of 19th-century museum exhibits, and a ready-made image of the 'dark Middle Ages' made it the symbol of medieval torture.",
    "instead": "Say: 'The iron maiden first appears in writing in the late 18th century; there's no evidence the Middle Ages used it, and museum pieces are mostly later constructions.' At a 'medieval torture' exhibit, ask where the piece came from.",
    "sources": [
      {
        "label": "Wikipedia — Iron maiden (torture device) (no evidence before the 19th century; Siebenkees 1793; Schild's theory)",
        "url": "https://en.wikipedia.org/wiki/Iron_maiden_(torture_device)"
      },
      {
        "label": "History.co.uk — The Iron Maiden: medieval torture device or modern myth? (Siebenkees' account and lack of corroboration)",
        "url": "https://www.history.co.uk/articles/the-iron-maiden-medieval-torture-device-or-modern-myth"
      },
      {
        "label": "Medievalists.net — Medieval torture devices (iron maiden a later product; 1893 Chicago exposition)",
        "url": "https://www.medievalists.net/2023/12/medieval-torture-devices/"
      }
    ]
  },
  "origin-medieval-no-bathing": {
    "belief": "Medieval Europeans went a thousand years without bathing and stank",
    "truth": "Medieval European towns had many public bathhouses and people washed regularly; bathing declined mostly after the Middle Ages.",
    "detail": "Medievalists.net gathers evidence: Paris had more than 32 bathhouses by the 13th century, Southwark in London offered 18 hot baths, and Edward III had hot and cold taps installed at Westminster Palace in 1351. Virginia Smith's Clean: A History of Personal Hygiene and Purity is cited as saying that by the 15th century bath-feasting in town bathhouses seems to have been as common as going to a restaurant.\n\nTastes of History adds that full baths were rarer because of cost, but washing with basins and buckets was widespread, and 'virtually every household account book' records payments to washerwomen. After the Black Death (1346–1353) people avoided public baths for fear of contagion; Wikipedia's Bathing article says the 16th-century appearance of syphilis, the false belief that bathing opens pores to disease, and religious limits on nudity also drove the decline of public baths.\n\nTo leave room: practice varied widely by region, class and monastery, and the poor certainly had worse facilities. This entry only rebuts the claim that the whole millennium went unwashed.",
    "origin": "This entry did not verify who first made the claim. What the sources do show is that public bathing declined mainly after the Black Death and in the 16th century, not across the whole Middle Ages.",
    "instead": "Say: 'Medieval towns had bathhouses and people washed; public bathing declined mainly after the Black Death and in the 16th century.'",
    "sources": [
      {
        "label": "Medievalists.net — People in the Middle Ages and baths (bathhouse counts in Paris and London; Virginia Smith)",
        "url": "https://www.medievalists.net/2023/11/people-middle-ages-baths/"
      },
      {
        "label": "Tastes of History — Dispelling some myths: medieval bathing (daily washing; bathhouses; effect of the plague)",
        "url": "https://www.tastesofhistory.co.uk/post/dispelling-some-myths-medieval-bathing"
      },
      {
        "label": "Wikipedia — Bathing (decline of public bathhouses around the 16th century)",
        "url": "https://en.wikipedia.org/wiki/Bathing"
      }
    ]
  },
  "origin-gunpowder-fireworks-only": {
    "belief": "The Chinese invented gunpowder but only used it for fireworks; Westerners made guns and cannon",
    "truth": "China used gunpowder in war early: fire arrows by the 10th century, a recorded formula in an 11th-century military manual, and gunpowder weapons in the 12th century.",
    "detail": "Wikipedia's Gunpowder article says gunpowder was invented in China, with the earliest confirmed reference in the Tang dynasty (9th century), arising from alchemical experiments. Fire arrows used it in the 10th century, the Wujing Zongyao of 1044 documented the earliest chemical formula, bombs and fire lances became prominent in the 12th century, and metal-barrelled hand cannon appeared in the 13th.\n\nMedievalists.net likewise says that although gunpowder was invented in China it was applied to warfare as soon as its properties were clear; fire lances are first documented at the siege of De'an in 1132, and the Xanadu Gun of 1298 is the oldest definitively dated firearm. Early Ming policy reportedly set gunners at around 10% of infantry units.\n\nTo leave room: this does not mean China 'led' in every technology; the two regions developed along different paths — Europe leaned toward artillery to breach walls, China toward portable infantry firearms.",
    "origin": "Probably a back-projection of fireworks, the most familiar peaceful use today, onto the invention's beginnings, helped by an 'invented in China, developed in the West' narrative. This entry did not verify who first said it.",
    "instead": "Say: 'Gunpowder was weaponised in China soon after it appeared; Song-era armies had fire arrows and fire lances. Fireworks were one use, not the only one.'",
    "sources": [
      {
        "label": "Wikipedia — Gunpowder (9th-century origin; 10th-century fire arrows; 1044 Wujing Zongyao; 12th-century fire lances and bombs)",
        "url": "https://en.wikipedia.org/wiki/Gunpowder"
      },
      {
        "label": "Medievalists.net — The origins of the gunpowder age (military timeline; 1132; 1298)",
        "url": "https://www.medievalists.net/2022/11/origins-gunpowder-age/"
      }
    ]
  },
  "origin-ok-zero-killed": {
    "belief": "OK comes from the American Civil War: battles without casualties were reported as '0 Killed'",
    "truth": "The earliest printed OK is from a Boston newspaper in 1839, more than twenty years before the Civil War began in 1861.",
    "detail": "Linguist Allen Walker Read established in his 1963–64 research that OK first appeared in the Boston Morning Post on 23 March 1839, used by editor Charles Gordon Greene as an abbreviation of 'oll korrect', a comic misspelling of 'all correct', part of a newspaper fad for humorous abbreviations. In the 1840 election, supporters of Martin Van Buren formed OK clubs after his nickname 'Old Kinderhook', spreading it nationwide.\n\nSince it existed in 1839, an explanation that arose during the Civil War (1861–65) cannot fit the dates. Wordorigins.org lists various folk etymologies without credible evidence, including Andrew Jackson's supposed illiteracy, Choctaw, and German 'Ober Kommando'.\n\nTo leave room: Wikipedia notes that Read himself did not rule out other influences, and a West African (for example Wolof) contribution has been proposed but lacks documentary proof.",
    "origin": "'0 Killed' sounds like a military anecdote and is easy to remember; the real source is an outdated newspaper joke, less dramatic.",
    "instead": "Say: 'OK appears in American newspapers by 1839 as a joking misspelling of 'all correct'; the Civil War story doesn't fit the dates.'",
    "sources": [
      {
        "label": "Wikipedia — OK (etymology: 1839; Allen Walker Read; other hypotheses)",
        "url": "https://en.wikipedia.org/wiki/OK"
      },
      {
        "label": "Word Origins — OK / okay / A-OK (23 March 1839; list of folk etymologies)",
        "url": "https://wordorigins.org/big-list-entries/ok-okay"
      }
    ]
  },
  "origin-li-bai-moon-drowning": {
    "belief": "Li Bai got drunk, jumped into the river to grasp the moon's reflection, and drowned",
    "truth": "The 'grasping the moon' death is a later legend: early and near-contemporary texts don't have it, and the earliest explicit account we found is a Northern Song poem by Mei Yaochen.",
    "detail": "Li Bai died in 762 at Dangtu. According to an essay on aisixiang.com, neither Li Yangbing's preface (762), Fan Chuanzheng's epitaph (817) nor the Old and New Tang Histories contain the moon-grasping episode; they record only that he died in Dangtu. The essay argues the legend formed gradually over more than a century after his death.\n\nThe earliest explicit material it identifies is Mei Yaochen's (1002–1060) Northern Song poem, which tells of a drunken poet reaching for the moon. A Qing scholar, Wang Qi, cited a line from Wang Dingbao's Five Dynasties Tang Zhiyan about drowning while grasping the moon, but the essay says it cannot be found in the extant editions. Chinese Wikipedia also says the legend circulates 'from the Song dynasty on', and a Sotheby's article calls it an apocryphal story.\n\nSo we can say there's no reliable early source for it; we cannot say he surely did not die that way, because we have no detailed reliable record of his death.",
    "origin": "Li Bai loved wine and the moon, which fill his poems; later writers merged poet and ending into one romantic story that spread from the Song dynasty and was fixed by literary retellings.",
    "instead": "Say: 'Li Bai died at Dangtu and the sources don't detail the cause; the drunken moon-grasping death first appears in Northern Song writing and is legend.' Add 'it is said' when telling it.",
    "sources": [
      {
        "label": "Aisixiang — essay on the formation of the 'grasping the moon' legend (Li Yangbing's preface, Fan Chuanzheng's epitaph, the Tang Histories, Mei Yaochen's poem, Tang Zhiyan)",
        "url": "https://www.aisixiang.com/data/85828.html"
      },
      {
        "label": "Chinese Wikipedia — Li Bai (moon-grasping legend circulating from the Song dynasty)",
        "url": "https://zh.wikipedia.org/wiki/李白"
      },
      {
        "label": "Sotheby's — Reaching for the Moon: Reimagining the Death of a Legendary Poet (calls it an apocryphal story)",
        "url": "https://www.sothebys.com/en/articles/reaching-for-the-moon-reimaging-the-death-of-a-legendary-poet"
      }
    ]
  },
  "origin-dragon-boat-qu-yuan": {
    "belief": "People eat zongzi and race dragon boats at Duanwu to commemorate the drowned poet Qu Yuan",
    "truth": "The Qu Yuan story is a layer added to Duanwu later; both the sources and scholars point to earlier customs on the fifth day of the fifth month, such as warding off evil and dragon rites.",
    "detail": "Qu Yuan lived in the Warring States period (c. 340–278 BC). The best-known tale says the people of Chu raced boats to search for him, or threw rice into the river so fish would spare his body, giving us dragon boats and zongzi. But Wikipedia's survey of the festival notes that some modern research suggests the stories of Qu Yuan or Wu Zixu were superimposed onto pre-existing holiday traditions.\n\nSeveral people are in fact commemorated on this day. Beyond Qu Yuan, the Han-dynasty Stele of Cao E records the line 'on the fifth of the fifth month, welcoming Lord Wu', referring to rites for Wu Zixu in the Wu region, and the filial daughter Cao E is tied to the date too. Meanwhile, earlier texts treat the fifth month itself as a time for warding off pestilence: the Chinese Wikipedia summary points to the Xia Xiaozheng's mention of bathing with orchid herbs in the fifth month, and Fengsu Tongyi calling it an 'evil month'.\n\nWen Yiduo argued in 'Duanwu kao' and elsewhere that the day began as a dragon-totem festival of the Wu-Yue peoples of the lower Yangtze, with dragon-boat racing as a survival of totem rites. The theory has been very influential, though later scholars found it not fully convincing. The earliest explicit text tying Qu Yuan, the fifth day and thrown rice together is dated differently by different sources (some say the Han, others point to Wu Jun's Xu Qixie ji of the Liang dynasty), but either way it comes long after Qu Yuan's life. A safe summary: the festival's origin is unsettled, and Qu Yuan is its most moving layer rather than its only or earliest one.",
    "origin": "Qu Yuan's loyalty and tragic end struck a deep chord, and Sima Qian gave him a biography in the Shiji. Later generations tied a pre-existing festival about warding off evil, water and dragons to his fate, and that account became the most common explanation in schools and festival publicity.",
    "instead": "Say: 'Duanwu has several origin stories, and Qu Yuan's is the best known; its protective and dragon-related customs are probably older than him.' Remembering Qu Yuan at the festival is perfectly fine; just don't present it as the one and only origin.",
    "sources": [
      {
        "label": "Wikipedia — Duanwu Festival (origins: Qu Yuan, Wu Zixu, Cao E and earlier-festival theories)",
        "url": "https://en.wikipedia.org/wiki/Duanwu_Festival"
      },
      {
        "label": "Chinese Wikipedia — Duanwu Festival (multiple origin theories; Xia Xiaozheng, Fengsu Tongyi and the Qu Yuan texts)",
        "url": "https://zh.wikipedia.org/wiki/端午节"
      },
      {
        "label": "Tsinghua University — introduction to Wen Yiduo's 'Duanwu kao' and the dragon-worship theory",
        "url": "https://www.tsinghua.edu.cn/info/1365/81394.htm"
      }
    ]
  },
  "origin-vena-amoris-ring-finger": {
    "belief": "The wedding ring goes on the left ring finger because it has a 'vein of love' running straight to the heart",
    "truth": "No finger has a special vessel running straight to the heart; the explanation is an old writers' claim, and the Latin phrase 'vena amoris' itself first appears in English only in 1686.",
    "detail": "The Roman writer Macrobius (c. AD 400, Saturnalia) reported a doctor's claim that a nerve runs from the heart to the tip of the left ring finger. He said nerve, not vein. By the 7th century, Isidore of Seville wrote that people had begun wearing a ring on the fourth finger counting from the thumb because a vein there links it to the heart. The 12th-century Decretum of Gratian and John of Salisbury have similar passages, so this was an anatomical idea copied from book to book.\n\nThe term 'vena amoris' is, according to Wikipedia, first recorded in Henry Swinburne's treatise on marriage contracts, published in 1686; he cites unnamed ancient sources and an Egyptian connection, most likely meaning Macrobius. William Harvey's work on the circulation later left the idea of a dedicated finger-to-heart line untenable.\n\nOne caution: the story is used to explain where the ring goes, but there is no reliable single answer for why the tradition settled on that finger. The sources only show that ancient and medieval writers explained it this way, not that this was the real cause of the custom.",
    "origin": "The claim recurs in late-antique and medieval writing, shifts from nerve to vein, and was later renamed 'vein of love' in modern wedding culture, where it is a staple of jewellery marketing and wedding articles.",
    "instead": "Say: 'Ancient and medieval writers explained the ring finger this way; it's a romantic tradition, not anatomy.' Wear a ring on any finger you like; what matters is what it means to the two people.",
    "sources": [
      {
        "label": "Wikipedia — Vena amoris (Macrobius, Isidore, Swinburne 1686)",
        "url": "https://en.wikipedia.org/wiki/Vena_amoris"
      },
      {
        "label": "Word Histories — origin of 'the ring finger' and of French 'l'annulaire' (Macrobius, Isidore, John of Salisbury, Decretum Gratiani)",
        "url": "https://wordhistories.net/2016/12/07/annulaire/"
      }
    ]
  },
  "origin-valentine-lupercalia": {
    "belief": "Valentine's Day comes from the Roman festival of Lupercalia, or honors a saint martyred for secretly marrying lovers",
    "truth": "Almost nothing is known of St Valentine, the Lupercalia link lacks evidence, and the earliest recorded tie between Valentine's feast and romance is Chaucer in the 1380s.",
    "detail": "Feb 14 as a feast for martyrs named Valentine is recorded in the 8th-century Gelasian Sacramentary. But Wikipedia, relaying scholars, says that apart from his name and burial on the Via Flaminia on Feb 14, nothing is known of him; History.com quotes a researcher saying the early martyrdom accounts have 'not a word' about romance.\n\nThe Lupercalia claim (c. Feb 13–15) fares no better: Bruce Forbes and others say there is no evidence linking St Valentine's Day to Lupercalia's purification rites. Jack Oruch and Henry Ansgar Kelly traced such speculation largely to 18th-century antiquaries such as Alban Butler, from whom it hardened into 'fact'. History.com likewise says early accounts do not support the modern claim that Lupercalia was romantic.\n\nThe first recorded link between St Valentine's Day and love is Chaucer's Parliament of Fowls (c. 1382), where birds choose mates on the day. Kelly suggests Chaucer may have meant a different Valentine, whose feast is May 3, but that Feb 14 was better known and so became the romantic date; that part is still discussed by scholars.",
    "origin": "18th-century antiquaries joined St Valentine's Day to Lupercalia; such claims were then repeated in popular writing, and the commercial holiday later treated them as a ready-made origin.",
    "instead": "Say: 'The earliest known link between Valentine's Day and romance is Chaucer in the 14th century; the Lupercalia and martyr-romance stories have no solid sources.' 'According to legend' fits the evidence better than 'in fact'.",
    "sources": [
      {
        "label": "Wikipedia — Valentine's Day (St Valentine, Chaucer's Parliament of Fowls, scholarly assessment of Lupercalia)",
        "url": "https://en.wikipedia.org/wiki/Valentine%27s_Day"
      },
      {
        "label": "History.com — Livia Gershon, The real St. Valentine and the medieval romance of the holiday",
        "url": "https://www.history.com/articles/real-st-valentine-medieval"
      }
    ]
  },
  "origin-watt-kettle": {
    "belief": "James Watt saw a kettle lid rattle with steam and thereby invented the steam engine",
    "truth": "The Newcomen engine existed before Watt; his contribution was improvements such as the separate condenser (1765), and the kettle-inspiration story has an unclear source and looks like a later addition.",
    "detail": "Wikipedia is explicit: Watt did not invent the steam engine but greatly improved the efficiency of the existing Newcomen engine. In 1763, repairing a Newcomen model, he found that about three-quarters of the steam's thermal energy went into reheating the cylinder each cycle; in May 1765, crossing Glasgow Green, he conceived the separate condenser, keeping the cylinder hot and making engines up to about five times as fuel-efficient.\n\nAs for the kettle: Wikipedia suggests the story may have been created by Watt's son to embellish his father's legacy. The Science Museum's blog notes that it holds an object known as Watt's 'philosophising steam kettle' and relays the story that his steam work was inspired by a boiling kettle. All that can be said is that no reliable contemporary record of 'saw the lid lift and invented the engine' has been found.",
    "origin": "The 19th century liked to give great inventors a single flash of insight (the same kind of story as Newton's apple). The kettle tale is still told today, and a museum even keeps an object known as Watt's 'philosophising steam kettle'.",
    "instead": "Say: 'Watt didn't invent the steam engine; he made the existing Newcomen engine efficient, chiefly with the separate condenser.' The kettle can be told as a later legend with an unclear source.",
    "sources": [
      {
        "label": "Wikipedia — James Watt (kettle story; Newcomen engine; separate condenser, 1765)",
        "url": "https://en.wikipedia.org/wiki/James_Watt"
      },
      {
        "label": "Science Museum Group blog — Remembering James Watt ('philosophising steam kettle' and the kettle story)",
        "url": "https://blog.sciencemuseum.org.uk/remembering-james-watt/"
      }
    ]
  },
  "origin-edison-invented-lightbulb": {
    "belief": "Thomas Edison invented the light bulb",
    "truth": "Several people had made incandescent lamps before Edison, and Swan demonstrated a carbon-filament lamp in 1878–79; Edison's achievement was making it durable, practical and part of a whole supply system.",
    "detail": "The Edison Papers project (Rutgers) says experimenters had struggled for about forty years before Edison began in 1878; the problem was getting a filament hot enough to give light without melting, oxidizing or drawing too much power. Earlier work includes Davy's platinum strip in 1802, De la Rue's platinum coil in a vacuum tube in 1840, and Joseph Swan in Britain, who demonstrated a carbon-rod lamp in December 1878 and again in early 1879.\n\nWhat Edison did was turn it into a product: he reasoned that lamps needed high resistance to save costly copper; from March 1879 he isolated the filament in a vacuum bulb; on 21–22 October 1879 a carbonized cotton thread glowed in vacuum (Wikipedia records about 13.5 hours), and he later found carbonized bamboo could last over 1,200 hours; and the lamps were wired in parallel so one could go out without affecting the others.\n\nPatents were not one-sided either: the two companies merged in Britain as the Edison and Swan United Electric Company; in the US the Patent Office in 1883 ruled Edison's patents invalid on prior art, and only in 1889 did a judge uphold the claim to a 'filament of carbon of high resistance'. Another commonly cited forerunner, Heinrich Göbel's 1850s lamps, was concluded by 2007 research to be fictitious.",
    "origin": "Edison was good at packaging, manufacturing and storytelling; Menlo Park and the power system built around it made him 'the man who invented the lamp', and textbooks and press compressed a relay of inventors in several countries into one name.",
    "instead": "Say: 'Edison didn't invent the incandescent lamp; he and his team made it durable, commercial and connectable to a grid.' Mention Swan too, whose British company merged with Edison's.",
    "sources": [
      {
        "label": "Thomas A. Edison Papers (Rutgers) — Electric Lamp (forty years of earlier experiments; high resistance, vacuum, carbonized cotton Oct 1879, parallel circuits)",
        "url": "https://edison.rutgers.edu/life-of-edison/inventions?catid=91&id=531%3Aelectric-lamp&view=article"
      },
      {
        "label": "Wikipedia — Incandescent light bulb (Davy, De la Rue, Swan, Göbel, patent disputes)",
        "url": "https://en.wikipedia.org/wiki/Incandescent_light_bulb"
      }
    ]
  },
  "origin-archimedes-eureka-bath": {
    "belief": "Archimedes discovered buoyancy in his bath and ran naked through the streets shouting 'Eureka'",
    "truth": "The story first appears in Vitruvius, about two centuries after Archimedes, and not in his own works; whether the measurement it describes could actually work has long been debated.",
    "detail": "Vitruvius tells it in the preface to Book IX of De Architectura: King Hiero of Syracuse commissioned a gold votive crown, suspected the goldsmith of mixing in silver, and asked Archimedes to examine it. Entering a bath, Archimedes saw the water overflow, grasped the method, leapt out, ran home naked and kept shouting the Greek 'εὑρηκα' ('I have found it'). Wikipedia notes that the anecdote appears in none of Archimedes' surviving mathematical works and that Vitruvius wrote around two centuries later.\n\nThe Museo Galileo exhibit says the method Vitruvius attributes to Archimedes 'has been the focus of lively scholarly debate ever since'. One criticism Wikipedia relays is that a crown with only a little silver would displace a barely different volume of water, hard to detect with ancient tools. Another ancient source, the anonymous poem Carmen de Ponderibus (c. 5th century), describes weighing the objects on a balance immersed in water, closer to the principle in Archimedes' On Floating Bodies.\n\nA safe reading is that the buoyancy principle is Archimedes' own, documented in his writings, while the bathtub scene and the shout are a later legend whose details cannot be checked against contemporary records.",
    "origin": "The tale was passed on by Vitruvius and later writers such as Plutarch and became the classic picture of the sudden flash of insight; in modern times textbooks and popular science retold it until the details looked settled.",
    "instead": "Say: 'The buoyancy principle is Archimedes' own, in his writings; the bath-and-crown story comes from Vitruvius two centuries later and is best told as a legend.'",
    "sources": [
      {
        "label": "Vitruvius, De Architectura, Book IX preface (Thayer edition, University of Chicago)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/9*.html"
      },
      {
        "label": "Wikipedia — Archimedes (source of the crown story, absence from his works, On Floating Bodies, Carmen de Ponderibus)",
        "url": "https://en.wikipedia.org/wiki/Archimedes"
      },
      {
        "label": "Museo Galileo — Vitruvius and Archimedes (scholarly debate over the method)",
        "url": "https://exhibits.museogalileo.it/archimedes/section/VitruviusArchimedes.html"
      },
      {
        "label": "Wikipedia — Eureka (word) (criticism that the displacement difference would be hard to measure; Vitruvius and Plutarch)",
        "url": "https://en.wikipedia.org/wiki/Eureka_(word)"
      }
    ]
  },
  "origin-nian-beast": {
    "belief": "Firecrackers and red couplets at Spring Festival come from scaring away a fierce monster called Nian",
    "truth": "The Nian monster cannot be found in classical texts; the earliest written trace found so far dates to the 1930s, and the standard version was fixed by a 1980 newspaper article.",
    "detail": "Folklore researcher Zhu Chunxiang's survey (published by The Paper) lays out the written trail found so far: in January 1933, Sun Yusheng (pen name Haishang Shushengsheng) mentioned in the newspaper Jingangzuan a dog-like creature chained to a pillar, linked to Ziwei-star New Year pictures; on 31 December 1939 Shen Bao ran 'The Legend of New Year' signed 'Shen'; on 16 February 1980 People's Daily published Zhao Cifeng and Kang Xinmin's 'The Legend and Customs of New Year', which set the now-familiar version where Nian fears noise, red and fire.\n\nA piece on China Writers' Network, relaying research, likewise says the Nian tale can be traced back only to roughly the 1930s, having circulated orally before then without authoritative written records, which is why local versions vary; it was through newspapers and popular books from the 1980s that it became uniform and widespread.\n\nA caution: 'not found in old books' does not mean nobody ever told it before; oral legends leave few traces. Researchers speculate it may derive from the beast in Ziwei-star New Year pictures plus the idea of the 'year-end pass' (debt collection). What can be said is that describing it as an ancient origin thousands of years old has no written evidence at present.",
    "origin": "The story was retold through 20th-century newspapers, picture books and later animation until it became the 'standard answer' for Spring Festival customs (firecrackers, red decorations, staying up late).",
    "instead": "Say: 'Nian is a widely told story, but the earliest written record found is from the 1930s.' Tell it to children as a story.",
    "sources": [
      {
        "label": "The Paper (Pengpai) — Zhu Chunxiang on the documentary sources of the Nian legend (Jingangzuan 1933, Shen Bao 1939, People's Daily 1980)",
        "url": "https://www.thepaper.cn/newsDetail_forward_2778438"
      },
      {
        "label": "China Writers' Network — article on the origin and earliest record of the Nian legend (2025)",
        "url": "https://www.chinawriter.com.cn/n1/2025/0209/c442005-40415244.html"
      }
    ]
  },
  "origin-posh-port-out-starboard-home": {
    "belief": "'Posh' stands for 'Port Out, Starboard Home', the shady cabins wealthy passengers booked on ships to India",
    "truth": "No ticket stamped POSH and no shipping-company record has ever been found; the explanation first appears in 1932, long after the word was in English.",
    "detail": "The tale says that on liners between Britain and India the rich booked port-side cabins outbound and starboard-side homeward to avoid the sun, and their tickets were stamped POSH. The WordOrigins.org entry puts it bluntly: an excellent story, but no tickets with posh stamped on them have ever been found and company records show no sign of the phrase. It also notes that the explanation did not appear until 1932, by which time the word had long been established.\n\nWordOrigins' likelier sources are two related senses. One is money, from Angloromani posh ('half', as in a halfpenny), with 1830 court records already using it for money. The other is 'smart, stylish', possibly from Urdu safed-pōš ('white-clothed', i.e. well-dressed), with 1914 military slang using it for superior clothing. Earlier still, in 1801, Posh was merely a character's name in a play. Wikipedia's list of false etymologies likewise says posh probably derives from 19th-century slang for a dandy, originally underworld slang for money.\n\nTwo similar 'acronym' stories fail too: golf is not 'Gentlemen Only, Ladies Forbidden', since the word existed in Middle Scots, and tip is not 'To Insure Promptness', since the word dates to the 17th century while acronyms were nearly non-existent in English until the mid-20th. The real sources of these words are not fully settled, but 'not an acronym' is well supported.",
    "origin": "'Each letter stands for a word' tales sound clever and visual and involve no real people, so they pass easily through guidebooks and chat; acronyms only became common in English in the 20th century, so applying one to an older word is an after-the-fact reconstruction.",
    "instead": "Say: 'The origin of posh is uncertain; the better-supported view is that it grew from slang for money and for smart dress; there is no documentary support for Port Out, Starboard Home.' When told 'X is really an acronym', ask when it first appears and whether any physical evidence exists.",
    "sources": [
      {
        "label": "WordOrigins.org — Posh (no POSH tickets, 1932 first appearance of the claim, Romani and Urdu sources)",
        "url": "https://www.wordorigins.org/big-list-entries/posh"
      },
      {
        "label": "Wikipedia — List of common false etymologies of English words (posh, golf, tip)",
        "url": "https://en.wikipedia.org/wiki/List_of_common_false_etymologies_of_English_words"
      }
    ]
  },
  "origin-cocktail-word-legends": {
    "belief": "The word 'cocktail' comes from a Revolutionary War tavern-keeper Betsy Flanagan decorating glasses with cock tail feathers (or from the French egg cup, coquetier)",
    "truth": "Betsy Flanagan is a fictional character and the egg-cup story fails on dates; where the word really comes from is unsettled, with the better-supported guess involving horses with upright tails.",
    "detail": "The earliest printed uses of 'cocktail' are 1798 in London's Morning Post and Gazetteer and 1803 in a US agricultural paper; on 13 May 1806 the editor of The Balance and Columbian Repository replied to a reader's question with the earliest known definition: a stimulating liquor of spirits, sugar, water and bitters.\n\nBetsy Flanagan (a Virginia tavern about 1779 where drinks were stirred with feathers): VinePair, citing historian William Grimes, says she was actually a character in James Fenimore Cooper's novel The Spy. The coquetier story (Antoine Peychaud serving drinks in French egg cups that customers mispronounced): his business opened only in 1834, decades after the word had been defined.\n\nThe better-supported account in the Difford's Guide and VinePair surveys: following the Oxford English Dictionary, a 'cocktail' was a horse with a docked, upright tail, usually of mixed breeding, and the sense of 'mixed' passed to adulterated drinks; the cocktail historian David Wondrich favours British sporting slang about stimulating tired horses. This is still conjecture, and both surveys say no definitive origin has been established; other tales (such as Mexican cola de gallo) rest on a single 1936 source.",
    "origin": "Betsy's story comes from Cooper's novel The Spy, yet later tellings repeated it as fact; the egg-cup story was devised long after 'cocktail' was already in use.",
    "instead": "Say: 'The word goes back to at least 1798 and its origin is unsettled; the popular Betsy and egg-cup tales both have clear holes.'",
    "sources": [
      {
        "label": "Difford's Guide — Origins of the word cocktail (1798, 1803, 1806; OED horse-tail theory; assessment of theories)",
        "url": "https://www.diffordsguide.com/encyclopedia/2292/cocktails/origins-of-the-word-cocktail"
      },
      {
        "label": "VinePair — The term 'cocktail' and its disputed origins (Betsy Flanagan as novel character; Peychaud 1834; Wondrich's view)",
        "url": "https://vinepair.com/articles/term-cocktail-disputed-origins/"
      },
      {
        "label": "Wikipedia — Cocktail (etymology: disputed; early 'stimulating' uses)",
        "url": "https://en.wikipedia.org/wiki/Cocktail"
      }
    ]
  },
  "origin-sandwich-gambling-earl": {
    "belief": "The sandwich was invented by the Earl of Sandwich so he could keep gambling without leaving the card table",
    "truth": "The gambling tale rests on one French travel writer's anecdote, which the earl's biographer finds unsupported; bread-and-filling foods were not his invention, though the name very likely does come from him.",
    "detail": "The usual version says John Montagu, 4th Earl of Sandwich, gambled for a whole day eating only beef between toasted bread, and others began ordering 'the same as Sandwich'. The source is the French writer Pierre-Jean Grosley's account of his 1765 stay in London, published in the early 1770s; it describes a minister gaming for 24 hours, without naming him.\n\nThe naval historian N. A. M. Rodger, in his biography of the earl, says there is no supporting evidence for the piece of gossip and it does not seem likely to have any foundation, especially since in 1765 Sandwich was a busy Cabinet minister; he thinks the earl more probably ate this way at his desk. Word Histories notes that the earliest known use of the word 'sandwich' is in Edward Gibbon's 1762 diary, which does not mention the earl, but the word is almost certainly named for him, as there is no other plausible explanation.\n\nHistory.com also stresses that the earl was not the first to think of the idea; bread-wrapped fillings existed in many places long before. A safe summary: his name stuck to the food, and how that came about cannot be settled from the surviving sources.",
    "origin": "Grosley's book describes only an unnamed minister gaming for 24 hours; later retellings attached it to the Earl of Sandwich, and gambling, 24 hours and 'the same as Sandwich' hardened into fixed plot, and into the thing the earl, better known for naval and political roles, is most remembered for.",
    "instead": "Say: 'The sandwich is named after the Earl of Sandwich, but he didn't invent bread with fillings; the gambling story is an 18th-century anecdote his biographer doesn't believe.'",
    "sources": [
      {
        "label": "Word Histories — history of the word 'sandwich' (Gibbon 1762, Grosley's Londres, Rodger's comment)",
        "url": "https://wordhistories.net/2017/03/23/sandwich/"
      },
      {
        "label": "History.com — Who Invented the Sandwich? (earl not the first; Grosley's anecdote may be invented)",
        "url": "https://www.history.com/.amp/news/sandwich-inventor-john-montagu-earl-of-sandwich"
      },
      {
        "label": "Wikipedia — John Montagu, 4th Earl of Sandwich (Grosley's account; Rodger's work-desk theory)",
        "url": "https://en.wikipedia.org/wiki/John_Montagu,_4th_Earl_of_Sandwich"
      }
    ]
  },
  "origin-toast-clink-poison": {
    "belief": "People clink glasses so the drinks splash into each other's cup, to guard against poisoning",
    "truth": "There is no evidence for this; clinking has only about 300 years of history, long after toasting began, and toasting itself goes back to ancient libations.",
    "detail": "Wikipedia says that the account (clinking makes each drink spill into the other's) has 'no real evidence'; Mental Floss adds that people have only been clinking glasses for about 300 years, long after toasting was born, so poison testing is unlikely to be the cause. The same article says explanations such as driving away evil spirits with the noise also lack credible evidence.\n\nTwo better-supported explanations: toasting itself is probably a secular vestige of ancient sacrificial libations, according to the International Handbook on Alcohol and Culture as cited by Wikipedia; and the word 'toast' became attached to the custom in the 17th century from spiced toast used to flavour drinks, with a lady's name likened to the seasoning. As for the clink, Mental Floss relays the view that once people moved from a shared 'loving cup' to individual glasses, bringing the glasses together symbolically reunited the drink as one. That is an interpretation, not a settled fact.",
    "origin": "'To avoid poison' sounds reasonable and has a touch of court intrigue, so it became the favourite table-talk explanation; it reflects people's habit of inventing reasons for customs rather than a documented cause.",
    "instead": "Say: 'Nobody knows for sure how clinking began; the poison story has no evidence, and clinking is much younger than toasting.'",
    "sources": [
      {
        "label": "Wikipedia — Toast (honor) (clink-and-poison claim 'no real evidence'; libation theory; the word 'toast')",
        "url": "https://en.wikipedia.org/wiki/Toast_(honor)"
      },
      {
        "label": "Mental Floss — Why do we toast and clink glasses? (about 300 years of clinking; poison and spirit theories unsupported)",
        "url": "https://www.mentalfloss.com/culture/why-do-we-toast-celebrate"
      }
    ]
  },
  "origin-hanshi-jie-zitui": {
    "belief": "The Cold Food Festival bans fire and eats cold food to honour Jie Zitui, who died when the Duke of Jin set the mountain ablaze to force him out",
    "truth": "The story of Jie Zitui burning to death is absent from the early sources, the earliest record of the festival comes about 600 years after him, and scholars differ over whether the fire ban has an older origin.",
    "detail": "According to Wikipedia's account, the earliest record of the festival is in Huan Tan's New Discussions (c. 1st century AD), saying residents of Taiyuan avoided fire for five days around midwinter to honour Jie Zitui, about six hundred years after the Spring and Autumn period. In the earlier Zuozhuan, Jie Zitui withdraws voluntarily after feeling overlooked; there is no death by fire. A later Han biography has the official Zhou Ju criticizing locals for fire-avoidance that cost lives, showing the custom was strictly kept by then.\n\nOther scholars argue the roots lie in an older 'changing fire' practice: Du Gongzhan linked it to the Rites of Zhou's rule that in mid-spring wooden bells enforce a fire ban, and China News introduces it as extinguishing old fires and drilling new ones in dry early spring, with cold food eaten meanwhile; they see the Jie Zitui tale as added later. Wikipedia, however, says such alternative theories are 'unlikely accurate', because early sources consistently tie the festival to Jie Zitui and the theories lean on the spring timing, when the festival originally fell in midwinter.\n\nSo scholars disagree: what can be said is that the burning episode is late; whether the fire ban existed first and was attached to Jie Zitui, or was tied to him from the start, is unsettled.",
    "origin": "Jie Zitui went from a man who withdrew when overlooked to a model of loyalty who cut flesh to feed his lord, refused rewards and burned to death; once the festival drew close to Qingming and merged with it, the story entered the explanation of Qingming too.",
    "instead": "Say: 'There are two main explanations for the Cold Food Festival: commemorating Jie Zitui, or an older fire-changing custom; the 'burned out of the mountain' detail is not in the early sources.'",
    "sources": [
      {
        "label": "Wikipedia — Cold Food Festival (Huan Tan; Zuozhuan's Jie Zitui; Zhou Ju; alternative theories of Du Gongzhan, de Groot, Frazer)",
        "url": "https://en.wikipedia.org/wiki/Hanshi_Festival"
      },
      {
        "label": "China News — two accounts of the Cold Food Festival's origin (Jie Zitui and the ancient fire-changing custom)",
        "url": "https://www.chinanews.com.cn/life/2022/04-02/9718038.shtml"
      },
      {
        "label": "The World of Chinese — China's ancient Cold Food Festival (the standard Jie Zitui legend)",
        "url": "https://www.theworldofchinese.com/2018/04/chinas-ancient-cold-food-festival-is-not-too-hot/"
      }
    ]
  },
  "origin-thomas-crapper-flush-toilet": {
    "belief": "Thomas Crapper invented the flush toilet, and the English word 'crap' comes from his name",
    "truth": "Crapper did not invent the flush toilet, and the word 'crap' is older than he was; he did have real inventions, such as the floating ballcock and the U-bend.",
    "detail": "Wikipedia says Crapper held nine patents, three of them for water-closet improvements such as the floating ballcock, but none for the flush toilet itself; his advertising even implied he invented the siphonic flush, and one ad cited a patent number that actually belonged to Albert Giblin in 1898. He did improve the drain trap in 1880 with the U-bend, opened the world's first bathroom showroom on King's Road, and won several royal warrants.\n\nThe 'crap' story (American soldiers in the First World War saw his name on cisterns and began saying 'going to the crapper') fails as well: the word long predates him. The WordOrigins.org entry cites a manuscript copied before 1425 where 'crappys' means mill chaff, with earlier Anglo-Norman forms such as chrape and crappe meaning rubbish or chaff; its application to excrement is recorded in the 19th century (the OED's first such use is 1846, about ten years after Crapper's birth). The word's ultimate source is still uncertain, with French and Dutch influences likely.\n\nWordOrigins' view is that his name, so apt for his trade, may have helped the word spread but was not its source.",
    "origin": "The coincidence of surname and trade, together with his genuine sanitary-ware business, made 'Crapper invented the toilet' a widely repeated piece of trivia, often joined to the origin of the word 'crap'.",
    "instead": "Say: 'Crapper was a real sanitary-ware businessman who improved toilet parts but did not invent the flush toilet; the word crap existed before him.'",
    "sources": [
      {
        "label": "Wikipedia — Thomas Crapper (nine patents, no flush-toilet patent, the U-bend, misleading ads; 'crap' predates him)",
        "url": "https://en.wikipedia.org/wiki/Thomas_Crapper"
      },
      {
        "label": "WordOrigins.org — Crap (pre-1425 manuscript; Anglo-Norman and Dutch roots; 19th-century excretory sense)",
        "url": "https://www.wordorigins.org/big-list-entries/crap"
      }
    ]
  },
  "world-einstein-compound-interest": {
    "belief": "\"Compound interest is the eighth wonder of the world.\" — Albert Einstein",
    "truth": "No source has been found for Einstein saying this. The earliest close match is a 1925 advertisement for a US savings-and-loan company.",
    "detail": "Quote Investigator's earliest close match is an unsigned 1925 advertisement for the Equity Savings & Loan Company in the Cleveland Plain Dealer (Ohio): \"The Eighth Wonder of the World—is compound interest.\" Similar ads followed: a 1929 bank ad, a 1965 Wall Street Journal ad crediting Baron Rothschild, and a 1981 newspaper crediting Rockefeller.\n\nThe earliest Einstein attribution found is in a 1988 newspaper. Princeton University Press's The Ultimate Quotable Einstein lists the line under \"Probably Not By Einstein\". Quote Investigator found no substantive evidence that Einstein, Rothschild or Rockefeller used it, and suspects an anonymous copywriter.\n\nTo be fair, this shows an absence of evidence, not proof that Einstein never said it. But no document records him saying it.",
    "origin": "Financial advertising likes borrowed authority, so an unsigned line was reassigned to Rothschild, Rockefeller and finally Einstein (first recorded attribution 1988), and then copied across personal-finance writing.",
    "instead": "If you want to cite it, say \"often attributed to Einstein, no source found; earliest known in a 1925 savings ad\". To make the point about compounding, show the formula and real numbers instead.",
    "sources": [
      {
        "label": "Quote Investigator, 2019 — The Eighth Wonder of the World Is Compound Interest",
        "url": "https://quoteinvestigator.com/2019/09/09/interest/"
      }
    ]
  },
  "world-einstein-insanity-definition": {
    "belief": "\"Insanity is doing the same thing over and over again and expecting different results.\" — Albert Einstein",
    "truth": "There is no evidence Einstein said it. The earliest versions found are from 1981, in addiction-recovery settings.",
    "detail": "Quote Investigator's earliest strong matches are both from 1981: in October a Knoxville, Tennessee newspaper reported an Al-Anon attendee saying it, and in November a Narcotics Anonymous pamphlet had \"Insanity is repeating the same mistakes and expecting different results.\" A 1983 novel by Rita Mae Brown, Sudden Death, also has a character say it.\n\nAttributions to Einstein start appearing in newspapers around 1990, decades after his death in 1955. The Ultimate Quotable Einstein lists it under \"Misattributed to Einstein\".\n\nBecause twelve-step groups are anonymous, who first said it cannot be established. What can be said is that it circulated in recovery circles in 1981, before any Einstein attribution.",
    "origin": "It probably spread by word of mouth in recovery groups, then into self-help books; from about 1990 it was given Einstein's name because a famous genius makes a line sound weightier.",
    "instead": "Write \"a saying from addiction-recovery circles, recorded by 1981\", or leave it unsigned. It is also not a clinical definition, and repeated attempts are often exactly how learning works.",
    "sources": [
      {
        "label": "Quote Investigator, 2017 — Insanity Is Doing the Same Thing Over and Over Again and Expecting Different Results",
        "url": "https://quoteinvestigator.com/2017/03/23/same/"
      }
    ]
  },
  "world-einstein-bees": {
    "belief": "\"If the bee disappeared off the face of the earth, man would have only four years left to live.\" — Albert Einstein",
    "truth": "No document records Einstein saying this. The earliest Einstein attribution is from a French periodical in 1965, a decade after his death.",
    "detail": "Quote Investigator's timeline: in 1941 the Canadian Bee Journal printed \"Remove the bee from the earth and at the same stroke you remove at least one hundred thousand plants\", with no four-year figure and no Einstein. In May 1965 the French periodical La Vie des Bêtes et l'Ami des Bêtes first tied a four-year deadline for humanity to Einstein, and a June 1965 bee magazine repeated it. In January 1994 The Scotsman quoted a pamphlet from the National Union of French Apiculture using his name.\n\nThe Ultimate Quotable Einstein files it under \"Probably Not by Einstein\". Some sites credit Maeterlinck's 1901 Life of the Bee, but Quote Investigator does not give the four-year line to him; he wrote about plants that depend on bees.\n\nPollinators matter for many crops, but the four-year figure has no scientific calculation behind it. This entry is about the attribution only.",
    "origin": "Beekeeping and conservation groups wanted a striking line, and Einstein's name gave it a scientific air. It appeared in French bee journals from the 1960s and reached English via a 1990s apiculture pamphlet.",
    "instead": "Say \"attributed to Einstein; earliest known in a 1965 French beekeeping journal; no source\". For the substance, cite published data on pollinator-dependent crops.",
    "sources": [
      {
        "label": "Quote Investigator, 2013 — If the Bee Disappeared Off the Face of the Earth, Man Would Only Have Four Years Left To Live",
        "url": "https://quoteinvestigator.com/2013/08/27/einstein-bees/"
      }
    ]
  },
  "world-voltaire-defend-to-death": {
    "belief": "\"I disapprove of what you say, but I will defend to the death your right to say it.\" — Voltaire",
    "truth": "The sentence was written by the English author Evelyn Beatrice Hall in 1906, and she later said it was her own wording, not Voltaire's.",
    "detail": "In 1906 Hall, writing as S. G. Tallentyre, published The Friends of Voltaire. Describing the 1758 burning of Helvétius's book De l'esprit, she wrote this sentence as a summary of Voltaire's attitude, but put it in quotation marks. Quote Investigator found nothing like it in Voltaire's writings.\n\nIn 1939 Hall wrote to the scholar Burdette Kinne that the phrase \"is my own expression and should not have been put in inverted commas\", and apologised for misleading him.\n\nSo the accurate description is a summary of Voltaire's stance: consistent with his advocacy of tolerance, but in Hall's words.",
    "origin": "An author's neat paraphrase of a historical figure's attitude, wrapped in quotation marks, was so quotable that later writers copied it as his own words.",
    "instead": "Cite it as \"Evelyn Beatrice Hall's summary of Voltaire's attitude (1906)\", or \"often attributed to Voltaire, actually Hall\".",
    "sources": [
      {
        "label": "Quote Investigator, 2015 — I Disapprove of What You Say, But I Will Defend to the Death Your Right to Say It",
        "url": "https://quoteinvestigator.com/2015/06/01/defend-say/"
      }
    ]
  },
  "world-marie-antoinette-brioche": {
    "belief": "\"Let them eat cake.\" — Marie Antoinette",
    "truth": "There is no evidence she said it. Rousseau recorded a similar anecdote about an unnamed \"great princess\" in the 1760s, and it was pinned on her about fifty years after her death.",
    "detail": "Rousseau wrote the first six books of his Confessions in 1765 and they were published in 1782. He recalls a \"great princess\" who, told that peasants had no bread, said \"Qu'ils mangent de la brioche\". He never names her and may have invented the anecdote. Marie Antoinette was then a child in Austria.\n\nAccording to Wikipedia's account, the earliest link to her is Alphonse Karr in 1843, roughly fifty years after her execution, and revolutionaries did not use the line against her. Antonia Fraser's biography reports that Louis XVIII's family thought the story older still, about Maria Theresa, wife of Louis XIV.\n\nThe Chinese counterpart, \"why not eat meat porridge\", comes from the Book of Jin, about Emperor Hui of Jin (259–307) asking why starving people did not eat meat gruel. It is a different story about a different ruler, of the same out-of-touch-elite type.",
    "origin": "The out-of-touch-ruler anecdote circulates in many cultures and tends to be pinned on the most disliked ruler available. In 19th-century France it settled on Marie Antoinette.",
    "instead": "Say \"attributed to her, with no contemporary evidence; Rousseau tells a similar story about an unnamed princess\". For a documented case of elite indifference, use history rather than the legend.",
    "sources": [
      {
        "label": "Wikipedia — Let them eat cake (Rousseau's Confessions, Karr 1843, Emperor Hui of Jin)",
        "url": "https://en.wikipedia.org/wiki/Let_them_eat_cake"
      },
      {
        "label": "Professor Buzzkill — Quote or No Quote: \"Let Them Eat Cake\", 2019",
        "url": "https://professorbuzzkill.com/2019/07/09/quote-or-no-quote-let-them-eat-cake/"
      }
    ]
  },
  "world-burke-evil-triumph": {
    "belief": "\"The only thing necessary for the triumph of evil is for good men to do nothing.\" — Edmund Burke",
    "truth": "It is not found in Burke's writings. The earliest close match is from a speech in 1916.",
    "detail": "Quote Investigator quotes Burke's real 1770 line from Thoughts on the Cause of the Present Discontents: \"When bad men combine, the good must associate; else they will fall, one by one, an unpitied sacrifice in a contemptible struggle.\" It is related, but not the popular sentence. In 1867 John Stuart Mill, in his St Andrews address, wrote \"Bad men need nothing more to compass their ends, than that good men should look on and do nothing\", which is closer.\n\nThe earliest close match to the modern wording is from Rev. Charles F. Aked in October 1916, speaking on alcohol restriction: \"for evil men to accomplish their purpose it is only necessary that good men should do nothing.\" Sir R. Murray Hyslop first credited the modern form to Burke in 1920, and President Kennedy attributed it to Burke in 1961.\n\nQuote Investigator is cautious: the record is too incomplete to say who crafted it, and Aked may have adapted Burke or Mill.",
    "origin": "Burke and Mill both wrote related ideas. A tighter version took shape in the early 1900s and was assigned to Burke, a famous name for this theme, then spread widely after Kennedy cited it in 1961.",
    "instead": "Say \"often attributed to Burke; earliest close match 1916 (Aked); Mill (1867) and Burke (1770) wrote related lines\". To quote Burke himself, use his 1770 sentence.",
    "sources": [
      {
        "label": "Quote Investigator, 2010 — The Only Thing Necessary for the Triumph of Evil is that Good Men Do Nothing",
        "url": "https://quoteinvestigator.com/2010/12/04/good-men-do/"
      }
    ]
  },
  "world-well-behaved-women": {
    "belief": "\"Well-behaved women rarely make history.\" — Marilyn Monroe",
    "truth": "It comes from historian Laurel Thatcher Ulrich, in an academic article in 1976. Monroe is not the source.",
    "detail": "Quote Investigator traced it to Ulrich's article \"Vertuous Women Found: New England Ministerial Literature, 1668-1735\" in American Quarterly, vol. 28, no. 1 (Spring 1976): \"Well-behaved women seldom make history\". The word was \"seldom\", not \"rarely\" or \"never\". The article concerns funeral sermons for \"virtuous\" women in colonial New England; the line is a scholarly observation that such women left little historical record.\n\nIt was later reworded to \"rarely\" and credited to Monroe, Eleanor Roosevelt, Gloria Steinem and many others. The earliest Monroe attribution Quote Investigator found is a 2002 book, Born on a Rotten Day by Hazel Dixon-Cooper.\n\nUlrich later became a Pulitzer-winning Harvard historian. She has said that once words are written they are no longer entirely yours, and people may interpret them as they wish.",
    "origin": "A line from a scholarly paper, detached from context, became a slogan on mugs and posters; since the author mattered little to the audience, it picked up famous women's names.",
    "instead": "Cite \"Laurel Thatcher Ulrich, 1976\". Remember the original sense: it is about who history records, not a call to break rules.",
    "sources": [
      {
        "label": "Quote Investigator, 2012 — Well-Behaved Women Seldom Make History",
        "url": "https://quoteinvestigator.com/2012/11/03/well-behaved-women/"
      }
    ]
  },
  "world-aristotle-we-are-what-we-repeatedly-do": {
    "belief": "\"We are what we repeatedly do. Excellence, then, is not an act, but a habit.\" — Aristotle",
    "truth": "It is Will Durant's 1926 summary of Aristotle's ideas in The Story of Philosophy, not Aristotle's own wording.",
    "detail": "In The Story of Philosophy (1926), discussing Aristotle's ethics, Durant writes that excellence is won by training and habituation: we do not act rightly because we have virtue, but have it because we acted rightly; \"we are what we repeatedly do. Excellence, then, is not an act but a habit.\" The quoted fragments inside his passage are from the Nicomachean Ethics; \"we are what we repeatedly do\" is Durant's own summary. Wikiquote's Will Durant page places the related passage near p. 87.\n\nAristotle really does argue in Nicomachean Ethics Book II that moral excellence results from habit and custom. So the line is Aristotelian in spirit, not in wording.",
    "origin": "Durant was a best-selling popular philosopher whose summary is more memorable than any translation, and \"Durant summarising Aristotle\" gradually shrank to \"Aristotle said\".",
    "instead": "Cite \"Will Durant's summary of Aristotle's ethics, The Story of Philosophy, 1926\". To quote Aristotle, use the Nicomachean Ethics Book II passage on virtue and habit.",
    "sources": [
      {
        "label": "Wikipedia — The Story of Philosophy (source of the quotation)",
        "url": "https://en.wikipedia.org/wiki/The_Story_of_Philosophy"
      },
      {
        "label": "Wikiquote — Will Durant (related passage in The Story of Philosophy)",
        "url": "https://en.wikiquote.org/wiki/Will_Durant"
      }
    ]
  },
  "world-napoleon-china-sleeping": {
    "belief": "\"China is a sleeping lion. Let her sleep, for when she wakes the world will shake.\" — Napoleon",
    "truth": "Napoleon specialists find no evidence he said it. The earliest English version found is from an 1888 newspaper that does not mention him.",
    "detail": "According to Wikipedia's summary, Peter Hicks of the Fondation Napoléon states that Napoleon never said \"Let China sleep, for when she wakes, the world will tremble\" and found no reference to a sleeping dragon in his recorded speeches or writings. John Fitzgerald of the Australian National University says that \"in all likelihood\" Napoleon never uttered the words attributed to him.\n\nThe oldest known English \"China is a sleeping giant\" appeared in the New York Journal of Commerce in 1888, without Napoleon. The \"sleeping lion\" variant first appears in the Sydney Morning Herald in 1890, indirectly linking Napoleon via a speech by a Queensland politician.\n\nThis is an absence of evidence, not proof he never thought it. But it is absent from his records and the earliest versions postdate him by decades.",
    "origin": "Late-19th-century Western writers loved the \"sleeping China\" image, and attaching it to Napoleon lent it dramatic authority as a century-old prophecy. 20th-century journalism then repeated it.",
    "instead": "Say \"attributed to Napoleon; specialists have not found it in his writings; the earliest similar English line is from 1888\". For China's rise, cite concrete history or data.",
    "sources": [
      {
        "label": "Wikipedia — China is a sleeping giant (Hicks and Fitzgerald; earliest 1888/1890 instances)",
        "url": "https://en.wikipedia.org/wiki/China_is_a_sleeping_giant"
      }
    ]
  },
  "world-gandhi-be-the-change": {
    "belief": "\"Be the change you wish to see in the world.\" — Mahatma Gandhi",
    "truth": "It is not found in Gandhi's writings. The earliest close match is from a 1974 book by the American educator Arleen Lorrance.",
    "detail": "Quote Investigator's earliest close match is from educator Arleen Lorrance in 1974, in a chapter called \"The Love Project\". Minister Ernest Troutner cited the principle in 1975 and Diane Kennedy Pike published it in 1976. The first (incorrect) Gandhi attribution found is from 1987, and in 2006 the Gandhi Institute confirmed there is no reliable documentary evidence for it in his writings.\n\nGandhi did write something related in 1913: \"If we could change ourselves, the tendencies in the world would also change. As a man changes his own nature, so does the attitude of the world change towards him.\" That is the same idea in other words, not the popular slogan.\n\nSo the thought has a Gandhian flavour, but the wording belongs to Lorrance.",
    "origin": "1970s American movement culture spread slogans on stickers and posters; Gandhi symbolised nonviolent self-change, so the line drifted to him, with the first recorded attribution in 1987.",
    "instead": "Quote Gandhi's 1913 passage, or credit \"Arleen Lorrance, 1974\". If you use the slogan, say it is often attributed to Gandhi but dates from 1970s writing.",
    "sources": [
      {
        "label": "Quote Investigator, 2017 — Be the Change You Wish to See in the World",
        "url": "https://quoteinvestigator.com/2017/10/23/be-change/"
      }
    ]
  },
  "world-gandhi-first-they-ignore-you": {
    "belief": "\"First they ignore you, then they laugh at you, then they fight you, then you win.\" — Gandhi",
    "truth": "It is not in Gandhi's writings. The earliest substantive match is a 1918 speech by the union official Nicholas Klein.",
    "detail": "Quote Investigator found the saying was first ascribed to Gandhi in 1982, decades after his death, and researchers have not found it in his works. The earliest substantive match is from Nicholas Klein at a 1918 Amalgamated Clothing Workers of America convention: \"First they ignore you. Then they ridicule you. And then they attack you and want to burn you. And then they build monuments to you.\"\n\nThe wider family of \"stages of a new idea\" sayings is old: Schopenhauer in 1819 described truth being condemned as paradoxical before becoming trivial, and Earl B. Morgan in 1917 spoke of ridicule, argument and acceptance. Gandhi's own 1921 writing mentions ridicule, repression and respect, in different phrasing.\n\nThe idea is old; the Gandhi label dates from 1982.",
    "origin": "Variants circulated in labour and reform circles, each generation tweaking them. Gandhi symbolises nonviolent movements, so the saying drifted to his name.",
    "instead": "Credit \"Nicholas Klein, 1918\", or say \"often attributed to Gandhi; no source in his writings\". If quoting Gandhi, check his 1921 passage first.",
    "sources": [
      {
        "label": "Quote Investigator, 2017 — First They Ignore You, Then They Laugh at You, Then They Attack You, Then You Win",
        "url": "https://quoteinvestigator.com/2017/08/13/stages/"
      }
    ]
  },
  "world-god-helps-those-who-help-themselves": {
    "belief": "\"God helps those who help themselves.\" — the Bible",
    "truth": "It is not in the Bible. The modern English wording is linked to Algernon Sidney, and Benjamin Franklin's 1736 Poor Richard's Almanack made it famous.",
    "detail": "According to Wikipedia's account, the saying does not appear in scripture, though polls cited there find that between 53% and 82% of Americans think it does. Similar ideas appear in Greek tragedy (Sophocles, Euripides) and in Aesop, such as \"Hercules and the Wagoner\". George Herbert included \"Help thyself, and God will help thee\" in his 1651 proverbs.\n\nThe familiar wording is credited to Algernon Sidney in his Discourses Concerning Government, and Franklin used it in Poor Richard's Almanack in 1736, so many people credit Franklin.\n\nFairly stated: some Christians argue the saying sits uneasily with the biblical emphasis on grace, which more often speaks of God helping those who cannot help themselves. This entry concerns provenance only and takes no position on any faith.",
    "origin": "A proverb that has circulated for over two thousand years, fixed in English by 17th and 18th-century writers and Franklin's almanack; it sounds like scripture, so it is often taken for it.",
    "instead": "Say \"an English proverb often mistaken for scripture; modern wording from Algernon Sidney, popularised by Franklin (1736)\". For biblical teaching, check the actual text.",
    "sources": [
      {
        "label": "Wikipedia — God helps those who help themselves",
        "url": "https://en.wikipedia.org/wiki/God_helps_those_who_help_themselves"
      }
    ]
  },
  "world-churchill-liberal-at-twenty": {
    "belief": "\"If you're not a liberal at twenty you have no heart; if you're not a conservative at forty you have no brain.\" — Churchill",
    "truth": "No record shows Churchill saying it. The earliest strong match is a public letter by the French academic Anselme Batbie in 1872.",
    "detail": "Quote Investigator's earliest strong match is Batbie's 1872 letter, which credits the remark to \"Burke\" (probably Edmund Burke); QI found nothing like it in Burke's writings. Earlier precursors lack the heart/head contrast: a 1799 remark credited to John Adams about a boy of fifteen who is not a democrat, and a version attributed to François Guizot in 1861 about republicans.\n\nThe heart-and-head form was established by the 1870s and circulated in French and English, with the political label changing from \"republican\" to \"socialist\" to \"liberal\". Churchill attributions appear by 1986; Disraeli from 1977, Victor Hugo from 1916, and others.",
    "origin": "An old European political quip that kept changing its subject and its ages; a witty line about political maturity naturally attached itself to a famous orator, and Churchill became the default.",
    "instead": "Say \"a popular quip first recorded strongly in 1872 France; Churchill attribution appears about 1986\".",
    "sources": [
      {
        "label": "Quote Investigator, 2014 — If You Are Not a Liberal at 25, You Have No Heart. If You Are Not a Conservative at 35 You Have No Brain",
        "url": "https://quoteinvestigator.com/2014/02/24/heart-head/"
      }
    ]
  },
  "world-goebbels-repeat-lie": {
    "belief": "\"A lie repeated a thousand times becomes the truth.\" — Goebbels",
    "truth": "No primary source has been found. The genuine related documents are Hitler's \"big lie\" passage in Mein Kampf (1925) and a 1941 Goebbels article accusing the British.",
    "detail": "Wikipedia, citing Randall Bytwerk's research, notes that the popular Goebbels quotation has been repeated in countless books and web pages, but none cites a primary source, and it is \"an unlikely thing for Goebbels to have said\".\n\nThe real documents are two. In Mein Kampf (1925), chapter 10, Hitler discusses the \"big lie\" (große Lüge): people fall for colossal lies because they cannot believe others would have the impudence to distort the truth so infamously, and he accuses others of doing this. On 12 January 1941 Goebbels published \"Aus Churchills Lügenfabrik\" in Die Zeit ohne Beispiel, saying the English follow the principle that \"when one lies, one should lie big, and stick to it\", again as an accusation. A c. 1943 OSS report by Walter Langer (published in 1972 as The Mind of Adolf Hitler) also attributed to Hitler the idea that people will believe a big lie sooner than a little one.\n\nThis is \"no source found\", not proof that he never said anything similar.",
    "origin": "After the war a short \"Goebbels quote\" summarised Nazi propaganda better than scattered documents, so it was repeated until it became a standard example.",
    "instead": "Quote Mein Kampf's big-lie passage or the 1941 article directly, noting both are accusations against opponents. If using the popular line, label it \"often attributed to Goebbels; no primary source\".",
    "sources": [
      {
        "label": "Wikipedia — Big lie (Bytwerk's research, the 1941 Goebbels article, Mein Kampf ch. 10, the OSS report)",
        "url": "https://en.wikipedia.org/wiki/Big_lie"
      }
    ]
  },
  "world-einstein-fish-climb-tree": {
    "belief": "\"Everybody is a genius. But if you judge a fish by its ability to climb a tree, it will live its whole life believing that it is stupid.\" — Albert Einstein",
    "truth": "It is not in Einstein's writings. The earliest Einstein attribution found is a 2004 self-help book, and the underlying idea goes back to an 1898 educational allegory.",
    "detail": "Quote Investigator notes the line is not in The Ultimate Quotable Einstein (Princeton). The earliest close match is Matthew Kelly's 2004 book The Rhythm of Life, in a chapter titled \"Everybody is a Genius\", which credits Einstein.\n\nThe older source of the idea is \"An Educational Allegory\", published under the pen name \"Aesop, Jr.\" in the Journal of Education in 1898; the author was later identified as Amos E. Dolbear, a physicist at Tufts College. In it animals at school are judged on skills they do not have, illustrating why a creature should not be judged by a skill it lacks. The essay was widely reprinted in the early 1900s.\n\nQuote Investigator's view is that this allegory and the \"everybody is a genius\" phrasing, found in various forms since the 1970s, merged into the modern quote, and Kelly's 2004 attribution was amplified by social media.",
    "origin": "An old educational fable and a motivational cliché were spliced together, attached to Einstein by a best-selling self-help book, and spread by image posts.",
    "instead": "Credit the idea to the 1898 allegory (Amos E. Dolbear writing as Aesop, Jr.), or say \"often misattributed to Einstein\".",
    "sources": [
      {
        "label": "Quote Investigator, 2013 — Everybody is a Genius. But If You Judge a Fish by Its Ability to Climb a Tree...",
        "url": "https://quoteinvestigator.com/2013/04/06/fish-climb/"
      }
    ]
  },
  "world-einstein-simple-as-possible": {
    "belief": "\"Everything should be made as simple as possible, but not simpler.\" — Albert Einstein",
    "truth": "The idea is Einstein's, but his own words for this exact sentence cannot be found; the earliest record is composer Roger Sessions's paraphrase in 1950.",
    "detail": "Quote Investigator found that in the New York Times on 8 January 1950 the composer Roger Sessions wrote that Einstein \"said, in effect, that everything should be as simple as it can be but not simpler!\" The phrase \"in effect\" signals a paraphrase. In June 1950 the poet Louis Zukofsky put it in quotation marks in Poetry magazine and credited Einstein, which influenced later citations. Reader's Digest printed it in July 1977 without documentation.\n\nOn 10 June 1933, in his Oxford lecture \"On the Method of Theoretical Physics\", Einstein wrote that the supreme goal of all theory is to make the irreducible basic elements as simple and as few as possible without surrendering the adequate representation of a single datum of experience. Calaprice cites that as a precursor.\n\nQuote Investigator concludes Einstein may have said something like it but there is no direct evidence; Sessions may have crafted the phrasing himself. So this is a \"debated\" case.",
    "origin": "Einstein's own sentence is long and academic; Sessions's short paraphrase is far more memorable, and magazines and Reader's Digest spread it until it was taken as his exact words.",
    "instead": "Say \"a paraphrase of Einstein's view, first recorded by Roger Sessions in 1950; compare his 1933 Oxford lecture\".",
    "sources": [
      {
        "label": "Quote Investigator, 2011 — Everything Should Be Made as Simple as Possible, But Not Simpler",
        "url": "https://quoteinvestigator.com/2011/05/13/einstein-simple/"
      }
    ]
  },
  "luxun-no-road": {
    "belief": "\"There was originally no road in the world; when many people walk, a road comes into being.\" —Lu Xun",
    "truth": "Lu Xun wrote \"in fact the roads on the ground did not exist to begin with; they came to be when many people walked\" — and in the original it is a metaphor for hope.",
    "detail": "The line is in the last paragraph of the short story 'My Old Home' (Guxiang), dated January 1921. The original reads, roughly: 'I thought: hope is neither something that exists nor something that does not. It is like the paths on the ground; in fact there were no paths to begin with, but when many people walk, a path comes to be.'\n\nSo the popular version differs in two ways. 'On the ground' (地上) is often smoothed into 'in the world' (世上), and the sentence before it — the one that says the image is about hope — is dropped. Lu Xun is not talking about roads; he is talking about hope, which you can neither claim exists nor deny, until enough people walk toward it.\n\nThis is a harmless slip rather than a fabrication; the sense survives. It is only worth noting that words in quotation marks should be the author's words.",
    "origin": "The story first appeared in New Youth in May 1921, was collected in 'Call to Arms' (Nahan), and has been a standard school text for generations. In oral repetition, 'on the ground' became the smoother 'in the world'. We could not find when the 'world' version first appeared.",
    "instead": "When you need quotation marks, quote the original: 'in fact there were no paths on the ground to begin with; when many people walk, a path comes to be.' To keep the context, quote the previous sentence about hope as well. If you are only paraphrasing, drop the quotation marks.",
    "sources": [
      {
        "label": "Lu Xun, 'My Old Home' (Guxiang), in Call to Arms, dated Jan 1921 — electronic text of the Complete Works at the Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/03/002.htm"
      }
    ]
  },
  "luxun-herd": {
    "belief": "\"Fierce beasts walk alone; only cattle and sheep move in herds.\" —Lu Xun",
    "truth": "The original says beasts are solitary and cattle go in herds — but the very next clause is about the strength of the herd: wild oxen can form a wall of horns against a stronger enemy.",
    "detail": "The line comes from the essay 'Idle Talk at the End of Spring' (first published in the weekly Mangyuan on 24 April 1925 under the pen name Mingzhao). Roughly, it reads: 'Beasts are solitary, cattle and sheep go in herds; a big herd of wild oxen can form a wall of horns against a stronger foe — but pull one animal out and it can only bellow.'\n\nThe viral version keeps only the first half and rewords it as 'always walk alone' and 'only then do they herd', so it reads as an aphorism that the strong are solitary and joiners are weak. The original's weight is on the second half: a herd can resist; a lone animal cannot. The surrounding passage is satire, going on to describe how rulers try to forbid assembly and suppress speech — the herd's strength is exactly why they fear it.\n\nUsing it as a source for 'the strong walk alone' therefore nearly inverts the meaning.",
    "origin": "In the essay these sentences sit inside a long ironic argument. Pulled out of context, the first half is easy to remember because of its parallel structure, and it was reworded into a more aphoristic form and shared as 'Lu Xun said'. We could not trace who first excerpted it.",
    "instead": "To quote him, give the whole sentence. If you want to express 'the strong are lonely', do not attach Lu Xun's name to it.",
    "sources": [
      {
        "label": "Lu Xun, 'Idle Talk at the End of Spring' (in 'The Grave'; first published Mangyuan, 24 Apr 1925) — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/01/013.htm"
      }
    ]
  },
  "luxun-time-life": {
    "belief": "\"Life is measured in units of time. Wasting other people's time is murder for money; wasting your own time is slow suicide.\" —Lu Xun",
    "truth": "Lu Xun did write \"time is life; to squander other people's time for no reason is no different from murder for gain\" — but 'life is measured in units of time' and 'slow suicide' do not appear in his collected essays.",
    "detail": "The genuine sentences come from 'Talks Outside the Gate on Writing' (serialized in Shen Bao's 'Free Talk' column, August–September 1934, under the pen name Huayu). He is arguing that Latinized script is quick to write: 'Americans say time is money; I think time is life. To waste other people's time for no reason is no different from murder for money.'\n\nThe long viral version expands and splices those two sentences and adds 'wasting your own time is slow suicide'. We searched the electronic text of Lu Xun's Complete Works at the Chinese Marxists Internet Archive (30 sections of essays, stories and so on) and found none of 'life is measured in time', 'slow suicide' or 'waste your own time'. That text does not include his diaries or letters, so what All we can say is that it is not in his published collections, not that he never said it anywhere.\n\nNote also that the original is about other people's time, and he follows it with a self-mocking remark that people like him, chatting in the cool of the evening, are an exception — a lighter tone than the internet version.",
    "origin": "Because the first two sentences are real, the whole passage sounds convincingly like Lu Xun. The expansion was probably added by someone while reposting; We could not find its earliest appearance.",
    "instead": "Quote only the genuine sentences — 'time is life; to waste other people's time for no reason is no different from murder for gain' — and cite 'Talks Outside the Gate on Writing'. Do not attach his name to the 'slow suicide' line.",
    "sources": [
      {
        "label": "Lu Xun, 'Talks Outside the Gate on Writing' (in 'Qiejieting zawen'; Shen Bao, Aug–Sep 1934, pen name Huayu) — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/18/008.htm"
      },
      {
        "label": "Huxiu, compilation of altered and invented 'Lu Xun quotes' with their real sources",
        "url": "https://www.huxiu.com/article/4373413.html"
      }
    ]
  },
  "luxun-awakened": {
    "belief": "\"The greatest pain in life is to wake from a dream and find there is no road to take.\" —Lu Xun",
    "truth": "The original is 'the most painful thing in life is to wake from the dream and have no road to go on', from a lecture about what happens after Nora leaves home — and his conclusion is not despair.",
    "detail": "The line comes from Lu Xun's lecture 'What Happens After Nora Leaves Home?', given on 26 December 1923 at the Beijing Women's Normal College. The original is 'the most painful thing in life is to wake from the dream and have no road to go on'. The popular wording ('greatest pain', 'no road to walk') differs a little, but the sense is intact.\n\nWhat changes is the context. His question is concrete: what happens to Ibsen's Nora once she walks out? His answer is that without economic independence she has only two roads, 'to fall, or to come back'. He goes on to say that if no road can be found, 'what we need is a dream' — and then 'dreams are good; otherwise, money is what matters'.\n\nSo this is one sentence inside a sober argument about women's economic independence, not a general definition of life's greatest pain.",
    "origin": "The sentence is short and balanced, so it was lifted again and again into textbooks and inspirational pieces, and each retelling made the wording a bit more colloquial. This is ordinary drift, not forgery — just a little further from the text each time.",
    "instead": "Quote it as 'the most painful thing in life is to wake from the dream and have no road to go on' and say it comes from the lecture about Nora. For the theme of independence, the more fitting line from the same lecture is 'dreams are good; otherwise, money is what matters.'",
    "sources": [
      {
        "label": "Lu Xun, 'What Happens After Nora Leaves Home?' (lecture, 26 Dec 1923; in 'The Grave') — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/01/018.htm"
      }
    ]
  },
  "zh-shameless-sanguo": {
    "belief": "\"I have never seen anyone so shameless!\" —Zhuge Liang cursing Wang Lang in 'Romance of the Three Kingdoms'",
    "truth": "The novel by Luo Guanzhong does not contain this line; it was added for the 1994 CCTV television series.",
    "detail": "In chapter 93 of the novel, 'The Marquis of Wuxiang Curses Wang Lang to Death', Zhuge Liang's speech ends: 'Be gone, old villain! Send the traitor out to settle this with me!' Wang Lang, hearing it, 'his chest filled with fury, gave a great cry and fell dead from his horse.' The words 'shameless' or 'brazen' do not appear in the chapter.\n\nThe line comes from episode 69 of the 1994 series (produced by the China TV Drama Production Center and CCTV, with Tang Guoqiang as Zhuge Liang). Wikipedia's article on the series calls it an original line: the scriptwriters stretched the exchange between the two armies and gave it this ending. Years later it became a mainstream internet phrase through countless Bilibili remix videos.\n\nAs an aside, the scene itself is fiction: histories record Wang Lang dying in 228 CE without ever facing Zhuge Liang across the field.",
    "origin": "After the series aired, the performance spread widely; in the video-site era it was cut and pitch-shifted over and over, and the line drifted away from its source. Because it sounds like the voice of an ancient hero, many people assume it is from the novel.",
    "instead": "The safest wording is 'a line from the 1994 TV series, spoken by Zhuge Liang'. To quote the novel, use 'Be gone, old villain! Send the traitor out to settle this with me!' Do not call it 'the original text of Romance of the Three Kingdoms'.",
    "sources": [
      {
        "label": "Luo Guanzhong, Romance of the Three Kingdoms, chapter 93 (original text) — Wikisource",
        "url": "https://zh.wikisource.org/wiki/三國演義/第093回"
      },
      {
        "label": "Three Kingdoms (1994 TV series) — Chinese Wikipedia (premiere details, episode 69 and the line)",
        "url": "https://zh.wikipedia.org/wiki/三国演义_(电视剧)"
      },
      {
        "label": "Cursing Wang Lang to Death — Chinese Wikipedia (novel chapter, historical facts, episode 69)",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%AA%82%E6%AD%BB%E7%8E%8B%E6%9C%97"
      }
    ]
  },
  "zh-repay-virtue": {
    "belief": "'Repay hatred with kindness' is a teaching of Confucius",
    "truth": "In the Analects someone asks Confucius about repaying hatred with kindness, and he does not endorse it; 'repay hatred with virtue' is a line of the Laozi, chapter 63.",
    "detail": "In Analects 14 ('Xianwen'), 'someone' asks: 'What about repaying resentment with kindness?' Confucius answers with a question — 'Then with what will you repay kindness?' — and says to meet resentment with 'straightness' (zhi, fairness and candor) and kindness with kindness. He is declining the proposal.\n\nThe positive formulation appears in chapter 63 of the Laozi: 'Whether great or small, many or few, repay resentment with virtue.' So the idea sits closer to Daoism.\n\nOne fair caveat: some modern scholars, pointing to how the Warring States bamboo texts write the character, argue that the 'straightness' in this Analects line should be read as 'virtue' (Wikisource notes this on that very chapter). That is a minority view; the standard reading, followed by most commentators, remains 'repay resentment with straightness'.",
    "origin": "'Repay hatred with kindness' is catchy and sounds like Confucian generosity, so it spread as his words. In the Analects those four characters belong to someone else's question.",
    "instead": "To cite Confucius, say he advocated 'repay resentment with straightness and kindness with kindness'. For 'repay resentment with virtue', point to the Laozi (ch. 63) — and in the Analects it is a position Confucius did not adopt.",
    "sources": [
      {
        "label": "Analects 14 (section 36) — Wikisource (with a note on the variant reading and scholarly opinion)",
        "url": "https://zh.wikisource.org/wiki/論語/憲問第十四"
      },
      {
        "label": "Daodejing, chapter 63, 'repay resentment with virtue' — Wikisource (Wang Bi edition)",
        "url": "https://zh.wikisource.org/wiki/道德經_(王弼本)"
      },
      {
        "label": "The Paper, 'These so-called ancient sayings are all wrong' (includes this one)",
        "url": "https://m.thepaper.cn/newsDetail_forward_29191107"
      }
    ]
  },
  "zh-fortress-besieged": {
    "belief": "'Those inside the besieged city want to get out; those outside want to get in' is Qian Zhongshu's own invention",
    "truth": "The novel itself says it is borrowed: a character says 'the French have a saying like that too', after an English one.",
    "detail": "In 'Fortress Besieged' (Weicheng), Chu Shenming first says that an old English saying compares marriage to a gilded birdcage: the birds outside want to get in, the birds inside want to fly out. Miss Su replies that the French have the same saying, but with a besieged fortress instead of a cage — those outside want to charge in, those inside want to escape. The novel's title comes from that remark.\n\nSo Qian never presented the image as his own; he had the characters say where it came from. An article titled 'Who brought the \"besieged city\" to China?' (published in Xin Wenxue Shiliao and reposted by China Writers Net, author Guo Shuai) traces the birdcage image further back to the English playwright John Webster. We have not independently checked that tracing, so we are only reporting it.\n\nQian's achievement was to build a novel around the image and make it a common metaphor in Chinese — which is not the same as inventing it.",
    "origin": "After the novel became popular, 'besieged city' became shorthand for marriage and careers. Readers remembered the metaphor but forgot that the book itself credits it, so it is often treated as Qian's original aphorism.",
    "instead": "Say 'the French saying that Qian Zhongshu has Su Wenwan quote in Fortress Besieged'. If you want to praise him, praise how he used it in the novel, not the idea of having invented it.",
    "sources": [
      {
        "label": "Guo Shuai, 'Who brought the \"besieged city\" to China?', Xin Wenxue Shiliao; reposted by China Writers Net, 30 May 2023 (quotes the Chu Shenming / Miss Su exchange)",
        "url": "https://www.chinawriter.com.cn/n1/2023/0530/c404063-40001759.html"
      }
    ]
  },
  "zh-read-ten-thousand-books": {
    "belief": "'Read ten thousand books, travel ten thousand miles' is from Confucius or an ancient maxim",
    "truth": "The clearest source one can verify is the Ming painter Dong Qichang's writing on painting, not Confucius — though some claim an earlier source, which We could not check.",
    "detail": "In Dong Qichang's 'Huachanshi Suibi', discussing the 'spirit resonance' of a painting, he writes that it cannot be learned, being innate — yet there is something to learn: 'read ten thousand books, travel ten thousand miles, and the dust and murk fall from your chest, and hills and valleys form naturally within.' Media such as Beijing Daily's website point to this passage as the source. It was about how a painter cultivates breadth of mind and only later became a general saying about reading and travel.\n\nNeither the Analects nor other pre-Qin texts contain the line. In fairness, some say there is an earlier source (searches turn up claims about the Song-dynasty Liu Yi, or a Qing note by Liang Shaoren citing an 'inscription for spectacles'). We could not open reliable primary texts to check them, so We can only say Dong Qichang is the most cited and most checkable source, and earlier uses are not ruled out.\n\nThe book itself is also named variously (Huachanshi Suibi, Huazhi, Huajue), so cite whichever edition you have seen.",
    "origin": "The pairing is neat and positive, and fits the voice of 'ancient wisdom', so it is routinely credited to 'the ancients' or even Confucius. The shift from painting theory to general maxim probably happened in Ming–Qing times. We could not find when it was first pinned on Confucius.",
    "instead": "If you cite a source, say 'Dong Qichang, Ming dynasty, in Huachanshi Suibi'. When unsure, write 'an old saying'. Do not write 'Confucius said'.",
    "sources": [
      {
        "label": "Beijing Daily online, 'Read ten thousand books, travel ten thousand miles' (quotes Dong Qichang's text), 16 Sep 2023",
        "url": "https://news.bjd.com.cn/2023/09/16/10565086.shtml"
      },
      {
        "label": "Guwendao (gushiwen.cn), entry for the saying (gives Dong Qichang as the earliest source)",
        "url": "https://m.gushiwen.cn/mingju/juv_7360eb6518d5.aspx"
      }
    ]
  },
  "zh-tagore-farthest-distance": {
    "belief": "'The farthest distance in the world is not between life and death…' —Tagore, 'Stray Birds'",
    "truth": "The poem is not in Tagore's collections; it is usually traced to Zhang Xiaoxian, but accounts of its authorship disagree.",
    "detail": "This 'farthest distance' text is often passed around as a Tagore love poem, but nothing like it appears in his works. The China Joint Internet Rumor-Refuting Platform (reposting a Toutiao article, December 2018) says it is really the early work of the writer Zhang Xiaoxian, from her 1997 novel 'A Single Bed in the Pocket'.\n\nAnother piece on misattributed works (Southern Art Network) stresses that the text exists online in many expanded versions, that sources give different origins, and that authorship has no generally accepted answer. So 'not Tagore' is fairly safe, while 'it is Zhang Xiaoxian' can only be reported as a claim.\n\nWe could not find the 1997 book's original text to check, so we do not present Zhang Xiaoxian as established.",
    "origin": "Tagore's translated verse (Stray Birds in particular) has high prestige in Chinese, and this text's imagery and rhythm resemble translated poetry, so online reposting pinned it on him. Several expanded versions (for example one with 'the bird and the fish') then multiplied.",
    "instead": "If you quote it, label it 'a poem circulating online, author disputed (often traced to Zhang Xiaoxian)'. Do not write 'Tagore, Stray Birds'; for genuine Stray Birds lines, check a specific translation.",
    "sources": [
      {
        "label": "China Joint Internet Rumor-Refuting Platform, 'The farthest distance… is fake quotations right in front of me' (from Toutiao, 19 Dec 2018)",
        "url": "https://www.piyao.org.cn/2019-02/02/c_1210054152.htm"
      },
      {
        "label": "Southern Art Network, 'Misplaced authorship: who wrote \"The farthest distance in the world\"?'",
        "url": "https://www.zgnfys.com/m/a/nfrw-5892.shtml"
      }
    ]
  },
  "zh-linhuiyin-safe-sunny": {
    "belief": "'If you are well, it is a sunny day.' —Lin Huiyin",
    "truth": "The People's Literature Publishing House lists it among things Lin Huiyin did not say; the easiest source to find is the title of a biography of her.",
    "detail": "In a June 2025 piece called 'Lin Huiyin quotes debunked', the People's Literature Publishing House lists 11 sayings she never said, and 'If you are well, it is a sunny day' tops the list, labelled 'fake inspirational soup, invented'.\n\nWhat We could verify is that Bai Luomei's biography of Lin Huiyin is titled exactly this (China Overseas Chinese Publishing House; Douban gives the edition as February 2013). The book is a lyrical, biography-style prose work, and readers on Douban criticize it for more imagination than documentation. The title uses the line, but the line is not Lin's own; We could not find who first wrote it.\n\nLin Huiyin's real poems exist — 'You Are the April Day on Earth', for example — and have nothing to do with this sentence.",
    "origin": "A bestselling biography of Lin Huiyin printed the line in large type as its title, so readers easily treat 'a book title' as 'her words'. On social media it was then paired with her photo and her name and reposted endlessly.",
    "instead": "To quote Lin Huiyin, choose something she actually wrote, such as 'You Are the April Day on Earth'. To use this line, label it 'popular online' or 'title of Bai Luomei's book', not Lin's.",
    "sources": [
      {
        "label": "People's Literature Publishing House, 'Lin Huiyin quotes debunked!' (The Paper, 10 Jun 2025)",
        "url": "https://m.thepaper.cn/newsDetail_forward_30959316"
      },
      {
        "label": "Bai Luomei, 'If You Are Well, It Is a Sunny Day' — Douban Books (China Overseas Chinese Publishing House)",
        "url": "https://book.douban.com/subject/20506611/"
      }
    ]
  },
  "zh-hushi-dirty-country": {
    "belief": "'A filthy country, if everyone follows rules instead of preaching morality, will eventually become a normal, human country.' —Hu Shih",
    "truth": "The columnist Yu Ge checked the cited source ('Introducing My Own Thinking') and the Collected Works of Hu Shih and found no such passage; no reliable source has turned up.",
    "detail": "For years this passage circulated on Weibo and WeChat under Hu Shih's name, with a supposed source attached: 'Introducing My Own Thinking' (1930). In an October 2016 column, Yu Ge says he checked that essay and found no discussion of rules versus morality, then went through the 12-volume Peking University edition of Hu Shih's collected works and found nothing similar. The Chinese Wikiquote page for Hu Shih lists the line under 'misattributed'.\n\nYu Ge adds a linguistic hint: the colloquial -er endings in the text do not match Hu Shih's way of speaking. That is an inference, not proof; the solid point is the first one — the cited source does not contain it.\n\nWhat this shows is 'no source found', not that Hu Shih never said anything like it.",
    "origin": "Posts of this kind often attach an impressive-looking source (title, year) to a quote, which makes it seem reliable. This one was already circulating on Weibo and WeChat by 2016. We could not find where it first appeared.",
    "instead": "If you want Hu Shih on rules and order, read what he actually wrote in his collected works and cite the essay. For this sentence, the safest label is 'attributed online; no source found'.",
    "sources": [
      {
        "label": "Yu Ge, 'Starting from a forged Hu Shih quotation', Sina News column, 18 Oct 2016",
        "url": "https://news.sina.cn/zl/2016-10-18/zl-ifxwvpar8378190.d.html?from=wap"
      },
      {
        "label": "Hu Shih — Chinese Wikiquote ('misattributed' section)",
        "url": "https://zh.wikiquote.org/zh-cn/%E8%83%A1%E9%81%A9"
      }
    ]
  },
  "zh-zhuangzi-moisten-foam": {
    "belief": "'Moistening each other with spit' (xiangru yimo) is Zhuangzi's praise of devotion in hard times",
    "truth": "Zhuangzi's actual sentence is 'moistening each other with foam is not as good as forgetting each other in the rivers and lakes' — the weight is on the second half.",
    "detail": "The passage is in the Zhuangzi, chapter 'The Great and Venerable Teacher': when the spring dries up, fish stranded on land breathe on each other to keep damp and moisten each other with spittle, but that is not as good as forgetting one another in the rivers and lakes. The next line is a parallel contrast: rather than praise Yao and condemn Jie, better to forget both and dissolve into the Way.\n\nSo he is contrasting two states: helping each other in distress is admirable, but better still is a condition in which no rescue is needed and each is at ease. Later usage lifted the first half out and turned it into a positive idiom for spouses and friends who stand by each other — a successful reinvention whose meaning departs from the source.\n\nOne more honest point: commentators differ on whether Zhuangzi is belittling such devotion — some read it as a critique of Confucian-style warmth, others as longing for a freer way of living together. What is certain is only the literal order of the text.",
    "origin": "Over the centuries the half-sentence 'better to forget each other in the rivers and lakes' dropped away, and 'xiangru yimo' became an independent compliment for couples and friends, often credited as Zhuangzi's praise.",
    "instead": "Using it as an idiom is fine — in modern Chinese it is positive. But do not say 'Zhuangzi praised this'. If you cite the source, quote the whole line 'moistening each other… is not as good as forgetting each other in the rivers and lakes' and note that his point lies in the second half.",
    "sources": [
      {
        "label": "Zhuangzi, 'The Great and Venerable Teacher' (original text) — Wikisource",
        "url": "https://zh.wikisource.org/wiki/莊子/大宗師"
      },
      {
        "label": "The Paper, 'These so-called ancient sayings are all wrong' (includes this idiom)",
        "url": "https://m.thepaper.cn/newsDetail_forward_29191107"
      }
    ]
  },
  "luxun-coffee-genius": {
    "belief": "\"What genius? I just put the time others spend drinking coffee into work.\" —Lu Xun",
    "truth": "The line does not appear in Lu Xun's published collections; the earliest form We could find is an unattributed school-reading piece called 'Lu Xun Cherished Time'.",
    "detail": "We searched the electronic text of Lu Xun's Complete Works at the Chinese Marxists Internet Archive (30 sections: essay collections, fiction, prefaces) for 'where is there any genius' and 'the time others spend drinking coffee' and found neither. That text does not include his diaries or letters, so what All we can say is 'not in his published collections', not 'he never said it anywhere'.\n\nThe usual source is a short piece titled 'Lu Xun Cherished Time' (school reading material, author not stated; a 2016 repost is online). It says 'some say Lu Xun was a genius, but he himself said…' and then gives the line, with no date, no occasion and no source.\n\nTwo side facts: his diary does record coffee (for example 28 May 1913 and 16 Feb 1930, as compiled by Tencent News), and in 1928 he wrote 'The Revolutionary Coffee Shop', a satire on a newspaper advertisement for a cafe, saying of that 'paradise' that he had not gone and did not want to. So he was no enemy of coffee, but neither fact is the source of this line.",
    "origin": "The line has circulated for years in teaching texts and inspirational writing, and 'coffee' gives it a modern flavor, so it is easily taken as his. We could not find its earliest appearance or whether it came from a relative's recollection; all All we can say is that no reliable source has turned up.",
    "instead": "To talk about Lu Xun and diligence, quote something he did write, such as 'time is life; to waste other people's time for no reason is no different from murder for gain' ('Talks Outside the Gate on Writing'). For the coffee line, the safest label is 'attributed to Lu Xun; not found in his published works'.",
    "sources": [
      {
        "label": "Lu Xun, 'The Revolutionary Coffee Shop' (in 'Sanxian ji', 1928) — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/12/007.htm"
      },
      {
        "label": "Tencent News, 'This saying of Lu Xun's may be a lie' (compiles diary entries about coffee)",
        "url": "https://news.qq.com/rain/a/20220727A02X2J00"
      }
    ]
  },
  "luxun-medicine": {
    "belief": "\"Studying medicine cannot save the Chinese.\" —Lu Xun",
    "truth": "This is not Lu Xun's wording; the preface to 'Call to Arms' explains why he gave up medicine, in more specific and more measured words.",
    "detail": "When the Beijing Lu Xun Museum's 'things Lu Xun said' search tool went online, media tried this sentence and it was not found (as reported by Sohu). It is a later summary of an episode.\n\nThe real source is the preface to 'Call to Arms', dated 3 December 1922. He recalls the slides he saw while studying medicine in Sendai and writes, roughly: 'I felt medicine was not an important matter; a weak and foolish people, however healthy and robust in body, could only serve as meaningless material for public display, and as spectators', so 'the first priority is to change their spirit' — and at the time he thought literature was the best means.\n\nThe differences: the original says 'medicine is not an important matter' as his thinking then, not a verdict on all doctors, and the claim he actually makes is about changing the spirit. He never repudiated medicine itself, so reading it as 'doctors are useless' is an over-reading.",
    "origin": "Compressing a two-thousand-word recollection into a slogan is common in transmission. 'Studying medicine cannot save the Chinese' is short, forceful and has a target; it is easier to remember than the original, and it spread through classroom talk and inspirational writing.",
    "instead": "Quote the original, 'I felt medicine was not an important matter', and say it is his explanation for abandoning medicine. For a summary, write 'in the preface to Call to Arms he says he then thought changing a people's spirit mattered more than treating bodies'.",
    "sources": [
      {
        "label": "Lu Xun, preface to 'Call to Arms' (3 Dec 1922) — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/03/001.htm"
      },
      {
        "label": "Sohu, 'The \"things Lu Xun said\" search tool is online!' (test result for this sentence: not found)",
        "url": "https://www.sohu.com/a/312984295_563929"
      },
      {
        "label": "Huxiu, compilation of summarized and invented 'Lu Xun quotes' with real sources",
        "url": "https://www.huxiu.com/article/4373413.html"
      }
    ]
  },
  "luxun-village-dogs": {
    "belief": "\"One dog in the village barked, and the other dogs joined in without knowing why; when murk becomes normal, being clean becomes a crime.\" —Lu Xun",
    "truth": "This passage cannot be found in Lu Xun's collected writings; one article says its first half resembles a line in a Korean drama, but We could not check the show, so all All we can say is that no source has turned up.",
    "detail": "We searched the electronic text of Lu Xun's Complete Works at the Chinese Marxists Internet Archive (30 sections, 1,260 pages) and found nothing like 'the dogs in the village'; the few hits for 'dog barking' are unrelated passages. As elsewhere, that text lacks his diaries and letters, so the claim is 'not in his published collections'.\n\nA Huxiu compilation lists it as 'probably invented' and says a similar first half can be found in the Korean drama 'Pinocchio'. That is second-hand — We did not check the series' script — so treat it as a lead, not a finding.\n\nThe style is typical of internet 'Lu Xun-speak': an animal metaphor for mindless crowds, followed by a balanced punchline. Lu Xun did write about crowd conformity, but not in these words.",
    "origin": "Attaching Lu Xun's name makes a line sound profound. This one borrows the familiar theme of herd mentality; We could not find where or when it first appeared.",
    "instead": "If you want to quote it, label it 'a line circulating online; no source found'. For Lu Xun on crowds, quote something he did write, such as 'the brave, in anger, draw their swords against the stronger; the timid, in anger, draw theirs against the weaker' ('Miscellaneous Thoughts', in 'Huagai ji').",
    "sources": [
      {
        "label": "Huxiu, compilation of altered and invented 'Lu Xun quotes' (includes this line and the Korean-drama lead)",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "Lu Xun, 'Miscellaneous Thoughts' (in 'Huagai ji') — Chinese Marxists Internet Archive (genuine text for comparison)",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/08/011.htm"
      }
    ]
  },
  "luxun-mask": {
    "belief": "\"Wear a mask too long and it grows into your face; to take it off you must break bones and tear skin.\" —Lu Xun",
    "truth": "The line is not in his collected works; Lu Xun did write repeatedly about 'false masks', but never this 'grows into your face' formulation.",
    "detail": "We searched the electronic text of the Complete Works (Chinese Marxists Internet Archive, 30 sections) for the key phrases and found no match. Essays that do contain 'false mask' include 'Sudden Thoughts', 'Correspondence', 'I Cannot Stop Yet', 'Analects, One Year On', 'On the Third Kind of People' and 'The True and False Don Quixotes'; they criticize hypocrisy and posturing, for example calling some people compradors 'wearing false masks'. That is a different thing from the psychological aphorism that a mask worn long enough becomes your face.\n\nA Huxiu compilation lists this line as a fabrication while noting that Lu Xun did discuss 'false masks'. The text We searched lacks his diaries and letters, so We can only show that it is not in his published collections.\n\nThe 'worn so long it will not come off' idea is common online; We could not find who first wrote it in this form.",
    "origin": "'False mask' really is a favorite image of his, which makes the line plausible, and the harsh ending ('break bones and tear skin') feels Lu Xun-like. We could not find its earliest appearance.",
    "instead": "To quote Lu Xun on masks, read the specific passages in 'Sudden Thoughts' or 'Analects, One Year On' and cite the essay. This sentence can only be labelled 'attributed online; no source found'.",
    "sources": [
      {
        "label": "Huxiu, compilation of altered and invented 'Lu Xun quotes' (lists this line as a fabrication)",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "Lu Xun, 'Sudden Thoughts' (in 'Huagai ji', contains 'false mask') — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/08/020.htm"
      }
    ]
  },
  "luxun-sponge-time": {
    "belief": "\"Time is like water in a sponge; if you are willing to squeeze, there is always some.\" —Lu Xun",
    "truth": "The line is not in Lu Xun's collected works; no reliable source has turned up.",
    "detail": "We searched the electronic text of the Complete Works (Chinese Marxists Internet Archive, 30 sections, including 'Hot Wind', 'The Grave', 'Huagai ji' and all the other essay collections) for 'sponge' and 'willing to squeeze' and found nothing. A Huxiu compilation likewise says that neither the complete works nor the Lu Xun Museum's retrieval tool yields a source and classes the line as 'invented or misattributed'.\n\nAgain, that text does not contain his diaries and letters, so the claim is only that it is not in his published collections. Some people on Zhihu have asked whether he really said it, but We found nobody giving a concrete original source.\n\nThe theme is close to something he did write ('time is life'), which may be how it got attached to his name.",
    "origin": "Time-management articles love famous quotations. This one is vivid, colloquial and fits the inspirational genre, so it was easy to put Lu Xun's name on it. We could not find who first wrote it or where.",
    "instead": "To talk about finding time, you can use the image without a byline; or quote what Lu Xun did write, 'time is life' ('Talks Outside the Gate on Writing').",
    "sources": [
      {
        "label": "Huxiu, compilation of altered and invented 'Lu Xun quotes' (says no source in the complete works or the museum's tool)",
        "url": "https://www.huxiu.com/article/4373413.html"
      },
      {
        "label": "Lu Xun, 'Talks Outside the Gate on Writing' (in 'Qiejieting zawen') — what he really wrote about time",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/18/008.htm"
      }
    ]
  },
  "luxun-child-ox": {
    "belief": "'Head bowed, glad to be an ox for the children' means Lu Xun was glad to serve the people",
    "truth": "The line itself carries only a literary allusion: the Complete Works' annotation points to a Zuo Zhuan story about playing an ox for a child; reading 'children' as 'the masses' is a later interpretation.",
    "detail": "The poem is 'Mocking Myself'. His diary for 12 October 1932 says he wrote a scroll for Liu Yazi, having 'stolen half a couplet and stitched it into a regulated poem': 'Cold-browed, I face a thousand pointing fingers; head bowed, I am glad to be an ox for the child.' The annotation in the Complete Works glosses 'ox for the child' with the Zuo Zhuan (Duke Ai, year 6): Duke Jing of Qi once held a rope in his mouth and played an ox for his son Tu to lead. It also cites Hong Liangji's 'Beijiang Poetry Talks': a licentiate named Qian, who doted on his three sons, wrote on his door-couplet 'fed and merry, glad to be an ox for the children', and the annotation says that is the 'half couplet' he stole.\n\nSo the prototype of the line is 'a father willing to bow down and be an ox for his child'. Reading 'child' directly as 'the people' is a later extension, not the gloss given in the annotation. Some articles cite a letter of his about working harder 'to be an ox for the child' as evidence that the child was his son Haiying, but We did not check that letter.\n\nThe extended reading is widespread and not necessarily wrong — poems can bear several readings. It is just a reading, not his stated meaning.",
    "origin": "The couplet is balanced and forceful, so it was quoted again and again, and in teaching and propaganda settled into 'clear in love and hate, serving the people'. The source of the 'stolen half couplet' and the Zuo Zhuan allusion are seldom quoted along with it.",
    "instead": "Quote it with its context: 'from \"Mocking Myself\" (1932); \"ox for the child\" uses a Zuo Zhuan allusion — literally, playing an ox for a child.' For the 'serving the people' reading, say 'often interpreted as'.",
    "sources": [
      {
        "label": "Lu Xun, 'Mocking Myself' (1932) and annotations — Chinese Marxists Internet Archive electronic text of the Complete Works",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/22/038.htm"
      },
      {
        "label": "Lu Xun, 'Mocking Myself' (poetry volume, with diary note) — Chinese Marxists Internet Archive",
        "url": "https://www.marxists.org/chinese/reference-books/luxun/30/024.htm"
      }
    ]
  },
  "world-twain-lie-halfway": {
    "belief": "\"A lie can travel halfway around the world while the truth is putting on its shoes.\" —Mark Twain",
    "truth": "Twain left no record of saying it; close versions go back to 1710, and the first attribution to him appears nine years after his death.",
    "detail": "The line is usually credited to Mark Twain or Winston Churchill. Quote Investigator found no solid citation for either. Churchill expert Richard Langworth stated in 2009 that it is not Churchill; for Twain, the earliest attribution is a 1919 item in Standard Player Monthly, nine years after his death, and nothing shows he said it.\n\nMuch earlier relatives exist: in 1710 Jonathan Swift wrote in The Examiner that falsehood flies and truth comes limping after it; an 1820 Portland Gazette item has truth still 'pulling her boots on'; an 1834 New-England Magazine piece says error will run half over the world while truth is putting on his boots. A 1821 source credits a similar saying to Fisher Ames.\n\nSo this is an English proverb that has circulated for three centuries; the boots became shoes and the author was swapped for the most famous humorist. The finding is 'no Twain source found', not proof that he could never have said it, but without evidence there is no reason to put quotation marks and his name on it.",
    "origin": "The idea grew out of 18th-century satire and sermons, and by the early 1800s a 'boots' version was circulating in newspapers. In the 20th century it was attached to Twain, Churchill and other famous wits — the wittier the person, the likelier they are to be named as the source of an orphan quip.",
    "instead": "Say 'as the old saying goes' and leave off a name, or cite Swift's 1710 line (falsehood flies, truth limps after it) with its source.",
    "sources": [
      {
        "label": "Quote Investigator, 'A Lie Can Travel Halfway Around the World While the Truth Is Putting On Its Shoes'",
        "url": "https://quoteinvestigator.com/2014/07/13/truth/"
      }
    ]
  },
  "world-twain-quit-smoking": {
    "belief": "\"Quitting smoking is easy. I've done it a thousand times.\" —Mark Twain",
    "truth": "Twain did write about giving up smoking, but the joke's template predates him: a 1905 novel has 'I've quit more'n a thousand times', and W. C. Fields used it for drinking by 1938.",
    "detail": "Quote Investigator found no substantive evidence that Twain said this. The earliest match located is in Harris Dickson's 1905 novel Duke of Devil-May-Care, where the line is about gambling, not smoking: 'I've quit more'n a thousand times.'\n\nW. C. Fields performed 'The Temperance Lecture' on radio by 1938, with the line that you shouldn't say you can't swear off drinking, because it's easy: 'I've done it a thousand times.' So the pattern fits drinking, smoking or gambling alike.\n\nWhat Twain wrote about it himself, in a work published in 1913, is that he was warned to stop smoking and did, for two or three days, 'but it was too lonesome.' That is why the quip feels like him — the voice is right, only the record is missing.",
    "origin": "'I've quit a thousand times' is a portable comic template that first circulated in fiction and stage routines, then settled on the best-known smoker among humorists. Twain loved his cigars and joked about himself, so it sounds right.",
    "instead": "Say 'the old joke goes: quitting is easy, I've done it a thousand times', without a name. If you want Twain, quote what he actually wrote: he stopped for two or three days, but it was too lonesome.",
    "sources": [
      {
        "label": "Quote Investigator, 'It's Easy to Quit Smoking. I've Done It a Thousand Times'",
        "url": "https://quoteinvestigator.com/2012/09/19/easy-quit-smoking/"
      }
    ]
  },
  "world-twain-coldest-winter-sf": {
    "belief": "\"The coldest winter I ever spent was a summer in San Francisco.\" —Mark Twain",
    "truth": "Nothing in Twain's writing says this about San Francisco; the joke belongs to the 18th-century English actor James Quin, and Twain in 1880 was repeating it about Paris.",
    "detail": "Quote Investigator found no such remark about San Francisco in Twain's papers or speeches. The earliest instance of the joke is in a letter from Horace Walpole to Mary Berry dated 29 July 1789: Quin, asked whether he had ever seen so bad a winter, replied, 'Yes, just such an one last summer!'\n\nTwain does mention the jest — in a letter to Lucius Fairchild of 28 April 1880, complaining about Paris weather — but he was quoting Quin. The earliest link to San Francisco QI located is a 1963 psychology textbook; before that the joke had also circulated about Duluth, Minnesota.\n\nSan Francisco summers really are cool and foggy, which is why the joke stuck to the city, but Twain is not its source for it.",
    "origin": "Quin's quip spread through Walpole's letters; Twain read and repeated it; in the 20th century it was pinned on different cities (Duluth, San Francisco), and from the 1960s on it carried Twain's name. The fog made it feel right.",
    "instead": "Say 'there's an old joke about San Francisco summers'. If you want a source, cite Walpole's 1789 letter on Quin and note that Twain's 1880 use was about Paris.",
    "sources": [
      {
        "label": "Quote Investigator, 'The Coldest Winter I Ever Spent Was a Summer in San Francisco'",
        "url": "https://quoteinvestigator.com/2011/11/30/coldest-winter/"
      }
    ]
  },
  "world-lincoln-silent-fool": {
    "belief": "\"Better to remain silent and be thought a fool than to speak and remove all doubt.\" —Abraham Lincoln (or Mark Twain)",
    "truth": "Neither Lincoln nor Twain has a record of saying it; the earliest source found is a 1907 book by Maurice Switzer, with Proverbs 17:28 as the older cousin.",
    "detail": "The earliest match Quote Investigator found is in Maurice Switzer's 1907 Mrs. Goose, Her Book: 'It is better to remain silent at the risk of being thought a fool, than to talk and remove all doubt of it.'\n\nThe first credit to Lincoln appeared in Golden Book magazine in November 1931, 66 years after his death; the first credit to Twain is a Saskatchewan newspaper in May 1953. Neither comes with a contemporary document.\n\nThe ancient ancestor is Proverbs 17:28 (even a fool is thought wise if he keeps silent) — though there the silent man is thought wise, whereas the modern line only promises not to be thought a fool.",
    "origin": "A 1907 nursery-rhyme-style book of maxims; the line lost its author in circulation, was assigned to Lincoln from the 1930s and to Twain from the 1950s — the two names most often handed unclaimed quotations.",
    "instead": "Say 'as the saying goes' or cite Switzer 1907. If you want an ancient root, point to Proverbs 17:28 and note it is a different claim.",
    "sources": [
      {
        "label": "Quote Investigator, 'Better to Remain Silent and Be Thought a Fool than to Speak and Remove All Doubt'",
        "url": "https://quoteinvestigator.com/2010/05/17/remain-silent/"
      }
    ]
  },
  "world-lincoln-fool-all-the-people": {
    "belief": "\"You can fool all of the people some of the time, and some of the people all of the time, but you cannot fool all of the people all of the time.\" —Abraham Lincoln",
    "truth": "No contemporary document shows Lincoln saying it; the earliest attribution to him is an 1885 letter, and a similar thought appears in Jacques Abbadie in 1684.",
    "detail": "Quote Investigator concludes that Lincoln probably did not use this adage, and the Collected Works contain no trace of it. The earliest attribution located is a letter from H. Clay Bascom to the New York newspaper The Voice, published in September 1885 — twenty years after Lincoln's death — which gave a version: 'you can fool the people some of the time, and you can fool some of the people all of the time; but you can't fool all of the people all the time.'\n\nThe older idea is in Jacques Abbadie's 1684 Traité de la Vérité de la Religion Chrétienne: one can fool some men, or all men in some places and times, but not all men in all places and ages.\n\nQI conjectures that someone in the prohibitionist movement of the 1880s met the idea in Abbadie or Diderot and credited it to the revered Lincoln. That is a conjecture, not a proven chain.",
    "origin": "A 17th-century French apologetic idea, phrased colloquially in 1880s temperance rhetoric and attributed to Lincoln, then repeated for a century as a Lincoln staple.",
    "instead": "Write 'attributed to Lincoln, though no contemporary source has been found', or cite Abbadie 1684 as a paraphrase.",
    "sources": [
      {
        "label": "Quote Investigator, 'You Cannot Fool All the People All the Time'",
        "url": "https://quoteinvestigator.com/2013/12/11/cannot-fool/"
      }
    ]
  },
  "world-hemingway-write-drunk": {
    "belief": "\"Write drunk, edit sober.\" —Ernest Hemingway",
    "truth": "No record in Hemingway's writing or recorded remarks; the earliest strong match is a line given to a fictional character in a 1964 Peter De Vries novel.",
    "detail": "Quote Investigator concludes that Hemingway never said or wrote this. The earliest strong match is in Peter De Vries's 1964 novel Reuben, Reuben, chapter 21, where the character Gowan McGland, modelled on Dylan Thomas, says: 'Sometimes I write drunk and revise sober, and sometimes I write sober and revise drunk.'\n\nIn the novel the line describes one man's process — shuttling between spontaneity and restraint, the Dionysian and the Apollonian — not advice to writers. QI suggests it was later reassigned to the more famous, and famously hard-drinking, Hemingway.\n\nHemingway's own described habit was the opposite: he wrote in the morning and kept the afternoon free. His reputation as a drinker is what made the misattribution so easy to believe.",
    "origin": "A line from a 1964 novel, stripped of context and rephrased as the imperative 'Write drunk, edit sober', then handed to the most plausible-sounding author.",
    "instead": "Leave off Hemingway's name. If you want a source, cite De Vries's Reuben, Reuben (1964) and say it is a character speaking.",
    "sources": [
      {
        "label": "Quote Investigator, 'Write Drunk, Revise Sober'",
        "url": "https://quoteinvestigator.com/2016/09/21/write-drunk/"
      }
    ]
  },
  "world-newton-shoulders-of-giants": {
    "belief": "\"If I have seen further, it is by standing on the shoulders of giants.\" —Isaac Newton (his own humble phrase)",
    "truth": "Newton really wrote it in an 1675 letter to Hooke, but the metaphor was not his invention — twelfth-century scholars used it — and whether the letter was pure modesty or a veiled jab is disputed.",
    "detail": "Newton wrote to Robert Hooke on 5 February 1675 (some sources say 1676): 'If I have seen further it is by standing on the shoulders of Giants.' The words are genuine; this is not a misquotation.\n\nThe confusion is about whose idea it was. John of Salisbury, in his 1159 Metalogicon, credits the image to the earlier Bernard of Chartres, who compared us to dwarfs perched on the shoulders of giants; William of Conches had a similar comparison in 1123. By the 17th century Mersenne, Pascal and Herbert were using it, so it was a commonplace before Newton.\n\nOne more point usually left out: Newton wrote while quarrelling with Hooke over priority in optics, and Hooke had a severe spinal curvature. Some scholars have recently read the line as a sly dig; others disagree, and historians have not settled it. Reading it only as plain modesty is common but may not be the whole story.",
    "origin": "After the letter was published in 1855 the line became Newton's best-known 'modest' remark, retold like the apple story, while its medieval ancestry was forgotten.",
    "instead": "Write: 'In an 1675 letter to Hooke Newton said that if he had seen further it was by standing on the shoulders of giants — a metaphor already medieval.' If you call it modesty, add that he was then in a priority dispute with Hooke.",
    "sources": [
      {
        "label": "Wikipedia, 'Standing on the shoulders of giants'",
        "url": "https://en.wikipedia.org/wiki/Standing_on_the_shoulders_of_giants"
      }
    ]
  },
  "world-socrates-know-nothing": {
    "belief": "\"The only thing I know is that I know nothing.\" —Socrates",
    "truth": "Plato's Socrates does not say this; what he says is that what he does not know he does not think he knows.",
    "detail": "In the Apology, 21d, after questioning a politician who thought himself wise, Socrates concludes (in the Perseus English text): 'what I do not know I do not think I know either.'\n\nThere is a real difference between the two. 'I know that I know nothing' is an assertion of total ignorance. The Apology's Socrates only declines to pretend to knowledge he lacks; he does not claim to know nothing, and elsewhere he holds firm views about justice and how to live.\n\nSecondary accounts We found agree that 'I know that I know nothing' is a later summary not found in Plato's dialogues. It is not an absurd summary, but putting it in quotation marks under Socrates' name turns a more restrained claim into a bolder slogan.",
    "origin": "Later summaries of the Apology compressed 'I do not think I know what I do not know' into 'I know that I know nothing', which then appeared on quote cards.",
    "instead": "Quote the Apology (21d) closely — 'what I do not know I do not think I know' — or paraphrase: Socrates' wisdom lay in not pretending to know.",
    "sources": [
      {
        "label": "Plato, Apology 21d (Perseus Digital Library, English)",
        "url": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0170:text=Apol.:section=21d"
      }
    ]
  },
  "world-picasso-good-artists-copy": {
    "belief": "\"Good artists copy; great artists steal.\" —Pablo Picasso",
    "truth": "There is no evidence Picasso said it; similar lines go back to 1892, T. S. Eliot wrote a closer version in 1920, and Steve Jobs credited it to Picasso only in 1996.",
    "detail": "Quote Investigator found no evidence that Picasso said this. The trail runs roughly as follows. In 1892 W. H. Davenport Adams wrote in The Gentleman's Magazine that great poets imitate and improve, whereas small ones steal and spoil.\n\nIn 1920 T. S. Eliot's The Sacred Wood reversed the moral valence: 'Immature poets imitate; mature poets steal; bad poets deface what they take, and good poets make it into something better.' In 1967 Peter Yates claimed Igor Stravinsky said 'A good composer does not imitate; he steals', and a 1974 book on stage design credited William Faulkner with 'immature artists copy, great artists steal.'\n\nIn 1996, on the PBS programme Triumph of the Nerds, Steve Jobs attributed 'good artists copy, great artists steal' to Picasso, which spread that version widely. QI concludes the saying was reshaped by many hands and finds nothing to support Picasso.",
    "origin": "From late-19th-century literary criticism through Eliot's aphorism, then oral lore among composers and stage designers, and finally a 1996 Jobs television interview that tied it to Picasso.",
    "instead": "Say 'as the saying goes' without a name, or quote Eliot's 1920 line and note that he was talking about poets.",
    "sources": [
      {
        "label": "Quote Investigator, 'Good Artists Copy; Great Artists Steal'",
        "url": "https://quoteinvestigator.com/2013/03/06/artists-steal/"
      }
    ]
  },
  "world-twain-death-exaggerated": {
    "belief": "\"The reports of my death are greatly exaggerated.\" —Mark Twain",
    "truth": "Twain did say something like it, but not in these words: the 1897 newspaper version is 'The report of my death was an exaggeration'; 'greatly' came later.",
    "detail": "On 2 June 1897 the New York Journal reported, via journalist Frank Marshall White, that Twain's cousin Dr. J. Ross Clemens had been seriously ill in London and that a rumour of Twain's own death had grown from the confusion. The earliest published version of Twain's reply is: 'The report of my death was an exaggeration.'\n\nQuote Investigator traces the later versions: in the North American Review in 1906 Twain recalled telling a reporter 'Say the report is greatly exaggerated'; in 1912 biographer Albert Bigelow Paine recorded 'Just say the report of my death has been grossly exaggerated'; and later newspapers added adjectives and phrases like 'rumors of my demise'.\n\nSo the remark is real, but the familiar wording was polished through retellings. The earliest documented wording and the popular wording are different things.",
    "origin": "The event was in 1897; the wording shifted through Twain's own recollection, a biographer's retelling and newspaper reprints until it settled into the smooth 'greatly exaggerated'.",
    "instead": "Write: 'In 1897 the press recorded Twain's reply as \"The report of my death was an exaggeration\"; the popular \"greatly exaggerated\" is a later form.'",
    "sources": [
      {
        "label": "Quote Investigator, 'Reports of My Death Are Greatly Exaggerated'",
        "url": "https://quoteinvestigator.com/2024/06/07/report-death/"
      }
    ]
  },
  "world-einstein-god-dice": {
    "belief": "\"God does not play dice.\" —Einstein",
    "truth": "Einstein did write it, but in a December 1926 letter to Born the words were 'I am at all events convinced that He does not play dice' — a philosophical reservation about quantum randomness, not a theological statement.",
    "detail": "In December 1926 Einstein replied to Max Born. The translation quoted by Aeon reads: 'The theory produces a good deal but hardly brings us closer to the secret of the Old One. I am at all events convinced that He does not play dice.' Born had been arguing that the heart of the new quantum mechanics beats randomly, unlike deterministic classical physics.\n\nTwo cautions. First, the letter's subject is 'the Old One' and 'He'; 'God does not play dice' is a later compression. Second, Einstein's 'God' was not a personal deity; the article quotes him saying he believed in Spinoza's God, who reveals himself in the lawful harmony of what exists, not a God concerned with the fates of humans.\n\nThat is why 'Einstein rejected quantum mechanics because he believed in God' is too simple: he was expressing trust that nature is rational and intelligible. His position was later outweighed by experiment, but that is another story.",
    "origin": "A private 1926 letter that became one of the most quoted lines in physics, shortened in popular culture to 'God does not play dice' and then recruited to support all kinds of religious or anti-religious arguments.",
    "instead": "Quote it as: 'In a 1926 letter to Born Einstein wrote that he was convinced \"He does not play dice\" (the \"Old One\", i.e. nature's order).' Don't use it to say what religion he held.",
    "sources": [
      {
        "label": "Aeon, What Einstein meant by God does not play dice",
        "url": "https://aeon.co/ideas/what-einstein-meant-by-god-does-not-play-dice"
      }
    ]
  },
  "luxun-some-live-dead": {
    "belief": "\"Some people are alive, yet already dead; some are dead, yet still alive.\" —Lu Xun",
    "truth": "These are the opening lines of poet Zang Kejia's 1949 poem 'Some People', subtitled 'Thoughts in Memory of Lu Xun' — it is about Lu Xun, not by him.",
    "detail": "Zang Kejia wrote 'Some People' in 1949, with the subtitle 'Thoughts in Memory of Lu Xun'. The China Writers Network article about Zang's former home dates its composition to October 1949 and quotes these opening lines.\n\nLu Xun is the subject of the memorial poem; Zang Kejia is its author. Cite both the author and the poem's title to keep the two roles clear.",
    "origin": "A memorial poem's subject and author are different people. An excerpt detached from the title can blur those roles.",
    "instead": "Cite it as: Zang Kejia, 'Some People' (1949, subtitled 'Thoughts in Memory of Lu Xun'): 'Some people are alive, yet already dead; some are dead, yet still alive.'",
    "sources": [
      {
        "label": "China Writers Network, 'Visiting Zang Kejia's former home' (notes the poem, written Oct 1949, subtitled 'Thoughts in Memory of Lu Xun')",
        "url": "https://www.chinawriter.com.cn/n1/2023/0728/c404063-40045334.html"
      }
    ]
  },
  "luxun-one-confidant": {
    "belief": "\"Finding one true confidant in life is enough; regard that person as a kindred spirit in this world.\" — Lu Xun",
    "truth": "The couplet is attributed to the Qing-dynasty writer He Waqin. Lu Xun copied it as a gift for Qu Qiubai in spring 1933; attributing its authorship solely to Lu Xun is misleading.",
    "detail": "The CPPCC Net article about Qu Qiubai's Ah Q cartoon records that in spring 1933 Lu Xun wrote out this couplet by the Qing writer He Waqin and gave it to Qu Qiubai.\n\nThe calligrapher and the original author are different roles. This source supports the account of Lu Xun copying and gifting the couplet, not his authorship.",
    "origin": "A couplet Lu Xun wrote out for Qu Qiubai can be reduced in retelling to 'Lu Xun said'.",
    "instead": "Cite it as a couplet attributed to the Qing writer He Waqin, copied by Lu Xun for Qu Qiubai in 1933.",
    "sources": [
      {
        "label": "人民政协网 — Qu Qiubai’s Ah Q cartoon (Lu Xun copies He Waqin’s couplet as a gift, spring 1933)",
        "url": "https://www.rmzxw.com.cn/c/2024-07-17/3579048.shtml"
      }
    ]
  },
  "zh-fools-trouble-themselves": {
    "belief": "\"There was originally no trouble in the world; fools make trouble for themselves.\" —proverb",
    "truth": "The source is a remark by Lu Xiangxian in the New Book of Tang: 'There is originally nothing the matter in the world; mediocre people stir it up into trouble.' The popular form is a later smoothing.",
    "detail": "The New Book of Tang describes Lu Xiangxian governing Puzhou and inspecting Hedong with leniency. His remark concerns keeping government simple and avoiding needless interference.\n\nThe popular version changes both the wording and the emphasis: advice about governing becomes advice not to worry unnecessarily. It can be used as a modern proverb, but should not be presented as the exact wording of the historical text.",
    "origin": "A provincial official's remark in a dynastic history, reshaped by folk usage into a proverb and later into lifestyle advice, with the meaning sliding from 'officials, stop meddling' to 'don't worry so much'.",
    "instead": "When accuracy matters, quote the Tang text 'The world originally has nothing the matter...' and say it is about governing; as an everyday proverb the short form is fine, just do not present it as the history's wording.",
    "sources": [
      {
        "label": "Ouyang Xiu and Song Qi, New Book of Tang, biography of Lu Xiangxian (Chinese Wikisource)",
        "url": "https://zh.wikisource.org/wiki/新唐書/卷116"
      }
    ]
  },
  "zh-liang-qichao-drink-ice": {
    "belief": "\"Ten years drinking ice, and still the hot blood does not cool.\" —Liang Qichao",
    "truth": "The complete line lacks a verifiable source in Liang Qichao's own writings. The 'drinking ice' allusion can be traced to the Zhuangzi, but that does not establish his authorship of this sentence.",
    "detail": "Chinese Wikiquote labels the line a false attribution. That secondary annotation alone does not identify its author or replace a specific reference to Liang's writings.\n\nIn the Zhuangzi, 'drinking ice' describes anxiety after receiving a mission. Liang's studio name refers to that allusion. The allusion's source and the authorship of the complete modern line are separate questions. The available sources neither confirm Liang wrote the line nor prove that he never did.",
    "origin": "The allusion and Liang's studio name encourage the association, but the complete line's author and date still need reliable documentation.",
    "instead": "Say: 'Liang Qichao styled himself \"Master of the Ice-Drinker's Studio\", from the Zhuangzi.' Label the couplet as 'attributed online, no original text found'.",
    "sources": [
      {
        "label": "Chinese Wikiquote, Liang Qichao (couplet marked as a spurious attribution)",
        "url": "https://zh.wikiquote.org/wiki/梁啟超"
      },
      {
        "label": "Zhuangzi, 'In the World of Men' (Chinese Wikisource): 'This morning I received my orders and by evening I am drinking ice'",
        "url": "https://zh.wikisource.org/wiki/莊子/人間世"
      }
    ]
  },
  "why-manhole-round": {
    "belief": "Manhole covers are round because only a round lid can't fall into its own hole.",
    "truth": "A circle can't fall through, but it isn't the only shape that can: any curve of constant width, such as a Reuleaux triangle, works too. Round wins mostly because it is easy and cheap to make.",
    "detail": "Whether a lid can drop into its opening depends on its width in every direction. A circle has the same width everywhere, so however you tilt it, it is still wider than the hole. A square lid is longer along its diagonal than along its side, so tilted it can slip into a square opening.\n\nBut that property isn't unique to circles. Any 'curve of constant width' has it. The simplest alternative is the Reuleaux triangle, an equilateral triangle with its sides bulged into circular arcs, and there are Reuleaux pentagons and heptagons too. A 2003 Science News article by Ivars Peterson explains exactly this, and notes that some coins use a constant-width heptagon shape.\n\nSo why are street covers nearly always round? The reasons usually given are practical: circles are easiest to cast and machine and use less material than a square of the same width; a round shaft resists soil pressure evenly; a round lid needs no alignment and can be rolled. How much each reason weighs varies by place and maker, so the careful version is: not falling in is a hard geometric fact, and ease of manufacture is what makes the circle the usual winner.",
    "origin": "The question became famous as a 'how do you think?' interview puzzle, popularised by William Poundstone's 2003 book about tech-company hiring puzzles (as cited in Wikipedia's 'Manhole cover' article). Boiled down to 'why round? so it can't fall in', the extra idea that only a circle works got added in the retelling.",
    "instead": "Next time you see a manhole cover, notice that not all are round. Square or rectangular ones usually sit on a frame or ledge larger than the opening rather than relying on shape alone. Not falling in is one advantage of the circle, not its only reason for existing.",
    "sources": [
      {
        "label": "Ivars Peterson, Science News 2003: Why manhole covers are round (popular article on constant-width curves and the Reuleaux triangle)",
        "url": "https://www.sciencenews.org/?p=26010"
      },
      {
        "label": "Wikipedia: Manhole cover (lists the common reasons for round covers; cites Poundstone 2003)",
        "url": "https://en.wikipedia.org/wiki/Manhole_cover"
      }
    ]
  },
  "why-comet-round-windows": {
    "belief": "Airliner windows have rounded corners because the Comet's square windows tore early jets apart.",
    "truth": "The lesson is right, since sharp-cornered openings concentrate stress, but the first fractures were at roughly square antenna windows and an escape-hatch window, not at the passenger windows themselves.",
    "detail": "In 1954 two de Havilland Comet 1 airliners, one flown for BOAC and one for South African Airways, broke up in flight over the Mediterranean. Investigators put a whole fuselage in a water tank and pressurised it again and again to simulate thousands of flights. It cracked from fatigue at the corner of a roughly square forward escape-hatch window. Wreckage recovered near Elba then showed the break-up began around the two automatic direction finder (ADF) antenna windows on top of the fuselage, which were also roughly square.\n\nThe US Federal Aviation Administration's lessons-learned page explains that these squarish openings produced much higher local stress than the designers had estimated, and each pressurisation cycle wore the material at the corners until it tore. Round and oval openings let stress flow smoothly round the curve instead of piling up at corners, which is why jets since then have rounded windows.\n\nHowever, the safety consultancy Aerossurance has catalogued common Comet misconceptions, pointing out that the failures began at the antenna aperture and the escape hatch, so it is too simple to say square passenger windows ripped the aircraft apart. The investigation also drove the shift to fail-safe design and to serious fatigue testing. The FAA adds a telling detail: the test fuselage that survived 16,000 cycles had earlier been pressurised to twice working pressure, which hardened the material and masked the true fatigue life.",
    "origin": "The Comet crashes are among the most retold stories in aviation, and 'square window, stress concentration, round window' is the easiest thread to draw and remember, so it got compressed into 'square windows killed them'. The short version isn't wrong, it just credits every squarish opening to the passenger windows.",
    "instead": "Next time you look out of a rounded window, think of stress flowing smoothly around the curve. The more accurate rule is that any sharp-cornered opening in a pressurised skin is a favourite starting point for fatigue cracks, which is why doors, antenna cut-outs and access panels have rounded corners too.",
    "sources": [
      {
        "label": "US Federal Aviation Administration, Lessons Learned: De Havilland DH-106 Comet 1",
        "url": "https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV"
      },
      {
        "label": "Aerossurance: Common Comet Misconceptions and Collaborative Contribution to Safety",
        "url": "https://aerossurance.com/safety-management/comet-misconceptions/"
      }
    ]
  },
  "why-pen-cap-hole": {
    "belief": "The tiny hole in a pen cap is there to equalise air pressure so the ink doesn't dry out or leak.",
    "truth": "It is mainly a safety feature: if a child inhales the cap, the hole leaves an air path. ISO 11540 is the standard written for exactly this.",
    "detail": "ISO 11540 is titled for caps on writing and marking instruments that reduce the risk of asphyxiation. According to the Standards Council of Canada's database entry, it sets requirements for such caps and relates to instruments likely, in normal or foreseeable use, to be used by children up to 14. Instruments designed only for adults (jewellery pens, expensive fountain pens, professional technical pens) are outside its scope. The 1993 edition has been withdrawn and the 2014 edition is current.\n\nThe idea is simple. A pen cap is about the size that can lodge in a windpipe, and if one is inhaled, a cap with a vent at least doesn't seal the airway completely, buying time for help. A popular-science article reports that the standard sets a numerical air-flow requirement (around 8 litres per minute), but We could not open the full standard to verify the number, so it isn't presented here as settled.\n\nTo be clear, the standard is about asphyxiation, not ink. Whether the hole has any other effect is something We found no authoritative source for, so no claim is made.",
    "origin": "Explaining the hole as 'pressure equalising' or 'keeps ink from drying' follows the intuition that a small hole means ventilation. We could not find where that explanation first appeared. The documented source of the design is ISO 11540, first published in 1993 and revised in 2014.",
    "instead": "Next time you see a vent in a pen cap, notice where it is: it is a child-safety feature. For stationery that children use, a quick look for a vent in the cap is a small detail worth noticing.",
    "sources": [
      {
        "label": "Standards Council of Canada database: ISO 11540:2014, caps for writing and marking instruments to reduce the risk of asphyxiation",
        "url": "https://ccn-scc.ca/standardsdb/standards/8154463"
      },
      {
        "label": "Standards Council of Canada database: ISO 11540:1993 (annulled)",
        "url": "https://ccn-scc.ca/standardsdb/standards/8109284"
      },
      {
        "label": "Mental Floss: The surprising reason why pen caps have tiny holes in the top (popular article citing the air-flow figure)",
        "url": "https://www.mentalfloss.com/article/545682/surprising-reason-why-pen-caps-have-tiny-holes-top"
      }
    ]
  },
  "why-a4-ratio": {
    "belief": "A4's awkward 210 × 297 mm size was picked arbitrarily.",
    "truth": "It isn't arbitrary: the long side to the short side is the square root of two, so folding a sheet in half along its long side gives a sheet of the same shape. The whole series descends from A0, which has an area of one square metre.",
    "detail": "ISO 216 defines the A series with two rules: every sheet has a height-to-width ratio of the square root of two (about 1.4142), and A0 has an area of one square metre. Because of that ratio, cutting a sheet in half across its long side gives two sheets with the same proportions, so A3 halved is A4, A4 halved is A5, and so on.\n\nA0 measures 841 × 1189 mm. The exact halved dimensions aren't whole millimetres, so the standard rounds them, giving the slightly odd-looking 210 × 297 for A4.\n\nThe idea is old. In Markus Kuhn's write-up at the University of Cambridge, the physics professor Georg Christoph Lichtenberg is shown discussing the advantages of the square-root-of-two ratio in a letter of 1786; a French paper-tax law of 1798 defined sizes that correspond exactly to some modern ISO sizes; and Walter Porstmann independently reinvented the system in Germany, where it became DIN 476 in 1922. Many countries followed, and it became the international standard ISO 216, and the UN's document format, in 1975. The United States and Canada are the main exceptions.",
    "origin": "The 'it looks random' impression comes from the unround millimetre numbers. Seeing 210 and 297, people assume they were picked by chance; the square-root-of-two logic isn't printed on the paper and only shows when you fold it.",
    "instead": "Fold a sheet of A4 in half and lay it over another: the A5 you made has the same shape as the A4. That's why scaling A4 down to A5, or A3 up to A4, on a copier fills the page exactly.",
    "sources": [
      {
        "label": "Markus Kuhn, University of Cambridge Computer Laboratory: International standard paper sizes (design principles and history of ISO 216)",
        "url": "https://www.cl.cam.ac.uk/~mgk25/iso-paper.html"
      }
    ]
  },
  "why-qwerty-slow-down": {
    "belief": "QWERTY scrambled the letters on purpose to slow typists down so the typebars wouldn't jam.",
    "truth": "The 'slow them down' story is the most widespread version but isn't settled: researchers at Kyoto University argue the layout evolved through telegraph equipment and Morse-code receivers, with no consistent plan to slow typing.",
    "detail": "The usual story: early typewriters' typebars jammed, so the inventor Christopher Latham Sholes separated common letters to slow typists down. It has circulated for decades and appears even in academic papers.\n\nIn 2011 Koichi and Motoko Yasuoka of Kyoto University published 'On the Prehistory of QWERTY'. They argue that the first typewriter keyboard descended from printing telegraphs and was developed for Morse-code receivers, that the arrangement changed many times and 'accidentally' grew into QWERTY, through Sholes and others, then other partners, then manufacturers, at times to receive telegraphs, at times as a compromise between inventors and producers, and finally to avoid old patents. They explicitly disagree that Sholes meant to slow operators down, and they take apart related tales such as the idea that TYPE WRITER was meant to be typed from one row for salesmen.\n\nThe other side has a source too: the Yasuokas quote a 1980 paper by Prof. Hisao Yamada of the University of Tokyo which says the layout was meant to separate frequent letter pairs to reduce jams. The Yasuokas reject this, though typebar jamming was certainly a real problem for early typewriters. The safest reading is that the history is tangled and has no single clean cause.",
    "origin": "From the 1980s the jam-and-slow-down story was repeated in technical histories, economics papers about path dependence, and popular books, getting more certain each time. The Yasuokas name this chain of citations and argue that its details, such as 'ed' having to be typed with the same finger, don't hold up against the historical machines.",
    "instead": "When you hear that a design was 'done on purpose', ask who first said so and on what evidence. QWERTY shows how a layout can be the product of telegraphy, patents and manufacturer compromises rather than one clever plan. The careful line is 'the origin is disputed, but it wasn't simply a deliberate slow-down'.",
    "sources": [
      {
        "label": "Koichi Yasuoka & Motoko Yasuoka, ZINBUN No. 42, Kyoto University 2011: On the Prehistory of QWERTY",
        "url": "https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/dc434be9-80cd-499b-a984-f9fa35954c3b/content"
      }
    ]
  },
  "why-pill-score-line": {
    "belief": "The line across the middle of a pill is just decoration; split or not, a pill is a pill, scored or not.",
    "truth": "A score is designed for splitting: FDA's guidance asks for data supporting scored tablets, and says modified-release tablets, whose drug release can be compromised by splitting, should not be scored.",
    "detail": "In its March 2013 guidance 'Tablet Scoring: Nomenclature, Labeling, and Data for Evaluation', the US FDA's CDER defines a score as a debossed line across a tablet's surface, and says it facilitates splitting a higher-strength tablet into smaller portions. It recommends that sponsors supply data showing scored tablets can be split reliably, including checks on the split portions' stability.\n\nIt also states that modified-release products for which control of drug release can be compromised by splitting should not have a scoring feature. FDA's own research concluded that splitting can raise safety issues in some cases, especially when tablets are not scored or evaluated for splitting: variation in content, weight, disintegration or dissolution can change how much drug is in each piece and available for absorption.\n\nThe guidance also draws its own limits. It notes there are no standards or regulatory requirements specifically addressing scoring, and it does not describe the medical circumstances in which splitting is appropriate. So a score says 'designed to be split', not 'you should split this one'. For that, follow the leaflet and the advice of your doctor or pharmacist.",
    "origin": "A score looks like a casually pressed decorative line, and many tablets also carry printed letters and logos, so it's easy to treat it as decoration or to assume unscored pills can be broken just as well. The intuition comes from picturing every tablet as a plain pressed lump of powder, but internal construction differs a lot between dosage forms.",
    "instead": "Notice whether a tablet has a score, and whether the leaflet says it may be split. When unsure, show the pack to a pharmacist rather than judging for yourself. This entry describes how tablets are designed in general and is not medication advice.",
    "sources": [
      {
        "label": "US FDA / CDER, Guidance for Industry (March 2013): Tablet Scoring: Nomenclature, Labeling, and Data for Evaluation",
        "url": "https://www.fda.gov/media/81626/download"
      }
    ]
  },
  "why-runway-numbers": {
    "belief": "The big numbers painted on an airport runway are just serial numbers.",
    "truth": "The number is the runway centreline's magnetic bearing divided by ten and rounded, so the two ends of a runway differ by 18, and when magnetic north drifts enough, runways get renamed.",
    "detail": "The FAA's Aeronautical Information Manual is explicit: the runway number is the whole number nearest one-tenth of the magnetic azimuth of the runway centreline, measured clockwise from magnetic north, determined from the approach direction. A runway pointing at about 092 degrees is Runway 09; the other end, at about 272 degrees, is 27. The two ends differ by 180 degrees, hence 18 in the numbers. Parallel runways add L, R or C for left, right or centre.\n\nBecause it uses magnetic rather than true north, and Earth's magnetic field slowly changes, runways sometimes have to be renumbered. NOAA's National Centers for Environmental Information says Fairbanks International Airport in Alaska renamed runway 1L-19R to 2L-20R in 2009 and expects to need another change around 2033. A Tucson Airport Authority notice also says such renumbering happens at almost every airport, roughly once every 30 years; that is the airport's own statement, not a universal rule.",
    "origin": "Runway numbers look like serial numbers because they are two digits painted at the end of the pavement with no explanation next to them. We found no particular source for the misconception; it is the natural assumption when you see a number with no context.",
    "instead": "Next time you see a runway number, estimate the direction: 09 points roughly east, 18 south, 27 west, 36 north. The number you see through the window when landing tells you which way the aircraft is facing.",
    "sources": [
      {
        "label": "US FAA, Aeronautical Information Manual 2-3: Airport Marking Aids and Signs (runway designators)",
        "url": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap2_section_3.html"
      },
      {
        "label": "NOAA National Centers for Environmental Information: Airport Runway Names Shift with Magnetic Field",
        "url": "https://www.ncei.noaa.gov/node/253"
      },
      {
        "label": "FAASafety.gov notice: Tucson International Airport runway closure and renumbering",
        "url": "https://www.faasafety.gov/SPANS/noticeView.aspx?nid=13246"
      }
    ]
  },
  "why-black-box-orange": {
    "belief": "The 'black box' in an aircraft is black, which is why it's called that.",
    "truth": "Flight recorders are actually bright orange so they are easy to spot in wreckage; where the name 'black box' came from isn't settled.",
    "detail": "A fact sheet from the Australian Transport Safety Bureau says plainly that flight recorders, popularly known as 'black boxes', are in fact painted orange to help recovery after an accident. There are normally two: the cockpit voice recorder and the flight data recorder.\n\nThe name's origin isn't settled. Wikipedia's 'Flight recorder' article says 'black box' was a British Second World War phrase for secret radar and navigation electronics, often housed in non-reflective black cases; the earliest reference it finds is a 1946 Flight magazine article; and by 1967, when many countries mandated flight recorders, the phrase was in general use, with one report noting these so-called black boxes were in fact fluorescent flame-orange. The article itself flags that section as possibly containing original research, so treat it as one explanation rather than a conclusion.",
    "origin": "The name predates the look of the recorders: 'black box' already meant, in engineering, a system known only by its inputs and outputs, and in aviation it carried over from early electronic equipment. So something called a black box needn't be black; the name and the colour are unrelated.",
    "instead": "When the news says 'the black box has been found', picture a tough, conspicuously orange metal box. As for the name, remember that it has nothing to do with the colour.",
    "sources": [
      {
        "label": "Australian Transport Safety Bureau (ATSB): Black box flight recorders fact sheet, hosted on SKYbrary",
        "url": "https://skybrary.aero/sites/default/files/bookshelf/3679.pdf"
      },
      {
        "label": "Wikipedia: Flight recorder (Terminology section, which flags itself as possibly original research)",
        "url": "https://en.wikipedia.org/wiki/Flight_recorder"
      }
    ]
  },
  "why-golf-ball-dimples": {
    "belief": "A golf ball's dimples are just for grip, and a smooth ball would fly farther.",
    "truth": "The dimples are aerodynamic: they make the air layer next to the ball turbulent, so the flow separates later behind it, and drag falls well below that of a smooth ball.",
    "detail": "When an object flies through air, the pressure difference between its front and back, pressure drag, is the main resistance. On a smooth sphere the flow leaves the surface early, trailing a large low-pressure wake and giving high drag.\n\nA 2006 letter in Physics of Fluids by Choi, Jeon and Choi measured the air velocity above a dimpled surface and explained the mechanism: dimples cause local flow separation and trigger instability in the separating shear layer, generating strong turbulence; with this the flow reattaches to the surface with high momentum near the wall and can overcome the strong adverse pressure gradient at the rear, so the main separation is delayed and drag is greatly reduced. The paper's introduction says dimples reduce drag on a sphere by as much as 50 per cent compared with a smooth surface.",
    "origin": "We found no source for the 'dimples are for grip' idea. It looks like a layperson's intuition from touch: a textured ball suggests grip. It overlooks that surface shape changes how air flows around a ball in flight.",
    "instead": "Next time you see a golf ball, picture the dimples stirring up tiny turbulence that lets air cling to the ball longer.",
    "sources": [
      {
        "label": "Choi, Jeon & Choi, Physics of Fluids 18, 041702 (2006): Mechanism of drag reduction by dimples on a sphere",
        "url": "https://research.engineering.ucdavis.edu/biosport/wp-content/uploads/sites/24/2014/06/Choi-et-al-2006-Mechanism-of-drag-reduction-by-dimples-on-a-sphere.pdf"
      }
    ]
  },
  "why-coin-ridged-edge": {
    "belief": "The ridges around a coin's edge are for grip, or just for looks.",
    "truth": "The ridges began as protection against clipping: people shaved metal from the edges of precious-metal coins, and a milled edge makes that tampering obvious at a glance.",
    "detail": "Gold and silver coins used to be worth what their metal was worth. With a smooth edge, someone could shave a little metal off, the coin still looked about right and spent at face value, and the shavings could be melted down and sold. This was called clipping. The Royal Mint says machines able to strike thicker coins and put milling around the edge were brought in during the mid-17th century; another Royal Mint article says milled edges began on British coinage in the 1660s, as a response to clipping. Some 17th-century coins carry the Latin edge inscription 'Decus et Tutamen', meaning 'an ornament and a safeguard'.\n\nSo the ridges were originally an anti-tampering feature, not a matter of feel. Most coins today contain little precious metal, and whether their edge ridges serve other purposes varies by country and coin; We found no authoritative source that settles that, so no claim is made.",
    "origin": "Once value no longer depended on metal, the anti-clipping need disappeared but the ridges stayed by tradition, so people naturally explain them by present-day functions such as grip or identification. We could not trace who first offered that explanation.",
    "instead": "Next time you run a thumb along a coin's edge, think of it as a tamper-evident seal: any filing would show up in the ridges. Compare coins of different values in your pocket and see which have ridged edges and which are smooth.",
    "sources": [
      {
        "label": "The Royal Mint: The Milled Edge Motif (journal article on the origin and timing of milled edges)",
        "url": "https://886.royalmint.com/blogs/the-journal/the-milled-edge-motif"
      },
      {
        "label": "The Royal Mint: Clippers and Counterfeiters, notes for teachers (clipping and the mid-17th-century milling machines)",
        "url": "https://www.royalmint.com/globalassets/the-royal-mint/pdf/clippers-and-counterfeiters-notes-for-teachers.pdf"
      }
    ]
  },
  "why-wire-marker-balls": {
    "belief": "The big coloured balls on power lines are decoration, or counterweights, or for birds.",
    "truth": "They are for low-flying aircraft: they make hard-to-see wires visible. The FAA sets rules for their size, colour and spacing.",
    "detail": "The US FAA's Advisory Circular 70/7460-1, Obstruction Marking and Lighting, section 3.5.1 'Spherical Markers', says spherical markers are primarily used to identify overhead wires and catenary lines under 69 kilovolts, and that other shapes such as cylinders are acceptable if their projected area is no less than that of a sphere. For extensive crossings of canyons, lakes or rivers, diameter should be at least 36 inches (91 cm); smaller 20-inch (51 cm) spheres are allowed on less extensive spans or on power lines below 50 feet above ground within 1,500 feet of a runway end. Each marker should be a solid colour: aviation orange, white or yellow.\n\nFor installation, unlighted markers should be spaced about 200 feet apart, closer (30 to 50 feet) in critical areas near runway ends, and alternating colours are recommended because that gives the most conspicuity against all backgrounds.\n\nThis is the US standard; other countries have their own rules, which We did not check. The entry also makes no claim about birds: the FAA document reviewed describes only the use for aircraft.",
    "origin": "The balls hang high, away from roads, with no sign to explain them, so people guess from 'decoration' or 'something physical'. we couldn't trace where those guesses first appeared.",
    "instead": "Next time you see coloured balls on wires near a mountain pass, river valley or airport, think of them as road signs for helicopter and crop-duster pilots. If you fly low in such places, the balls are your cue to watch for wires.",
    "sources": [
      {
        "label": "US FAA, Advisory Circular 70/7460-1M: Obstruction Marking and Lighting (section 3.5.1, Spherical Markers)",
        "url": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/Advisory_Circular_70_7460_1M.pdf"
      }
    ]
  },
  "word-kongxue-laifeng": {
    "belief": "\"Kōng xué lái fēng\" (空穴来风) means a rumor with no basis at all",
    "truth": "Literally \"where there is an empty hole, wind comes in\" — originally it meant a rumor doesn't arise without some cause. The \"groundless\" sense is now recorded by dictionaries alongside the original.",
    "detail": "The phrase comes from Song Yu's \"Rhapsody on the Wind\" in the Wen Xuan. When King Xiang of Chu says the breeze is shared by everyone, Song Yu replies that he learned from his teacher: the zhi-ju tree draws nests, and a hollow opening draws wind — what a place offers decides what comes to it. A commentary in the Liuchen-annotated Wen Xuan explains 空穴 as an opening in a door or gate through which wind readily passes. So \"empty hole\" is the condition that lets wind in, not a symbol of nothingness.\n\nIn its original sense the phrase therefore means \"no smoke without fire\": a gap has to exist before a rumor can enter. The Taiwan Ministry of Education's Revised Dictionary still glosses it as rumor slipping in through a gap, though its own example sentence (\"such rumors are not credible\") already uses the newer, \"baseless\" feel.\n\nChinese lexicography has followed the shift. According to a 2020 article in Modern Chinese (现代语文), the Contemporary Chinese Dictionary's 2002 supplement defined it only as \"rumors are not entirely without cause\", while its 5th edition added \"now mostly used to mean rumors with no basis whatsoever\" — keeping both senses (the article's author argues even that under-states how dominant the new sense has become). It is a word whose old and new meanings are changing places, not simply a mistake.",
    "origin": "The reversal probably comes from reading 空 as \"empty, nothing there\": 空穴来风 then sounds like \"wind from nowhere\", i.e. no basis. That reading spread through speech and news writing until dictionaries began annotating it as a common modern use.",
    "instead": "To mean \"rumors rarely come from nothing\", use the original sense with context, e.g. \"空穴来风，未必无因\". To say \"completely baseless\", terms like 无稽之谈 (wú jī zhī tán) or 捕风捉影 (bǔ fēng zhuō yǐng) are unambiguous.",
    "sources": [
      {
        "label": "Song Yu, Rhapsody on the Wind, in the annotated Wen Xuan, juan 13 (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%85%AD%E8%87%A3%E8%A8%BB%E6%96%87%E9%81%B8_(%E5%9B%9B%E9%83%A8%E5%8F%A2%E5%88%8A%E6%9C%AC)/%E5%8D%B7%E7%AC%AC%E5%8D%81%E4%B8%89"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Dictionary — 空穴來風",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%A9%BA%E7%A9%B4%E4%BE%86%E9%A2%A8"
      },
      {
        "label": "Song Qixia, Modern Chinese 2020 no. 8 — on the dictionary definition of 空穴来风",
        "url": "https://m.fx361.com/news/2020/1215/7342152.html"
      }
    ]
  },
  "word-chaqiang-renyi": {
    "belief": "\"Chā qiáng rén yì\" (差强人意) means disappointing or unsatisfactory",
    "truth": "It began as praise: 差 means \"somewhat\" and 强 means \"to rouse\", so it meant \"quite heartening\". It later softened to \"reasonably satisfactory\".",
    "detail": "The source is the Book of the Later Han, biography of Wu Han. Emperor Guangwu sent someone to see what his commander Wu Han was doing; the report was that he was repairing the tools of war, and the emperor sighed: \"Lord Wu rather heartens me — he is like a whole enemy state in himself.\" Here 差 (chā) means \"somewhat\", and 强人意 means \"stiffens one's spirit\". It is an emperor's commendation of a general, not a complaint.\n\nLater usage drifted to \"passably satisfactory\", and many readers now hear it as \"not very satisfactory\". Taiwan's Ministry of Education Revised Dictionary records this drift openly: \"originally meant greatly heartening; later, broadly passable, grudgingly satisfactory.\" So \"just acceptable\" is dictionary-approved, while \"bad / a letdown\" is not listed.\n\nLinguists treat it as change in progress: Zhu Qingzhi's 2011 paper \"From 差强人意 to 强差人意\" uses corpus and web material to document the meaning and even the word-form varying over a short period.",
    "origin": "The common reading of 差 is \"poor\" (chà), so 差强 looks like \"poorly strong\", and the whole phrase gets reinterpreted as \"not great\". As the old pronunciation chā and the classical sense of \"somewhat\" faded, the meaning followed.",
    "instead": "For \"fairly acceptable\", 差强人意 is dictionary-backed. For \"disappointing\", use 不尽如人意 (bù jìn rú rén yì) or 不及预期, which cannot be mistaken for praise by readers who know the old sense.",
    "sources": [
      {
        "label": "Book of the Later Han, biography of Wu Han (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B718"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Dictionary — 差強人意",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%B7%AE%E5%BC%B7%E4%BA%BA%E6%84%8F"
      },
      {
        "label": "Zhu Qingzhi, \"From 差强人意 to 强差人意\", Macao Language and Culture Research 2011 (2012)",
        "url": "https://repository.eduhk.hk/en/publications/%E5%BE%9E%E5%B7%AE%E5%BC%B7%E4%BA%BA%E6%84%8F%E5%88%B0%E5%BC%B7%E5%B7%AE%E4%BA%BA%E6%84%8F%E5%B0%8D%E4%B8%80%E5%80%8B%E6%AD%A3%E5%9C%A8%E7%99%BC%E7%94%9F%E7%9A%84%E8%AA%9E%E8%A8%80%E8%AE%8A%E7%95%B0%E5%AF%A6%E4%BE%8B%E7%9A%84%E5%88%9D%E6%AD%A5%E8%A7%80%E5%AF%9F/"
      }
    ]
  },
  "word-shoudang-qichong": {
    "belief": "\"Shǒu dāng qí chōng\" (首当其冲) means to charge at the front, to lead the attack",
    "truth": "It means being positioned at the point of impact and so the first to take the blow — it is passive, not \"leading the charge\".",
    "detail": "冲 (衝) is a thoroughfare or exposed junction, and 当其冲 means \"to stand facing the impact\". An early use appears in the Book of Han's Five Phases treatise, quoting Liu Xiang: the small state of Zheng, squeezed between Jin and Chu and further pressed by Wu, \"stood at the crossroads of the clash\" (郑当其冲) and failed to cultivate virtue, so it risked ruin among three powers.\n\nThe Taiwan Ministry of Education's Revised Dictionary defines it as \"first to be attacked, or first to meet disaster\", with the example of a town caught between two armies bearing the brunt of both sides' shelling. No \"first to charge\" sense is recorded there, so in sentences like \"he led the way and finished first\" many readers will still count it as a slip.\n\nThe misreading is understandable: today 冲 most often means \"to rush\", and 首 means \"first\", so the characters read as \"first to rush\". We could not find an official statement on whether any dictionary plans to add the active sense.",
    "origin": "As 冲 shifted in everyday Chinese from the noun \"thoroughfare\" to the verb \"rush / charge\", the idiom was reinterpreted as \"first to charge\". The usage is common in news and speech, which is why it is on many lists of frequently misused idioms.",
    "instead": "Use it for \"first to be affected\": \"as prices rise, low-income households bear the brunt\". For an active lead, say 冲锋在前 (chōngfēng zài qián), 率先垂范 (shuàixiān chuífàn) or 一马当先 (yì mǎ dāng xiān).",
    "sources": [
      {
        "label": "Book of Han, Five Phases treatise, quoting Liu Xiang (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E6%BC%A2%E6%9B%B8/%E5%8D%B7027%E4%B8%8B%E4%B9%8B%E4%B8%8B"
      },
      {
        "label": "Taiwan Ministry of Education, Revised Mandarin Dictionary — 首當其衝",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E9%A6%96%E7%95%B6%E5%85%B6%E8%A1%9D"
      }
    ]
  },
  "word-qiyue-liuhuo": {
    "belief": "\"Qī yuè liú huǒ\" (七月流火) means July is blazing hot",
    "truth": "The 火 is a star (Antares, called Great Fire) and 流 means it slides westward — the line originally says the heat is ending and autumn approaching.",
    "detail": "The line opens the \"Seventh Month\" ode in the Book of Songs: \"In the seventh month the Fire declines; in the ninth month clothes are handed out.\" According to Wang Li's essay \"Why studying classical Chinese means studying a little astronomy\", 火 is the lunar mansion Xin, also called Great Fire (Antares), and 流 is its westward descent. Wang notes this line was long misexplained until Dai Zhen used the precession of the equinoxes to show that in Zhou times the star stood highest in the south at dusk in the sixth month and was already sinking west by the seventh.\n\nSo the verse says: when the Fire star sets, the worst heat is over, and two months later it will be time to issue winter clothes. It marks the approach of autumn, not midsummer.\n\nModern writers often use it to mean \"scorching July\" by reading the characters literally. A search of Taiwan's Ministry of Education Revised Dictionary returned zero entries for the phrase, so that dictionary does not list it; We could not locate how the Contemporary Chinese Dictionary treats it, so no claim is made. The original sense is clear: cooling.",
    "origin": "Pulled out of context, \"flowing fire\" sounds like heat. And since the phrase is quoted every year in Gregorian July, when it really is hottest, the literal misreading is repeated each summer.",
    "instead": "For heat, use 酷暑难耐 (kùshǔ nánnài) or 暑气蒸腾 (shǔqì zhēngténg). To quote the ode properly, use 七月流火 for \"summer is waning, autumn is coming\" — and note it refers to the lunar seventh month, around mid-to-late August.",
    "sources": [
      {
        "label": "Book of Songs, \"Seventh Month\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E8%A9%A9%E7%B6%93/%E4%B8%83%E6%9C%88"
      },
      {
        "label": "Wang Li, \"Why study a little astronomy for classical Chinese\", 1984 (reprinted on Aisixiang)",
        "url": "https://www.aisixiang.com/data/164341.html"
      }
    ]
  },
  "word-bukan-zhilun": {
    "belief": "\"Bù kān zhī lùn\" (不刊之论) means a view too shocking or improper to be published",
    "truth": "刊 here means \"to pare away / revise\", so the phrase means an unalterable, indelible judgment — high praise.",
    "detail": "When writing on bamboo slips, an error was scraped away with a knife and rewritten; that act was 刊. So 不刊 means \"cannot be pared or altered\". Taiwan's Ministry of Education Revised Dictionary lists 不刊 as \"cannot be cut or revised; unalterable, indelible\", with two classical examples: Du Yu's preface to the Zuo Commentary calling the classics \"unalterable books\", and Liu Xie's Wenxin Diaolong (chapter \"Zong Jing\") calling them \"the eternal ultimate Way, unalterable grand teaching\". Its entry for 不刊之论 reads, roughly, \"a firm, unmovable, outstanding view that cannot be erased\".\n\nToday the best-known sense of 刊 is \"to publish\" (as in 刊登, 刊物), so 不刊 is easily read as \"not to be published\" — turning praise into suppression. That is an understandable misreading from an archaic sense, nothing more.\n\nWe found no dictionary that adds the \"unpublishable\" sense; all current glosses remain the positive \"indelible\". It is also wise not to read it as \"absolutely correct\": the old usage was about the classics' fixed status, and a little hedging is sensible when praising a modern argument.",
    "origin": "The living sense of 刊 is now \"publish\"; the older \"pare away\" meaning rarely appears in daily writing, so the idiom's logic is hidden. Words like 报刊 and 刊物 reinforce \"刊 = publish\".",
    "instead": "To praise a view as unshakable, 不刊之论 is right. To say something cannot be published, use 不宜刊登 (bù yí kāndēng) or 不予刊发. If readers might misunderstand, 不易之论 (bù yì zhī lùn) or \"定论\" is clearer.",
    "sources": [
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 不刊",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=20780"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 不刊之論",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=20782"
      },
      {
        "label": "Liu Xie, Wenxin Diaolong, \"Zong Jing\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E6%96%87%E5%BF%83%E9%9B%95%E9%BE%8D/%E5%AE%97%E7%B6%93"
      }
    ]
  },
  "word-zhishou-kere": {
    "belief": "\"Zhì shǒu kě rè\" (炙手可热) means hugely popular or in great demand",
    "truth": "It originally mocked the overbearing power of the great and powerful — so hot you can't touch it; the \"in demand\" sense came later.",
    "detail": "The source is Du Fu's poem \"Ballad of the Beautiful Women\", which describes a spring outing of Chang'an's high-ranking families and ends: \"Singeing-hot, their power has no equal; keep well back, lest the Chancellor take offence.\" Touch it and your hand burns: the heat is arrogance of rank, and the tone is satirical.\n\nTaiwan's Ministry of Education Revised Dictionary glosses it as \"one feels heat when the hand draws near; figuratively, of high status and blazing power\", citing Du Fu and a Ming-dynasty example; the \"popular\" sense is not listed there. We did not find the Contemporary Chinese Dictionary's treatment, so no claim is made about it.\n\nYet phrases like \"a hot new stock\" or \"a sought-after rising star\" are now common in the media. The meaning has travelled a long way, from a critical \"blazing authority\" to a neutral or even positive \"in demand\". Most users mean no harm; they simply haven't met the poem's context.",
    "origin": "In modern Chinese 热 most readily suggests \"hot, trending\", and 炙手 conjures \"people grabbing at it\", so the phrase is read as \"so wanted your hands burn reaching\". Repeated in finance and entertainment news, this reading has overtaken the original satire.",
    "instead": "For popularity, use 备受追捧 (bèi shòu zhuīpěng), 供不应求 or 抢手. For intimidating power, 炙手可热 or 权倾一时 (quán qīng yīshí). In formal writing, keep 炙手可热 for the \"blazing influence\" sense.",
    "sources": [
      {
        "label": "Du Fu, \"Ballad of the Beautiful Women\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E9%BA%97%E4%BA%BA%E8%A1%8C"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 炙手可熱",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%82%99%E6%89%8B%E5%8F%AF%E7%86%B1"
      }
    ]
  },
  "word-meilun-meihuan": {
    "belief": "\"Měi lún měi huàn\" (美轮美奂) can describe anything magnificent — scenery, performances, music",
    "truth": "It originally praised a building — lofty and splendid. Applying it to scenery or shows is a later extension; the dictionary We checked still glosses it as about houses.",
    "detail": "The source is the Book of Rites, \"Tangong, part 2\": when Xianwenzi of Jin finished building a new residence, the grandees came to congratulate him, and Zhang Lao said, \"How beautiful are its heights, how beautiful its splendor — here you may sing, here weep, here gather your clan.\" The praise is for a new house.\n\nTaiwan's Ministry of Education Revised Dictionary glosses it as \"describing a building decorated with supreme splendor\", and its example is a newly finished skyscraper. So the dictionary records the specific sense of buildings, not scenery, stages or music.\n\nIn practice, \"a stunning stage set\" or \"a dazzling light show\" in 美轮美奂 is now everywhere; most users just mean \"gorgeous\" without knowing it began as a building word. That is ordinary semantic broadening — a specific word borrowed for beauty in general. Whether and when dictionaries add the broader sense varies; here We only note the original and what the MOE dictionary currently records.",
    "origin": "Outside the idiom, 轮 and 奂 are almost never used alone, so readers grasp it only as an impression — \"sounds splendid\". The phrase slid from an architectural compliment into a general word for gorgeous.",
    "instead": "For buildings and homes, 美轮美奂 fits the original. For shows or scenery, 绚丽多彩 (xuànlì duōcǎi), 瑰丽 (guīlì) or 如梦如幻 are alternatives; a phrase like \"as grand as a palace\" also makes the reference clear.",
    "sources": [
      {
        "label": "Book of Rites, \"Tangong\" part 2 (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E7%A6%AE%E8%A8%98/%E6%AA%80%E5%BC%93%E4%B8%8B"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 美輪美奐",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%BE%8E%E8%BC%AA%E7%BE%8E%E5%A5%90"
      }
    ]
  },
  "word-xiaoshi-liaoliao": {
    "belief": "\"Xiǎoshí liǎoliǎo, dà wèibì jiā\" (小时了了，大未必佳) means clever kids usually turn out mediocre",
    "truth": "It began as a grown man's sneer at ten-year-old Kong Rong, answered on the spot by the boy; it is a jibe from an anecdote, not a rule.",
    "detail": "A Tale of the World, \"Speech\" chapter: at ten, Kong Rong (courtesy name Wenju) went to Luoyang with his father to visit the eminent Li Yuanli. Chen Wei, arriving later and told of the boy's quick remarks, said: \"Bright as a child, not necessarily good when grown.\" Wenju retorted at once: \"Then you must have been very bright as a child, sir!\" Chen Wei was thoroughly embarrassed.\n\nTaiwan's Ministry of Education Revised Dictionary has an entry glossed \"clever and sharp when young, but not necessarily accomplished as an adult\", citing the same passage. So the commonly used meaning is the dictionary one — not an error. What is lost is the context: a put-down to a child, and a retort that exposes its logic (by that reasoning, what became of the speaker?).\n\nWhether precocious children really tend to plateau is a separate question the idiom cannot answer: it comes from a line in a story, not from observation or data.",
    "origin": "The half-line is catchy and has a worldly \"don't praise children too soon\" ring, so people lifted it out of the story. They kept Chen Wei's half and forgot Kong Rong's reply, and a spat turned into a respectable \"truism\".",
    "instead": "When quoting, add Kong Rong's reply so the story comes with it. To talk about early brilliance versus later achievement, plain words like 早慧 (zǎohuì, precocious) and 后劲 (hòujìn, staying power) are more neutral. Never use it as a prediction about a child.",
    "sources": [
      {
        "label": "Liu Yiqing, A New Account of Tales of the World, \"Speech\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E4%B8%96%E8%AA%AA%E6%96%B0%E8%AA%9E/%E8%A8%80%E8%AA%9E"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 小時了了，大未必佳",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%B0%8F%E6%99%82%E4%BA%86%E4%BA%86"
      }
    ]
  },
  "word-wusuo-buyong-qiji": {
    "belief": "\"Wú suǒ bù yòng qí jí\" (无所不用其极) means using every dirty trick in the book",
    "truth": "In the Great Learning it is praise: the exemplary person gives his utmost everywhere in renewal. The bad-deeds sense is a later development, and the dictionary now lists both.",
    "detail": "The source is the Book of Rites, \"Great Learning\": \"On Tang's bathing basin was inscribed, 'If you can renew yourself one day, do so every day, and again every day.' The Announcement to Kang says, 'Make the people new.' The Odes say, 'Zhou is an old state, but its mandate is new.' Therefore the exemplary person leaves no place where he does not use his utmost.\" The subject is constant renewal, so the phrase means giving one's all at every point.\n\nTaiwan's Ministry of Education Revised Dictionary lists two senses: first \"leaving no place where one does not exert full effort\" (citing the Book of Rites), second \"using every vile means when doing wrong\", with a crime example. So the pejorative use is explicitly recognised.\n\nWhy the shift? \"Use its extreme\" reads like \"resort to extremes\", and 无所不 gives it force, so it sounds like \"stopping at nothing\". Such positive-to-negative drift is common: context gradually pushes the feel of a word to the other side.",
    "origin": "极 is associated with \"extreme\" and \"worst\"; 用其极 sounds like \"push the means to the limit\". The original \"do your best\" thus became \"stop at nothing\" — a plausible reading of the drift; We found no dedicated study.",
    "instead": "For \"doing everything you can\", use 竭尽全力 (jiéjìn quánlì) or 不遗余力. For \"stopping at nothing\", 无所不用其极 is now dictionary-approved. When quoting the Great Learning, make clear from context that it concerns self-renewal.",
    "sources": [
      {
        "label": "Book of Rites, \"Great Learning\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E7%A6%AE%E8%A8%98/%E5%A4%A7%E5%AD%B8"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 無所不用其極",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%84%A1%E6%89%80%E4%B8%8D%E7%94%A8%E5%85%B6%E6%A5%B5"
      }
    ]
  },
  "word-wen-bu-jiadian": {
    "belief": "\"Wén bù jiā diǎn\" (文不加点) describes writing with no punctuation",
    "truth": "It means writing a piece in one go without any corrections; 点 here is \"to strike out or mark over\", not punctuation.",
    "detail": "The source is the Book of the Later Han, biography of Mi Heng. At a banquet given by Huang She, someone presented a parrot, and Huang She raised his cup to Mi Heng: \"Master, please compose a fu on it to entertain our guests.\" Mi Heng took up his brush and wrote it, with \"no marks added (文无加点) and very fine language\" — that is, in one pass, without alteration, and beautifully.\n\nTaiwan's Ministry of Education Revised Dictionary defines 文不加点 as writing fluently without needing to revise, completing a piece in a single flow (with examples from the History of the Northern Dynasties and Romance of the Three Kingdoms), and lists 文无加点 as a variant. The 点 is the old editorial act of striking out or marking over mistaken characters.\n\nThe misreading is easy to see: today 加点 sounds like adding punctuation, and classical texts did not have standardised punctuation anyway. But the idiom praises fast, sure composition; it says nothing about missing punctuation.",
    "origin": "点 now most readily means a punctuation mark, and old books lacked modern punctuation, so the two ideas merge into \"text without punctuation\".",
    "instead": "To praise fluent composition, use 文不加点, 一挥而就 (yì huī ér jiù) or 下笔成章. To say a text has no punctuation, say so directly.",
    "sources": [
      {
        "label": "Book of the Later Han, biography of Mi Heng (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B780%E4%B8%8B"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 文不加點",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=162083"
      }
    ]
  },
  "word-weiyan-weixing": {
    "belief": "\"Wēi yán wēi xíng\" (危言危行) means dangerous words and risky deeds",
    "truth": "Here 危 means \"upright, straight\": the phrase describes words and conduct that are both upright — praise.",
    "detail": "The source is the Analects, \"Xian Wen\": \"When the state has the Way, be upright in speech and upright in action; when the state lacks the Way, remain upright in action but speak with care (孙 = 逊).\" In a well-governed state one speaks and acts straight; in a corrupt one, conduct stays straight while speech turns circumspect.\n\nTaiwan's Ministry of Education Revised Dictionary glosses it as \"words and conduct both upright and unbending\", citing the Analects and the Records of the Three Kingdoms (\"one who in office does not bend to the powerful... and keeps upright words and conduct at court, is what a wise ruler looks for\"). So the old usage commended frankness and rectitude.\n\nThe misreading is easy: today 危 almost only means \"dangerous\", and the very common 危言耸听 (\"alarmist talk\") sits next door, so 危言危行 gets read as \"scary talk and risky acts\" — which turns the meaning inside out.",
    "origin": "危 in daily Chinese has nearly narrowed to \"danger\", and 危言耸听 appears constantly, so 危言 is heard as \"frightening talk\" and drags 危言危行 along with it.",
    "instead": "For \"straightforward and principled\", 危言危行 is correct, though many readers won't know it; 正言直行 or 刚正不阿 (gāngzhèng bù'ē) are clearer. For alarmist talk, use 危言耸听 (wēiyán sǒngtīng).",
    "sources": [
      {
        "label": "Analects, \"Xian Wen\" (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E/%E6%86%B2%E5%95%8F%E7%AC%AC%E5%8D%81%E5%9B%9B"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 危言危行",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E5%8D%B1%E8%A8%80%E5%8D%B1%E8%A1%8C"
      }
    ]
  },
  "word-doukou-nianhua": {
    "belief": "\"Dòukòu niánhuá\" (豆蔻年华) is a general term for lovely youth, for anyone in their early twenties",
    "truth": "It refers specifically to a girl of about thirteen or fourteen, from Du Mu's line about cardamom buds in early spring.",
    "detail": "Du Mu's \"Parting Gifts, No. 1\" opens: \"Slender and graceful, thirteen and a little more, like a cardamom bud at the branch tip in early spring; along the ten miles of Yangzhou's spring road, rolling up a pearl curtain, none compare.\" The girl is just past thirteen, like a cardamom bud opening in the second month. \"Cardamom\" then became a byword for a girl coming into bloom.\n\nTaiwan's Ministry of Education Revised Dictionary glosses it as \"figuratively, a young girl; mostly meaning a girl of thirteen or fourteen\", with the variant 荳蔻年华. The dictionary points at age and sex, but with the soft word \"mostly\".\n\nIn practice it is often used for youth in general, around twenty, and sometimes for boys — ordinary broadening over time. Strictly, though, the original sense is a girl of thirteen or fourteen, and using it for adults is a slight mismatch. We found no dictionary record of the broadened use.",
    "origin": "\"Cardamom\" sounds lovely and light, and 年华 is a generic word for years, so together they sound like a synonym for \"youth\"; the poem's source and the specific age \"thirteen and more\" got lost in the spread.",
    "instead": "For a girl of thirteen or fourteen, 豆蔻年华 fits exactly. For youth in general, use 青春年少 (qīngchūn niánshào), 韶华 (sháohuá) or 花样年华 (huāyàng niánhuá); there's no need to use it for boys.",
    "sources": [
      {
        "label": "Du Mu, \"Parting Gifts, No. 1\", Complete Tang Poems juan 523 (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%85%A8%E5%94%90%E8%A9%A9/%E5%8D%B7523"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 豆蔻年華",
        "url": "https://dict.revised.moe.edu.tw/dictView.jsp?ID=43437"
      }
    ]
  },
  "word-jiujia-bugui": {
    "belief": "\"Jiǔ jiǎ bù guī\" (久假不归) just means borrowing something and not returning it for ages",
    "truth": "That is now its commonest sense, and dictionaries record it. But in Mencius it was about long \"borrowing\" the name of virtue without giving it back.",
    "detail": "The source is Mencius 7A: \"Yao and Shun were benevolent by nature; Tang and Wu embodied it; the Five Hegemons borrowed it. If one borrows for long and never returns it, how can one tell it is not truly one's own?\" So the line is about morality: borrowed virtue, practised long enough, may become one's own. 假 means \"to borrow\", and what is borrowed is a reputation for benevolence, not an object.\n\nTaiwan's Ministry of Education Revised Dictionary lists 久假不归 as \"borrowing another's thing and not returning it for a long time\", citing both Mencius and a Ming-dynasty story collection. So the dictionary records exactly today's everyday sense; it is not treated as an error. It is a classic case of an abstract saying being made concrete: from \"borrowed credentials\" to \"borrowed property\".",
    "origin": "假 no longer means \"to borrow\" in modern Chinese, so only the literal reading of the four characters is left, \"borrow for long, don't return\". The Ming example shows the shift is old, not recent.",
    "instead": "For unreturned borrowing, 久假不归 is dictionary-approved. For borrowed virtue or credentials, quote Mencius's full line, \"久假而不归，恶知其非有也\".",
    "sources": [
      {
        "label": "Mencius 7A (Wikisource)",
        "url": "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E7%9B%A1%E5%BF%83%E4%B8%8A"
      },
      {
        "label": "Taiwan Ministry of Education Revised Dictionary — 久假不歸",
        "url": "https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E4%B9%85%E5%81%87%E4%B8%8D%E6%AD%B8"
      }
    ]
  }
}
