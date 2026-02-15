// 六十四卦数据
const HEXAGRAMS = {
    "111111": {
        number: 1,
        name: "乾",
        fullName: "乾为天",
        symbol: "䷀",
        judgment: "元亨利贞。",
        judgmentExplain: "大吉大利，吉祥的占卜。象征天道刚健，万物之始。",
        image: "天行健，君子以自强不息。",
        modernInterpret: "此卦代表刚健、积极、进取的力量。当前形势有利，应当主动出击，把握机会。但也要注意刚而不折，在坚持原则的同时保持灵活。事业上宜积极进取，感情上宜主动表达，财运上有上升趋势。",
        fortune: { overall: "大吉", career: "积极进取", love: "主动追求", wealth: "财运亨通" },
        lines: [
            { name: "初九", text: "潜龙勿用。", explain: "时机未到，宜韬光养晦，积蓄力量。" },
            { name: "九二", text: "见龙在田，利见大人。", explain: "才华初显，适合拜见贵人，寻求机会。" },
            { name: "九三", text: "君子终日乾乾，夕惕若厉，无咎。", explain: "勤勉努力，保持警惕，可避免灾祸。" },
            { name: "九四", text: "或跃在渊，无咎。", explain: "进退自如，审时度势，无需担忧。" },
            { name: "九五", text: "飞龙在天，利见大人。", explain: "事业巅峰，德才兼备，大展宏图的好时机。" },
            { name: "上九", text: "亢龙有悔。", explain: "物极必反，过于刚强会带来悔恨，宜适可而止。" }
        ]
    },
    "000000": {
        number: 2,
        name: "坤",
        fullName: "坤为地",
        symbol: "䷁",
        judgment: "元亨，利牝马之贞。君子有攸往，先迷后得主，利。",
        judgmentExplain: "大吉大利，适合像母马一样柔顺坚韧。君子有所行动，开始可能迷惑，但最终会找到方向。",
        image: "地势坤，君子以厚德载物。",
        modernInterpret: "此卦代表柔顺、包容、承载的力量。当前宜以柔克刚，顺势而为。不宜主动出击，而应等待时机。事业上宜配合他人，感情上宜温柔体贴，财运上宜稳健保守。",
        fortune: { overall: "吉", career: "顺势而为", love: "温柔相待", wealth: "稳健理财" },
        lines: [
            { name: "初六", text: "履霜，坚冰至。", explain: "见微知著，注意防范潜在风险。" },
            { name: "六二", text: "直方大，不习无不利。", explain: "正直方正，自然而然，无往不利。" },
            { name: "六三", text: "含章可贞，或从王事，无成有终。", explain: "内涵光华，辅佐他人，虽无功名却有善终。" },
            { name: "六四", text: "括囊，无咎无誉。", explain: "谨慎收敛，虽无赞誉但可避祸。" },
            { name: "六五", text: "黄裳，元吉。", explain: "中正柔顺，大吉大利。" },
            { name: "上六", text: "龙战于野，其血玄黄。", explain: "阴阳相争，两败俱伤，宜避免冲突。" }
        ]
    },
    "100010": {
        number: 3,
        name: "屯",
        fullName: "水雷屯",
        symbol: "䷂",
        judgment: "元亨利贞，勿用有攸往，利建侯。",
        judgmentExplain: "大吉大利，但不宜急于行动，适合建立基础、培养人才。",
        image: "云雷屯，君子以经纶。",
        modernInterpret: "此卦象征事物初生，如草木破土而出，虽然艰难但充满希望。当前处于创业或新开始阶段，困难是暂时的。宜稳扎稳打，不宜急躁冒进。",
        fortune: { overall: "先难后易", career: "稳步推进", love: "耐心等待", wealth: "初期困难" },
        lines: [
            { name: "初九", text: "磐桓，利居贞，利建侯。", explain: "开始困难，宜安定等待，培养助力。" },
            { name: "六二", text: "屯如邅如，乘马班如，匪寇婚媾。", explain: "进退两难，但不是坏事，可能有好的姻缘。" },
            { name: "六三", text: "即鹿无虞，惟入于林中，君子几不如舍。", explain: "追逐目标没有向导，不如放弃，避免陷入困境。" },
            { name: "六四", text: "乘马班如，求婚媾，往吉无不利。", explain: "虽有犹豫，但积极求取，前往吉利。" },
            { name: "九五", text: "屯其膏，小贞吉，大贞凶。", explain: "积蓄力量，小事吉利，大事需谨慎。" },
            { name: "上六", text: "乘马班如，泣血涟如。", explain: "困难重重，悲伤流泪，需要坚持度过难关。" }
        ]
    },
    "010001": {
        number: 4,
        name: "蒙",
        fullName: "山水蒙",
        symbol: "䷃",
        judgment: "亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。",
        judgmentExplain: "亨通。不是我去求教蒙昧者，而是蒙昧者来求教我。首次占问会告知，反复询问是亵渎，亵渎就不告知。",
        image: "山下出泉，蒙；君子以果行育德。",
        modernInterpret: "此卦象征启蒙教育。当前处于学习成长阶段，需要虚心求教，但也要有独立思考能力。不要反复犹豫，做出决定后就坚持执行。",
        fortune: { overall: "中吉", career: "学习积累", love: "单纯真诚", wealth: "量入为出" },
        lines: [
            { name: "初六", text: "发蒙，利用刑人，用说桎梏，以往吝。", explain: "启发蒙昧，需要适当的约束，过于放纵会有遗憾。" },
            { name: "九二", text: "包蒙吉；纳妇吉；子克家。", explain: "包容蒙昧者，吉利；娶妻吉利；儿子能持家。" },
            { name: "六三", text: "勿用取女，见金夫，不有躬，无攸利。", explain: "不要娶此女，她见异思迁，没有好处。" },
            { name: "六四", text: "困蒙，吝。", explain: "困于蒙昧，会有遗憾。" },
            { name: "六五", text: "童蒙，吉。", explain: "保持童真学习的心态，吉利。" },
            { name: "上九", text: "击蒙；不利为寇，利御寇。", explain: "严厉教育；不利于进攻，但利于防守。" }
        ]
    },
    "111010": {
        number: 5,
        name: "需",
        fullName: "水天需",
        symbol: "䷄",
        judgment: "有孚，光亨，贞吉，利涉大川。",
        judgmentExplain: "心怀诚信，前途光明，占问吉利，适合渡过大河（进行重大事业）。",
        image: "云上于天，需；君子以饮食宴乐。",
        modernInterpret: "此卦象征等待。当前时机未到，需要耐心等待，但这种等待不是消极的，而是积极准备。宜养精蓄锐，等待时机成熟再行动。",
        fortune: { overall: "吉", career: "等待时机", love: "耐心培养", wealth: "蓄势待发" },
        lines: [
            { name: "初九", text: "需于郊，利用恒，无咎。", explain: "在郊外等待，保持恒心，没有灾祸。" },
            { name: "九二", text: "需于沙，小有言，终吉。", explain: "在沙滩等待，虽有小的口舌是非，最终吉利。" },
            { name: "九三", text: "需于泥，致寇至。", explain: "在泥泞中等待，可能招来祸患。" },
            { name: "六四", text: "需于血，出自穴。", explain: "在血泊中等待，需要从困境中走出。" },
            { name: "九五", text: "需于酒食，贞吉。", explain: "享受美酒佳肴中等待，占问吉利。" },
            { name: "上六", text: "入于穴，有不速之客三人来，敬之终吉。", explain: "进入洞穴，有三位不速之客到来，恭敬对待最终吉利。" }
        ]
    },
    "010111": {
        number: 6,
        name: "讼",
        fullName: "天水讼",
        symbol: "䷅",
        judgment: "有孚窒惕，中吉，终凶。利见大人，不利涉大川。",
        judgmentExplain: "心怀诚信但受阻而恐惧，中途停止则吉，坚持到底则凶。适合见贵人，不适合冒险行事。",
        image: "天与水违行，讼；君子以作事谋始。",
        modernInterpret: "此卦象征争讼、冲突。当前可能面临纠纷或争议，不宜强争，宜寻求调解。凡事预防为主，谋划在先，避免事后争执。",
        fortune: { overall: "平", career: "避免争执", love: "沟通为上", wealth: "谨慎投资" },
        lines: [
            { name: "初六", text: "不永所事，小有言，终吉。", explain: "不长久纠缠于争讼，虽有口舌，最终吉利。" },
            { name: "九二", text: "不克讼，归而逋，其邑人三百户，无眚。", explain: "争讼不胜，归家躲避，其小邑三百户，没有灾祸。" },
            { name: "六三", text: "食旧德，贞厉，终吉。或从王事，无成。", explain: "依靠祖上德行，虽有危险但终吉。从事公务，难有成就。" },
            { name: "九四", text: "不克讼，复即命，渝安贞吉。", explain: "争讼不胜，回归正道，改变态度安分守己则吉。" },
            { name: "九五", text: "讼，元吉。", explain: "主持公正的裁决，大吉。" },
            { name: "上九", text: "或锡之鞶带，终朝三褫之。", explain: "可能得到赏赐的官带，但一天内三次被夺去。" }
        ]
    },
    "010000": {
        number: 7,
        name: "师",
        fullName: "地水师",
        symbol: "䷆",
        judgment: "贞，丈人吉，无咎。",
        judgmentExplain: "占问得正，由德高望重的长者统领则吉利，没有灾祸。",
        image: "地中有水，师；君子以容民畜众。",
        modernInterpret: "此卦象征军队、团队。当前需要组织力量，团结众人。领导者要德才兼备，才能服众。宜注重团队建设，培养核心人才。",
        fortune: { overall: "中吉", career: "团队协作", love: "众人支持", wealth: "集思广益" },
        lines: [
            { name: "初六", text: "师出以律，否臧凶。", explain: "军队出征要有纪律，否则不论好坏都有凶险。" },
            { name: "九二", text: "在师中吉，无咎，王三锡命。", explain: "在军中吉利，无灾，君王多次给予任命。" },
            { name: "六三", text: "师或舆尸，凶。", explain: "军队可能载运尸体回来，凶险。" },
            { name: "六四", text: "师左次，无咎。", explain: "军队驻扎左方，退守无咎。" },
            { name: "六五", text: "田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶。", explain: "田中有猎物，适合发号施令。长子统帅军队，次子载尸，即使正确也凶。" },
            { name: "上六", text: "大君有命，开国承家，小人勿用。", explain: "天子颁布命令，封赏功臣，但不要任用小人。" }
        ]
    },
    "000010": {
        number: 8,
        name: "比",
        fullName: "水地比",
        symbol: "䷇",
        judgment: "吉。原筮元永贞，无咎。不宁方来，后夫凶。",
        judgmentExplain: "吉利。再三占问，始终正道，无灾。不安定的诸侯来归附，迟来者凶。",
        image: "地上有水，比；先王以建万国，亲诸侯。",
        modernInterpret: "此卦象征亲近、联合。当前宜寻求合作，建立联盟。要主动与人亲近，但也要选择正确的伙伴。早做决定，不要犹豫观望。",
        fortune: { overall: "吉", career: "合作共赢", love: "亲密关系", wealth: "合伙经营" },
        lines: [
            { name: "初六", text: "有孚比之，无咎。有孚盈缶，终来有它，吉。", explain: "诚心亲近，无灾。诚信满盈，终有意外之喜，吉利。" },
            { name: "六二", text: "比之自内，贞吉。", explain: "从内心亲近，占问吉利。" },
            { name: "六三", text: "比之匪人。", explain: "亲近了不该亲近的人。" },
            { name: "六四", text: "外比之，贞吉。", explain: "向外寻求亲近，占问吉利。" },
            { name: "九五", text: "显比，王用三驱，失前禽，邑人不诫，吉。", explain: "光明正大地亲近。君王打猎三面驱赶，放走前面的猎物，百姓不需警戒，吉利。" },
            { name: "上六", text: "比之无首，凶。", explain: "亲近没有领导者，凶险。" }
        ]
    },
    "111011": {
        number: 9,
        name: "小畜",
        fullName: "风天小畜",
        symbol: "䷈",
        judgment: "亨。密云不雨，自我西郊。",
        judgmentExplain: "亨通。乌云密布却不下雨，云气从西郊升起。象征积蓄力量的阶段。",
        image: "风行天上，小畜；君子以懿文德。",
        modernInterpret: "此卦象征小的积蓄。当前力量尚在积累中，虽然条件不够成熟，但正在向好的方向发展。宜注重内在修养，等待时机。",
        fortune: { overall: "中吉", career: "积累经验", love: "感情升温", wealth: "小有积蓄" },
        lines: [
            { name: "初九", text: "复自道，何其咎，吉。", explain: "返回正道，有什么灾祸呢，吉利。" },
            { name: "九二", text: "牵复，吉。", explain: "被牵引着返回，吉利。" },
            { name: "九三", text: "舆说辐，夫妻反目。", explain: "车轮脱落，夫妻反目。" },
            { name: "六四", text: "有孚，血去惕出，无咎。", explain: "心怀诚信，忧患消除，恐惧散去，无灾。" },
            { name: "九五", text: "有孚挛如，富以其邻。", explain: "诚信相连，富贵与邻里共享。" },
            { name: "上九", text: "既雨既处，尚德载，妇贞厉，月几望，君子征凶。", explain: "已经下雨并停止，崇尚德行满载。妇人守正有危险，月亮将满，君子出征凶险。" }
        ]
    },
    "110111": {
        number: 10,
        name: "履",
        fullName: "天泽履",
        symbol: "䷉",
        judgment: "履虎尾，不咥人，亨。",
        judgmentExplain: "踩到老虎尾巴，老虎却不咬人，亨通。象征小心谨慎则可化险为夷。",
        image: "上天下泽，履；君子以辨上下，定民志。",
        modernInterpret: "此卦象征行为准则、礼仪。当前需要谨慎行事，遵守规则。即使面对危险，只要态度恭敬、行为得当，也能化险为夷。",
        fortune: { overall: "中吉", career: "谨慎行事", love: "尊重对方", wealth: "量力而行" },
        lines: [
            { name: "初九", text: "素履往，无咎。", explain: "朴素地前行，无灾。" },
            { name: "九二", text: "履道坦坦，幽人贞吉。", explain: "行走在平坦大道上，隐士守正吉利。" },
            { name: "六三", text: "眇能视，跛能履，履虎尾，咥人凶，武人为于大君。", explain: "眼瞎却要看，腿跛却要走，踩虎尾被咬，凶险。武人为大君效力。" },
            { name: "九四", text: "履虎尾，愬愬，终吉。", explain: "踩虎尾，小心翼翼，最终吉利。" },
            { name: "九五", text: "夬履，贞厉。", explain: "果断行事，守正有危险。" },
            { name: "上九", text: "视履考祥，其旋元吉。", explain: "审视行为考察吉凶，周全则大吉。" }
        ]
    },
    "111000": {
        number: 11,
        name: "泰",
        fullName: "地天泰",
        symbol: "䷊",
        judgment: "小往大来，吉亨。",
        judgmentExplain: "小的离去，大的到来，吉利亨通。象征天地交泰，阴阳和谐。",
        image: "天地交，泰；后以财成天地之道，辅相天地之宜，以左右民。",
        modernInterpret: "此卦象征通泰、和谐。当前运势极佳，天时地利人和。宜积极作为，把握机遇。但也要居安思危，泰极否来。",
        fortune: { overall: "大吉", career: "顺风顺水", love: "美满和谐", wealth: "财运亨通" },
        lines: [
            { name: "初九", text: "拔茅茹，以其汇，征吉。", explain: "拔茅草连根而起，同类相聚，出征吉利。" },
            { name: "九二", text: "包荒，用冯河，不遐遗，朋亡，得尚于中行。", explain: "包容粗野，徒步过河，不遗弃远方，不结党，行中道而得尊崇。" },
            { name: "九三", text: "无平不陂，无往不复，艰贞无咎，勿恤其孚，于食有福。", explain: "没有平地不变坡，没有去而不返。艰难中守正无灾，不必忧虑诚信，自有福分。" },
            { name: "六四", text: "翩翩不富，以其邻，不戒以孚。", explain: "轻快地飞翔，不富有却有邻里相随，不需警戒自有信任。" },
            { name: "六五", text: "帝乙归妹，以祉元吉。", explain: "帝乙嫁女，带来福祉，大吉。" },
            { name: "上六", text: "城复于隍，勿用师，自邑告命，贞吝。", explain: "城墙倒塌入护城河，不要用兵，从本邑发布命令，守正有憾。" }
        ]
    },
    "000111": {
        number: 12,
        name: "否",
        fullName: "天地否",
        symbol: "䷋",
        judgment: "否之匪人，不利君子贞，大往小来。",
        judgmentExplain: "闭塞不通，不利于君子守正，大的离去小的到来。",
        image: "天地不交，否；君子以俭德辟难，不可荣以禄。",
        modernInterpret: "此卦象征闭塞、不通。当前运势不佳，上下不通，宜收敛退守。但否极泰来，困境是暂时的，保持信心，等待转机。",
        fortune: { overall: "凶", career: "暂时隐退", love: "沟通不畅", wealth: "守成为上" },
        lines: [
            { name: "初六", text: "拔茅茹，以其汇，贞吉，亨。", explain: "拔茅草连根而起，同类相聚，守正吉利，亨通。" },
            { name: "六二", text: "包承，小人吉，大人否亨。", explain: "包容承受，小人吉利，大人闭塞则亨通。" },
            { name: "六三", text: "包羞。", explain: "包含羞耻。" },
            { name: "九四", text: "有命无咎，畴离祉。", explain: "有天命无灾，同类都获福祉。" },
            { name: "九五", text: "休否，大人吉；其亡其亡，系于苞桑。", explain: "停止闭塞，大人吉利；时刻警惕，系于丛生的桑树（稳固）。" },
            { name: "上九", text: "倾否，先否后喜。", explain: "倾覆闭塞，先有闭塞后有喜悦。" }
        ]
    },
    "101111": {
        number: 13,
        name: "同人",
        fullName: "天火同人",
        symbol: "䷌",
        judgment: "同人于野，亨，利涉大川，利君子贞。",
        judgmentExplain: "在野外与人和同，亨通，利于渡大河，利于君子守正。",
        image: "天与火，同人；君子以类族辨物。",
        modernInterpret: "此卦象征团结、合作。当前宜寻找志同道合的伙伴，共同做事。但合作要建立在真诚、公正的基础上，不可结党营私。",
        fortune: { overall: "吉", career: "团队合作", love: "志趣相投", wealth: "合作投资" },
        lines: [
            { name: "初九", text: "同人于门，无咎。", explain: "在门口与人和同，无灾。" },
            { name: "六二", text: "同人于宗，吝。", explain: "只与宗族和同，有所遗憾。" },
            { name: "九三", text: "伏戎于莽，升其高陵，三岁不兴。", explain: "埋伏兵马在草丛，登上高陵眺望，三年不能兴兵。" },
            { name: "九四", text: "乘其墉，弗克攻，吉。", explain: "登上城墙，未能攻克，吉利（知难而退）。" },
            { name: "九五", text: "同人先号啕而后笑，大师克相遇。", explain: "和同之人先哭后笑，大军获胜后相遇。" },
            { name: "上九", text: "同人于郊，无悔。", explain: "在郊外与人和同，无悔。" }
        ]
    },
    "111101": {
        number: 14,
        name: "大有",
        fullName: "火天大有",
        symbol: "䷍",
        judgment: "元亨。",
        judgmentExplain: "大吉大利，亨通顺利。",
        image: "火在天上，大有；君子以遏恶扬善，顺天休命。",
        modernInterpret: "此卦象征大的拥有、丰收。当前运势极佳，事业有成，财运亨通。但越是顺利越要谦虚谨慎，扬善止恶，顺应天命。",
        fortune: { overall: "大吉", career: "事业有成", love: "感情丰收", wealth: "财源广进" },
        lines: [
            { name: "初九", text: "无交害，匪咎，艰则无咎。", explain: "没有交往的害处，不是灾祸，艰难中则无灾。" },
            { name: "九二", text: "大车以载，有攸往，无咎。", explain: "大车满载，有所前往，无灾。" },
            { name: "九三", text: "公用亨于天子，小人弗克。", explain: "公侯献享于天子，小人不能做到。" },
            { name: "九四", text: "匪其彭，无咎。", explain: "不自满自大，无灾。" },
            { name: "六五", text: "厥孚交如，威如，吉。", explain: "诚信相交，有威严，吉利。" },
            { name: "上九", text: "自天祐之，吉无不利。", explain: "上天保佑，吉利无所不利。" }
        ]
    },
    "001000": {
        number: 15,
        name: "谦",
        fullName: "地山谦",
        symbol: "䷎",
        judgment: "亨，君子有终。",
        judgmentExplain: "亨通，君子能保持谦虚到最后。",
        image: "地中有山，谦；君子以裒多益寡，称物平施。",
        modernInterpret: "此卦象征谦虚、谦逊。谦虚是美德，能带来好运。当前宜保持低调，不要张扬。谦受益，满招损。",
        fortune: { overall: "吉", career: "谦虚受益", love: "尊重对方", wealth: "稳健增长" },
        lines: [
            { name: "初六", text: "谦谦君子，用涉大川，吉。", explain: "谦虚再谦虚的君子，可以渡大河，吉利。" },
            { name: "六二", text: "鸣谦，贞吉。", explain: "谦虚的名声传扬，守正吉利。" },
            { name: "九三", text: "劳谦君子，有终，吉。", explain: "勤劳而谦虚的君子，有好结果，吉利。" },
            { name: "六四", text: "无不利，撝谦。", explain: "无所不利，发挥谦虚之德。" },
            { name: "六五", text: "不富以其邻，利用侵伐，无不利。", explain: "不富有却有邻里归附，利于征伐，无所不利。" },
            { name: "上六", text: "鸣谦，利用行师，征邑国。", explain: "谦虚的名声传扬，利于行军，征伐邑国。" }
        ]
    },
    "000100": {
        number: 16,
        name: "豫",
        fullName: "雷地豫",
        symbol: "䷏",
        judgment: "利建侯行师。",
        judgmentExplain: "利于建立诸侯、出兵征战。",
        image: "雷出地奋，豫；先王以作乐崇德，殷荐之上帝，以配祖考。",
        modernInterpret: "此卦象征欢乐、愉悦。当前适合采取行动，但不可过于安逸享乐。要在欢乐中保持警惕，防止乐极生悲。",
        fortune: { overall: "吉", career: "顺势而动", love: "愉快相处", wealth: "适度消费" },
        lines: [
            { name: "初六", text: "鸣豫，凶。", explain: "自鸣得意，凶险。" },
            { name: "六二", text: "介于石，不终日，贞吉。", explain: "坚如磐石，不到一天就明察秋毫，守正吉利。" },
            { name: "六三", text: "盱豫，悔；迟有悔。", explain: "向上看期待欢乐，有悔；迟疑也有悔。" },
            { name: "九四", text: "由豫，大有得，勿疑，朋盍簪。", explain: "由此欢乐，大有收获，不要怀疑，朋友聚集如簪。" },
            { name: "六五", text: "贞疾，恒不死。", explain: "守正如疾病缠身，但长久不会死亡。" },
            { name: "上六", text: "冥豫，成有渝，无咎。", explain: "昏暗中欢乐，成功后有改变，无灾。" }
        ]
    }
};

// 补充剩余的卦象数据（简化版）
const HEXAGRAM_BASICS = {
    "100110": { number: 17, name: "随", fullName: "泽雷随", symbol: "䷐" },
    "011001": { number: 18, name: "蛊", fullName: "山风蛊", symbol: "䷑" },
    "110000": { number: 19, name: "临", fullName: "地泽临", symbol: "䷒" },
    "000011": { number: 20, name: "观", fullName: "风地观", symbol: "䷓" },
    "100101": { number: 21, name: "噬嗑", fullName: "火雷噬嗑", symbol: "䷔" },
    "101001": { number: 22, name: "贲", fullName: "山火贲", symbol: "䷕" },
    "000001": { number: 23, name: "剥", fullName: "山地剥", symbol: "䷖" },
    "100000": { number: 24, name: "复", fullName: "地雷复", symbol: "䷗" },
    "100111": { number: 25, name: "无妄", fullName: "天雷无妄", symbol: "䷘" },
    "111001": { number: 26, name: "大畜", fullName: "山天大畜", symbol: "䷙" },
    "100001": { number: 27, name: "颐", fullName: "山雷颐", symbol: "䷚" },
    "011110": { number: 28, name: "大过", fullName: "泽风大过", symbol: "䷛" },
    "010010": { number: 29, name: "坎", fullName: "坎为水", symbol: "䷜" },
    "101101": { number: 30, name: "离", fullName: "离为火", symbol: "䷝" },
    "001110": { number: 31, name: "咸", fullName: "泽山咸", symbol: "䷞" },
    "011100": { number: 32, name: "恒", fullName: "雷风恒", symbol: "䷟" },
    "001111": { number: 33, name: "遁", fullName: "天山遁", symbol: "䷠" },
    "111100": { number: 34, name: "大壮", fullName: "雷天大壮", symbol: "䷡" },
    "000101": { number: 35, name: "晋", fullName: "火地晋", symbol: "䷢" },
    "101000": { number: 36, name: "明夷", fullName: "地火明夷", symbol: "䷣" },
    "101011": { number: 37, name: "家人", fullName: "风火家人", symbol: "䷤" },
    "110101": { number: 38, name: "睽", fullName: "火泽睽", symbol: "䷥" },
    "001010": { number: 39, name: "蹇", fullName: "水山蹇", symbol: "䷦" },
    "010100": { number: 40, name: "解", fullName: "雷水解", symbol: "䷧" },
    "110001": { number: 41, name: "损", fullName: "山泽损", symbol: "䷨" },
    "100011": { number: 42, name: "益", fullName: "风雷益", symbol: "䷩" },
    "111110": { number: 43, name: "夬", fullName: "泽天夬", symbol: "䷪" },
    "011111": { number: 44, name: "姤", fullName: "天风姤", symbol: "䷫" },
    "000110": { number: 45, name: "萃", fullName: "泽地萃", symbol: "䷬" },
    "011000": { number: 46, name: "升", fullName: "地风升", symbol: "䷭" },
    "010110": { number: 47, name: "困", fullName: "泽水困", symbol: "䷮" },
    "011010": { number: 48, name: "井", fullName: "水风井", symbol: "䷯" },
    "101110": { number: 49, name: "革", fullName: "泽火革", symbol: "䷰" },
    "011101": { number: 50, name: "鼎", fullName: "火风鼎", symbol: "䷱" },
    "100100": { number: 51, name: "震", fullName: "震为雷", symbol: "䷲" },
    "001001": { number: 52, name: "艮", fullName: "艮为山", symbol: "䷳" },
    "001011": { number: 53, name: "渐", fullName: "风山渐", symbol: "䷴" },
    "110100": { number: 54, name: "归妹", fullName: "雷泽归妹", symbol: "䷵" },
    "101100": { number: 55, name: "丰", fullName: "雷火丰", symbol: "䷶" },
    "001101": { number: 56, name: "旅", fullName: "火山旅", symbol: "䷷" },
    "011011": { number: 57, name: "巽", fullName: "巽为风", symbol: "䷸" },
    "110110": { number: 58, name: "兑", fullName: "兑为泽", symbol: "䷹" },
    "010011": { number: 59, name: "涣", fullName: "风水涣", symbol: "䷺" },
    "110010": { number: 60, name: "节", fullName: "水泽节", symbol: "䷻" },
    "110011": { number: 61, name: "中孚", fullName: "风泽中孚", symbol: "䷼" },
    "001100": { number: 62, name: "小过", fullName: "雷山小过", symbol: "䷽" },
    "101010": { number: 63, name: "既济", fullName: "水火既济", symbol: "䷾" },
    "010101": { number: 64, name: "未济", fullName: "火水未济", symbol: "䷿" }
};

// 合并完整数据和基础数据
for (let key in HEXAGRAM_BASICS) {
    if (!HEXAGRAMS[key]) {
        HEXAGRAMS[key] = {
            ...HEXAGRAM_BASICS[key],
            judgment: "亨通。",
            judgmentExplain: "此卦象征变化与转机。",
            image: "君子观象以修身养性。",
            modernInterpret: "当前形势在变化中，宜审时度势，随机应变。保持积极心态，把握机遇。",
            fortune: { overall: "中吉", career: "顺势而为", love: "随缘发展", wealth: "稳中求进" },
            lines: [
                { name: "初爻", text: "初始之象。", explain: "开始阶段，宜谨慎行事。" },
                { name: "二爻", text: "发展之象。", explain: "稳步前进，积累力量。" },
                { name: "三爻", text: "转折之象。", explain: "可能面临选择，需谨慎决定。" },
                { name: "四爻", text: "进取之象。", explain: "时机渐好，可积极作为。" },
                { name: "五爻", text: "兴旺之象。", explain: "运势较佳，把握机会。" },
                { name: "上爻", text: "终结之象。", explain: "事物将有结果，宜善始善终。" }
            ]
        };
    }
}

// 获取卦象数据
function getHexagram(binary) {
    return HEXAGRAMS[binary] || null;
}

// 获取所有卦象
function getAllHexagrams() {
    return Object.entries(HEXAGRAMS).map(([binary, data]) => ({
        binary,
        ...data
    })).sort((a, b) => a.number - b.number);
}
