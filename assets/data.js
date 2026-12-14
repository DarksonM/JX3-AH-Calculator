/* =========================================================================
   剑网三物价助手 · 苍生铸世 50 级生活技艺数据
   数据版本：v3.11-recipe-output（2026-11-22）
   价格修订：2026-12-15T02:07:43+08:00 · JX3BOX 全服拍卖
   配方：318 条制造 + 21 条采集
   行情：1117 个物品 · 分类 10 个
   五行石：1-8 级拍卖价 + 快速/最优合成 + 7/8 爆率盈亏线
   ========================================================================= */
window.JX3Data = {
  "meta": {
    "game": "剑网3",
    "expansion": "苍生铸世",
    "levelCap": 50,
    "version": "苍生铸世 · 50 级",
    "catalogVersion": "v3.11-recipe-output",
    "seedVersion": "v3.11-recipe-output-2026-12-05",
    "updatedAt": "2026-11-22",
    "verifiedAt": "2026-11-22",
    "disclaimer": "制造配方与采集产出名称来自 JX3BOX 当前版本数据；采集按目标材料 + 稀有副产物掉率折算期望产值，稀有掉率为示例。各服务器价格由 scripts/update-jx3-prices.mjs 从 JX3BOX 拍卖自动更新；样本不足、无报价或异常高值回退梦江南示例价，请以本服交易行为准。",
    "sources": [
      {
        "label": "JX3BOX 技艺助手",
        "url": "https://www.jx3box.com/pvg/manufacture",
        "note": "2026-11-18 核验：制造技艺为锻造/缝纫/制药/烹饪/梓匠；玄元星平衫 50 级、200 精力、材料与梦江南昨日均价"
      },
      {
        "label": "官网 9-24 生活技艺焕新",
        "url": "https://news.17173.com/content/09242026/113440485.shtml",
        "note": "技艺等级重返 50 级、等级突破、产物暴击、紫色以上署名、新配方与新地图材料"
      },
      {
        "label": "咸鱼有话说 305 期（11-14）",
        "url": "https://news.17173.com/content/11142026/213539983.shtml",
        "note": "家园采集/梓匠配方等级下调；芦苇、珊瑚、竹子、木料、马草、拼布、木板、器物令、路菜、挂件包"
      },
      {
        "label": "咸鱼有话说306期（11-14）",
        "url": "https://weibo.com/ttarticle/p/show?id=2309405365124419945202",
        "note": "11-19 更新：家园原料/马草采集、拼布/木板/器物令、路菜/挂件包·背部/腰部制造等级降至1级；并非所有生活技艺取消等级限制。"
      },
      {
        "label": "剑网3 苍生铸世公测公告（10-29）",
        "url": "https://ol.3dmgame.com/news/202610/43603.html",
        "note": "50 级数值重构，生活技艺全面重塑，新服「九天」"
      },
      {
        "label": "JX3BOX 物品百科 · 苍生·巨灵磨石（仇恨）",
        "url": "https://www.jx3box.com/item/view/5_89594",
        "note": "核验名目、配方类型与获取途径（铸世行游商店）"
      },
      {
        "label": "JX3BOX 技艺助手 API · 配方详情",
        "url": "https://node.jx3box.com/manufacture/tailoring/1480?client=std",
        "note": "2026-11-18 抓取：等级、精力、材料数量、CreateItemMin/Max 产出范围"
      },
      {
        "label": "JX3BOX 技艺助手 · 当前配方名录",
        "url": "https://www.jx3box.com/pvg/manufacture",
        "note": "缝纫 / 烹饪 / 制药 / 锻造 / 梓匠 五个制造技艺的当前配方"
      },
      {
        "label": "JX3BOX 物品百科 · 云芝",
        "url": "https://www.jx3box.com/item/view/5_30845",
        "note": "神农采集有几率获得，神农专精提高掉落概率"
      },
      {
        "label": "JX3BOX 物品百科 · 鸡血石",
        "url": "https://www.jx3box.com/item/view/5_30856",
        "note": "各类采集额外掉落、采集精英怪产出"
      },
      {
        "label": "JX3BOX 物品百科 · 辉石",
        "url": "https://www.jx3box.com/item/view/5_30850",
        "note": "采金采集有几率获得，采金专精提高掉落概率"
      },
      {
        "label": "JX3BOX 物品百科 · 羊肉/羊杂/羊皮",
        "url": "https://www.jx3box.com/item/view/5_30874",
        "note": "黑山羊掉落：羊肉、羊杂、羊皮"
      },
      {
        "label": "面向萌新的五行石精炼方法与成本（2026-07-29 更新）",
        "url": "https://www.jx3box.com/community/6363",
        "note": "三级 12×一级；四级 3×三级+7×一级；五级 3×四级+2×三级；六级 3×五级+2×四级；含成功率、加工费与精力。"
      },
      {
        "label": "【苍生铸世】版本测试服全身精六汇算（2026-10-08 更新）",
        "url": "https://www.jx3box.com/community/6496",
        "note": "当前赛季测试服精六成本；6 级五行石约 518 金/块（2026-09-10 样本）。"
      },
      {
        "label": "《剑网3》新赛季门派动作与精炼规则持续优化中（2026-09-15）",
        "url": "https://news.17173.com/content/09152026/160051947.shtml",
        "note": "官方说明：这次精炼公式本身没有调整；衣服/下装精六为 16 颗 6 级五行石 100% 成功。"
      },
      {
        "label": "【苍生铸世】开荒必看！新赛季剥七&剥八一图示（2026-11-08 更新）",
        "url": "https://www.jx3box.com/community/6597",
        "note": "当前赛季 7/8 级剥离成本；6 级五行石按 520 金/块样本计算。"
      },
      {
        "label": "五行石精炼方式的成本及毛利计算（2025-03-16 更新）",
        "url": "https://www.jx3box.com/community/2815",
        "note": "快速合成 1-6 级成本/精力表；4 精 6 出 8 的 252 次实验与累积概率表。"
      },
      {
        "label": "JX3BOX 拍卖 · 五行石 1-8 级（2026-11-19）",
        "url": "https://next2.jx3box.com/api/auction/",
        "note": "17 个服务器 1-8 级五行石拍卖样本，用于本模块默认价。"
      },
      {
        "label": "JX3BOX 物品百科 · 马草/百脉根等",
        "url": "https://www.jx3box.com/item/name/百脉根",
        "note": "百脉根/紫花苜蓿/甜象草/皇竹草为神农采集马草；当前缺少可对应的拍卖样本，价格按示例价处理。"
      },
      {
        "label": "JX3BOX · 当前赛季 50 级与等级空缺配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-21 扩容：当前赛季 50 级全部制造配方 + 1–50 级空缺等级代表配方"
      },
      {
        "label": "JX3BOX · 行情目录（家园/消耗品/强化等）",
        "url": "https://node.jx3box.com/item/search",
        "note": "2026-11-21 纳入 672 个有报价的生活技艺相关物品"
      },
      {
        "label": "JX3BOX · 当前赛季烹饪配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-22 补齐 1–50 级烹饪 89 条，含风语 33 条"
      },
      {
        "label": "JX3BOX · 当前赛季制药配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-22 补齐 1–50 级制药 62 条，含风语 28 条"
      }
    ],
    "scope": "收录 154 条当前版本制造配方 + 21 条按材料拆分的当前版本采集点（神农/采金/庖丁）",
    "priceUpdatedAt": "2026-12-15T02:07:43+08:00",
    "priceCoverage": {
      "updated": 810,
      "total": 1117,
      "source": "JX3BOX 拍卖 · 17 个服务器",
      "filtered": 41,
      "noQuote": 307
    },
    "serverCoverage": {
      "s_mengjiangnan": {
        "updated": 810,
        "total": 1117,
        "filtered": 41,
        "noQuote": 307
      },
      "s_pozhenzi": {
        "updated": 499,
        "total": 1117,
        "filtered": 45,
        "noQuote": 618
      },
      "s_dielianhua": {
        "updated": 443,
        "total": 1117,
        "filtered": 27,
        "noQuote": 674
      },
      "s_jiandan": {
        "updated": 453,
        "total": 1117,
        "filtered": 28,
        "noQuote": 664
      },
      "s_youyuelun": {
        "updated": 544,
        "total": 1117,
        "filtered": 34,
        "noQuote": 573
      },
      "s_longzheng": {
        "updated": 575,
        "total": 1117,
        "filtered": 33,
        "noQuote": 542
      },
      "s_changancheng": {
        "updated": 496,
        "total": 1117,
        "filtered": 39,
        "noQuote": 621
      },
      "s_douzhuang": {
        "updated": 529,
        "total": 1117,
        "filtered": 38,
        "noQuote": 588
      },
      "s_qiankun": {
        "updated": 609,
        "total": 1117,
        "filtered": 49,
        "noQuote": 508
      },
      "s_weiwo": {
        "updated": 721,
        "total": 1117,
        "filtered": 48,
        "noQuote": 396
      },
      "s_juedai": {
        "updated": 629,
        "total": 1117,
        "filtered": 29,
        "noQuote": 488
      },
      "s_tianeping": {
        "updated": 766,
        "total": 1117,
        "filtered": 40,
        "noQuote": 351
      },
      "s_feilong": {
        "updated": 396,
        "total": 1117,
        "filtered": 44,
        "noQuote": 721
      },
      "s_jiutian": {
        "updated": 298,
        "total": 1117,
        "filtered": 41,
        "noQuote": 819
      },
      "s_meijianxue": {
        "updated": 354,
        "total": 1117,
        "filtered": 36,
        "noQuote": 763
      },
      "s_shanhai": {
        "updated": 281,
        "total": 1117,
        "filtered": 19,
        "noQuote": 836
      },
      "s_aoxue": {
        "updated": 227,
        "total": 1117,
        "filtered": 24,
        "noQuote": 890
      }
    },
    "stonePriceUpdatedAt": "2026-12-15T02:07:43+08:00",
    "stoneVerifiedAt": "2026-11-19",
    "categories": [
      {
        "id": "equipment",
        "name": "装备/成品"
      },
      {
        "id": "homeland",
        "name": "家园"
      },
      {
        "id": "consumable",
        "name": "消耗品"
      },
      {
        "id": "enhance",
        "name": "物品强化"
      },
      {
        "id": "material",
        "name": "材料"
      },
      {
        "id": "package",
        "name": "包裹"
      },
      {
        "id": "trinket",
        "name": "挂件/小玩意"
      },
      {
        "id": "mount",
        "name": "坐骑"
      },
      {
        "id": "treasure",
        "name": "宝箱/钥匙"
      },
      {
        "id": "other",
        "name": "其他"
      }
    ]
  },
  "tiers": [
    {
      "id": 1,
      "name": "凡品",
      "color": "#94A3B8",
      "text": "白"
    },
    {
      "id": 2,
      "name": "良品",
      "color": "#4ADE80",
      "text": "绿"
    },
    {
      "id": 3,
      "name": "上品",
      "color": "#60A5FA",
      "text": "蓝"
    },
    {
      "id": 4,
      "name": "精品",
      "color": "#C084FC",
      "text": "紫"
    },
    {
      "id": 5,
      "name": "极品",
      "color": "#FBBF24",
      "text": "橙"
    }
  ],
  "skills": [
    {
      "id": "shennong",
      "name": "神农",
      "type": "gather",
      "verb": "采集",
      "icon": "leaf",
      "color": "#2E9E78",
      "desc": "采集紫苏、黄花菜、鱼腥草、虫草、甘草、芍药、珊瑚与马草（百脉根、紫花苜蓿、甜象草、皇竹草）等草药，并有几率获得云芝、鸡血石；掉率与专精影响期望产值。"
    },
    {
      "id": "caijin",
      "name": "采金",
      "type": "gather",
      "verb": "采集",
      "icon": "pickaxe",
      "color": "#D99A2B",
      "desc": "开采铁矿、铜矿、锡矿、铅锌矿、金沙、青石与辉石，并有几率获得鸡血石；掉率影响期望产值。"
    },
    {
      "id": "paoding",
      "name": "庖丁",
      "type": "gather",
      "verb": "庖丁",
      "icon": "knife",
      "color": "#D45A8A",
      "desc": "庖丁黑山羊、山野野兽与河鲜，获得羊肉、羊杂、羊皮、精肉、骨头、血、杂碎与鱼肉。"
    },
    {
      "id": "duanzao",
      "name": "锻造",
      "type": "craft",
      "verb": "锻造",
      "icon": "hammer",
      "color": "#1D6FE0",
      "desc": "打造武器、防具、磨石与熔锭。当前版本制造技艺为锻造（旧称铸造）。"
    },
    {
      "id": "fengren",
      "name": "缝纫",
      "type": "craft",
      "verb": "缝纫",
      "icon": "thread",
      "color": "#A75BE0",
      "desc": "制作玄元/风语装备、附魔绣、背包、挂件包与隔音帐。"
    },
    {
      "id": "zhiyao",
      "name": "制药",
      "type": "craft",
      "verb": "制药",
      "icon": "flask",
      "color": "#2AA5B8",
      "desc": "制作万灵丹、固阵丹、截元丹等药品与药引材料。"
    },
    {
      "id": "pengren",
      "name": "烹饪",
      "type": "craft",
      "verb": "烹饪",
      "icon": "pot",
      "color": "#E06A2E",
      "desc": "制作宴席、路菜、汤品与烹饪材料。"
    },
    {
      "id": "zijiang",
      "name": "梓匠",
      "type": "craft",
      "verb": "梓匠",
      "icon": "home",
      "color": "#7A9E2E",
      "desc": "苍生铸世家园制造：木板、卯榫、鱼胶、器物令与家具景观。"
    }
  ],
  "items": [
    {
      "id": "xuan_yuan_shan",
      "name": "玄元星平衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 30811.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112590",
      "category": "equipment",
      "life": true
    },
    {
      "id": "dimai",
      "name": "地脉玄元",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 47500,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89566",
      "category": "material",
      "life": true
    },
    {
      "id": "fengwangjiang",
      "name": "蜂王浆",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 181.77,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010327,
      "gameKey": "5_30854",
      "category": "material",
      "life": true
    },
    {
      "id": "shoupijiao",
      "name": "兽皮胶",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 66.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010278,
      "gameKey": "5_30851",
      "category": "material",
      "life": true
    },
    {
      "id": "qicaixian",
      "name": "七彩线",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 106.49,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010280,
      "gameKey": "5_89960",
      "category": "material",
      "life": true
    },
    {
      "id": "bairanxian",
      "name": "百染线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 4.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006664,
      "gameKey": "5_10175",
      "category": "other",
      "life": true
    },
    {
      "id": "xuan_yuan_xie",
      "name": "玄元星平鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 30811.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112572",
      "category": "equipment",
      "life": true
    },
    {
      "id": "xuan_yuan_wan",
      "name": "玄元星平护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 38743.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112560",
      "category": "equipment",
      "life": true
    },
    {
      "id": "fengyu_yi",
      "name": "风语·衣·绣（气血）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1188.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794927575,
      "gameKey": "5_71208",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_30852",
      "name": "猫眼石",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 24.37,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010379,
      "gameKey": "5_30852",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30853",
      "name": "珠贝母",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 130.73,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010341,
      "gameKey": "5_30853",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30828",
      "name": "宝石",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010050,
      "gameKey": "5_30828",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89165",
      "name": "绢带",
      "skillId": "fengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.63,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794990866,
      "gameKey": "5_89165",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32000",
      "name": "棉线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002219,
      "gameKey": "5_32000",
      "category": "material",
      "life": true
    },
    {
      "id": "guajian_bei",
      "name": "挂件包·背部",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 52.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009827,
      "gameKey": "5_7165",
      "category": "package",
      "life": true
    },
    {
      "id": "baihua_bu",
      "name": "百花布",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 64.9,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010253,
      "gameKey": "5_89956",
      "category": "material",
      "life": true
    },
    {
      "id": "guajian_yao",
      "name": "挂件包·腰部",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 79.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009836,
      "gameKey": "5_7166",
      "category": "package",
      "life": true
    },
    {
      "id": "shuran_bu",
      "name": "蜀染布",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 78.21,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009947,
      "gameKey": "5_89957",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32001",
      "name": "纺丝",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992985,
      "gameKey": "5_32001",
      "category": "material",
      "life": true
    },
    {
      "id": "shuran_bag",
      "name": "蜀染布包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 18.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993159,
      "gameKey": "8_53",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_5_10173",
      "name": "百股线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 32.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002227,
      "gameKey": "5_10173",
      "category": "other",
      "life": true
    },
    {
      "id": "jinfeng_bag",
      "name": "锦缝春山囊",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 6999.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794876994,
      "gameKey": "8_36275",
      "category": "package",
      "life": true
    },
    {
      "id": "wuseshi",
      "name": "五色石",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 86.36,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795000705,
      "gameKey": "5_89958",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30856",
      "name": "鸡血石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 4,
      "source": "采集",
      "base": 21.29,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010398,
      "gameKey": "5_30856",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30855",
      "name": "沉香木",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 165.11,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010337,
      "gameKey": "5_30855",
      "category": "material",
      "life": true
    },
    {
      "id": "geyin_zhang",
      "name": "隔音帐",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 116.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009564,
      "gameKey": "5_71422",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89298",
      "name": "青魄玉",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 26.55,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010392,
      "gameKey": "5_89298",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30679",
      "name": "硼砂",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 16.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010303,
      "gameKey": "5_30679",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32004",
      "name": "石灰",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991076,
      "gameKey": "5_32004",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30847",
      "name": "银鳞",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 11.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010372,
      "gameKey": "5_30847",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30846",
      "name": "玛瑙",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010364,
      "gameKey": "5_30846",
      "category": "material",
      "life": true
    },
    {
      "id": "yinsi_duan",
      "name": "银丝缎",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 109.75,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010131,
      "gameKey": "5_89959",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32003",
      "name": "百花线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928908,
      "gameKey": "5_32003",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30848",
      "name": "紫檀",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 18.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010254,
      "gameKey": "5_30848",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32002",
      "name": "金线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992989,
      "gameKey": "5_32002",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112589",
      "name": "玄元木声衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34789.34,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112589",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_30850",
      "name": "辉石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 119.2,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010355,
      "gameKey": "5_30850",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112588",
      "name": "玄元松绿衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 42041.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112588",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_30845",
      "name": "云芝",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 135.49,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010399,
      "gameKey": "5_30845",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31231",
      "name": "绝世上衣·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 6739.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31231",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31397",
      "name": "蜃楼珠",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 3.83,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008398,
      "gameKey": "5_31397",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89433",
      "name": "蜀锦绣·腕（身法）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3522.53,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928812,
      "gameKey": "5_89433",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89435",
      "name": "蜀锦绣·腕（力道）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3224.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010291,
      "gameKey": "5_89435",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_31253",
      "name": "寻踪觅宝·护手",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 530.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795001071,
      "gameKey": "5_31253",
      "category": "enhance",
      "life": true
    },
    {
      "id": "tongpao_fan",
      "name": "同袍营幡",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2989.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90033",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30844",
      "name": "黄花菜",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.31,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010373,
      "gameKey": "5_30844",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89166",
      "name": "黄蜡",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89166",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89568",
      "name": "璧·苍生",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 37783.26,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89568",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112569",
      "name": "玄元烽火鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 36377.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112569",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_90338",
      "name": "境华",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1795006138,
      "gameKey": "5_90338",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112568",
      "name": "玄元赤地鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 37121.15,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112568",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31239",
      "name": "绝世鞋子·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4311.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31239",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112556",
      "name": "玄元赤地护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 35999.4,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112556",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112557",
      "name": "玄元烽火护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 38428.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112557",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31235",
      "name": "绝世护腕·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4681.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31235",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90210",
      "name": "驾驾伪装",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 50,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90210",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_35718",
      "name": "麻絮",
      "skillId": "fengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 16.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991184,
      "gameKey": "5_35718",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35719",
      "name": "滑石粉",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 34.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991189,
      "gameKey": "5_35719",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30873",
      "name": "羊皮",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 16,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010327,
      "gameKey": "5_30873",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90205",
      "name": "哼唧伪装",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 22.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794998574,
      "gameKey": "5_90205",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_8_614",
      "name": "灯笼",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 388,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794978879,
      "gameKey": "8_614",
      "category": "trinket",
      "life": true
    },
    {
      "id": "shanshui_juan",
      "name": "山水刺绣手绢",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 77.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992074,
      "gameKey": "5_2466",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_3819",
      "name": "刺绣手绢",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794996894,
      "gameKey": "5_3819",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_3779",
      "name": "小香包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 9.97,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794930555,
      "gameKey": "5_3779",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_8_36148",
      "name": "彩缕花绫包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 877.67,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010198,
      "gameKey": "8_36148",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_8_19",
      "name": "棉布包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 0.07,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794994263,
      "gameKey": "8_19",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_5_89475",
      "name": "河洛纹·鞋（跑速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1330.39,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89475",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89474",
      "name": "河洛纹·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1521.93,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007088,
      "gameKey": "5_89474",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_3820",
      "name": "丹青染布画",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794916585,
      "gameKey": "5_3820",
      "category": "consumable",
      "life": true
    },
    {
      "id": "shuizhuyu",
      "name": "百炼水煮鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3562.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89321",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30827",
      "name": "鱼肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.92,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010386,
      "gameKey": "5_30827",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89970",
      "name": "酱料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 111.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010261,
      "gameKey": "5_89970",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_32014",
      "name": "今朝醉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 124.83,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794893373,
      "gameKey": "5_32014",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31978",
      "name": "胡椒粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794962296,
      "gameKey": "5_31978",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31985",
      "name": "红辣椒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006788,
      "gameKey": "5_31985",
      "category": "material",
      "life": true
    },
    {
      "id": "lucai",
      "name": "路菜",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 17.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010396,
      "gameKey": "5_76622",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_1831",
      "name": "西市腔",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 13.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009469,
      "gameKey": "5_1831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31973",
      "name": "精制面粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009297,
      "gameKey": "5_31973",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30849",
      "name": "人参",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 6.07,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010399,
      "gameKey": "5_30849",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71293",
      "name": "风语·老火骨汤",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 62,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007613,
      "gameKey": "5_71293",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30826",
      "name": "骨头",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.43,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009904,
      "gameKey": "5_30826",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30825",
      "name": "血",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.02,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010366,
      "gameKey": "5_30825",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89171",
      "name": "藤椒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941188,
      "gameKey": "5_89171",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31974",
      "name": "料酒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008321,
      "gameKey": "5_31974",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31968",
      "name": "菌菇",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.31,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794752373,
      "gameKey": "5_31968",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71292",
      "name": "风语·三鲜汤",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 45.74,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795003150,
      "gameKey": "5_71292",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30824",
      "name": "精肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.21,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010246,
      "gameKey": "5_30824",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31967",
      "name": "新鲜冬瓜",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794843040,
      "gameKey": "5_31967",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71281",
      "name": "风语·鲜肉包子",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 22.4,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007591,
      "gameKey": "5_71281",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30823",
      "name": "碎肉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.42,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009941,
      "gameKey": "5_30823",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31969",
      "name": "老姜",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794919677,
      "gameKey": "5_31969",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71277",
      "name": "风语·水煮肉片",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80.23,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794973471,
      "gameKey": "5_71277",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89315",
      "name": "云中珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1230.48,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010165,
      "gameKey": "5_89315",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_1829",
      "name": "竹叶青",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794939525,
      "gameKey": "5_1829",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89969",
      "name": "馅料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 99.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010197,
      "gameKey": "5_89969",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31976",
      "name": "调料",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008253,
      "gameKey": "5_31976",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89303",
      "name": "巴渝珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2486.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006911,
      "gameKey": "5_89303",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89971",
      "name": "卤料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 139.4,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009602,
      "gameKey": "5_89971",
      "category": "consumable",
      "life": true
    },
    {
      "id": "lushui",
      "name": "露水",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 15.27,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009938,
      "gameKey": "5_30840",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30875",
      "name": "羊杂",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.49,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010322,
      "gameKey": "5_30875",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30829",
      "name": "蛋",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941224,
      "gameKey": "5_30829",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30843",
      "name": "鱼腥草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010388,
      "gameKey": "5_30843",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30874",
      "name": "羊肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 30.49,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010392,
      "gameKey": "5_30874",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30842",
      "name": "紫苏",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.44,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010395,
      "gameKey": "5_30842",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_5270",
      "name": "饺子馅",
      "skillId": "pengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 4.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010139,
      "gameKey": "5_5270",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31970",
      "name": "大葱",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.72,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795000652,
      "gameKey": "5_31970",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_5269",
      "name": "饺子皮",
      "skillId": "pengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009216,
      "gameKey": "5_5269",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31977",
      "name": "生粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794931002,
      "gameKey": "5_31977",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31013",
      "name": "转神餐",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 134.95,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010220,
      "gameKey": "5_31013",
      "category": "consumable",
      "life": true
    },
    {
      "id": "gancao",
      "name": "甘草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.55,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010071,
      "gameKey": "5_30830",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31012",
      "name": "佛跳墙",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 236.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010087,
      "gameKey": "5_31012",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_90034",
      "name": "安营炊鼎",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2900,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90034",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89172",
      "name": "酥油",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 22.38,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794917851,
      "gameKey": "5_89172",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89304",
      "name": "巴山夜雨宴（外攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2391.89,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010288,
      "gameKey": "5_89304",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_24212",
      "name": "炼狱水煮鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 879.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_24212",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_26057",
      "name": "膘然心动",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1450,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002356,
      "gameKey": "5_26057",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_26231",
      "name": "如意饺",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 2.77,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993063,
      "gameKey": "5_26231",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89352",
      "name": "云州刀削面",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 340.11,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010165,
      "gameKey": "5_89352",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89350",
      "name": "山城毛血旺",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 317.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009691,
      "gameKey": "5_89350",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71269",
      "name": "风语·红烧排骨",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 81.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009712,
      "gameKey": "5_71269",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89346",
      "name": "云芝竹沥羹",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 398.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010261,
      "gameKey": "5_89346",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89167",
      "name": "竹沥",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006909,
      "gameKey": "5_89167",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31984",
      "name": "老豆腐",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794962976,
      "gameKey": "5_31984",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89348",
      "name": "开锅豆腐",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 117.47,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010162,
      "gameKey": "5_89348",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71285",
      "name": "风语·杂锦鱼球粥",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 94.35,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010381,
      "gameKey": "5_71285",
      "category": "consumable",
      "life": true
    },
    {
      "id": "jieyuan_dan",
      "name": "截元丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 37.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008464,
      "gameKey": "5_31101",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30836",
      "name": "虫草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.01,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010398,
      "gameKey": "5_30836",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30832",
      "name": "千里香",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010309,
      "gameKey": "5_30832",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30833",
      "name": "枸杞",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010330,
      "gameKey": "5_30833",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31997",
      "name": "葫芦",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.58,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009842,
      "gameKey": "5_31997",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89324",
      "name": "竹沥凝心饮",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 53.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010233,
      "gameKey": "5_89324",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30831",
      "name": "大黄",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010262,
      "gameKey": "5_30831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89973",
      "name": "药丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 89.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009958,
      "gameKey": "5_89973",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31996",
      "name": "药囊",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010161,
      "gameKey": "5_31996",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71241",
      "name": "风语·中品万灵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 99.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794740009,
      "gameKey": "5_71241",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71240",
      "name": "风语·上品万灵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 60.68,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010194,
      "gameKey": "5_71240",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31995",
      "name": "药罐",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.72,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010188,
      "gameKey": "5_31995",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71266",
      "name": "风语·中品大力丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 56.56,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795003166,
      "gameKey": "5_71266",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30838",
      "name": "彼岸花",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.04,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008734,
      "gameKey": "5_30838",
      "category": "material",
      "life": true
    },
    {
      "id": "shanhu",
      "name": "珊瑚",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010296,
      "gameKey": "5_30839",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_6646",
      "name": "药料",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794990998,
      "gameKey": "5_6646",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89333",
      "name": "云州固阵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 550.08,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89333",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30835",
      "name": "五味子",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 3.05,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010369,
      "gameKey": "5_30835",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89974",
      "name": "药膏",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 48.42,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794997034,
      "gameKey": "5_89974",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6648",
      "name": "药用黄丹",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 2.07,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010386,
      "gameKey": "5_6648",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71267",
      "name": "风语·中品静心丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 37.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008563,
      "gameKey": "5_71267",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_90029",
      "name": "回神丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 411,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90029",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89168",
      "name": "药曲",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 22.29,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794927368,
      "gameKey": "5_89168",
      "category": "material",
      "life": true
    },
    {
      "id": "yaoyin",
      "name": "药引",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 117.86,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010315,
      "gameKey": "5_89972",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31100",
      "name": "金针·影",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 48.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005591,
      "gameKey": "5_31100",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89322",
      "name": "竹沥清心露",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 550.68,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007496,
      "gameKey": "5_89322",
      "category": "consumable",
      "life": true
    },
    {
      "id": "shaoyao",
      "name": "芍药",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 2.43,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010229,
      "gameKey": "5_30837",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90206",
      "name": "踏波露",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 222.72,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007570,
      "gameKey": "5_90206",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_31102",
      "name": "飞鱼丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 0.04,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007742,
      "gameKey": "5_31102",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30834",
      "name": "川贝",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010273,
      "gameKey": "5_30834",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31998",
      "name": "金针",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.67,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794903393,
      "gameKey": "5_31998",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90035",
      "name": "定魂丹砂",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2790.53,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010272,
      "gameKey": "5_90035",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89328",
      "name": "巴山凝神丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 419.43,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008257,
      "gameKey": "5_89328",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89332",
      "name": "河洛生息丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 603.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002008,
      "gameKey": "5_89332",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89340",
      "name": "巴山凝神散",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 60.58,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010228,
      "gameKey": "5_89340",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89325",
      "name": "五气归元丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 440.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010334,
      "gameKey": "5_89325",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71258",
      "name": "风语·上品健体丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 48.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010331,
      "gameKey": "5_71258",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31999",
      "name": "银针",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794987490,
      "gameKey": "5_31999",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89327",
      "name": "五气培元丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 65.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010166,
      "gameKey": "5_89327",
      "category": "consumable",
      "life": true
    },
    {
      "id": "juling_chou",
      "name": "苍生·巨灵磨石（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 354,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89378",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89966",
      "name": "镔铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 78.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005670,
      "gameKey": "5_89966",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10176",
      "name": "炼火石",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794929644,
      "gameKey": "5_10176",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_31991",
      "name": "火墨",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.25,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794934155,
      "gameKey": "5_31991",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89377",
      "name": "苍生·絮泊磨石（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 350,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007041,
      "gameKey": "5_89377",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89968",
      "name": "铅锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 126,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008858,
      "gameKey": "5_89968",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31993",
      "name": "煤炭",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941608,
      "gameKey": "5_31993",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89376",
      "name": "苍生·坠宵磨石（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 180.04,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008362,
      "gameKey": "5_89376",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89965",
      "name": "锡锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 89.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010396,
      "gameKey": "5_89965",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31992",
      "name": "木炭",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993574,
      "gameKey": "5_31992",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89375",
      "name": "苍生·瀑沙磨石（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 300.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795004468,
      "gameKey": "5_89375",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89963",
      "name": "黄铜锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 68,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008513,
      "gameKey": "5_89963",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89370",
      "name": "苍生·巨灵熔锭（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1350,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89370",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_71192",
      "name": "风语·巨灵磨石（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 77.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_71192",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89169",
      "name": "松脂",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.62,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794979874,
      "gameKey": "5_89169",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71188",
      "name": "风语·兵·甲（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 688.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794830387,
      "gameKey": "5_71188",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_31994",
      "name": "菜籽油",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794935740,
      "gameKey": "5_31994",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112584",
      "name": "玄元星平帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 29202.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112584",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_89962",
      "name": "密银锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 74.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008938,
      "gameKey": "5_89962",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112566",
      "name": "玄元星平护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 36576.28,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112566",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112578",
      "name": "玄元星平裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 33036.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112578",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31139",
      "name": "龙血磨石",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4990,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009997,
      "gameKey": "5_31139",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89964",
      "name": "青铜锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 70.21,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009262,
      "gameKey": "5_89964",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10027",
      "name": "素银钥匙",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002501,
      "gameKey": "5_10027",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_5_89961",
      "name": "熟铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 58,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010275,
      "gameKey": "5_89961",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10029",
      "name": "素银钥匙模",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794882612,
      "gameKey": "5_10029",
      "category": "treasure",
      "life": true
    },
    {
      "id": "tiekuang",
      "name": "铁矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.37,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009930,
      "gameKey": "5_30677",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30676",
      "name": "铅锌矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010258,
      "gameKey": "5_30676",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30678",
      "name": "银矿",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.95,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006870,
      "gameKey": "5_30678",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30674",
      "name": "铜矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.27,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009999,
      "gameKey": "5_30674",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30675",
      "name": "锡矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 17.45,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009734,
      "gameKey": "5_30675",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89967",
      "name": "生铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80.24,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795001626,
      "gameKey": "5_89967",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89367",
      "name": "苍生·瀑沙熔锭（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 808.8,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007070,
      "gameKey": "5_89367",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_6246",
      "name": "青铜钥匙",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.06,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009751,
      "gameKey": "5_6246",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_5_6249",
      "name": "青铜钥匙模",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 1.29,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928656,
      "gameKey": "5_6249",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_7_112575",
      "name": "玄元烽火裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 31377,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112575",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112573",
      "name": "玄元风鹤裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 90900,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112573",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31209",
      "name": "绝世下装·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4698.26,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31209",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32787",
      "name": "切玉骨",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 99.86,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794930400,
      "gameKey": "5_32787",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112564",
      "name": "玄元松绿护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34631.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112564",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112561",
      "name": "玄元风鹤护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 33199.08,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112561",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31211",
      "name": "绝世腰带·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3417.94,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31211",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_25762",
      "name": "寄青荷",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 7.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005989,
      "gameKey": "8_25762",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30841",
      "name": "荷叶",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 4.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010368,
      "gameKey": "5_30841",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10172",
      "name": "旦火油",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 31.7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794858087,
      "gameKey": "5_10172",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_35708",
      "name": "皮革",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 11.17,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794999418,
      "gameKey": "5_35708",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_17541",
      "name": "银龙笼套",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 1537.02,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "8_17541",
      "category": "mount",
      "life": true
    },
    {
      "id": "m_m_8_17538",
      "name": "铁纹鞍具",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 599,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794420741,
      "gameKey": "8_17538",
      "category": "mount",
      "life": true
    },
    {
      "id": "m_m_7_112582",
      "name": "玄元松绿帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 71000,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112582",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112583",
      "name": "玄元木声帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34510.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112583",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31210",
      "name": "绝世头饰·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2820.47,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31210",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90032",
      "name": "定营铁桩",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 7835.92,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90032",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89170",
      "name": "熟矾",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89170",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89567",
      "name": "珠·苍生",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 26321.23,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89567",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_632",
      "name": "玄武腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 228.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794937799,
      "gameKey": "8_632",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_8_634",
      "name": "青龙腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 230.21,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794837554,
      "gameKey": "8_634",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_8_636",
      "name": "麒麟腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 73.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794910021,
      "gameKey": "8_636",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_5_90353",
      "name": "同门饕餮鼎",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 525.04,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_90353",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_90257",
      "name": "飞高高",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90257",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_2578",
      "name": "铜偶",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 10,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794751102,
      "gameKey": "5_2578",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6072",
      "name": "鞭炮",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.12,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794970538,
      "gameKey": "5_6072",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6068",
      "name": "龙凤呈祥",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794970526,
      "gameKey": "5_6068",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6066",
      "name": "元宝灯",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794965005,
      "gameKey": "5_6066",
      "category": "consumable",
      "life": true
    },
    {
      "id": "muban",
      "name": "木板",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 26.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010248,
      "gameKey": "5_35712",
      "category": "material",
      "life": true
    },
    {
      "id": "muliao",
      "name": "木料",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 3.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010283,
      "gameKey": "5_35566",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35707",
      "name": "清漆",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 11.97,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008984,
      "gameKey": "5_35707",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35703",
      "name": "绳索",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008979,
      "gameKey": "5_35703",
      "category": "material",
      "life": true
    },
    {
      "id": "qiwuling",
      "name": "器物令",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 26.44,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010390,
      "gameKey": "5_38831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35716",
      "name": "鱼胶",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 16.93,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009057,
      "gameKey": "5_35716",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35702",
      "name": "黏土",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.57,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794843051,
      "gameKey": "5_35702",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35715",
      "name": "篾条",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 21.19,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008878,
      "gameKey": "5_35715",
      "category": "material",
      "life": true
    },
    {
      "id": "zhuzi",
      "name": "竹子",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 3.55,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010270,
      "gameKey": "5_35568",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35567",
      "name": "芦苇杆",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.44,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010369,
      "gameKey": "5_35567",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35704",
      "name": "油布",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794999655,
      "gameKey": "5_35704",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35714",
      "name": "雕花",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 19,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794997916,
      "gameKey": "5_35714",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35701",
      "name": "石材",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008270,
      "gameKey": "5_35701",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35713",
      "name": "卯榫",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 24.45,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010206,
      "gameKey": "5_35713",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35705",
      "name": "楔子",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794998817,
      "gameKey": "5_35705",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_1778",
      "name": "清漆药柜",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1222.57,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794663425,
      "gameKey": "10_1778",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_948",
      "name": "简素椅",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 300.8,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002116,
      "gameKey": "10_948",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_89260",
      "name": "归营旌",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 31000.72,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794847820,
      "gameKey": "5_89260",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_1779",
      "name": "锻炉",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 766.34,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794663430,
      "gameKey": "10_1779",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_1880",
      "name": "残烛柜架",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1554.97,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607481,
      "gameKey": "10_1880",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_2034",
      "name": "矩形回纹格",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1400,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607436,
      "gameKey": "10_2034",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_93",
      "name": "葵草席",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 19.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794948186,
      "gameKey": "10_93",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_1882",
      "name": "禅心悬旗",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3908.13,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607513,
      "gameKey": "10_1882",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_35717",
      "name": "阎家样",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010380,
      "gameKey": "5_35717",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_2037",
      "name": "铜雕踩球对狮·右",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1442.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607450,
      "gameKey": "10_2037",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_164",
      "name": "素髹桑木灯檠",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 110,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794756888,
      "gameKey": "10_164",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_52337",
      "name": "地下室·8米木质标准包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 988.46,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009015,
      "gameKey": "5_52337",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_40232",
      "name": "竹篾篱·套件",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2589,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009638,
      "gameKey": "5_40232",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_35772",
      "name": "兖石地墁·套件",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 911.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009762,
      "gameKey": "5_35772",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_90211",
      "name": "飞毛腿伪装",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 21.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794853525,
      "gameKey": "5_90211",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_87917",
      "name": "拼布自选包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 248,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009082,
      "gameKey": "5_87917",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_45721",
      "name": "铃兰·混彩",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 128,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_45721",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_87881",
      "name": "拼布72色全包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 9999.45,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008033,
      "gameKey": "5_87881",
      "category": "homeland",
      "life": true
    },
    {
      "id": "zasui",
      "name": "杂碎",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.29,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010384,
      "gameKey": "5_30682",
      "category": "material",
      "life": true
    },
    {
      "id": "g_5_30681",
      "name": "金沙",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 2.83,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010393,
      "gameKey": "5_30681",
      "category": "material",
      "life": true
    },
    {
      "id": "g_5_30680",
      "name": "青石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.69,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010362,
      "gameKey": "5_30680",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_baimaigen",
      "name": "百脉根",
      "skillId": "shennong",
      "kind": "material",
      "tier": 1,
      "source": "神农采集 · 马草",
      "base": 1.5,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_zihuamuxu",
      "name": "紫花苜蓿",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "神农采集 · 马草",
      "base": 3,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_tianxiangcao",
      "name": "甜象草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "神农采集 · 马草",
      "base": 6,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_huangzhucao",
      "name": "皇竹草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 4,
      "source": "神农采集 · 马草",
      "base": 12,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89353",
      "gameKey": "5_89353",
      "name": "酥油烧饼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 470.88,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89359",
      "gameKey": "5_89359",
      "name": "酥油烧饼·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 980.23,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89354",
      "gameKey": "5_89354",
      "name": "菹菜拌腱肉",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89360",
      "gameKey": "5_89360",
      "name": "菹菜拌腱肉·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89305",
      "gameKey": "5_89305",
      "name": "嘉陵月夜宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2493,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89311",
      "gameKey": "5_89311",
      "name": "未央宫庭宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89306",
      "gameKey": "5_89306",
      "name": "椒香暖玉宴（治疗）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89312",
      "gameKey": "5_89312",
      "name": "渭水清和宴（治疗）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89307",
      "gameKey": "5_89307",
      "name": "红汤沸鼎宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89313",
      "gameKey": "5_89313",
      "name": "秦川鼎烹宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89308",
      "gameKey": "5_89308",
      "name": "朝天门宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2800,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89314",
      "gameKey": "5_89314",
      "name": "函谷关宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89349",
      "gameKey": "5_89349",
      "name": "渝州小面",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 400.95,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89355",
      "gameKey": "5_89355",
      "name": "渝州小面·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1387.47,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89351",
      "gameKey": "5_89351",
      "name": "藤椒鱼片",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 367.9,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89357",
      "gameKey": "5_89357",
      "name": "藤椒鱼片·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1985.83,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89434",
      "gameKey": "5_89434",
      "name": "蜀锦绣·腕（元气）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3296.09,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89448",
      "gameKey": "5_89448",
      "name": "云锦绣·腕（元气）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 23999.72,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89436",
      "gameKey": "5_89436",
      "name": "蜀锦绣·腕（根骨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3500.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89450",
      "gameKey": "5_89450",
      "name": "云锦绣·腕（根骨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 17988.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89437",
      "gameKey": "5_89437",
      "name": "蜀锦绣·腕（仇恨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89451",
      "gameKey": "5_89451",
      "name": "云锦绣·腕（仇恨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89438",
      "gameKey": "5_89438",
      "name": "蜀锦绣·腕（破防）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4559.67,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89452",
      "gameKey": "5_89452",
      "name": "云锦绣·腕（破防）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18486,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89439",
      "gameKey": "5_89439",
      "name": "蜀锦绣·腕（会心）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2948.97,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89453",
      "gameKey": "5_89453",
      "name": "云锦绣·腕（会心）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16999.16,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89440",
      "gameKey": "5_89440",
      "name": "蜀锦绣·腕（无双）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3247.1,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89454",
      "gameKey": "5_89454",
      "name": "云锦绣·腕（无双）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 8298.98,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89441",
      "gameKey": "5_89441",
      "name": "蜀锦绣·鞋（攻击）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3700.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89455",
      "gameKey": "5_89455",
      "name": "云锦绣·鞋（攻击）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 17500.79,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89442",
      "gameKey": "5_89442",
      "name": "蜀锦绣·鞋（治疗）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89456",
      "gameKey": "5_89456",
      "name": "云锦绣·鞋（治疗）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 15499.06,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89443",
      "gameKey": "5_89443",
      "name": "蜀锦绣·鞋（加速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4398.67,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89457",
      "gameKey": "5_89457",
      "name": "云锦绣·鞋（加速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89444",
      "gameKey": "5_89444",
      "name": "蜀锦绣·衣（体质）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4077.38,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89458",
      "gameKey": "5_89458",
      "name": "云锦绣·衣（体质）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18980.21,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89445",
      "gameKey": "5_89445",
      "name": "蜀锦绣·衣（化劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3698.08,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89459",
      "gameKey": "5_89459",
      "name": "云锦绣·衣（化劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18286.83,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89446",
      "gameKey": "5_89446",
      "name": "蜀锦绣·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3277.45,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89460",
      "gameKey": "5_89460",
      "name": "云锦绣·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 60000,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112586",
      "gameKey": "7_112586",
      "name": "玄元赤地衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112587",
      "gameKey": "7_112587",
      "name": "玄元烽火衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112585",
      "gameKey": "7_112585",
      "name": "玄元风鹤衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112567",
      "gameKey": "7_112567",
      "name": "玄元风鹤鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112789",
      "gameKey": "7_112789",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112790",
      "gameKey": "7_112790",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112791",
      "gameKey": "7_112791",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114859",
      "gameKey": "7_114859",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114860",
      "gameKey": "7_114860",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114861",
      "gameKey": "7_114861",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112571",
      "gameKey": "7_112571",
      "name": "玄元木声鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112570",
      "gameKey": "7_112570",
      "name": "玄元松绿鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112792",
      "gameKey": "7_112792",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112793",
      "gameKey": "7_112793",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112794",
      "gameKey": "7_112794",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114862",
      "gameKey": "7_114862",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114863",
      "gameKey": "7_114863",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114864",
      "gameKey": "7_114864",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112555",
      "gameKey": "7_112555",
      "name": "玄元风鹤护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112559",
      "gameKey": "7_112559",
      "name": "玄元木声护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112558",
      "gameKey": "7_112558",
      "name": "玄元松绿护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_89329",
      "gameKey": "5_89329",
      "name": "渝州摧锋丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 469.72,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89335",
      "gameKey": "5_89335",
      "name": "渝州摧锋丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 798.98,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89330",
      "gameKey": "5_89330",
      "name": "函谷疾咏丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 468.24,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_89336",
      "gameKey": "5_89336",
      "name": "函谷疾咏丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1740.11,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89331",
      "gameKey": "5_89331",
      "name": "中原破阵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 452.19,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89337",
      "gameKey": "5_89337",
      "name": "中原破阵丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1068.3,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89368",
      "gameKey": "5_89368",
      "name": "苍生·坠宵熔锭（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 527.82,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89372",
      "gameKey": "5_89372",
      "name": "苍生·坠宵焠晶（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1649.97,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89369",
      "gameKey": "5_89369",
      "name": "苍生·絮泊熔锭（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 700.01,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89373",
      "gameKey": "5_89373",
      "name": "苍生·絮泊焠晶（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1777,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_90436",
      "gameKey": "5_90436",
      "name": "青石锭",
      "skillId": "",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 66.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89379",
      "gameKey": "5_89379",
      "name": "峡金铸·兵（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2932.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89397",
      "gameKey": "5_89397",
      "name": "峡金焠·兵（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19999.65,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89380",
      "gameKey": "5_89380",
      "name": "峡金铸·兵（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3699.03,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89398",
      "gameKey": "5_89398",
      "name": "峡金焠·兵（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_90437",
      "gameKey": "5_90437",
      "name": "镀金锭",
      "skillId": "",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 37.9,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89381",
      "gameKey": "5_89381",
      "name": "峡金铸·兵（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4000.09,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89399",
      "gameKey": "5_89399",
      "name": "峡金焠·兵（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 15500.39,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89382",
      "gameKey": "5_89382",
      "name": "峡金铸·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89400",
      "gameKey": "5_89400",
      "name": "峡金焠·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89383",
      "gameKey": "5_89383",
      "name": "峡金铸·裤（身法）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3996.35,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89401",
      "gameKey": "5_89401",
      "name": "峡金焠·裤（身法）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89384",
      "gameKey": "5_89384",
      "name": "峡金铸·裤（元气）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3098.13,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89402",
      "gameKey": "5_89402",
      "name": "峡金焠·裤（元气）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89385",
      "gameKey": "5_89385",
      "name": "峡金铸·裤（力道）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3994.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89403",
      "gameKey": "5_89403",
      "name": "峡金焠·裤（力道）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 24800,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89386",
      "gameKey": "5_89386",
      "name": "峡金铸·裤（根骨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3322.01,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89404",
      "gameKey": "5_89404",
      "name": "峡金焠·裤（根骨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 22542.31,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89387",
      "gameKey": "5_89387",
      "name": "峡金铸·裤（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89405",
      "gameKey": "5_89405",
      "name": "峡金焠·裤（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89388",
      "gameKey": "5_89388",
      "name": "峡金铸·裤（破防）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3422,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89406",
      "gameKey": "5_89406",
      "name": "峡金焠·裤（破防）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16664.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89389",
      "gameKey": "5_89389",
      "name": "峡金铸·裤（会心）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3599.9,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89407",
      "gameKey": "5_89407",
      "name": "峡金焠·裤（会心）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18000.31,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89390",
      "gameKey": "5_89390",
      "name": "峡金铸·裤（无双）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3293.27,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89408",
      "gameKey": "5_89408",
      "name": "峡金焠·裤（无双）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 11997.88,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89391",
      "gameKey": "5_89391",
      "name": "峡金铸·头（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2954.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89409",
      "gameKey": "5_89409",
      "name": "峡金焠·头（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19999.66,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89392",
      "gameKey": "5_89392",
      "name": "峡金铸·头（治疗）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3298,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89410",
      "gameKey": "5_89410",
      "name": "峡金焠·头（治疗）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89393",
      "gameKey": "5_89393",
      "name": "峡金铸·头（加速）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3587.22,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89411",
      "gameKey": "5_89411",
      "name": "峡金焠·头（加速）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18886,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89394",
      "gameKey": "5_89394",
      "name": "峡金铸·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3885.05,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89412",
      "gameKey": "5_89412",
      "name": "峡金焠·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18500.54,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89395",
      "gameKey": "5_89395",
      "name": "峡金铸·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2900.95,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89413",
      "gameKey": "5_89413",
      "name": "峡金焠·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18886,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89396",
      "gameKey": "5_89396",
      "name": "峡金铸·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3022,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89414",
      "gameKey": "5_89414",
      "name": "峡金焠·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89432",
      "gameKey": "5_89432",
      "name": "云冈石·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 950.21,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112580",
      "gameKey": "7_112580",
      "name": "玄元赤地帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112783",
      "gameKey": "7_112783",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112784",
      "gameKey": "7_112784",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112785",
      "gameKey": "7_112785",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114853",
      "gameKey": "7_114853",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114854",
      "gameKey": "7_114854",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114855",
      "gameKey": "7_114855",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112581",
      "gameKey": "7_112581",
      "name": "玄元烽火帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112786",
      "gameKey": "7_112786",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112787",
      "gameKey": "7_112787",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112788",
      "gameKey": "7_112788",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114856",
      "gameKey": "7_114856",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114857",
      "gameKey": "7_114857",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114858",
      "gameKey": "7_114858",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112579",
      "gameKey": "7_112579",
      "name": "玄元风鹤帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112562",
      "gameKey": "7_112562",
      "name": "玄元赤地护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112563",
      "gameKey": "7_112563",
      "name": "玄元烽火护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112565",
      "gameKey": "7_112565",
      "name": "玄元木声护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112574",
      "gameKey": "7_112574",
      "name": "玄元赤地裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112577",
      "gameKey": "7_112577",
      "name": "玄元木声裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112576",
      "gameKey": "7_112576",
      "name": "玄元松绿裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_10_157",
      "gameKey": "10_157",
      "name": "邢窑白瓷罗合",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_20971",
      "gameKey": "5_20971",
      "name": "咸鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1.4,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_5_38122",
      "gameKey": "5_38122",
      "name": "积木·木质标准弧料包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1051,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_10_1281",
      "gameKey": "10_1281",
      "name": "匾额·布坊",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_35026",
      "gameKey": "5_35026",
      "name": "紫色绣球花",
      "skillId": "",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_10_1894",
      "gameKey": "10_1894",
      "name": "槿花茵·一",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 50.62,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_35025",
      "gameKey": "5_35025",
      "name": "红色绣球花",
      "skillId": "",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_10_2229",
      "gameKey": "10_2229",
      "name": "暮春落花·一",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 299.16,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_89317",
      "gameKey": "5_89317",
      "name": "胡笳月夜宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 600,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_10_2028",
      "gameKey": "10_2028",
      "name": "鹰鳐纸鸢",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1600.91,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_10_2241",
      "gameKey": "10_2241",
      "name": "须弥座方柱",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3399.83,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_89319",
      "gameKey": "5_89319",
      "name": "黄云牧火宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 40,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_89320",
      "gameKey": "5_89320",
      "name": "云中关宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 450.61,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89426",
      "gameKey": "5_89426",
      "name": "云冈石·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 999.55,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89427",
      "gameKey": "5_89427",
      "name": "云冈石·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 3000,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89428",
      "gameKey": "5_89428",
      "name": "云冈石·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1248.18,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89309",
      "gameKey": "5_89309",
      "name": "长安珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89310",
      "gameKey": "5_89310",
      "name": "华岳开锋宴（外攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 11998.97,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89347",
      "gameKey": "5_89347",
      "name": "云芝竹沥羹·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89356",
      "gameKey": "5_89356",
      "name": "山城毛血旺·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 850,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89358",
      "gameKey": "5_89358",
      "name": "云州刀削面·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 945.13,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89447",
      "gameKey": "5_89447",
      "name": "云锦绣·腕（身法）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19999,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89449",
      "gameKey": "5_89449",
      "name": "云锦绣·腕（力道）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112790_2",
      "gameKey": "7_112790",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112791_2",
      "gameKey": "7_112791",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114859_2",
      "gameKey": "7_114859",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114860_2",
      "gameKey": "7_114860",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112793_2",
      "gameKey": "7_112793",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112794_2",
      "gameKey": "7_112794",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114862_2",
      "gameKey": "7_114862",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114863_2",
      "gameKey": "7_114863",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_89323",
      "gameKey": "5_89323",
      "name": "竹沥清心露·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 900.17,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89326",
      "gameKey": "5_89326",
      "name": "五气归元丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1112.61,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89334",
      "gameKey": "5_89334",
      "name": "巴山凝神丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 998,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89338",
      "gameKey": "5_89338",
      "name": "河洛生息丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89339",
      "gameKey": "5_89339",
      "name": "云州固阵丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89371",
      "gameKey": "5_89371",
      "name": "苍生·瀑沙焠晶（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2519.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89374",
      "gameKey": "5_89374",
      "name": "苍生·巨灵焠晶（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112784_2",
      "gameKey": "7_112784",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112785_2",
      "gameKey": "7_112785",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114853_2",
      "gameKey": "7_114853",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114854_2",
      "gameKey": "7_114854",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112787_2",
      "gameKey": "7_112787",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112788_2",
      "gameKey": "7_112788",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114856_2",
      "gameKey": "7_114856",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114857_2",
      "gameKey": "7_114857",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_11521",
      "gameKey": "5_11521",
      "name": "辣酱肉片",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 0.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_26232",
      "gameKey": "5_26232",
      "name": "煮烂的如意饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 1.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5232",
      "gameKey": "5_5232",
      "name": "戏凤饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 5.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5231",
      "gameKey": "5_5231",
      "name": "煮烂的戏凤饺子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 8.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5230",
      "gameKey": "5_5230",
      "name": "盘龙饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 3.74,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5229",
      "gameKey": "5_5229",
      "name": "煮烂的盘龙饺子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 2.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31050",
      "gameKey": "5_31050",
      "name": "百味宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2304",
      "gameKey": "5_2304",
      "name": "杂味宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 8233,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31051",
      "gameKey": "5_31051",
      "name": "山河宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 450.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31052",
      "gameKey": "5_31052",
      "name": "汉宫宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 366.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31053",
      "gameKey": "5_31053",
      "name": "南山宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 433.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31054",
      "gameKey": "5_31054",
      "name": "东海宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 730.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31055",
      "gameKey": "5_31055",
      "name": "任侠宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2299",
      "gameKey": "5_2299",
      "name": "没有酒的任侠餐",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 13444.34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31056",
      "gameKey": "5_31056",
      "name": "兄弟宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2300",
      "gameKey": "5_2300",
      "name": "不够兄弟的兄弟宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 7230.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31057",
      "gameKey": "5_31057",
      "name": "贵妃宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 158,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31058",
      "gameKey": "5_31058",
      "name": "欢庆宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 0.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31059",
      "gameKey": "5_31059",
      "name": "三头宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2305",
      "gameKey": "5_2305",
      "name": "不地道的三头宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 4231.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31060",
      "gameKey": "5_31060",
      "name": "洗尘宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 280.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31061",
      "gameKey": "5_31061",
      "name": "迎客宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 222.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31062",
      "gameKey": "5_31062",
      "name": "结缘宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 300.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71268",
      "gameKey": "5_71268",
      "name": "风语·酸菜鱼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 84.67,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71270",
      "gameKey": "5_71270",
      "name": "风语·白肉血肠",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 106.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2302",
      "gameKey": "5_2302",
      "name": "肥腻血肠",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 498,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71271",
      "gameKey": "5_71271",
      "name": "风语·红烧扣肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 90.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71272",
      "gameKey": "5_71272",
      "name": "风语·太后饼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 97.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71273",
      "gameKey": "5_71273",
      "name": "风语·灌汤包",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 100.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71274",
      "gameKey": "5_71274",
      "name": "风语·骨肉相连",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 102.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71275",
      "gameKey": "5_71275",
      "name": "风语·炸酱面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71276",
      "gameKey": "5_71276",
      "name": "风语·鱼香肉丝",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 44.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71278",
      "gameKey": "5_71278",
      "name": "风语·毛血旺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71279",
      "gameKey": "5_71279",
      "name": "风语·栗子烧肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3505",
      "gameKey": "5_3505",
      "name": "不太香的栗子烧肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 3100.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71280",
      "gameKey": "5_71280",
      "name": "风语·煎饼果子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 70,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3485",
      "gameKey": "5_3485",
      "name": "带酸味的包子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 135.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71282",
      "gameKey": "5_71282",
      "name": "风语·白汁芦筋",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 88.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3236",
      "gameKey": "5_3236",
      "name": "咬不动的蹄筋",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 1188.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71283",
      "gameKey": "5_71283",
      "name": "风语·杂碎面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 55.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2292",
      "gameKey": "5_2292",
      "name": "腻味的杂碎面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 2999.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71284",
      "gameKey": "5_71284",
      "name": "风语·皮蛋瘦肉粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 81.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71286",
      "gameKey": "5_71286",
      "name": "风语·鱼片砂锅粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 82.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71287",
      "gameKey": "5_71287",
      "name": "风语·三鲜粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71288",
      "gameKey": "5_71288",
      "name": "风语·咸骨粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.41,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71289",
      "gameKey": "5_71289",
      "name": "风语·贡丸汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 30.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71290",
      "gameKey": "5_71290",
      "name": "风语·杂碎汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 35.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71291",
      "gameKey": "5_71291",
      "name": "风语·鱼头豆腐汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 79.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71294",
      "gameKey": "5_71294",
      "name": "风语·水晶芙蓉宴（通用）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 500.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71295",
      "gameKey": "5_71295",
      "name": "风语·玉笛谁家听落梅（外攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 428,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71296",
      "gameKey": "5_71296",
      "name": "风语·二十四桥明月夜（内攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 488.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71297",
      "gameKey": "5_71297",
      "name": "风语·鸳鸯烩珍宴（治疗）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 200.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71298",
      "gameKey": "5_71298",
      "name": "风语·蜀味烘焙宴（仇恨）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 42.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71299",
      "gameKey": "5_71299",
      "name": "风语·鸿门宴（防御）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 330.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2303",
      "gameKey": "5_2303",
      "name": "真正的鸿门宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 12000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71300",
      "gameKey": "5_71300",
      "name": "风语·团圆宴（恢复）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 6.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89316",
      "gameKey": "5_89316",
      "name": "雁门猎风宴（外攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 1340,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89318",
      "gameKey": "5_89318",
      "name": "塞外暖羊宴（治疗）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 1333,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89361",
      "gameKey": "5_89361",
      "name": "渝州酸辣粉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 44.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89362",
      "gameKey": "5_89362",
      "name": "灵宝羊肉汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 39.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89363",
      "gameKey": "5_89363",
      "name": "蒸河鱼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 44.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89364",
      "gameKey": "5_89364",
      "name": "羊肉烩面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 100,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89365",
      "gameKey": "5_89365",
      "name": "酥油烙馍",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 75.14,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89366",
      "gameKey": "5_89366",
      "name": "曲香蒸肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_618",
      "gameKey": "8_618",
      "name": "箭囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 190.87,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_616",
      "gameKey": "8_616",
      "name": "大红花",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 416,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_617",
      "gameKey": "8_617",
      "name": "风车",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 695,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_615",
      "gameKey": "8_615",
      "name": "风筝",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3810",
      "gameKey": "5_3810",
      "name": "蹴鞠",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 78.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3811",
      "gameKey": "5_3811",
      "name": "绫罗绣球",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1.38,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_25",
      "gameKey": "8_25",
      "name": "轻容纱草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 19.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_26",
      "gameKey": "8_26",
      "name": "轻容纱金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 18.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_21",
      "gameKey": "8_21",
      "name": "彩锦皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.38,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3782",
      "gameKey": "5_3782",
      "name": "彩锦香包",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3797",
      "gameKey": "5_3797",
      "name": "水波绫香袋",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 0.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2433",
      "gameKey": "5_2433",
      "name": "绣花香包",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_20",
      "gameKey": "8_20",
      "name": "丝绸皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 0.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_621",
      "gameKey": "8_621",
      "name": "娃娃",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_622",
      "gameKey": "8_622",
      "name": "香囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 430,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_623",
      "gameKey": "8_623",
      "name": "水囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 380.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_624",
      "gameKey": "8_624",
      "name": "包裹",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 800.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_625",
      "gameKey": "8_625",
      "name": "手帕",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 299,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_22",
      "gameKey": "8_22",
      "name": "绫罗草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 12.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_23",
      "gameKey": "8_23",
      "name": "绫罗金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 5.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_24",
      "gameKey": "8_24",
      "name": "绫罗皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_28",
      "gameKey": "8_28",
      "name": "轻容百花包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 0.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_626",
      "gameKey": "8_626",
      "name": "冷月伞",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 340.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_627",
      "gameKey": "8_627",
      "name": "烟雨伞",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 387,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2467",
      "gameKey": "5_2467",
      "name": "山水丹青染布画",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 60.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_30",
      "gameKey": "8_30",
      "name": "百纳包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 20.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_37",
      "gameKey": "8_37",
      "name": "百花草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 69.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_38",
      "gameKey": "8_38",
      "name": "百编金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 21.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5245",
      "gameKey": "5_5245",
      "name": "五彩球·赤",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5246",
      "gameKey": "5_5246",
      "name": "五彩球·蓝",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 79.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6067",
      "gameKey": "5_6067",
      "name": "桃花灯",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6077",
      "gameKey": "5_6077",
      "name": "彩云逐月",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_31",
      "gameKey": "8_31",
      "name": "天工锦缎皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_69",
      "gameKey": "8_69",
      "name": "梨绒落绢包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 90.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_70",
      "gameKey": "8_70",
      "name": "落花碧绒包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 138.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22145",
      "gameKey": "5_22145",
      "name": "挂件包·面部",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 80.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22917",
      "gameKey": "5_22917",
      "name": "衣饰包·披风",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 108.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22981",
      "gameKey": "5_22981",
      "name": "衣饰包·肩饰",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 142.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31252",
      "gameKey": "5_31252",
      "name": "寻踪觅宝·上衣",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 456.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31254",
      "gameKey": "5_31254",
      "name": "寻踪觅宝·鞋子",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 157.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31313",
      "gameKey": "5_31313",
      "name": "绝世鞋子·【引】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41551",
      "gameKey": "5_41551",
      "name": "乾元鞋子·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71193",
      "gameKey": "5_71193",
      "name": "风语·腕·绣（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1136.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71194",
      "gameKey": "5_71194",
      "name": "风语·腕·绣（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1916.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71195",
      "gameKey": "5_71195",
      "name": "风语·腕·绣（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1600.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71196",
      "gameKey": "5_71196",
      "name": "风语·腕·绣（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1150.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71197",
      "gameKey": "5_71197",
      "name": "风语·腕·绣（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2060.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71198",
      "gameKey": "5_71198",
      "name": "风语·腕·绣（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1397.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71199",
      "gameKey": "5_71199",
      "name": "风语·腕·绣（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1200.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71200",
      "gameKey": "5_71200",
      "name": "风语·腕·绣（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1752.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71201",
      "gameKey": "5_71201",
      "name": "风语·腕·绣（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1249.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71202",
      "gameKey": "5_71202",
      "name": "风语·鞋·绣（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1120.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71203",
      "gameKey": "5_71203",
      "name": "风语·鞋·绣（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2089.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71204",
      "gameKey": "5_71204",
      "name": "风语·鞋·绣（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1279.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71205",
      "gameKey": "5_71205",
      "name": "风语·鞋·绣（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1194.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71206",
      "gameKey": "5_71206",
      "name": "风语·鞋·绣（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1900.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71207",
      "gameKey": "5_71207",
      "name": "风语·衣·绣（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1500.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71209",
      "gameKey": "5_71209",
      "name": "风语·衣·绣（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71210",
      "gameKey": "5_71210",
      "name": "风语·衣·绣（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71211",
      "gameKey": "5_71211",
      "name": "风语·衣·绣（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1700.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71212",
      "gameKey": "5_71212",
      "name": "风语·衣·绣（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71213",
      "gameKey": "5_71213",
      "name": "风语·衣·绣（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2850,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71214",
      "gameKey": "5_71214",
      "name": "风语·衣·绣（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1170.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71215",
      "gameKey": "5_71215",
      "name": "风语·衣·绣（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1900.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71216",
      "gameKey": "5_71216",
      "name": "风语·腕·染（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 250.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71217",
      "gameKey": "5_71217",
      "name": "风语·腕·染（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 350.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71218",
      "gameKey": "5_71218",
      "name": "风语·腕·染（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 354.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71219",
      "gameKey": "5_71219",
      "name": "风语·腕·染（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 358,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71220",
      "gameKey": "5_71220",
      "name": "风语·腕·染（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 413.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71221",
      "gameKey": "5_71221",
      "name": "风语·腕·染（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298.7,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71222",
      "gameKey": "5_71222",
      "name": "风语·腕·染（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 320.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71223",
      "gameKey": "5_71223",
      "name": "风语·腕·染（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 350.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71224",
      "gameKey": "5_71224",
      "name": "风语·腕·染（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 266.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71225",
      "gameKey": "5_71225",
      "name": "风语·鞋·染（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71226",
      "gameKey": "5_71226",
      "name": "风语·鞋·染（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 265.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71227",
      "gameKey": "5_71227",
      "name": "风语·鞋·染（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71228",
      "gameKey": "5_71228",
      "name": "风语·鞋·染（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 255,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71229",
      "gameKey": "5_71229",
      "name": "风语·鞋·染（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71230",
      "gameKey": "5_71230",
      "name": "风语·衣·染（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 320.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71231",
      "gameKey": "5_71231",
      "name": "风语·衣·染（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 238.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71232",
      "gameKey": "5_71232",
      "name": "风语·衣·染（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 798,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71233",
      "gameKey": "5_71233",
      "name": "风语·衣·染（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 599.29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71234",
      "gameKey": "5_71234",
      "name": "风语·衣·染（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 237.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71235",
      "gameKey": "5_71235",
      "name": "风语·衣·染（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 362,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71236",
      "gameKey": "5_71236",
      "name": "风语·衣·染（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 559,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71237",
      "gameKey": "5_71237",
      "name": "风语·衣·染（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 294,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71238",
      "gameKey": "5_71238",
      "name": "风语·衣·染（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 432.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71239",
      "gameKey": "5_71239",
      "name": "风语·鞋·染（跑速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 349.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54061",
      "gameKey": "5_54061",
      "name": "卓殊鞋子·【风】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 330000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54062",
      "gameKey": "5_54062",
      "name": "卓殊护腕·【风】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71394",
      "gameKey": "5_71394",
      "name": "传说鞋子·【花】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81654",
      "gameKey": "5_81654",
      "name": "传说鞋子·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81655",
      "gameKey": "5_81655",
      "name": "传说护腕·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81660",
      "gameKey": "5_81660",
      "name": "璧·山海",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85649",
      "gameKey": "5_85649",
      "name": "传说上衣·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 6738.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85650",
      "gameKey": "5_85650",
      "name": "传说鞋子·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85647",
      "gameKey": "5_85647",
      "name": "璧·暗影",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89461",
      "gameKey": "5_89461",
      "name": "河洛纹·腕（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 990.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89462",
      "gameKey": "5_89462",
      "name": "河洛纹·腕（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1410.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89463",
      "gameKey": "5_89463",
      "name": "河洛纹·腕（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89464",
      "gameKey": "5_89464",
      "name": "河洛纹·腕（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 870.38,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89465",
      "gameKey": "5_89465",
      "name": "河洛纹·腕（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1000.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89466",
      "gameKey": "5_89466",
      "name": "河洛纹·腕（破防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 794.75,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89467",
      "gameKey": "5_89467",
      "name": "河洛纹·腕（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1186.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89468",
      "gameKey": "5_89468",
      "name": "河洛纹·腕（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 893.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89469",
      "gameKey": "5_89469",
      "name": "河洛纹·鞋（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1118.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89470",
      "gameKey": "5_89470",
      "name": "河洛纹·鞋（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1180.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89471",
      "gameKey": "5_89471",
      "name": "河洛纹·鞋（加速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1435.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89472",
      "gameKey": "5_89472",
      "name": "河洛纹·衣（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1198.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89473",
      "gameKey": "5_89473",
      "name": "河洛纹·衣（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1345.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90289",
      "gameKey": "5_90289",
      "name": "勘宝秘囊",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 388.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31099",
      "gameKey": "5_31099",
      "name": "金针·烟",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 7,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31103",
      "gameKey": "5_31103",
      "name": "佳·纳元丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 11.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31104",
      "gameKey": "5_31104",
      "name": "逍遥散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 20.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31105",
      "gameKey": "5_31105",
      "name": "中品风身丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 83.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31106",
      "gameKey": "5_31106",
      "name": "忘情水",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 69.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31107",
      "gameKey": "5_31107",
      "name": "化功散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 29.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31108",
      "gameKey": "5_31108",
      "name": "健胃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 151,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40538",
      "gameKey": "5_40538",
      "name": "鉴影散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 44.74,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71242",
      "gameKey": "5_71242",
      "name": "风语·上品玉璃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.41,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71243",
      "gameKey": "5_71243",
      "name": "风语·上品破秽散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 82.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71244",
      "gameKey": "5_71244",
      "name": "风语·上品凝神散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 150,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71245",
      "gameKey": "5_71245",
      "name": "风语·上品活气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 54.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71246",
      "gameKey": "5_71246",
      "name": "风语·上品亢龙散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 108.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71247",
      "gameKey": "5_71247",
      "name": "风语·上品展凤散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 98.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71248",
      "gameKey": "5_71248",
      "name": "风语·上品益气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71249",
      "gameKey": "5_71249",
      "name": "风语·上品长恨散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 127.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71250",
      "gameKey": "5_71250",
      "name": "风语·中品玉璃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 30,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71251",
      "gameKey": "5_71251",
      "name": "风语·中品破秽散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71252",
      "gameKey": "5_71252",
      "name": "风语·中品凝神散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 31.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71253",
      "gameKey": "5_71253",
      "name": "风语·中品活气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71254",
      "gameKey": "5_71254",
      "name": "风语·中品亢龙散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 30.46,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71255",
      "gameKey": "5_71255",
      "name": "风语·中品展凤散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 69.67,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71256",
      "gameKey": "5_71256",
      "name": "风语·中品益气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 70.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71257",
      "gameKey": "5_71257",
      "name": "风语·中品长恨散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 56.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71259",
      "gameKey": "5_71259",
      "name": "风语·上品轻身丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71260",
      "gameKey": "5_71260",
      "name": "风语·上品聚魂丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 94.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71261",
      "gameKey": "5_71261",
      "name": "风语·上品大力丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71262",
      "gameKey": "5_71262",
      "name": "风语·上品静心丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 91.92,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71263",
      "gameKey": "5_71263",
      "name": "风语·中品健体丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71264",
      "gameKey": "5_71264",
      "name": "风语·中品轻身丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 44.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71265",
      "gameKey": "5_71265",
      "name": "风语·中品聚魂丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 30.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89341",
      "gameKey": "5_89341",
      "name": "渝州摧锋散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 66.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89342",
      "gameKey": "5_89342",
      "name": "函谷疾咏散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 42.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89343",
      "gameKey": "5_89343",
      "name": "中原破阵散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 80.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89344",
      "gameKey": "5_89344",
      "name": "河洛生息散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 90.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89345",
      "gameKey": "5_89345",
      "name": "云州固阵散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 75.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89724",
      "gameKey": "5_89724",
      "name": "引元丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 195.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2589",
      "gameKey": "5_2589",
      "name": "连心锁",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 5.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17540",
      "gameKey": "8_17540",
      "name": "铁纹蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 599,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2631",
      "gameKey": "5_2631",
      "name": "银精巧饰",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 30,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_629",
      "gameKey": "8_629",
      "name": "烟斗",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 280,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_630",
      "gameKey": "8_630",
      "name": "锅铲",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 300.36,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_631",
      "gameKey": "8_631",
      "name": "铃铛",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 200.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2189",
      "gameKey": "5_2189",
      "name": "铜镜",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 7.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2594",
      "gameKey": "5_2594",
      "name": "精致铜盒",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17539",
      "gameKey": "8_17539",
      "name": "铁纹兽皮笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 599,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2603",
      "gameKey": "5_2603",
      "name": "铁偶",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 9.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_633",
      "gameKey": "8_633",
      "name": "白虎腰刀",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 291.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_635",
      "gameKey": "8_635",
      "name": "朱雀腰刀",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 263.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17542",
      "gameKey": "8_17542",
      "name": "银龙蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1688.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17543",
      "gameKey": "8_17543",
      "name": "银龙鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2222.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17544",
      "gameKey": "8_17544",
      "name": "银风笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2193.87,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17545",
      "gameKey": "8_17545",
      "name": "银风蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1332.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5044",
      "gameKey": "5_5044",
      "name": "精巧铁印",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2.6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17546",
      "gameKey": "8_17546",
      "name": "银风鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1879,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17547",
      "gameKey": "8_17547",
      "name": "黑云笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1879,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17548",
      "gameKey": "8_17548",
      "name": "黑云蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1986.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17549",
      "gameKey": "8_17549",
      "name": "黑云鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6024",
      "gameKey": "5_6024",
      "name": "年年有鱼灯",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6076",
      "gameKey": "5_6076",
      "name": "熠熠生辉",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6069",
      "gameKey": "5_6069",
      "name": "火树银花",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6070",
      "gameKey": "5_6070",
      "name": "窜天猴",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6073",
      "gameKey": "5_6073",
      "name": "焰火棒",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6247",
      "gameKey": "5_6247",
      "name": "锡制钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6248",
      "gameKey": "5_6248",
      "name": "精铁钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_10028",
      "gameKey": "5_10028",
      "name": "鎏金钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 67.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31140",
      "gameKey": "5_31140",
      "name": "寻踪觅宝·武器",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31141",
      "gameKey": "5_31141",
      "name": "寻踪觅宝·下装",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 55.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31142",
      "gameKey": "5_31142",
      "name": "寻踪觅宝·头部",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 258.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31143",
      "gameKey": "5_31143",
      "name": "寻踪觅宝·腰带",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 174.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31122",
      "gameKey": "5_31122",
      "name": "绝世腰带·【寒】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31212",
      "gameKey": "5_31212",
      "name": "绝世下装·【宿】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_39209",
      "gameKey": "5_39209",
      "name": "乾元头饰·【寂】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40539",
      "gameKey": "5_40539",
      "name": "乌银刺",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 72.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41553",
      "gameKey": "5_41553",
      "name": "乾元头饰·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41554",
      "gameKey": "5_41554",
      "name": "乾元腰带·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71129",
      "gameKey": "5_71129",
      "name": "风语·瀑沙熔锭（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 130.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71130",
      "gameKey": "5_71130",
      "name": "风语·坠宵熔锭（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 140,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71131",
      "gameKey": "5_71131",
      "name": "风语·絮泊熔锭（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 157.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71132",
      "gameKey": "5_71132",
      "name": "风语·巨灵熔锭（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71133",
      "gameKey": "5_71133",
      "name": "风语·兵·铸（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1097.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71134",
      "gameKey": "5_71134",
      "name": "风语·兵·铸（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2095.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71135",
      "gameKey": "5_71135",
      "name": "风语·兵·铸（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1689,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71136",
      "gameKey": "5_71136",
      "name": "风语·兵·铸（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1148,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71137",
      "gameKey": "5_71137",
      "name": "风语·兵·铸（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2345.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71138",
      "gameKey": "5_71138",
      "name": "风语·裤·铸（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1400.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71139",
      "gameKey": "5_71139",
      "name": "风语·裤·铸（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1486.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71140",
      "gameKey": "5_71140",
      "name": "风语·裤·铸（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1932.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71141",
      "gameKey": "5_71141",
      "name": "风语·裤·铸（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2004.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71142",
      "gameKey": "5_71142",
      "name": "风语·裤·铸（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1645,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71143",
      "gameKey": "5_71143",
      "name": "风语·裤·铸（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1876.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71144",
      "gameKey": "5_71144",
      "name": "风语·裤·铸（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1744.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71145",
      "gameKey": "5_71145",
      "name": "风语·裤·铸（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1099.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71146",
      "gameKey": "5_71146",
      "name": "风语·裤·铸（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2099.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71147",
      "gameKey": "5_71147",
      "name": "风语·头·铸（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1780.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71148",
      "gameKey": "5_71148",
      "name": "风语·头·铸（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1200.78,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71149",
      "gameKey": "5_71149",
      "name": "风语·头·铸（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2200,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71150",
      "gameKey": "5_71150",
      "name": "风语·头·铸（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1583.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71151",
      "gameKey": "5_71151",
      "name": "风语·头·铸（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1450.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71152",
      "gameKey": "5_71152",
      "name": "风语·腰·铸（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2099.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71153",
      "gameKey": "5_71153",
      "name": "风语·腰·铸（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1599.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71155",
      "gameKey": "5_71155",
      "name": "风语·腰·铸（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1990,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71156",
      "gameKey": "5_71156",
      "name": "风语·腰·铸（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1968.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71157",
      "gameKey": "5_71157",
      "name": "风语·腰·铸（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1938.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71159",
      "gameKey": "5_71159",
      "name": "风语·腰·铸（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1599.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71160",
      "gameKey": "5_71160",
      "name": "风语·腰·铸（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1151.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71161",
      "gameKey": "5_71161",
      "name": "风语·裤·甲（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71162",
      "gameKey": "5_71162",
      "name": "风语·裤·甲（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71163",
      "gameKey": "5_71163",
      "name": "风语·裤·甲（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 392,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71164",
      "gameKey": "5_71164",
      "name": "风语·裤·甲（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 383.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71165",
      "gameKey": "5_71165",
      "name": "风语·裤·甲（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 398.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71166",
      "gameKey": "5_71166",
      "name": "风语·裤·甲（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 293,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71167",
      "gameKey": "5_71167",
      "name": "风语·裤·甲（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71168",
      "gameKey": "5_71168",
      "name": "风语·裤·甲（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.92,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71169",
      "gameKey": "5_71169",
      "name": "风语·裤·甲（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 255.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71170",
      "gameKey": "5_71170",
      "name": "风语·头·甲（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71171",
      "gameKey": "5_71171",
      "name": "风语·头·甲（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71172",
      "gameKey": "5_71172",
      "name": "风语·头·甲（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 345.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71173",
      "gameKey": "5_71173",
      "name": "风语·头·甲（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 295.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71174",
      "gameKey": "5_71174",
      "name": "风语·头·甲（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 301.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71175",
      "gameKey": "5_71175",
      "name": "风语·腰·甲（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71176",
      "gameKey": "5_71176",
      "name": "风语·腰·甲（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 446.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71177",
      "gameKey": "5_71177",
      "name": "风语·腰·甲（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 207.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71179",
      "gameKey": "5_71179",
      "name": "风语·腰·甲（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71180",
      "gameKey": "5_71180",
      "name": "风语·腰·甲（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 333.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71181",
      "gameKey": "5_71181",
      "name": "风语·腰·甲（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 327.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71182",
      "gameKey": "5_71182",
      "name": "风语·腰·甲（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 352.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71183",
      "gameKey": "5_71183",
      "name": "风语·腰·甲（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 480.92,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71184",
      "gameKey": "5_71184",
      "name": "风语·兵·甲（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 270.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71185",
      "gameKey": "5_71185",
      "name": "风语·兵·甲（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 310.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71186",
      "gameKey": "5_71186",
      "name": "风语·兵·甲（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71187",
      "gameKey": "5_71187",
      "name": "风语·兵·甲（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 314.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71189",
      "gameKey": "5_71189",
      "name": "风语·瀑沙磨石（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 80.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71190",
      "gameKey": "5_71190",
      "name": "风语·坠宵磨石（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71191",
      "gameKey": "5_71191",
      "name": "风语·絮泊磨石（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 200,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54056",
      "gameKey": "5_54056",
      "name": "珠·万灵",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 9999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54537",
      "gameKey": "5_54537",
      "name": "碎空石",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 48.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_78159",
      "gameKey": "5_78159",
      "name": "传说腰带·【月】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 6788,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81656",
      "gameKey": "5_81656",
      "name": "传说头饰·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 800,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81657",
      "gameKey": "5_81657",
      "name": "传说腰带·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81658",
      "gameKey": "5_81658",
      "name": "传说下装·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2328.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85652",
      "gameKey": "5_85652",
      "name": "传说头饰·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85654",
      "gameKey": "5_85654",
      "name": "传说下装·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5987.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85646",
      "gameKey": "5_85646",
      "name": "珠·暗影",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2332.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89415",
      "gameKey": "5_89415",
      "name": "云冈石·裤（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 769,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89416",
      "gameKey": "5_89416",
      "name": "云冈石·裤（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 759.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89417",
      "gameKey": "5_89417",
      "name": "云冈石·裤（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 745.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89418",
      "gameKey": "5_89418",
      "name": "云冈石·裤（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 639.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89419",
      "gameKey": "5_89419",
      "name": "云冈石·裤（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1100.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89420",
      "gameKey": "5_89420",
      "name": "云冈石·裤（破防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 985.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89421",
      "gameKey": "5_89421",
      "name": "云冈石·裤（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 695.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89422",
      "gameKey": "5_89422",
      "name": "云冈石·裤（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 798.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89423",
      "gameKey": "5_89423",
      "name": "云冈石·头（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 777.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89424",
      "gameKey": "5_89424",
      "name": "云冈石·头（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 965.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89425",
      "gameKey": "5_89425",
      "name": "云冈石·头（加速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1200.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89429",
      "gameKey": "5_89429",
      "name": "云冈石·兵（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1439.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89430",
      "gameKey": "5_89430",
      "name": "云冈石·兵（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1587.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89431",
      "gameKey": "5_89431",
      "name": "云冈石·兵（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1233.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90213",
      "gameKey": "5_90213",
      "name": "飞爪",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 7.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_171",
      "gameKey": "10_171",
      "name": "溪山图经瓶·菡萏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3720.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_172",
      "gameKey": "10_172",
      "name": "跃龙兵器架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3900,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35004",
      "gameKey": "5_35004",
      "name": "红荣素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35005",
      "gameKey": "5_35005",
      "name": "鸦青素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35006",
      "gameKey": "5_35006",
      "name": "曦晖素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 6.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35007",
      "gameKey": "5_35007",
      "name": "寒信素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35044",
      "gameKey": "5_35044",
      "name": "沉夜素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 0.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_151",
      "gameKey": "10_151",
      "name": "竹挂幔·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3499.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_152",
      "gameKey": "10_152",
      "name": "潮思篾编灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1562,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_153",
      "gameKey": "10_153",
      "name": "三叠锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 488.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_154",
      "gameKey": "10_154",
      "name": "榧木帨架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 5676.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_155",
      "gameKey": "10_155",
      "name": "沉香木帨架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3729.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_156",
      "gameKey": "10_156",
      "name": "素髹桐木笔架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 796,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_158",
      "gameKey": "10_158",
      "name": "铸铁煎壶",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2200.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_159",
      "gameKey": "10_159",
      "name": "木兰花妆奁",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1777.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_160",
      "gameKey": "10_160",
      "name": "涂胡粉坐障",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 6389.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_161",
      "gameKey": "10_161",
      "name": "金线影枝毡",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2222.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_162",
      "gameKey": "10_162",
      "name": "鱼牙映园",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3700.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_163",
      "gameKey": "10_163",
      "name": "桑木灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 29.74,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_165",
      "gameKey": "10_165",
      "name": "天竺石仿仓楼灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3222.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_166",
      "gameKey": "10_166",
      "name": "零陵石灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2276.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_167",
      "gameKey": "10_167",
      "name": "赤漆灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2670,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_168",
      "gameKey": "10_168",
      "name": "鎏金香浮屠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 600.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_169",
      "gameKey": "10_169",
      "name": "溶溶月",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1648.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_170",
      "gameKey": "10_170",
      "name": "竹制风灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 55.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_94",
      "gameKey": "10_94",
      "name": "低矮木榻",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 95.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_95",
      "gameKey": "10_95",
      "name": "桑木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 108,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_96",
      "gameKey": "10_96",
      "name": "榧木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 122,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_97",
      "gameKey": "10_97",
      "name": "花梨木矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 89.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_98",
      "gameKey": "10_98",
      "name": "花梨木曲柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 103.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_99",
      "gameKey": "10_99",
      "name": "赤漆铜平脱药柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 125,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_100",
      "gameKey": "10_100",
      "name": "赤漆药柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 94.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_101",
      "gameKey": "10_101",
      "name": "回字平脱案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 90.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_103",
      "gameKey": "10_103",
      "name": "桑木榻足几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 3996,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_104",
      "gameKey": "10_104",
      "name": "赤漆台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 287.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_105",
      "gameKey": "10_105",
      "name": "桐木凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 138.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_106",
      "gameKey": "10_106",
      "name": "芦苇蒲团",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 70.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_107",
      "gameKey": "10_107",
      "name": "火毛团花绣舞筵",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 179,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_108",
      "gameKey": "10_108",
      "name": "旧时帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 365,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_109",
      "gameKey": "10_109",
      "name": "故窗忆·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 84.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_110",
      "gameKey": "10_110",
      "name": "故窗忆·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 69.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35771",
      "gameKey": "5_35771",
      "name": "绿竹墙·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 539.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35773",
      "gameKey": "5_35773",
      "name": "翠泠竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 150,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35774",
      "gameKey": "5_35774",
      "name": "杂色竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 413.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35775",
      "gameKey": "5_35775",
      "name": "青竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 450,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_131",
      "gameKey": "10_131",
      "name": "桐木书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_132",
      "gameKey": "10_132",
      "name": "桐木灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_133",
      "gameKey": "10_133",
      "name": "荼蘼灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 143.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_134",
      "gameKey": "10_134",
      "name": "细布灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 255.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_135",
      "gameKey": "10_135",
      "name": "悬铜铃灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3520.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_136",
      "gameKey": "10_136",
      "name": "锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 560.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_137",
      "gameKey": "10_137",
      "name": "长系锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2266.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_139",
      "gameKey": "10_139",
      "name": "板车",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_140",
      "gameKey": "10_140",
      "name": "明霞锦被褥",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3333.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_141",
      "gameKey": "10_141",
      "name": "莞草茵席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 6677,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_142",
      "gameKey": "10_142",
      "name": "桑木柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 780,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_143",
      "gameKey": "10_143",
      "name": "云石台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1125.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_145",
      "gameKey": "10_145",
      "name": "雕枋桌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_146",
      "gameKey": "10_146",
      "name": "铜平脱扶手椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1760,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_147",
      "gameKey": "10_147",
      "name": "榧木椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3253,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_148",
      "gameKey": "10_148",
      "name": "蕉叶酒胡椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 100.46,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_149",
      "gameKey": "10_149",
      "name": "溪山图立屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2435,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_150",
      "gameKey": "10_150",
      "name": "二君子五牒屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2877,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_130",
      "gameKey": "10_130",
      "name": "扁青涂花梨木书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1000.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_111",
      "gameKey": "10_111",
      "name": "桐木灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 87,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_112",
      "gameKey": "10_112",
      "name": "木桶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 278,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_113",
      "gameKey": "10_113",
      "name": "篾编竹篮·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_114",
      "gameKey": "10_114",
      "name": "赤漆妆奁",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_115",
      "gameKey": "10_115",
      "name": "古怪坐垫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 464.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_116",
      "gameKey": "10_116",
      "name": "蓝染布卷",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 1799.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_117",
      "gameKey": "10_117",
      "name": "织锦席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_118",
      "gameKey": "10_118",
      "name": "赤漆柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 393.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_119",
      "gameKey": "10_119",
      "name": "赤漆木几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 389.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_120",
      "gameKey": "10_120",
      "name": "葵草台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 142.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_121",
      "gameKey": "10_121",
      "name": "葵草坐垫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3590.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_122",
      "gameKey": "10_122",
      "name": "桑木长凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 220,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_123",
      "gameKey": "10_123",
      "name": "绮罗人物四牒屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2499,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_124",
      "gameKey": "10_124",
      "name": "彩锦半拢·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3300.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_125",
      "gameKey": "10_125",
      "name": "彩锦半拢·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3338,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_126",
      "gameKey": "10_126",
      "name": "彩锦半拢·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1471.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_127",
      "gameKey": "10_127",
      "name": "彩锦半拢·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3627.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_128",
      "gameKey": "10_128",
      "name": "彩锦半拢·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1158.6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_129",
      "gameKey": "10_129",
      "name": "彩锦半拢·六",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3150,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_421",
      "gameKey": "10_421",
      "name": "飒飒黄叶席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1700,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_427",
      "gameKey": "10_427",
      "name": "原木牌桌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1663.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_429",
      "gameKey": "10_429",
      "name": "主位壸门凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_433",
      "gameKey": "10_433",
      "name": "毛竹无脚椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3550.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_434",
      "gameKey": "10_434",
      "name": "黄杨木椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 460.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_436",
      "gameKey": "10_436",
      "name": "黄杨立屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3976.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_437",
      "gameKey": "10_437",
      "name": "曲面黄杨立屏·左",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 4943.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_438",
      "gameKey": "10_438",
      "name": "曲面黄杨立屏·右",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1850.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_444",
      "gameKey": "10_444",
      "name": "仿官制团花毡",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2377.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_446",
      "gameKey": "10_446",
      "name": "丝绸挂幔·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2699,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_447",
      "gameKey": "10_447",
      "name": "丝绸挂幔·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1971.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_450",
      "gameKey": "10_450",
      "name": "秋宵长时",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3575.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_469",
      "gameKey": "10_469",
      "name": "云深处",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5320.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_470",
      "gameKey": "10_470",
      "name": "三叶红",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1743.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_471",
      "gameKey": "10_471",
      "name": "天泽灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2675,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_478",
      "gameKey": "10_478",
      "name": "沧海泪·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 4202.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_479",
      "gameKey": "10_479",
      "name": "沧海泪·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 8888.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_490",
      "gameKey": "10_490",
      "name": "遗世仙灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3280.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_492",
      "gameKey": "10_492",
      "name": "赤漆灯联",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3590.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_493",
      "gameKey": "10_493",
      "name": "福光临门",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1990.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_504",
      "gameKey": "10_504",
      "name": "贡案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1800.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38127",
      "gameKey": "5_38127",
      "name": "地下室·木质标准包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 788.6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38373",
      "gameKey": "5_38373",
      "name": "积木·木质标准包·优",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3848,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38374",
      "gameKey": "5_38374",
      "name": "积木·木质标准补充包·优",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1500.46,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38927",
      "gameKey": "5_38927",
      "name": "驯兽密语笺",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 5.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_671",
      "gameKey": "10_671",
      "name": "红木矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 565.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_672",
      "gameKey": "10_672",
      "name": "红日升山竹木几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2667.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_673",
      "gameKey": "10_673",
      "name": "夕暮流云椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 530.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_674",
      "gameKey": "10_674",
      "name": "祥云纹水蓝纱屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_675",
      "gameKey": "10_675",
      "name": "靛蓝麻布毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 447.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_676",
      "gameKey": "10_676",
      "name": "驼绒绣毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 833.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_677",
      "gameKey": "10_677",
      "name": "方正书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1650.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_678",
      "gameKey": "10_678",
      "name": "纹竹灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3222.6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_679",
      "gameKey": "10_679",
      "name": "点梅灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1080.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_680",
      "gameKey": "10_680",
      "name": "红木凤头三叠灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_681",
      "gameKey": "10_681",
      "name": "故纸堆",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 388.92,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_682",
      "gameKey": "10_682",
      "name": "望南屏图",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1766.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_683",
      "gameKey": "10_683",
      "name": "飞瀑图",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 838.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_684",
      "gameKey": "10_684",
      "name": "竹排庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1363,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_685",
      "gameKey": "10_685",
      "name": "雕花仿楼灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_686",
      "gameKey": "10_686",
      "name": "红陶炉",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 944.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_957",
      "gameKey": "10_957",
      "name": "燃木庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 680.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1082",
      "gameKey": "10_1082",
      "name": "木制花池架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1083",
      "gameKey": "10_1083",
      "name": "碧海锦帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 699,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1084",
      "gameKey": "10_1084",
      "name": "承流云锦帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1085",
      "gameKey": "10_1085",
      "name": "旧铡刀",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 250.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1086",
      "gameKey": "10_1086",
      "name": "迷沼枯藤·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3388,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1087",
      "gameKey": "10_1087",
      "name": "迷沼枯藤·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3388,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1088",
      "gameKey": "10_1088",
      "name": "迷沼枯藤·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3388.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1089",
      "gameKey": "10_1089",
      "name": "迷沼枯藤·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3388.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1090",
      "gameKey": "10_1090",
      "name": "迷沼枯藤·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 486,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1277",
      "gameKey": "10_1277",
      "name": "匾额·古董",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1278",
      "gameKey": "10_1278",
      "name": "匾额·书院",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1279",
      "gameKey": "10_1279",
      "name": "匾额·书库",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1280",
      "gameKey": "10_1280",
      "name": "匾额·钱庄",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_687",
      "gameKey": "10_687",
      "name": "木檐旧立牌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2918.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_688",
      "gameKey": "10_688",
      "name": "新竹小架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_943",
      "gameKey": "10_943",
      "name": "悠然自得床",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 675.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_944",
      "gameKey": "10_944",
      "name": "明棠灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 377.36,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_945",
      "gameKey": "10_945",
      "name": "自华屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1098.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_946",
      "gameKey": "10_946",
      "name": "一线牵幔",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_947",
      "gameKey": "10_947",
      "name": "简素台",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 811.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_949",
      "gameKey": "10_949",
      "name": "简素摆灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 822.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_950",
      "gameKey": "10_950",
      "name": "伴茶碟",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 228,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_951",
      "gameKey": "10_951",
      "name": "封螯盏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_952",
      "gameKey": "10_952",
      "name": "方纹纱格挂落·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2348.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_953",
      "gameKey": "10_953",
      "name": "榉木转角柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1399.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_954",
      "gameKey": "10_954",
      "name": "锦葵和露",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1125.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_955",
      "gameKey": "10_955",
      "name": "幽华一枝岚",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_956",
      "gameKey": "10_956",
      "name": "簇篷庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1570",
      "gameKey": "10_1570",
      "name": "半日归园",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 448.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1571",
      "gameKey": "10_1571",
      "name": "玲珑多宝赤漆柜·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 928,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1572",
      "gameKey": "10_1572",
      "name": "玲珑多宝赤漆柜·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1054.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1573",
      "gameKey": "10_1573",
      "name": "素皎瓷器·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 662.92,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1574",
      "gameKey": "10_1574",
      "name": "素皎瓷器·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 310,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1575",
      "gameKey": "10_1575",
      "name": "素皎瓷器·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 340.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1576",
      "gameKey": "10_1576",
      "name": "素皎瓷器·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 455.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1577",
      "gameKey": "10_1577",
      "name": "素皎瓷器·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 455.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1578",
      "gameKey": "10_1578",
      "name": "素皎瓷器·六",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1587",
      "gameKey": "10_1587",
      "name": "菡萏池灯·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 300,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1605",
      "gameKey": "10_1605",
      "name": "黑山冥蛇·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 628.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1606",
      "gameKey": "10_1606",
      "name": "黑山冥蛇·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 488,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1607",
      "gameKey": "10_1607",
      "name": "黑山冥蛇·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1190,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1772",
      "gameKey": "10_1772",
      "name": "章草",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3333.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1773",
      "gameKey": "10_1773",
      "name": "偶作",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2222,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1774",
      "gameKey": "10_1774",
      "name": "清漆矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2997.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1775",
      "gameKey": "10_1775",
      "name": "清漆素纹架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1877.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1776",
      "gameKey": "10_1776",
      "name": "清漆博古架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1606.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1777",
      "gameKey": "10_1777",
      "name": "夏风晚荷架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1788.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1282",
      "gameKey": "10_1282",
      "name": "招牌·马商",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1283",
      "gameKey": "10_1283",
      "name": "招牌·铁匠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1284",
      "gameKey": "10_1284",
      "name": "招牌·钱庄",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1285",
      "gameKey": "10_1285",
      "name": "招牌·药店",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1286",
      "gameKey": "10_1286",
      "name": "招牌·茶馆",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1477",
      "gameKey": "10_1477",
      "name": "武器架·展开",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 499,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1453",
      "gameKey": "10_1453",
      "name": "缘东窗",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1454",
      "gameKey": "10_1454",
      "name": "香辞·红",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 39.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1455",
      "gameKey": "10_1455",
      "name": "香辞·白",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 29.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1456",
      "gameKey": "10_1456",
      "name": "香辞·粉",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 28.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1457",
      "gameKey": "10_1457",
      "name": "香辞·紫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 55.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1458",
      "gameKey": "10_1458",
      "name": "香辞·蓝",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 26.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1459",
      "gameKey": "10_1459",
      "name": "声声慢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 520.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1460",
      "gameKey": "10_1460",
      "name": "松风寒",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 505.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1461",
      "gameKey": "10_1461",
      "name": "梧桐月",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1462",
      "gameKey": "10_1462",
      "name": "望春风",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 555.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1463",
      "gameKey": "10_1463",
      "name": "飞骏庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 555.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1464",
      "gameKey": "10_1464",
      "name": "悬壶问世",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1465",
      "gameKey": "10_1465",
      "name": "香料鹿车",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 666.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2036",
      "gameKey": "10_2036",
      "name": "铜雕踩球对狮·左",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1440.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2097",
      "gameKey": "10_2097",
      "name": "双层杂木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 798,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2098",
      "gameKey": "10_2098",
      "name": "三层杂木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 789.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2099",
      "gameKey": "10_2099",
      "name": "杂木长架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 818,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2100",
      "gameKey": "10_2100",
      "name": "木桁架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3220.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2101",
      "gameKey": "10_2101",
      "name": "绿叶红荷",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 275.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2102",
      "gameKey": "10_2102",
      "name": "田田莲叶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 334.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2103",
      "gameKey": "10_2103",
      "name": "田田莲叶·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 275.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2104",
      "gameKey": "10_2104",
      "name": "菡萏香莲",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 244.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2105",
      "gameKey": "10_2105",
      "name": "芰荷含苞",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 299,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2106",
      "gameKey": "10_2106",
      "name": "独支莲叶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 239.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2107",
      "gameKey": "10_2107",
      "name": "独支莲叶·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 222.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2230",
      "gameKey": "10_2230",
      "name": "暮春落花·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 297.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2231",
      "gameKey": "10_2231",
      "name": "暮春落花·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 267.14,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2232",
      "gameKey": "10_2232",
      "name": "暮春落花·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 246,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1780",
      "gameKey": "10_1780",
      "name": "絮语飘铃",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 488.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1879",
      "gameKey": "10_1879",
      "name": "绀云霞照毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1555.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1895",
      "gameKey": "10_1895",
      "name": "槿花茵·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 122,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1896",
      "gameKey": "10_1896",
      "name": "槿花茵·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 90.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1897",
      "gameKey": "10_1897",
      "name": "槿花茵·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 75.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1898",
      "gameKey": "10_1898",
      "name": "槿花茵·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 123.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1881",
      "gameKey": "10_1881",
      "name": "彩饰宝幢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1322.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2029",
      "gameKey": "10_2029",
      "name": "飞燕纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 600.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2030",
      "gameKey": "10_2030",
      "name": "要努力纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3399.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2031",
      "gameKey": "10_2031",
      "name": "大眼萌纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2032",
      "gameKey": "10_2032",
      "name": "刚买的纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2033",
      "gameKey": "10_2033",
      "name": "一串纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2035",
      "gameKey": "10_2035",
      "name": "大满格",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1300.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2233",
      "gameKey": "10_2233",
      "name": "暮春落花·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 290,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2234",
      "gameKey": "10_2234",
      "name": "报春花落·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 253.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2235",
      "gameKey": "10_2235",
      "name": "报春花落·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 247,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2236",
      "gameKey": "10_2236",
      "name": "报春花落·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 255.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2237",
      "gameKey": "10_2237",
      "name": "报春花落·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 800,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2238",
      "gameKey": "10_2238",
      "name": "报春花落·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 241,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2242",
      "gameKey": "10_2242",
      "name": "云雷槽纹方柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1195,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2243",
      "gameKey": "10_2243",
      "name": "兽座槽纹圆柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3375.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2244",
      "gameKey": "10_2244",
      "name": "云纹莲座圆柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1186.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87875",
      "gameKey": "5_87875",
      "name": "拼布灰7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 320,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87874",
      "gameKey": "5_87874",
      "name": "拼布灰5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87873",
      "gameKey": "5_87873",
      "name": "拼布灰4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 545,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87872",
      "gameKey": "5_87872",
      "name": "拼布灰3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87871",
      "gameKey": "5_87871",
      "name": "拼布灰2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 780.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87870",
      "gameKey": "5_87870",
      "name": "拼布灰1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87869",
      "gameKey": "5_87869",
      "name": "拼布褐13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87868",
      "gameKey": "5_87868",
      "name": "拼布褐9补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87867",
      "gameKey": "5_87867",
      "name": "拼布褐8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 850,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87866",
      "gameKey": "5_87866",
      "name": "拼布褐7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87865",
      "gameKey": "5_87865",
      "name": "拼布褐5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 429.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87864",
      "gameKey": "5_87864",
      "name": "拼布褐3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87863",
      "gameKey": "5_87863",
      "name": "拼布褐2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 660.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87862",
      "gameKey": "5_87862",
      "name": "拼布褐1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87861",
      "gameKey": "5_87861",
      "name": "拼布红13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 579.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87860",
      "gameKey": "5_87860",
      "name": "拼布红10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87859",
      "gameKey": "5_87859",
      "name": "拼布红8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87858",
      "gameKey": "5_87858",
      "name": "拼布红7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87857",
      "gameKey": "5_87857",
      "name": "拼布红5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 550.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87856",
      "gameKey": "5_87856",
      "name": "拼布粉13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87855",
      "gameKey": "5_87855",
      "name": "拼布粉12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87854",
      "gameKey": "5_87854",
      "name": "拼布粉8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2280.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87853",
      "gameKey": "5_87853",
      "name": "拼布粉7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87852",
      "gameKey": "5_87852",
      "name": "拼布粉5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2200.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87851",
      "gameKey": "5_87851",
      "name": "拼布粉4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87850",
      "gameKey": "5_87850",
      "name": "拼布粉3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 565.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87849",
      "gameKey": "5_87849",
      "name": "拼布粉2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87848",
      "gameKey": "5_87848",
      "name": "拼布粉1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87847",
      "gameKey": "5_87847",
      "name": "拼布紫21补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87846",
      "gameKey": "5_87846",
      "name": "拼布紫20补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87845",
      "gameKey": "5_87845",
      "name": "拼布紫19补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87844",
      "gameKey": "5_87844",
      "name": "拼布紫18补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1198,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87843",
      "gameKey": "5_87843",
      "name": "拼布紫16补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87842",
      "gameKey": "5_87842",
      "name": "拼布紫15补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87841",
      "gameKey": "5_87841",
      "name": "拼布紫14补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 640.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87840",
      "gameKey": "5_87840",
      "name": "拼布紫13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87839",
      "gameKey": "5_87839",
      "name": "拼布紫12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 943.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87838",
      "gameKey": "5_87838",
      "name": "拼布紫11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87837",
      "gameKey": "5_87837",
      "name": "拼布紫9补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 659.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87836",
      "gameKey": "5_87836",
      "name": "拼布紫8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87835",
      "gameKey": "5_87835",
      "name": "拼布紫7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87834",
      "gameKey": "5_87834",
      "name": "拼布紫6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 690.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87833",
      "gameKey": "5_87833",
      "name": "拼布紫3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87832",
      "gameKey": "5_87832",
      "name": "拼布紫2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 650,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87831",
      "gameKey": "5_87831",
      "name": "拼布蓝16补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 650.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87830",
      "gameKey": "5_87830",
      "name": "拼布蓝13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.36,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87829",
      "gameKey": "5_87829",
      "name": "拼布蓝11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 450,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87828",
      "gameKey": "5_87828",
      "name": "拼布蓝10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87827",
      "gameKey": "5_87827",
      "name": "拼布蓝8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87826",
      "gameKey": "5_87826",
      "name": "拼布蓝7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87825",
      "gameKey": "5_87825",
      "name": "拼布蓝6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87824",
      "gameKey": "5_87824",
      "name": "拼布蓝5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87823",
      "gameKey": "5_87823",
      "name": "拼布蓝3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87822",
      "gameKey": "5_87822",
      "name": "拼布蓝2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87821",
      "gameKey": "5_87821",
      "name": "拼布绿20补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87820",
      "gameKey": "5_87820",
      "name": "拼布绿19补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 820.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87819",
      "gameKey": "5_87819",
      "name": "拼布绿18补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87818",
      "gameKey": "5_87818",
      "name": "拼布绿17补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87817",
      "gameKey": "5_87817",
      "name": "拼布绿14补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87816",
      "gameKey": "5_87816",
      "name": "拼布绿12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 486.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87815",
      "gameKey": "5_87815",
      "name": "拼布绿10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87814",
      "gameKey": "5_87814",
      "name": "拼布绿8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 450.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87813",
      "gameKey": "5_87813",
      "name": "拼布绿7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87812",
      "gameKey": "5_87812",
      "name": "拼布绿5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87811",
      "gameKey": "5_87811",
      "name": "拼布绿3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 950,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87810",
      "gameKey": "5_87810",
      "name": "拼布黄13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87809",
      "gameKey": "5_87809",
      "name": "拼布黄11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87808",
      "gameKey": "5_87808",
      "name": "拼布黄10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87807",
      "gameKey": "5_87807",
      "name": "拼布黄7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87806",
      "gameKey": "5_87806",
      "name": "拼布黄6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 530.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87805",
      "gameKey": "5_87805",
      "name": "拼布黄4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87804",
      "gameKey": "5_87804",
      "name": "拼布黄3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1011.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90212",
      "gameKey": "5_90212",
      "name": "黑山伪装",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 180.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31983",
      "gameKey": "5_31983",
      "name": "青菜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_1830",
      "gameKey": "5_1830",
      "name": "郎官清",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 2,
      "source": "交易行",
      "base": 12.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31975",
      "gameKey": "5_31975",
      "name": "白糖",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_1832",
      "gameKey": "5_1832",
      "name": "富水",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 3,
      "source": "交易行",
      "base": 9995,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31979",
      "gameKey": "5_31979",
      "name": "青瓜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 3.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31981",
      "gameKey": "5_31981",
      "name": "红萝卜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31971",
      "gameKey": "5_31971",
      "name": "莲藕",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32007",
      "gameKey": "5_32007",
      "name": "黄酒",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32008",
      "gameKey": "5_32008",
      "name": "秋露白",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32010",
      "gameKey": "5_32010",
      "name": "土窟春",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 1.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32011",
      "gameKey": "5_32011",
      "name": "新丰酒",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32012",
      "gameKey": "5_32012",
      "name": "若下",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31980",
      "gameKey": "5_31980",
      "name": "粟米",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31982",
      "gameKey": "5_31982",
      "name": "蒜苗",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_34184",
      "gameKey": "5_34184",
      "name": "连金泥",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35786",
      "gameKey": "5_35786",
      "name": "观日玉",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 664,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_36491",
      "gameKey": "5_36491",
      "name": "流波玉",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_39235",
      "gameKey": "5_39235",
      "name": "五元砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 65.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41556",
      "gameKey": "5_41556",
      "name": "雷墨砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 0.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_44402",
      "gameKey": "5_44402",
      "name": "龙堂砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 0.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_47758",
      "gameKey": "5_47758",
      "name": "星汉砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 10.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_50736",
      "gameKey": "5_50736",
      "name": "玄黄砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 270,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54059",
      "gameKey": "5_54059",
      "name": "泣麟砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 5.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_68121",
      "gameKey": "5_68121",
      "name": "龙朔砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 20000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71402",
      "gameKey": "5_71402",
      "name": "阳燧珠",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_78164",
      "gameKey": "5_78164",
      "name": "玉龙子",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 9.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81662",
      "gameKey": "5_81662",
      "name": "天山碧髓",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 3.7,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85795",
      "gameKey": "5_85795",
      "name": "阆风炎魄",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 398,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40562",
      "gameKey": "5_40562",
      "name": "砭石",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "交易行",
      "base": 36.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6250",
      "gameKey": "5_6250",
      "name": "锡制钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6251",
      "gameKey": "5_6251",
      "name": "精铁钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 1.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_10030",
      "gameKey": "5_10030",
      "name": "鎏金钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 12.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35780",
      "gameKey": "5_35780",
      "name": "密陀油",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 6.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2871",
      "gameKey": "5_2871",
      "name": "五彩墨",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 2.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3573",
      "gameKey": "5_3573",
      "name": "水纹纸",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 0.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3843",
      "gameKey": "5_3843",
      "name": "徽墨",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 1.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3574",
      "gameKey": "5_3574",
      "name": "浣花笺",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 2.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32009",
      "gameKey": "5_32009",
      "name": "干和",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 烹饪配方 · 2026-11-22",
      "custom": false
    }
  ],
  "recipes": [
    {
      "id": "m_tailoring_1480",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_shan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1486",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_xie",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1492",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_wan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1384",
      "kind": "craft",
      "skillId": "fengren",
      "name": "风语·衣·绣（气血）",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "fengyu_yi",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30828",
          "qty": 10
        },
        {
          "item": "m_m_5_89165",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "刺绣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_519",
      "kind": "craft",
      "skillId": "fengren",
      "name": "挂件包·背部",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "guajian_bei",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_520",
      "kind": "craft",
      "skillId": "fengren",
      "name": "挂件包·腰部",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "guajian_yao",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32001",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_694",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀染布包",
      "level": 14,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "shuran_bag",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 1
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 3
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1497",
      "kind": "craft",
      "skillId": "fengren",
      "name": "锦缝春山囊",
      "level": 50,
      "tier": 4,
      "energy": 150,
      "fee": 0,
      "outputs": [
        {
          "item": "jinfeng_bag",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "wuseshi",
          "qty": 10
        },
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 6
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1432",
      "kind": "craft",
      "skillId": "fengren",
      "name": "隔音帐",
      "level": 10,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "geyin_zhang",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_10173",
          "qty": 4
        },
        {
          "item": "m_m_5_30852",
          "qty": 2
        },
        {
          "item": "bairanxian",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1289",
      "kind": "craft",
      "skillId": "fengren",
      "name": "七彩线",
      "level": 9,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "qicaixian",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1286",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀染布",
      "level": 6,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "shuran_bu",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30847",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1285",
      "kind": "craft",
      "skillId": "fengren",
      "name": "百花布",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "baihua_bu",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30846",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1288",
      "kind": "craft",
      "skillId": "fengren",
      "name": "银丝缎",
      "level": 8,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "yinsi_duan",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30828",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1287",
      "kind": "craft",
      "skillId": "fengren",
      "name": "五色石",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "wuseshi",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30848",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1478",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112589",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1479",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112588",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1222",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世上衣·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30855",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "上衣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1446",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（身法）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89433",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89447",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1448",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（力道）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89435",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89449",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1236",
      "kind": "craft",
      "skillId": "fengren",
      "name": "寻踪觅宝·护腕",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31253",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30848",
          "qty": 1
        },
        {
          "item": "yinsi_duan",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "刺绣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1493",
      "kind": "craft",
      "skillId": "fengren",
      "name": "同袍营幡",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "tongpao_fan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 6
        },
        {
          "item": "shoupijiao",
          "qty": 4
        },
        {
          "item": "m_m_5_30844",
          "qty": 10
        },
        {
          "item": "m_m_5_89165",
          "qty": 6
        },
        {
          "item": "m_m_5_89166",
          "qty": 2
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1498",
      "kind": "craft",
      "skillId": "fengren",
      "name": "璧·苍生",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89568",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1482",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112569",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112792",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112793_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112794_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114862_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114863_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114864",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1481",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112568",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112789",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112790_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112791_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114859_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114860_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114861",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1230",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世鞋子·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31239",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "鞋 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1487",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112556",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1488",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112557",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1226",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世护腕·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31235",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30852",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "护手 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1495",
      "kind": "craft",
      "skillId": "fengren",
      "name": "驾驾伪装",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90210",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1494",
      "kind": "craft",
      "skillId": "fengren",
      "name": "哼唧伪装",
      "level": 35,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90205",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_13",
      "kind": "craft",
      "skillId": "fengren",
      "name": "灯笼",
      "level": 1,
      "tier": 1,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_614",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 5
        },
        {
          "item": "m_m_5_10173",
          "qty": 5
        },
        {
          "item": "m_m_5_32002",
          "qty": 10
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_183",
      "kind": "craft",
      "skillId": "fengren",
      "name": "山水刺绣手绢",
      "level": 11,
      "tier": 2,
      "energy": 27,
      "fee": 0,
      "outputs": [
        {
          "item": "shanshui_juan",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "wuseshi",
          "qty": 2
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_143",
      "kind": "craft",
      "skillId": "fengren",
      "name": "刺绣手绢",
      "level": 10,
      "tier": 2,
      "energy": 21,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3819",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "qicaixian",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_9",
      "kind": "craft",
      "skillId": "fengren",
      "name": "小香包",
      "level": 1,
      "tier": 1,
      "energy": 6,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3779",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 5
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1437",
      "kind": "craft",
      "skillId": "fengren",
      "name": "彩缕花绫包",
      "level": 30,
      "tier": 3,
      "energy": 150,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_36148",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 6
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_19",
      "kind": "craft",
      "skillId": "fengren",
      "name": "棉布包",
      "level": 2,
      "tier": 1,
      "energy": 15,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_19",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32000",
          "qty": 5
        },
        {
          "item": "m_m_5_32003",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1474",
      "kind": "craft",
      "skillId": "fengren",
      "name": "河洛纹·鞋（跑速）",
      "level": 46,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89475",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "wuseshi",
          "qty": 5
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1473",
      "kind": "craft",
      "skillId": "fengren",
      "name": "河洛纹·衣（御劲）",
      "level": 44,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89474",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "yinsi_duan",
          "qty": 5
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_146",
      "kind": "craft",
      "skillId": "fengren",
      "name": "丹青染布画",
      "level": 10,
      "tier": 2,
      "energy": 21,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3820",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89165",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_cooking_417",
      "kind": "craft",
      "skillId": "pengren",
      "name": "百炼水煮鱼",
      "level": 20,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "shuizhuyu",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "m_m_5_32014",
          "qty": 1
        },
        {
          "item": "m_m_5_31978",
          "qty": 20
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 20级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_418",
      "kind": "craft",
      "skillId": "pengren",
      "name": "路菜",
      "level": 1,
      "tier": 3,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "lucai",
          "qty": 11.5,
          "qtyMin": 10,
          "qtyMax": 13
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 2
        },
        {
          "item": "m_m_5_1831",
          "qty": 5
        },
        {
          "item": "m_m_5_31973",
          "qty": 20
        },
        {
          "item": "m_m_5_30849",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        }
      ],
      "note": "烹饪 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_409",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·老火骨汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71293",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_408",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·三鲜汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71292",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31968",
          "qty": 5
        },
        {
          "item": "m_m_5_31967",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_397",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鲜肉包子",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71281",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3485",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_393",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·水煮肉片",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71277",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_431",
      "kind": "craft",
      "skillId": "pengren",
      "name": "云中珍馐宴（通用）",
      "level": 18,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89315",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89969",
          "qty": 7
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 18级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_419",
      "kind": "craft",
      "skillId": "pengren",
      "name": "巴渝珍馐宴（通用）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89303",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89309",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_363",
      "kind": "craft",
      "skillId": "pengren",
      "name": "馅料",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89969",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30844",
          "qty": 5
        },
        {
          "item": "m_m_5_30875",
          "qty": 5
        },
        {
          "item": "m_m_5_30829",
          "qty": 20
        }
      ],
      "note": "烹饪 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_362",
      "kind": "craft",
      "skillId": "pengren",
      "name": "酱料",
      "level": 3,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89970",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30843",
          "qty": 5
        },
        {
          "item": "m_m_5_30874",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_361",
      "kind": "craft",
      "skillId": "pengren",
      "name": "卤料",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89971",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_30873",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 4级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_121",
      "kind": "craft",
      "skillId": "pengren",
      "name": "饺子馅",
      "level": 2,
      "tier": 1,
      "energy": 7,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_5270",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 1
        },
        {
          "item": "m_m_5_31970",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 2级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_120",
      "kind": "craft",
      "skillId": "pengren",
      "name": "饺子皮",
      "level": 1,
      "tier": 1,
      "energy": 7,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_5269",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31973",
          "qty": 1
        },
        {
          "item": "m_m_5_31977",
          "qty": 1
        }
      ],
      "note": "烹饪 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_329",
      "kind": "craft",
      "skillId": "pengren",
      "name": "转神餐",
      "level": 9,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31013",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_31976",
          "qty": 15
        },
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "gancao",
          "qty": 3
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_328",
      "kind": "craft",
      "skillId": "pengren",
      "name": "佛跳墙",
      "level": 9,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31012",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_451",
      "kind": "craft",
      "skillId": "pengren",
      "name": "安营炊鼎",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90034",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89971",
          "qty": 4
        },
        {
          "item": "m_m_5_30845",
          "qty": 4
        },
        {
          "item": "m_m_5_30843",
          "qty": 10
        },
        {
          "item": "m_m_5_30873",
          "qty": 8
        },
        {
          "item": "m_m_5_89172",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 4
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_420",
      "kind": "craft",
      "skillId": "pengren",
      "name": "巴山夜雨宴（外攻）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89304",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89310",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30856",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_302",
      "kind": "craft",
      "skillId": "pengren",
      "name": "炼狱水煮鱼",
      "level": 5,
      "tier": 4,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_24212",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_89970",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_452",
      "kind": "craft",
      "skillId": "pengren",
      "name": "膘然心动",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_26057",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_89172",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_30843",
          "qty": 3
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_358",
      "kind": "craft",
      "skillId": "pengren",
      "name": "如意饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_26231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_26232",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 2
        },
        {
          "item": "m_m_5_5270",
          "qty": 2
        },
        {
          "item": "m_m_5_31976",
          "qty": 2
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_441",
      "kind": "craft",
      "skillId": "pengren",
      "name": "云州刀削面",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89352",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89358",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_439",
      "kind": "craft",
      "skillId": "pengren",
      "name": "山城毛血旺",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89350",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89356",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30875",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_385",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·红烧排骨",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71269",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31970",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_437",
      "kind": "craft",
      "skillId": "pengren",
      "name": "云芝竹沥羹",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89346",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89347",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 3
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_444",
      "kind": "craft",
      "skillId": "pengren",
      "name": "开锅豆腐",
      "level": 36,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89348",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31984",
          "qty": 18
        }
      ],
      "note": "烹饪 · 36级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_401",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂锦鱼球粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71285",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_353",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "截元丹",
      "level": 8,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "jieyuan_dan",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 8级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_401",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "竹沥凝心饮",
      "level": 18,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89324",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 18级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_366",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品万灵丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71241",
          "qty": 3.5,
          "qtyMin": 3,
          "qtyMax": 4
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_365",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品万灵丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71240",
          "qty": 3.5,
          "qtyMin": 3,
          "qtyMax": 4
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_391",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品大力丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71266",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_400",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "云州固阵丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89333",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89339",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89974",
          "qty": 5
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_392",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品静心丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71267",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_410",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "回神丹",
      "level": 45,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90029",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 2
        },
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 6
        },
        {
          "item": "m_m_5_30844",
          "qty": 6
        },
        {
          "item": "yaoyin",
          "qty": 1
        }
      ],
      "note": "制药 · 45级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_352",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "金针·影",
      "level": 7,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31100",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 7级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_362",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药丸",
      "level": 3,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89973",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30848",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_363",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药膏",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89974",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30849",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 4级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_361",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药引",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "yaoyin",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30847",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 2级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_393",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "竹沥清心露",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89322",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89323",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "shaoyao",
          "qty": 3
        },
        {
          "item": "m_m_5_89973",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_412",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "踏波露",
      "level": 48,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90206",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_89168",
          "qty": 1
        },
        {
          "item": "m_m_5_30842",
          "qty": 4
        }
      ],
      "note": "制药 · 48级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_354",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "飞鱼丸",
      "level": 1,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31102",
          "qty": 7.5,
          "qtyMin": 5,
          "qtyMax": 10
        }
      ],
      "materials": [
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "lushui",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_411",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "定魂丹砂",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90035",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "yaoyin",
          "qty": 4
        },
        {
          "item": "m_m_5_30842",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 4
        },
        {
          "item": "m_m_5_89167",
          "qty": 10
        },
        {
          "item": "m_m_5_89168",
          "qty": 10
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_395",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "巴山凝神丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89328",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89334",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_399",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "河洛生息丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89332",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89338",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89973",
          "qty": 5
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_403",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "巴山凝神散",
      "level": 25,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89340",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 25级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_394",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "五气归元丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89325",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89326",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_383",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品健体丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71258",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31999",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_402",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "五气培元丸",
      "level": 22,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89327",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 12
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 22级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1282",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·巨灵磨石（仇恨）",
      "level": 50,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "juling_chou",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 1
        },
        {
          "item": "m_m_5_89966",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1281",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·絮泊磨石（疗伤）",
      "level": 48,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89377",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 1
        },
        {
          "item": "m_m_5_89968",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1280",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·坠宵磨石（攻击）",
      "level": 46,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89376",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_89965",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1279",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·瀑沙磨石（武伤）",
      "level": 44,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89375",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 1
        },
        {
          "item": "m_m_5_89963",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1278",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·巨灵熔锭（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89370",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89374",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89966",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1245",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "风语·巨灵磨石（仇恨）",
      "level": 30,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71192",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30846",
          "qty": 1
        },
        {
          "item": "m_m_5_89169",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1241",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "风语·兵·甲（仇恨）",
      "level": 30,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71188",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30846",
          "qty": 5
        },
        {
          "item": "m_m_5_89169",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1324",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112584",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1330",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112566",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1336",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112578",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1007",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "龙血磨石",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31139",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 7
        },
        {
          "item": "fengwangjiang",
          "qty": 7
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89964",
          "qty": 20
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_458",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "素银钥匙",
      "level": 8,
      "tier": 2,
      "energy": 10,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_10027",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89961",
          "qty": 1
        },
        {
          "item": "m_m_5_10029",
          "qty": 1
        },
        {
          "item": "m_m_5_31992",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1157",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "镔铁锭",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89966",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_30676",
          "qty": 5
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1153",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "密银锭",
      "level": 8,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89962",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30678",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1152",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "熟铁锭",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89961",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1155",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青铜锭",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89964",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30674",
          "qty": 5
        },
        {
          "item": "m_m_5_30675",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1156",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "锡锭",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89965",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30675",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1154",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "黄铜锭",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89963",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30674",
          "qty": 5
        },
        {
          "item": "m_m_5_30676",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1159",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铅锭",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89968",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30676",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1158",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "生铁锭",
      "level": 6,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89967",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1275",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·瀑沙熔锭（武伤）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89367",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89371",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89963",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_268",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青铜钥匙",
      "level": 1,
      "tier": 2,
      "energy": 4,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6246",
          "qty": 4.5,
          "qtyMin": 4,
          "qtyMax": 5
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30674",
          "qty": 1
        },
        {
          "item": "m_m_5_6249",
          "qty": 1
        },
        {
          "item": "m_m_5_31992",
          "qty": 1
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 4~5",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1332",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112575",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1333",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112573",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1076",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世下装·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31209",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30855",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "裤子 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1329",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112564",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1327",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112561",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1078",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世腰带·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31211",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "腰带 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1169",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "寄青荷",
      "level": 16,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_25762",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30841",
          "qty": 10
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_35708",
          "qty": 5
        },
        {
          "item": "m_m_5_30675",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_164",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "银龙笼套",
      "level": 15,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_17541",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_103",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铁制鞍具",
      "level": 7,
      "tier": 2,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_17538",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 1
        },
        {
          "item": "m_m_5_89968",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31994",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1323",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112582",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112786",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112787_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112788_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114856_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114857_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114858",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1322",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112583",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1077",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世头饰·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31210",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30852",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "帽子 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1337",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "定营铁桩",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90032",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89961",
          "qty": 8
        },
        {
          "item": "m_m_5_30850",
          "qty": 4
        },
        {
          "item": "m_m_5_89169",
          "qty": 5
        },
        {
          "item": "m_m_5_89170",
          "qty": 3
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1343",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "珠·苍生",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89567",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_120",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄武腰刀",
      "level": 9,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_632",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_146",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青龙腰刀",
      "level": 9,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_634",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_89963",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_163",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "麒麟腰刀",
      "level": 3,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_636",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89964",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1340",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "同门饕餮鼎",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90353",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_89166",
          "qty": 8
        },
        {
          "item": "m_m_5_89169",
          "qty": 8
        },
        {
          "item": "m_m_5_89963",
          "qty": 4
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1339",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "飞高高",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90257",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 4
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30850",
          "qty": 2
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_5",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铜偶",
      "level": 7,
      "tier": 1,
      "energy": 6,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_2578",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89963",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 2
        },
        {
          "item": "m_m_5_31994",
          "qty": 5
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_263",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "鞭炮",
      "level": 9,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6072",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30678",
          "qty": 2
        },
        {
          "item": "m_m_5_32004",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_262",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "龙凤呈祥",
      "level": 7,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6068",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "tiekuang",
          "qty": 2
        },
        {
          "item": "m_m_5_32003",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_259",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "元宝灯",
      "level": 1,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6066",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30674",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_58",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "木板",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "muban",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 5
        },
        {
          "item": "m_m_5_35703",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_203",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "器物令",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "qiwuling",
          "qty": 3,
          "qtyMin": 3,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "tiekuang",
          "qty": 15
        },
        {
          "item": "shanhu",
          "qty": 15
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_62",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "鱼胶",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35716",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_35708",
          "qty": 5
        },
        {
          "item": "m_m_5_35702",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_61",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "篾条",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35715",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "zhuzi",
          "qty": 5
        },
        {
          "item": "m_m_5_35567",
          "qty": 5
        },
        {
          "item": "m_m_5_35704",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_60",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "雕花",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35714",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 5
        },
        {
          "item": "m_m_5_35701",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_59",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "卯榫",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35713",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "zhuzi",
          "qty": 5
        },
        {
          "item": "m_m_5_35705",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_301",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "清漆药柜",
      "level": 20,
      "tier": 3,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1778",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35713",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 20
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_232",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "简素椅",
      "level": 16,
      "tier": 4,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_948",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35716",
          "qty": 5
        },
        {
          "item": "muban",
          "qty": 5
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_425",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "归营旌",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89260",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_90032",
          "qty": 1
        },
        {
          "item": "tongpao_fan",
          "qty": 1
        },
        {
          "item": "m_m_5_90034",
          "qty": 1
        },
        {
          "item": "m_m_5_90035",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        }
      ],
      "note": "梓匠 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_302",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "锻炉",
      "level": 20,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1779",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 20
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_305",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "残烛柜架",
      "level": 30,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1880",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35714",
          "qty": 20
        },
        {
          "item": "m_m_5_30848",
          "qty": 5
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_319",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "矩形回纹格",
      "level": 27,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_2034",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_35714",
          "qty": 10
        },
        {
          "item": "m_m_5_35713",
          "qty": 10
        },
        {
          "item": "m_m_5_30855",
          "qty": 2
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_63",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "葵草席",
      "level": 6,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_93",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35715",
          "qty": 1
        },
        {
          "item": "m_m_5_35567",
          "qty": 1
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_312",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "禅心悬旗",
      "level": 30,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1882",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_35713",
          "qty": 15
        },
        {
          "item": "m_m_5_10172",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_322",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "铜雕踩球对狮·右",
      "level": 29,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_2037",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 20
        },
        {
          "item": "m_m_5_35713",
          "qty": 20
        },
        {
          "item": "m_m_5_30674",
          "qty": 20
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_134",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "素髹桑木灯檠",
      "level": 6,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_164",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35715",
          "qty": 1
        },
        {
          "item": "muban",
          "qty": 1
        },
        {
          "item": "m_m_5_35704",
          "qty": 5
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_281",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "地下室·8米木质标准包",
      "level": 20,
      "tier": 4,
      "energy": 350,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_52337",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35713",
          "qty": 6
        },
        {
          "item": "m_m_5_35715",
          "qty": 6
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_204",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "竹篾篱·套件",
      "level": 18,
      "tier": 4,
      "energy": 800,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_40232",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35716",
          "qty": 20
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 20
        },
        {
          "item": "m_m_5_35715",
          "qty": 20
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_54",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "兖石地墁·套件",
      "level": 11,
      "tier": 4,
      "energy": 800,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35772",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 20
        },
        {
          "item": "zhuzi",
          "qty": 20
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_35701",
          "qty": 20
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_426",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "飞毛腿伪装",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90211",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_423",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "拼布自选包",
      "level": 1,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_87917",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_10173",
          "qty": 2
        },
        {
          "item": "m_m_5_35715",
          "qty": 3
        },
        {
          "item": "zhuzi",
          "qty": 10
        },
        {
          "item": "m_m_5_45721",
          "qty": 5
        }
      ],
      "note": "JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_424",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "拼布72色全包",
      "level": 1,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_87881",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 15
        },
        {
          "item": "fengwangjiang",
          "qty": 15
        },
        {
          "item": "m_m_5_10173",
          "qty": 20
        },
        {
          "item": "zhuzi",
          "qty": 20
        }
      ],
      "note": "JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "r_g_sn_zisu",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·紫苏",
      "level": 45,
      "tier": 4,
      "energy": 45,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30842",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_huanghuacai",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·黄花菜",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30844",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_yuxingcao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·鱼腥草",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30843",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_chongcao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·虫草",
      "level": 50,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30836",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_gancao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·甘草",
      "level": 10,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "gancao",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_shaoyao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·芍药",
      "level": 15,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "shaoyao",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_shanhu",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·珊瑚",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "shanhu",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_huishi",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·辉石",
      "level": 50,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_tiekuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铁矿",
      "level": 20,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "tiekuang",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_tongkuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铜矿",
      "level": 20,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30674",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_xikuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·锡矿",
      "level": 30,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30675",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_qianxinkuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铅锌矿",
      "level": 35,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30676",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_jinsha",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·金沙",
      "level": 40,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "g_5_30681",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_qingshi",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·青石",
      "level": 25,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "g_5_30680",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_heishanyang",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·黑山羊",
      "level": 50,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30874",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30875",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30873",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_shanye",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·山野野兽",
      "level": 30,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30824",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30825",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "zasui",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_hexian",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·河鲜",
      "level": 20,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30827",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "zasui",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_shennong_baimaigen",
      "name": "神农·百脉根",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_baimaigen",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_zihuamuxu",
      "name": "神农·紫花苜蓿",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_zihuamuxu",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_tianxiangcao",
      "name": "神农·甜象草",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_tianxiangcao",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_huangzhucao",
      "name": "神农·皇竹草",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_huangzhucao",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "m_cooking_442",
      "kind": "craft",
      "skillId": "pengren",
      "name": "酥油烧饼",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89353",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89359",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30842",
          "qty": 15
        },
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_89172",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_443",
      "kind": "craft",
      "skillId": "pengren",
      "name": "菹菜拌腱肉",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89354",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89360",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_30843",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_421",
      "kind": "craft",
      "skillId": "pengren",
      "name": "嘉陵月夜宴（内攻）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89305",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89311",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_422",
      "kind": "craft",
      "skillId": "pengren",
      "name": "椒香暖玉宴（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89306",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89312",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "fengwangjiang",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_423",
      "kind": "craft",
      "skillId": "pengren",
      "name": "红汤沸鼎宴（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89307",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89313",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30875",
          "qty": 20
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_424",
      "kind": "craft",
      "skillId": "pengren",
      "name": "朝天门宴（防御）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89308",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89314",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30856",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_438",
      "kind": "craft",
      "skillId": "pengren",
      "name": "渝州小面",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89349",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89355",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_440",
      "kind": "craft",
      "skillId": "pengren",
      "name": "藤椒鱼片",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89351",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89357",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_tailoring_1447",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（元气）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89434",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89448",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1449",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（根骨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89436",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89450",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1450",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89437",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89451",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "wuseshi",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1451",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（破防）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89438",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89452",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1452",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（会心）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89439",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89453",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1453",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·腕（无双）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89440",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89454",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1454",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·鞋（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89441",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89455",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1455",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·鞋（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89442",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89456",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1456",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·鞋（急速）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89443",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89457",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1457",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·衣（体质）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89444",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89458",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1458",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·衣（化劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89445",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89459",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1459",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀锦绣·衣（御劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89446",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89460",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1475",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112586",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1476",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112587",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1477",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112585",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1483",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112567",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112789",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112790_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112791_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114859_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114860_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114861",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1484",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112571",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1485",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112570",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112792",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112793_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112794_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114862_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114863_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114864",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1489",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112555",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1490",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112559",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1491",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112558",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_medicine_396",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "渝州摧锋丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89329",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89335",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89973",
          "qty": 5
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_397",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "函谷疾咏丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89330",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89336",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89974",
          "qty": 5
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_398",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "中原破阵丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89331",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89337",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1276",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·坠宵熔锭（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89368",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89372",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1277",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·絮泊熔锭（疗伤）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89369",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89373",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "m_m_5_89968",
          "qty": 5
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1283",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·兵（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89379",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89397",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1284",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·兵（疗伤）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89380",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89398",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89961",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1285",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·兵（武伤）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89381",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89399",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1286",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·兵（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89382",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89400",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 4
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1287",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（身法）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89383",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89401",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89961",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1288",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（元气）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89384",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89402",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1289",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（力道）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89385",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89403",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1290",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（根骨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89386",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89404",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1291",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89387",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89405",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1292",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（破防）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89388",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89406",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1293",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（会心）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89389",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89407",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1294",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·裤（无双）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89390",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89408",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1295",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·头（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89391",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89409",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1296",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·头（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89392",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89410",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1297",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·头（急速）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89393",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89411",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1298",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·腰（体质）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89394",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89412",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1299",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·腰（御劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89395",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89413",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89964",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1300",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "峡金铸·腰（化劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89396",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89414",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 4
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1318",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "云冈石·兵（仇恨）",
      "level": 50,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89432",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1319",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112580",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112783",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112784_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112785_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114853_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114854_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114855",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1320",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112581",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112786",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112787_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112788_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114856_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114857_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114858",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1321",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112579",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112783",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112784_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112785_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114853_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114854_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114855",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1325",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112562",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1326",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112563",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1328",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112565",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1331",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112574",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1334",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112577",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1335",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112576",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_127",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "邢窑白瓷罗合",
      "level": 12,
      "tier": 3,
      "energy": 126,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_157",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "wuseshi",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 10
        },
        {
          "item": "m_m_5_35702",
          "qty": 20
        }
      ],
      "note": "梓匠 · 12级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_356",
      "kind": "craft",
      "skillId": "pengren",
      "name": "咸鱼",
      "level": 13,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_20971",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 13级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_furniture_198",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "积木·木质标准弧料包",
      "level": 17,
      "tier": 4,
      "energy": 400,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_38122",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35713",
          "qty": 6
        },
        {
          "item": "m_m_5_35716",
          "qty": 6
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "梓匠 · 17级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_261",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "匾额·布坊",
      "level": 19,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_1281",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35714",
          "qty": 1
        }
      ],
      "note": "梓匠 · 19级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_306",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "槿花茵·一",
      "level": 21,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_1894",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 3
        },
        {
          "item": "m_m_5_30852",
          "qty": 1
        },
        {
          "item": "m_x_5_35026",
          "qty": 20
        }
      ],
      "note": "梓匠 · 21级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_337",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "暮春落花·一",
      "level": 23,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2229",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30841",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_x_5_35025",
          "qty": 20
        }
      ],
      "note": "梓匠 · 23级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_433",
      "kind": "craft",
      "skillId": "pengren",
      "name": "胡笳月夜宴（内攻）",
      "level": 24,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89317",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89970",
          "qty": 7
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_30843",
          "qty": 5
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 24级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_furniture_313",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "鹰鳐纸鸢",
      "level": 26,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2028",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 4
        },
        {
          "item": "m_m_5_35715",
          "qty": 10
        },
        {
          "item": "m_m_5_35716",
          "qty": 5
        },
        {
          "item": "m_m_5_10173",
          "qty": 10
        },
        {
          "item": "m_m_5_35704",
          "qty": 10
        }
      ],
      "note": "梓匠 · 26级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_347",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "须弥座方柱",
      "level": 28,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2241",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 10
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_35713",
          "qty": 20
        },
        {
          "item": "m_m_5_35701",
          "qty": 20
        }
      ],
      "note": "梓匠 · 28级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_435",
      "kind": "craft",
      "skillId": "pengren",
      "name": "黄云牧火宴（仇恨）",
      "level": 32,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89319",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 32级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_436",
      "kind": "craft",
      "skillId": "pengren",
      "name": "云中关宴（防御）",
      "level": 34,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89320",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 34级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1312",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "云冈石·腰（体质）",
      "level": 38,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89426",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1313",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "云冈石·腰（御劲）",
      "level": 40,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89427",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89964",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1314",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "云冈石·腰（化劲）",
      "level": 42,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89428",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_357",
      "kind": "craft",
      "skillId": "pengren",
      "name": "辣酱肉片",
      "level": 15,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_11521",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 4
        },
        {
          "item": "m_m_5_31985",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_359",
      "kind": "craft",
      "skillId": "pengren",
      "name": "戏凤饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_5232",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_5231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 1
        },
        {
          "item": "m_m_5_5270",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_360",
      "kind": "craft",
      "skillId": "pengren",
      "name": "盘龙饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_5230",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_5229",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 1
        },
        {
          "item": "m_m_5_5270",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_371",
      "kind": "craft",
      "skillId": "pengren",
      "name": "百味宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31050",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2304",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_x_5_31983",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_372",
      "kind": "craft",
      "skillId": "pengren",
      "name": "山河宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31051",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1830",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_373",
      "kind": "craft",
      "skillId": "pengren",
      "name": "汉宫宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31052",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1831",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 10
        },
        {
          "item": "m_m_5_31967",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_374",
      "kind": "craft",
      "skillId": "pengren",
      "name": "南山宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31053",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1832",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_375",
      "kind": "craft",
      "skillId": "pengren",
      "name": "东海宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31054",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        },
        {
          "item": "m_x_5_31979",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_376",
      "kind": "craft",
      "skillId": "pengren",
      "name": "任侠宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31055",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2299",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1830",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_x_5_31981",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_377",
      "kind": "craft",
      "skillId": "pengren",
      "name": "兄弟宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31056",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2300",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1831",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31985",
          "qty": 5
        },
        {
          "item": "m_x_5_31971",
          "qty": 5
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_378",
      "kind": "craft",
      "skillId": "pengren",
      "name": "贵妃宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31057",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32007",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30825",
          "qty": 10
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_x_5_31983",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_379",
      "kind": "craft",
      "skillId": "pengren",
      "name": "欢庆宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31058",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32008",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30826",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_380",
      "kind": "craft",
      "skillId": "pengren",
      "name": "三头宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31059",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2305",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32009",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 5
        },
        {
          "item": "m_m_5_31967",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_381",
      "kind": "craft",
      "skillId": "pengren",
      "name": "洗尘宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31060",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32010",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "zasui",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_382",
      "kind": "craft",
      "skillId": "pengren",
      "name": "迎客宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31061",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32011",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30823",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 5
        },
        {
          "item": "m_x_5_31979",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_383",
      "kind": "craft",
      "skillId": "pengren",
      "name": "结缘宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31062",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32012",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 5
        },
        {
          "item": "m_x_5_31981",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_384",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·酸菜鱼",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71268",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_386",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·白肉血肠",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71270",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2302",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30825",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_387",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·红烧扣肉",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71271",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30824",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_388",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·太后饼",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71272",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30823",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_30829",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_389",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·灌汤包",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71273",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30823",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_390",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·骨肉相连",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71274",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_391",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·炸酱面",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71275",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "zasui",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_392",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼香肉丝",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71276",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_394",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·毛血旺",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71278",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31978",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_395",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·栗子烧肉",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71279",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3505",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_x_5_31980",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_396",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·煎饼果子",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71280",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_398",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·白汁芦筋",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71282",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3236",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_x_5_31975",
          "qty": 5
        },
        {
          "item": "m_m_5_31970",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_399",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂碎面",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71283",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2292",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_400",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·皮蛋瘦肉粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71284",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30824",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        },
        {
          "item": "m_m_5_30829",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_402",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼片砂锅粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71286",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_403",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·三鲜粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71287",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "zasui",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_404",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·咸骨粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71288",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_x_5_31982",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_405",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·贡丸汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71289",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_x_5_31983",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_406",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂碎汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71290",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_407",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼头豆腐汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71291",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31977",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_410",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·水晶芙蓉宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71294",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_x_5_31983",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_411",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·玉笛谁家听落梅",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71295",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30824",
          "qty": 20
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "m_m_5_31984",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_412",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·二十四桥明月夜",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71296",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30825",
          "qty": 20
        },
        {
          "item": "m_m_5_30824",
          "qty": 20
        },
        {
          "item": "m_m_5_31967",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_413",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鸳鸯烩珍宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71297",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30826",
          "qty": 20
        },
        {
          "item": "m_m_5_30825",
          "qty": 20
        },
        {
          "item": "m_m_5_31968",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_414",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·蜀味烘焙宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71298",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_30826",
          "qty": 20
        },
        {
          "item": "m_x_5_31979",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_415",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鸿门宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71299",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2303",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_x_5_31981",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_416",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·团圆宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71300",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_x_5_31971",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_432",
      "kind": "craft",
      "skillId": "pengren",
      "name": "雁门猎风宴（外攻）",
      "level": 21,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89316",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30874",
          "qty": 10
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_31978",
          "qty": 20
        }
      ],
      "note": "烹饪 · 21级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_434",
      "kind": "craft",
      "skillId": "pengren",
      "name": "塞外暖羊宴（治疗）",
      "level": 27,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89318",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30874",
          "qty": 10
        },
        {
          "item": "m_m_5_30844",
          "qty": 5
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 27级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_445",
      "kind": "craft",
      "skillId": "pengren",
      "name": "渝州酸辣粉",
      "level": 38,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89361",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30843",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 18
        }
      ],
      "note": "烹饪 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_446",
      "kind": "craft",
      "skillId": "pengren",
      "name": "灵宝羊肉汤",
      "level": 40,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89362",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_31973",
          "qty": 15
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30874",
          "qty": 1
        }
      ],
      "note": "烹饪 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_447",
      "kind": "craft",
      "skillId": "pengren",
      "name": "蒸河鱼",
      "level": 42,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89363",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_31974",
          "qty": 15
        },
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 3
        }
      ],
      "note": "烹饪 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_448",
      "kind": "craft",
      "skillId": "pengren",
      "name": "羊肉烩面",
      "level": 44,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89364",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 18
        }
      ],
      "note": "烹饪 · 44级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_449",
      "kind": "craft",
      "skillId": "pengren",
      "name": "酥油烙馍",
      "level": 46,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89365",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89172",
          "qty": 2
        },
        {
          "item": "m_m_5_31973",
          "qty": 15
        },
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 1
        }
      ],
      "note": "烹饪 · 46级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_450",
      "kind": "craft",
      "skillId": "pengren",
      "name": "曲香蒸肉",
      "level": 48,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89366",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_31974",
          "qty": 15
        },
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30824",
          "qty": 1
        }
      ],
      "note": "烹饪 · 48级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_364",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "鉴影散",
      "level": 6,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_40538",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_40562",
          "qty": 1
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        }
      ],
      "note": "制药 · 6级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_367",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品玉璃散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71242",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31997",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_368",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品破秽散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71243",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31998",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_369",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品凝神散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71244",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31999",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_370",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品活气散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71245",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_371",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品亢龙散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71246",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_372",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品展凤散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71247",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_373",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品益气散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71248",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31996",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_374",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品长恨散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71249",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31997",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_375",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品玉璃散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71250",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_376",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品破秽散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71251",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_377",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品凝神散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71252",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_378",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品活气散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71253",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_379",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品亢龙散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71254",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_380",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品展凤散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71255",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_404",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "渝州摧锋散",
      "level": 42,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89341",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_405",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "函谷疾咏散",
      "level": 32,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89342",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89974",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 32级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_406",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "中原破阵散",
      "level": 38,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89343",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_407",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "河洛生息散",
      "level": 40,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89344",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_408",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "云州固阵散",
      "level": 28,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89345",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 28级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_409",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "引元丹",
      "level": 35,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89724",
          "qty": 4,
          "qtyMin": 3,
          "qtyMax": 5
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_89168",
          "qty": 4
        },
        {
          "item": "m_m_5_30842",
          "qty": 6
        },
        {
          "item": "m_m_5_30843",
          "qty": 6
        },
        {
          "item": "yaoyin",
          "qty": 2
        }
      ],
      "note": "制药 · 35级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_381",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品益气散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71256",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_382",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品长恨散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71257",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_384",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品轻身丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71259",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_385",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品聚魂丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71260",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_386",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品大力丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71261",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_387",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品静心丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71262",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31996",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_388",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品健体丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71263",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_389",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品轻身丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71264",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_390",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品聚魂丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71265",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_351",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "金针·烟",
      "level": 6,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31099",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 6级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_355",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "佳·纳元丹",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31103",
          "qty": 7,
          "qtyMin": 6,
          "qtyMax": 8
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89974",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_356",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "逍遥散",
      "level": 9,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31104",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_357",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风身丸",
      "level": 10,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31105",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 10级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_358",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "忘情水",
      "level": 11,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31106",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 11级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_359",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "化功散",
      "level": 13,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31107",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 13级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_360",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "健胃散",
      "level": 15,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31108",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    }
  ],
  "servers": [
    {
      "id": "s_mengjiangnan",
      "name": "梦江南",
      "region": "电信一区"
    },
    {
      "id": "s_pozhenzi",
      "name": "破阵子",
      "region": "双线一区"
    },
    {
      "id": "s_dielianhua",
      "name": "蝶恋花",
      "region": "双线一区"
    },
    {
      "id": "s_jiandan",
      "name": "剑胆琴心",
      "region": "双线一区"
    },
    {
      "id": "s_youyuelun",
      "name": "幽月轮",
      "region": "双线一区"
    },
    {
      "id": "s_longzheng",
      "name": "龙争虎斗",
      "region": "双线二区"
    },
    {
      "id": "s_changancheng",
      "name": "长安城",
      "region": "双线二区"
    },
    {
      "id": "s_douzhuang",
      "name": "斗转星移",
      "region": "电信一区"
    },
    {
      "id": "s_qiankun",
      "name": "乾坤一掷",
      "region": "电信一区"
    },
    {
      "id": "s_weiwo",
      "name": "唯我独尊",
      "region": "电信一区"
    },
    {
      "id": "s_juedai",
      "name": "绝代天骄",
      "region": "电信五区"
    },
    {
      "id": "s_tianeping",
      "name": "天鹅坪",
      "region": "电信五区"
    },
    {
      "id": "s_feilong",
      "name": "飞龙在天",
      "region": "双线二区"
    },
    {
      "id": "s_jiutian",
      "name": "九天",
      "region": "电信新区"
    },
    {
      "id": "s_meijianxue",
      "name": "眉间雪",
      "region": "电信五区"
    },
    {
      "id": "s_shanhai",
      "name": "山海相逢",
      "region": "电信五区"
    },
    {
      "id": "s_aoxue",
      "name": "傲血戰意",
      "region": "双线三区"
    }
  ],
  "serverPrices": {
    "s_mengjiangnan": {
      "dimai": 47500,
      "fengwangjiang": 181.77,
      "shoupijiao": 66.1,
      "qicaixian": 106.49,
      "bairanxian": 4.22,
      "fengyu_yi": 1188.5,
      "m_m_5_30852": 24.37,
      "m_m_5_30853": 130.73,
      "m_m_5_30828": 6,
      "m_m_5_32000": 0.66,
      "guajian_bei": 52.98,
      "baihua_bu": 64.9,
      "guajian_yao": 79.98,
      "shuran_bu": 78.21,
      "m_m_5_32001": 0.66,
      "shuran_bag": 18.1,
      "m_m_5_10173": 32.99,
      "jinfeng_bag": 6999.61,
      "wuseshi": 86.36,
      "m_m_5_30856": 21.29,
      "m_m_5_30855": 165.11,
      "geyin_zhang": 116.6,
      "m_m_5_89298": 26.55,
      "m_m_5_30679": 16.78,
      "m_m_5_32004": 3.64,
      "m_m_5_30847": 11.5,
      "m_m_5_30846": 2,
      "yinsi_duan": 109.75,
      "m_m_5_32003": 3.61,
      "m_m_5_30848": 18.78,
      "m_m_5_32002": 0.64,
      "m_m_5_30850": 119.2,
      "m_m_5_30845": 135.49,
      "m_m_5_89433": 3522.53,
      "m_m_5_89435": 3224.33,
      "m_m_5_31253": 530.22,
      "tongpao_fan": 2989.03,
      "m_m_5_30844": 0.31,
      "m_m_5_35718": 16.09,
      "m_m_5_35719": 34.99,
      "m_m_5_30873": 16,
      "m_m_5_90205": 22.66,
      "m_m_8_614": 388,
      "shanshui_juan": 77.18,
      "m_m_5_3819": 98,
      "m_m_5_3779": 9.97,
      "m_m_8_36148": 877.67,
      "m_m_8_19": 0.07,
      "m_m_5_89474": 1521.93,
      "m_m_5_30827": 1.92,
      "m_m_5_89970": 111.09,
      "m_m_5_32014": 124.83,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.6,
      "lucai": 17.2,
      "m_m_5_1831": 13.96,
      "m_m_5_31973": 0.61,
      "m_m_5_30849": 6.07,
      "m_m_5_71293": 62,
      "m_m_5_30826": 1.43,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.65,
      "m_m_5_31968": 3.31,
      "m_m_5_71292": 45.74,
      "m_m_5_30824": 1.21,
      "m_m_5_31967": 0.66,
      "m_m_5_71281": 22.4,
      "m_m_5_30823": 1.42,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 80.23,
      "m_m_5_89315": 1230.48,
      "m_m_5_89969": 99.6,
      "m_m_5_31976": 0.78,
      "m_m_5_89303": 2486.69,
      "m_m_5_89971": 139.4,
      "lushui": 15.27,
      "m_m_5_30875": 0.49,
      "m_m_5_30829": 3.65,
      "m_m_5_30843": 0.33,
      "m_m_5_30874": 30.49,
      "m_m_5_30842": 0.44,
      "m_m_5_5270": 4.98,
      "m_m_5_31970": 0.72,
      "m_m_5_31977": 0.69,
      "m_m_5_31013": 134.95,
      "gancao": 3.55,
      "m_m_5_31012": 236.98,
      "m_m_5_90034": 2900,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 2391.89,
      "m_m_5_26057": 1450,
      "m_m_5_26231": 2.77,
      "m_m_5_89352": 340.11,
      "m_m_5_89350": 317.88,
      "m_m_5_71269": 81.81,
      "m_m_5_89346": 398.65,
      "m_m_5_89167": 10.78,
      "m_m_5_89348": 117.47,
      "m_m_5_71285": 94.35,
      "jieyuan_dan": 37.99,
      "m_m_5_30836": 1.01,
      "m_m_5_30832": 1.18,
      "m_m_5_30833": 2.6,
      "m_m_5_89324": 53.03,
      "m_m_5_30831": 1,
      "m_m_5_89973": 89.2,
      "m_m_5_31996": 0.66,
      "m_m_5_71241": 99.99,
      "m_m_5_71240": 60.68,
      "m_m_5_31995": 0.72,
      "m_m_5_71266": 56.56,
      "m_m_5_30838": 1.04,
      "shanhu": 3,
      "m_m_5_6646": 3.65,
      "m_m_5_30835": 3.05,
      "m_m_5_89974": 48.42,
      "m_m_5_6648": 2.07,
      "m_m_5_71267": 37.81,
      "m_m_5_90029": 411,
      "m_m_5_89168": 22.29,
      "yaoyin": 117.86,
      "m_m_5_31100": 48.33,
      "m_m_5_89322": 550.68,
      "shaoyao": 2.43,
      "m_m_5_90206": 222.72,
      "m_m_5_31102": 0.04,
      "m_m_5_30834": 2.64,
      "m_m_5_31998": 3.67,
      "m_m_5_90035": 2790.53,
      "m_m_5_89328": 419.43,
      "m_m_5_89332": 603.18,
      "m_m_5_89340": 60.58,
      "m_m_5_89325": 440.1,
      "m_m_5_71258": 48.33,
      "m_m_5_31999": 3.61,
      "m_m_5_89327": 65.99,
      "juling_chou": 354,
      "m_m_5_89966": 78.03,
      "m_m_5_31991": 3.25,
      "m_m_5_89377": 350,
      "m_m_5_89968": 126,
      "m_m_5_31993": 3.81,
      "m_m_5_89376": 180.04,
      "m_m_5_89965": 89.66,
      "m_m_5_31992": 3.71,
      "m_m_5_89375": 300.65,
      "m_m_5_89963": 68,
      "m_m_5_89370": 1350,
      "m_m_5_71192": 77.79,
      "m_m_5_89169": 10.62,
      "m_m_5_71188": 688.71,
      "m_m_5_31994": 3.66,
      "m_m_5_89962": 74.88,
      "m_m_5_31139": 4990,
      "m_m_5_89964": 70.21,
      "m_m_5_10027": 59,
      "m_m_5_89961": 58,
      "tiekuang": 3.37,
      "m_m_5_30676": 3,
      "m_m_5_30678": 1.95,
      "m_m_5_30674": 3.27,
      "m_m_5_30675": 17.45,
      "m_m_5_89967": 80.24,
      "m_m_5_89367": 808.8,
      "m_m_5_6246": 0.06,
      "m_m_5_6249": 1.29,
      "m_m_5_32787": 99.86,
      "m_m_5_30841": 4.33,
      "m_m_5_10172": 31.7,
      "m_m_5_35708": 11.17,
      "m_m_7_112582": 71000,
      "m_m_5_90032": 7835.92,
      "m_m_8_632": 228.09,
      "m_m_8_634": 230.21,
      "m_m_8_636": 73.1,
      "m_m_5_2578": 10,
      "muban": 26.99,
      "muliao": 3.2,
      "m_m_5_35707": 11.97,
      "m_m_5_35703": 3.59,
      "qiwuling": 26.44,
      "m_m_5_35716": 16.93,
      "m_m_5_35702": 3.57,
      "m_m_5_35715": 21.19,
      "zhuzi": 3.55,
      "m_m_5_35567": 2.44,
      "m_m_5_35704": 3.59,
      "m_m_5_35714": 19,
      "m_m_5_35701": 3.59,
      "m_m_5_35713": 24.45,
      "m_m_5_35705": 3.59,
      "m_m_10_1778": 1222.57,
      "m_m_10_948": 300.8,
      "m_m_5_89260": 31000.72,
      "m_m_10_1779": 766.34,
      "m_m_10_1880": 1554.97,
      "m_m_10_2034": 1400,
      "m_m_10_93": 19.3,
      "m_m_10_1882": 3908.13,
      "m_m_5_35717": 3,
      "m_m_10_2037": 1442.81,
      "m_m_5_52337": 988.46,
      "m_m_5_40232": 2589,
      "m_m_5_35772": 911.79,
      "m_m_5_87917": 248,
      "m_m_5_87881": 9999.45,
      "zasui": 0.29,
      "g_5_30681": 2.83,
      "g_5_30680": 0.69,
      "m_x_5_89353": 470.88,
      "m_x_5_89359": 980.23,
      "m_x_5_89305": 2493,
      "m_x_5_89308": 2800,
      "m_x_5_89349": 400.95,
      "m_x_5_89355": 1387.47,
      "m_x_5_89351": 367.9,
      "m_x_5_89357": 1985.83,
      "m_x_5_89434": 3296.09,
      "m_x_5_89448": 23999.72,
      "m_x_5_89436": 3500.5,
      "m_x_5_89450": 17988.99,
      "m_x_5_89438": 4559.67,
      "m_x_5_89452": 18486,
      "m_x_5_89439": 2948.97,
      "m_x_5_89453": 16999.16,
      "m_x_5_89440": 3247.1,
      "m_x_5_89441": 3700.99,
      "m_x_5_89455": 17500.79,
      "m_x_5_89443": 4398.67,
      "m_x_5_89444": 4077.38,
      "m_x_5_89445": 3698.08,
      "m_x_5_89459": 18286.83,
      "m_x_5_89446": 3277.45,
      "m_x_5_89329": 469.72,
      "m_x_5_89335": 798.98,
      "m_x_5_89330": 468.24,
      "m_x_5_89336": 1740.11,
      "m_x_5_89331": 452.19,
      "m_x_5_89337": 1068.3,
      "m_x_5_89368": 527.82,
      "m_x_5_89372": 1649.97,
      "m_x_5_89369": 700.01,
      "m_x_5_89373": 1777,
      "m_x_5_90436": 66.5,
      "m_x_5_89379": 2932.99,
      "m_x_5_89397": 19999.65,
      "m_x_5_89380": 3699.03,
      "m_x_5_90437": 37.9,
      "m_x_5_89381": 4000.09,
      "m_x_5_89384": 3098.13,
      "m_x_5_89385": 3994.5,
      "m_x_5_89386": 3322.01,
      "m_x_5_89404": 22542.31,
      "m_x_5_89388": 3422,
      "m_x_5_89389": 3599.9,
      "m_x_5_89407": 18000.31,
      "m_x_5_89390": 3293.27,
      "m_x_5_89391": 2954.99,
      "m_x_5_89409": 19999.66,
      "m_x_5_89393": 3587.22,
      "m_x_5_89411": 18886,
      "m_x_5_89394": 3885.05,
      "m_x_5_89412": 18500.54,
      "m_x_5_89395": 2900.95,
      "m_x_5_89396": 3022,
      "m_x_5_20971": 1.4,
      "m_x_5_38122": 1051,
      "m_x_10_1281": 499.99,
      "m_x_10_1894": 50.62,
      "m_x_10_2229": 299.16,
      "m_x_5_89317": 600,
      "m_x_10_2028": 1600.91,
      "m_x_10_2241": 3399.83,
      "m_x_5_89320": 450.61,
      "m_x_5_89426": 999.55,
      "m_x_5_89427": 3000,
      "m_x_5_89428": 1248.18,
      "m_x_5_89310": 11998.97,
      "m_x_5_89347": 999,
      "m_x_5_89356": 850,
      "m_x_5_89358": 945.13,
      "m_x_5_89447": 19999,
      "m_x_5_89323": 900.17,
      "m_x_5_89326": 1112.61,
      "m_x_5_89334": 998,
      "m_x_5_89371": 2519.99,
      "m_x_5_26232": 1.59,
      "m_x_5_5232": 5.77,
      "m_x_5_5231": 8.04,
      "m_x_5_5230": 3.74,
      "m_x_5_5229": 2.99,
      "m_x_5_31050": 4,
      "m_x_5_2304": 8233,
      "m_x_5_31051": 450.11,
      "m_x_5_31052": 366.77,
      "m_x_5_31053": 433.94,
      "m_x_5_31054": 730.8,
      "m_x_5_2299": 13444.34,
      "m_x_5_31056": 10000,
      "m_x_5_2300": 7230.21,
      "m_x_5_31057": 158,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 4231.1,
      "m_x_5_31060": 280.39,
      "m_x_5_31061": 222.2,
      "m_x_5_31062": 300.27,
      "m_x_5_71268": 84.67,
      "m_x_5_71270": 106.71,
      "m_x_5_71271": 90.58,
      "m_x_5_71272": 97.21,
      "m_x_5_71273": 100.59,
      "m_x_5_71274": 102.11,
      "m_x_5_71275": 80.06,
      "m_x_5_71276": 44.51,
      "m_x_5_71278": 11,
      "m_x_5_71279": 33,
      "m_x_5_3505": 3100.59,
      "m_x_5_71280": 70,
      "m_x_5_3485": 135.2,
      "m_x_5_71282": 88.19,
      "m_x_5_3236": 1188.99,
      "m_x_5_71283": 55.57,
      "m_x_5_2292": 2999.95,
      "m_x_5_71284": 81.66,
      "m_x_5_71286": 82.32,
      "m_x_5_71287": 80.08,
      "m_x_5_71288": 80.41,
      "m_x_5_71289": 30.88,
      "m_x_5_71290": 35.88,
      "m_x_5_71291": 79.2,
      "m_x_5_71294": 500.18,
      "m_x_5_71295": 428,
      "m_x_5_71296": 488.68,
      "m_x_5_71297": 200.86,
      "m_x_5_71298": 42.26,
      "m_x_5_71299": 330.01,
      "m_x_5_71300": 6.48,
      "m_x_5_89316": 1340,
      "m_x_5_89318": 1333,
      "m_x_5_89361": 44.13,
      "m_x_5_89362": 39.98,
      "m_x_5_89363": 44.96,
      "m_x_5_89364": 100,
      "m_x_5_89365": 75.14,
      "m_x_8_618": 190.87,
      "m_x_8_616": 416,
      "m_x_8_617": 695,
      "m_x_8_615": 699.99,
      "m_x_5_3810": 78.88,
      "m_x_8_25": 19.2,
      "m_x_8_26": 18.07,
      "m_x_5_3782": 2.07,
      "m_x_5_2433": 2.77,
      "m_x_8_621": 400,
      "m_x_8_622": 430,
      "m_x_8_623": 380.07,
      "m_x_8_624": 800.99,
      "m_x_8_625": 299,
      "m_x_8_22": 12.27,
      "m_x_8_23": 5.19,
      "m_x_8_24": 0.28,
      "m_x_8_28": 0.11,
      "m_x_8_626": 340.52,
      "m_x_8_627": 387,
      "m_x_5_2467": 60.55,
      "m_x_8_37": 69.98,
      "m_x_5_5245": 42,
      "m_x_5_5246": 79.21,
      "m_x_5_6077": 1,
      "m_x_8_31": 6,
      "m_x_8_69": 90.72,
      "m_x_8_70": 138.23,
      "m_x_5_22145": 80.09,
      "m_x_5_22917": 108.15,
      "m_x_5_22981": 142.77,
      "m_x_5_31252": 456.04,
      "m_x_5_31254": 157.82,
      "m_x_5_71193": 1136.13,
      "m_x_5_71194": 1916.91,
      "m_x_5_71195": 1600.18,
      "m_x_5_71196": 1150.42,
      "m_x_5_71198": 1397.44,
      "m_x_5_71199": 1200.52,
      "m_x_5_71200": 1752.18,
      "m_x_5_71201": 1249.16,
      "m_x_5_71202": 1120.25,
      "m_x_5_71203": 2089.44,
      "m_x_5_71204": 1279.43,
      "m_x_5_71205": 1194.53,
      "m_x_5_71206": 1900.97,
      "m_x_5_71207": 1500.23,
      "m_x_5_71211": 1700.86,
      "m_x_5_71212": 2000.91,
      "m_x_5_71214": 1170.98,
      "m_x_5_71215": 1900.62,
      "m_x_5_71218": 354.58,
      "m_x_5_71219": 358,
      "m_x_5_71220": 413.96,
      "m_x_5_71221": 298.7,
      "m_x_5_71222": 320.12,
      "m_x_5_71223": 350.01,
      "m_x_5_71224": 266.66,
      "m_x_5_71225": 298.52,
      "m_x_5_71226": 265.83,
      "m_x_5_71227": 298.89,
      "m_x_5_71228": 255,
      "m_x_5_71229": 300.73,
      "m_x_5_71230": 320.28,
      "m_x_5_71231": 238.82,
      "m_x_5_71235": 362,
      "m_x_5_71237": 294,
      "m_x_5_71238": 432.95,
      "m_x_5_71239": 349.24,
      "m_x_5_89461": 990.76,
      "m_x_5_89462": 1410.53,
      "m_x_5_89463": 1500,
      "m_x_5_89464": 870.38,
      "m_x_5_89465": 1000.5,
      "m_x_5_89466": 794.75,
      "m_x_5_89467": 1186.99,
      "m_x_5_89469": 1118.99,
      "m_x_5_89470": 1180.73,
      "m_x_5_89471": 1435.66,
      "m_x_5_89472": 1198.99,
      "m_x_5_89473": 1345.98,
      "m_x_5_90289": 388.88,
      "m_x_5_31099": 7,
      "m_x_5_31103": 11.48,
      "m_x_5_31104": 20.5,
      "m_x_5_31105": 83.01,
      "m_x_5_31106": 69.94,
      "m_x_5_31107": 29.49,
      "m_x_5_31108": 151,
      "m_x_5_40538": 44.74,
      "m_x_5_71242": 80.41,
      "m_x_5_71243": 82.58,
      "m_x_5_71244": 150,
      "m_x_5_71245": 54.99,
      "m_x_5_71246": 108.84,
      "m_x_5_71247": 98.47,
      "m_x_5_71248": 80.18,
      "m_x_5_71250": 30,
      "m_x_5_71251": 34,
      "m_x_5_71252": 31.24,
      "m_x_5_71253": 99,
      "m_x_5_71254": 30.46,
      "m_x_5_71255": 69.67,
      "m_x_5_71256": 70.9,
      "m_x_5_71257": 56.04,
      "m_x_5_71259": 80.08,
      "m_x_5_71260": 94.62,
      "m_x_5_71261": 80.57,
      "m_x_5_71262": 91.92,
      "m_x_5_71263": 99,
      "m_x_5_71264": 44.44,
      "m_x_5_71265": 30.32,
      "m_x_5_89341": 66.3,
      "m_x_5_89342": 42.32,
      "m_x_5_89343": 80.09,
      "m_x_5_89344": 90.25,
      "m_x_5_89345": 75.72,
      "m_x_5_89724": 195.72,
      "m_x_5_2589": 5.18,
      "m_x_5_2631": 30,
      "m_x_8_629": 280,
      "m_x_8_630": 300.36,
      "m_x_8_631": 200.1,
      "m_x_5_2189": 7.85,
      "m_x_5_2603": 9.99,
      "m_x_8_633": 291.85,
      "m_x_8_635": 263.02,
      "m_x_8_17542": 1688.83,
      "m_x_8_17543": 2222.98,
      "m_x_8_17545": 1332.07,
      "m_x_5_5044": 2.6,
      "m_x_8_17546": 1879,
      "m_x_8_17547": 1879,
      "m_x_5_6024": 1,
      "m_x_5_6076": 0.1,
      "m_x_5_6070": 0.07,
      "m_x_5_6073": 0.2,
      "m_x_5_6247": 0.9,
      "m_x_5_6248": 0.65,
      "m_x_5_10028": 67.8,
      "m_x_5_31140": 520.94,
      "m_x_5_40539": 72.65,
      "m_x_5_71129": 130.2,
      "m_x_5_71130": 140,
      "m_x_5_71131": 157.05,
      "m_x_5_71132": 500,
      "m_x_5_71133": 1097.05,
      "m_x_5_71134": 2095.79,
      "m_x_5_71135": 1689,
      "m_x_5_71136": 1148,
      "m_x_5_71138": 1400.61,
      "m_x_5_71139": 1486.99,
      "m_x_5_71140": 1932.01,
      "m_x_5_71141": 2004.55,
      "m_x_5_71142": 1645,
      "m_x_5_71143": 1876.25,
      "m_x_5_71144": 1744.51,
      "m_x_5_71145": 1099.11,
      "m_x_5_71146": 2099.35,
      "m_x_5_71147": 1780.01,
      "m_x_5_71148": 1200.78,
      "m_x_5_71149": 2200,
      "m_x_5_71150": 1583.91,
      "m_x_5_71151": 1450.83,
      "m_x_5_71152": 2099.13,
      "m_x_5_71153": 1599.64,
      "m_x_5_71155": 1990,
      "m_x_5_71156": 1968.09,
      "m_x_5_71159": 1599.65,
      "m_x_5_71160": 1151.48,
      "m_x_5_71161": 299.93,
      "m_x_5_71162": 300.81,
      "m_x_5_71163": 392,
      "m_x_5_71164": 383.91,
      "m_x_5_71165": 398.63,
      "m_x_5_71166": 293,
      "m_x_5_71167": 300.8,
      "m_x_5_71168": 299.92,
      "m_x_5_71169": 255.54,
      "m_x_5_71170": 300,
      "m_x_5_71171": 300.28,
      "m_x_5_71172": 345.55,
      "m_x_5_71173": 295.89,
      "m_x_5_71174": 301.8,
      "m_x_5_71175": 299,
      "m_x_5_71176": 446.83,
      "m_x_5_71180": 333.49,
      "m_x_5_71182": 352.06,
      "m_x_5_71184": 270.09,
      "m_x_5_71185": 310.01,
      "m_x_5_71186": 299.68,
      "m_x_5_71187": 314.86,
      "m_x_5_71189": 80.42,
      "m_x_5_71190": 99,
      "m_x_5_71191": 200,
      "m_x_5_54537": 48.61,
      "m_x_5_89415": 769,
      "m_x_5_89416": 759.39,
      "m_x_5_89417": 745.69,
      "m_x_5_89418": 639.4,
      "m_x_5_89419": 1100.54,
      "m_x_5_89420": 985.85,
      "m_x_5_89421": 695.09,
      "m_x_5_89422": 798.51,
      "m_x_5_89423": 777.4,
      "m_x_5_89424": 965.97,
      "m_x_5_89425": 1200.22,
      "m_x_5_89429": 1439.76,
      "m_x_5_89430": 1587.86,
      "m_x_5_89431": 1233.15,
      "m_x_5_90213": 7.11,
      "m_x_10_171": 3720.02,
      "m_x_10_172": 3900,
      "m_x_5_35004": 3.09,
      "m_x_5_35005": 2,
      "m_x_5_35006": 6.66,
      "m_x_5_35007": 1.88,
      "m_x_10_151": 3499.96,
      "m_x_10_154": 5676.62,
      "m_x_10_156": 796,
      "m_x_10_158": 2200.83,
      "m_x_10_159": 1777.77,
      "m_x_10_163": 29.74,
      "m_x_10_168": 600.73,
      "m_x_10_169": 1648.83,
      "m_x_10_170": 55.35,
      "m_x_10_94": 95.83,
      "m_x_10_95": 108,
      "m_x_10_97": 89.66,
      "m_x_10_99": 125,
      "m_x_10_100": 94.99,
      "m_x_10_101": 90.83,
      "m_x_10_104": 287.57,
      "m_x_10_105": 138.99,
      "m_x_10_106": 70.86,
      "m_x_10_107": 179,
      "m_x_10_108": 365,
      "m_x_10_109": 84.11,
      "m_x_10_110": 69.64,
      "m_x_5_35771": 539.28,
      "m_x_5_35773": 150,
      "m_x_5_35775": 450,
      "m_x_10_132": 2500,
      "m_x_10_133": 143.72,
      "m_x_10_135": 3520.22,
      "m_x_10_139": 500,
      "m_x_10_140": 3333.11,
      "m_x_10_142": 780,
      "m_x_10_146": 1760,
      "m_x_10_148": 100.46,
      "m_x_10_111": 87,
      "m_x_10_113": 18,
      "m_x_10_114": 399.99,
      "m_x_10_116": 1799.11,
      "m_x_10_120": 142.23,
      "m_x_10_122": 220,
      "m_x_10_124": 3300.62,
      "m_x_10_125": 3338,
      "m_x_10_127": 3627.77,
      "m_x_10_427": 1663.4,
      "m_x_10_433": 3550.66,
      "m_x_10_436": 3976.62,
      "m_x_10_437": 4943.31,
      "m_x_10_438": 1850.11,
      "m_x_10_444": 2377.22,
      "m_x_10_450": 3575.31,
      "m_x_10_469": 5320.08,
      "m_x_10_492": 3590.03,
      "m_x_10_493": 1990.31,
      "m_x_10_504": 1800.02,
      "m_x_5_38127": 788.6,
      "m_x_5_38373": 3848,
      "m_x_5_38374": 1500.46,
      "m_x_5_38927": 5.31,
      "m_x_10_671": 565.27,
      "m_x_10_675": 447.95,
      "m_x_10_676": 833.18,
      "m_x_10_681": 388.92,
      "m_x_10_683": 838.02,
      "m_x_10_684": 1363,
      "m_x_10_957": 680.05,
      "m_x_10_1083": 699,
      "m_x_10_1086": 3388,
      "m_x_10_1087": 3388,
      "m_x_10_1089": 3388.1,
      "m_x_10_1277": 299.99,
      "m_x_10_1278": 299.99,
      "m_x_10_1279": 299.99,
      "m_x_10_1280": 299.99,
      "m_x_10_943": 675.33,
      "m_x_10_944": 377.36,
      "m_x_10_945": 1098.93,
      "m_x_10_946": 555,
      "m_x_10_947": 811.86,
      "m_x_10_949": 822.21,
      "m_x_10_950": 228,
      "m_x_10_951": 399.99,
      "m_x_10_952": 2348.8,
      "m_x_10_953": 1399.21,
      "m_x_10_954": 1125.76,
      "m_x_10_955": 999,
      "m_x_10_956": 699.99,
      "m_x_10_1570": 448.2,
      "m_x_10_1572": 1054.03,
      "m_x_10_1573": 662.92,
      "m_x_10_1574": 310,
      "m_x_10_1575": 340.88,
      "m_x_10_1576": 455.24,
      "m_x_10_1577": 455.99,
      "m_x_10_1578": 300,
      "m_x_10_1587": 300,
      "m_x_10_1772": 3333.33,
      "m_x_10_1773": 2222,
      "m_x_10_1774": 2997.81,
      "m_x_10_1775": 1877.55,
      "m_x_10_1777": 1788.03,
      "m_x_10_1282": 499.99,
      "m_x_10_1283": 499.99,
      "m_x_10_1284": 499.99,
      "m_x_10_1285": 499.99,
      "m_x_10_1286": 499.99,
      "m_x_10_1453": 399.99,
      "m_x_10_1454": 39.23,
      "m_x_10_1455": 29.99,
      "m_x_10_1456": 28.13,
      "m_x_10_1457": 55.89,
      "m_x_10_1458": 26.21,
      "m_x_10_1459": 520.9,
      "m_x_10_1460": 505.83,
      "m_x_10_1461": 555,
      "m_x_10_1462": 555.97,
      "m_x_10_1463": 555.55,
      "m_x_10_1464": 699.99,
      "m_x_10_1465": 666.66,
      "m_x_10_2036": 1440.52,
      "m_x_10_2097": 798,
      "m_x_10_2098": 789.8,
      "m_x_10_2099": 818,
      "m_x_10_2100": 3220.04,
      "m_x_10_2101": 275.68,
      "m_x_10_2102": 334.1,
      "m_x_10_2103": 275.72,
      "m_x_10_2104": 244.03,
      "m_x_10_2105": 299,
      "m_x_10_2106": 239.89,
      "m_x_10_2107": 222.06,
      "m_x_10_2230": 297.98,
      "m_x_10_2231": 267.14,
      "m_x_10_2232": 246,
      "m_x_10_1780": 488.5,
      "m_x_10_1879": 1555.02,
      "m_x_10_1895": 122,
      "m_x_10_1896": 90.28,
      "m_x_10_1897": 75.06,
      "m_x_10_1898": 123.17,
      "m_x_10_1881": 1322.91,
      "m_x_10_2029": 600.26,
      "m_x_10_2030": 3399.08,
      "m_x_10_2031": 699,
      "m_x_10_2032": 400.4,
      "m_x_10_2033": 400.16,
      "m_x_10_2035": 1300.66,
      "m_x_10_2233": 290,
      "m_x_10_2234": 253.12,
      "m_x_10_2235": 247,
      "m_x_10_2236": 255.61,
      "m_x_10_2237": 800,
      "m_x_10_2238": 241,
      "m_x_10_2242": 1195,
      "m_x_10_2243": 3375.12,
      "m_x_10_2244": 1186.72,
      "m_x_5_87875": 320,
      "m_x_5_87874": 600.57,
      "m_x_5_87873": 545,
      "m_x_5_87872": 580.28,
      "m_x_5_87871": 780.06,
      "m_x_5_87870": 520,
      "m_x_5_87869": 580.54,
      "m_x_5_87868": 570.4,
      "m_x_5_87867": 850,
      "m_x_5_87866": 700.83,
      "m_x_5_87865": 429.63,
      "m_x_5_87864": 560,
      "m_x_5_87863": 660.86,
      "m_x_5_87862": 580.2,
      "m_x_5_87861": 579.99,
      "m_x_5_87860": 800.66,
      "m_x_5_87857": 550.45,
      "m_x_5_87855": 580.96,
      "m_x_5_87854": 2280.9,
      "m_x_5_87851": 580.61,
      "m_x_5_87850": 565.23,
      "m_x_5_87849": 570.53,
      "m_x_5_87848": 580.55,
      "m_x_5_87847": 570.15,
      "m_x_5_87846": 980.13,
      "m_x_5_87845": 570.48,
      "m_x_5_87844": 1198,
      "m_x_5_87843": 980.1,
      "m_x_5_87842": 580,
      "m_x_5_87841": 640.18,
      "m_x_5_87840": 800,
      "m_x_5_87839": 943.99,
      "m_x_5_87837": 659.16,
      "m_x_5_87836": 800.58,
      "m_x_5_87835": 980.4,
      "m_x_5_87834": 690.07,
      "m_x_5_87833": 700.33,
      "m_x_5_87832": 650,
      "m_x_5_87831": 650.03,
      "m_x_5_87829": 450,
      "m_x_5_87827": 560.33,
      "m_x_5_87825": 400,
      "m_x_5_87824": 580,
      "m_x_5_87822": 580.9,
      "m_x_5_87821": 520.19,
      "m_x_5_87820": 820.17,
      "m_x_5_87819": 700.64,
      "m_x_5_87818": 560.33,
      "m_x_5_87817": 980.89,
      "m_x_5_87816": 486.1,
      "m_x_5_87815": 580.86,
      "m_x_5_87813": 800,
      "m_x_5_87812": 800.27,
      "m_x_5_87811": 950,
      "m_x_5_87810": 580,
      "m_x_5_87809": 580.04,
      "m_x_5_87808": 800.28,
      "m_x_5_87807": 600.05,
      "m_x_5_87806": 530.12,
      "m_x_5_87805": 560.79,
      "m_x_5_87804": 1011.18,
      "m_x_5_90212": 180.06,
      "m_x_5_31983": 0.48,
      "m_x_5_1830": 12.98,
      "m_x_5_31975": 0.65,
      "m_x_5_1832": 9995,
      "m_x_5_31979": 3.4,
      "m_x_5_31981": 0.39,
      "m_x_5_31971": 0.69,
      "m_x_5_32008": 5,
      "m_x_5_32010": 1.12,
      "m_x_5_32011": 0.64,
      "m_x_5_32012": 5,
      "m_x_5_31980": 0.47,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 1.19,
      "m_x_5_35786": 664,
      "m_x_5_36491": 1,
      "m_x_5_39235": 65.31,
      "m_x_5_47758": 10.88,
      "m_x_5_50736": 270,
      "m_x_5_54059": 5.96,
      "m_x_5_78164": 9.77,
      "m_x_5_81662": 3.7,
      "m_x_5_85795": 398,
      "m_x_5_40562": 36.16,
      "m_x_5_6250": 0.66,
      "m_x_5_6251": 1.39,
      "m_x_5_10030": 12.99,
      "m_x_5_35780": 6.49,
      "m_x_5_2871": 2.99,
      "m_x_5_3573": 0.3,
      "m_x_5_3843": 1.08,
      "m_x_5_3574": 2.01
    },
    "s_pozhenzi": {
      "fengwangjiang": 160.68,
      "shoupijiao": 57.94,
      "qicaixian": 85.05,
      "bairanxian": 3.28,
      "m_m_5_30852": 20.4,
      "m_m_5_30853": 112,
      "m_m_5_30828": 9.18,
      "m_m_5_32000": 0.99,
      "guajian_bei": 53.61,
      "baihua_bu": 67.24,
      "guajian_yao": 68.82,
      "shuran_bu": 87.99,
      "m_m_5_32001": 1.07,
      "shuran_bag": 29.98,
      "m_m_5_10173": 39.58,
      "jinfeng_bag": 5000,
      "wuseshi": 84.76,
      "m_m_5_30856": 18,
      "m_m_5_30855": 150.11,
      "geyin_zhang": 180,
      "m_m_5_89298": 22.25,
      "m_m_5_30679": 15.31,
      "m_m_5_32004": 1.04,
      "m_m_5_30847": 12.69,
      "m_m_5_30846": 1.99,
      "yinsi_duan": 83.99,
      "m_m_5_32003": 2.5,
      "m_m_5_30848": 19,
      "m_m_5_30850": 110.29,
      "m_m_5_30845": 121.37,
      "m_m_5_31397": 2.2,
      "m_m_5_89433": 4494,
      "m_m_5_89435": 3888,
      "m_m_5_31253": 3.33,
      "m_m_5_30844": 0.24,
      "m_m_5_30873": 14.01,
      "m_m_5_90205": 12.8,
      "shanshui_juan": 200.88,
      "m_m_5_3779": 5.4,
      "m_m_8_36148": 998,
      "m_m_8_19": 0.5,
      "m_m_5_89474": 1991.69,
      "m_m_5_30827": 1.09,
      "m_m_5_89970": 135.98,
      "m_m_5_31978": 4.9,
      "m_m_5_31985": 1.37,
      "lucai": 15.76,
      "m_m_5_1831": 30.51,
      "m_m_5_30849": 6,
      "m_m_5_71293": 35.43,
      "m_m_5_30826": 0.28,
      "m_m_5_89171": 12.72,
      "m_m_5_31974": 0.9,
      "m_m_5_31968": 5.23,
      "m_m_5_71292": 80.3,
      "m_m_5_30824": 0.2,
      "m_m_5_30823": 0.4,
      "m_m_5_71277": 34.47,
      "m_m_5_89315": 860,
      "m_m_5_89969": 73.33,
      "m_m_5_31976": 0.94,
      "m_m_5_89971": 108.43,
      "lushui": 14,
      "m_m_5_30875": 0.45,
      "m_m_5_30843": 0.3,
      "m_m_5_30874": 24.24,
      "m_m_5_30842": 0.28,
      "m_m_5_5270": 1.79,
      "m_m_5_31977": 0.5,
      "m_m_5_31013": 126.99,
      "gancao": 4.1,
      "m_m_5_31012": 234,
      "m_m_5_89304": 2643.9,
      "m_m_5_26057": 1212,
      "m_m_5_26231": 0.91,
      "m_m_5_89352": 354.44,
      "m_m_5_89350": 298.35,
      "m_m_5_71269": 80.01,
      "m_m_5_89346": 380.94,
      "m_m_5_89167": 15,
      "m_m_5_89348": 100.89,
      "m_m_5_71285": 80.01,
      "jieyuan_dan": 150.83,
      "m_m_5_30836": 1.22,
      "m_m_5_30832": 2.88,
      "m_m_5_30833": 2.99,
      "m_m_5_89324": 40.37,
      "m_m_5_30831": 1.93,
      "m_m_5_89973": 83.48,
      "m_m_5_31996": 1.26,
      "m_m_5_71241": 35,
      "m_m_5_71240": 96,
      "m_m_5_31995": 1,
      "m_m_5_71266": 37.99,
      "m_m_5_30838": 1.05,
      "shanhu": 5.75,
      "m_m_5_6646": 4.89,
      "m_m_5_30835": 4.6,
      "m_m_5_89974": 88.16,
      "m_m_5_71267": 28.01,
      "m_m_5_90029": 233.15,
      "m_m_5_89168": 18.88,
      "yaoyin": 117.41,
      "m_m_5_31100": 87.75,
      "m_m_5_89322": 438.01,
      "shaoyao": 3.68,
      "m_m_5_30834": 3.72,
      "m_m_5_31998": 1.64,
      "m_m_5_89328": 417.16,
      "m_m_5_89332": 802.08,
      "m_m_5_89340": 85.34,
      "m_m_5_89325": 533.96,
      "m_m_5_71258": 66.86,
      "m_m_5_89327": 65.6,
      "m_m_5_89966": 63.52,
      "m_m_5_10176": 4.89,
      "m_m_5_31991": 0.87,
      "m_m_5_89377": 216.4,
      "m_m_5_89968": 66.1,
      "m_m_5_89376": 137.93,
      "m_m_5_89965": 100,
      "m_m_5_31992": 1.55,
      "m_m_5_89375": 30.65,
      "m_m_5_89963": 89.12,
      "m_m_5_71192": 20.57,
      "m_m_5_31994": 2,
      "m_m_5_89962": 66.8,
      "m_m_5_31139": 4442.49,
      "m_m_5_89964": 58.03,
      "m_m_5_10027": 59.21,
      "m_m_5_89961": 61.98,
      "tiekuang": 3.28,
      "m_m_5_30676": 5.82,
      "m_m_5_30678": 1.47,
      "m_m_5_30674": 3.11,
      "m_m_5_30675": 4.07,
      "m_m_5_89967": 58.8,
      "m_m_5_89367": 500,
      "m_m_5_6246": 0.3,
      "m_m_5_6249": 0.19,
      "m_m_8_25762": 50,
      "m_m_5_30841": 4.15,
      "m_m_5_10172": 35.25,
      "m_m_5_35708": 8.69,
      "m_m_8_632": 1666.66,
      "m_m_8_634": 88.5,
      "m_m_8_636": 30.17,
      "m_m_5_90353": 1997.48,
      "m_m_5_2578": 5.64,
      "muban": 25.2,
      "muliao": 3.81,
      "m_m_5_35707": 7.11,
      "m_m_5_35703": 1,
      "qiwuling": 37.43,
      "m_m_5_35716": 16.68,
      "m_m_5_35702": 1,
      "m_m_5_35715": 23.19,
      "zhuzi": 3.73,
      "m_m_5_35567": 3.11,
      "m_m_5_35714": 31.83,
      "m_m_5_35701": 2.2,
      "m_m_5_35713": 25.66,
      "m_m_5_35705": 1,
      "m_m_10_1778": 1440,
      "m_m_10_2034": 2499.99,
      "m_m_5_35717": 2,
      "m_m_10_2037": 1990.68,
      "m_m_5_52337": 999.19,
      "m_m_5_35772": 1132.84,
      "m_m_5_87917": 290.8,
      "m_m_5_87881": 9988.86,
      "zasui": 0.5,
      "g_5_30681": 0.33,
      "g_5_30680": 0.4,
      "m_x_5_89353": 485.92,
      "m_x_5_89359": 2295.63,
      "m_x_5_89305": 3984.84,
      "m_x_5_89308": 3600.99,
      "m_x_5_89349": 399,
      "m_x_5_89355": 1365.43,
      "m_x_5_89351": 440.42,
      "m_x_5_89357": 1000.85,
      "m_x_5_89436": 3399.79,
      "m_x_5_89438": 3399.16,
      "m_x_5_89452": 15999,
      "m_x_5_89439": 2899,
      "m_x_5_89440": 2888,
      "m_x_5_89454": 19999.88,
      "m_x_5_89441": 2899.36,
      "m_x_5_89443": 3297.98,
      "m_x_5_89444": 3299.2,
      "m_x_5_89458": 28888.88,
      "m_x_5_89445": 3599.24,
      "m_x_5_89459": 29998.64,
      "m_x_5_89329": 481.4,
      "m_x_5_89330": 596.14,
      "m_x_5_89336": 1305.12,
      "m_x_5_89331": 519,
      "m_x_5_89337": 1523.95,
      "m_x_5_89368": 550.07,
      "m_x_5_89372": 1555.86,
      "m_x_5_89369": 970,
      "m_x_5_90436": 53,
      "m_x_5_89379": 2996.6,
      "m_x_5_89380": 4000.77,
      "m_x_5_90437": 48.49,
      "m_x_5_89384": 3630.8,
      "m_x_5_89386": 3700,
      "m_x_5_89388": 3998.61,
      "m_x_5_89390": 3459.98,
      "m_x_5_89391": 3499.91,
      "m_x_5_89409": 19698.92,
      "m_x_5_89392": 4000.49,
      "m_x_5_89393": 4532.29,
      "m_x_5_89394": 4397.26,
      "m_x_5_89395": 2999.27,
      "m_x_5_89396": 3000,
      "m_x_5_89432": 1888.98,
      "m_x_10_2229": 208.39,
      "m_x_5_89317": 380.27,
      "m_x_10_2028": 916.74,
      "m_x_10_2241": 1999.4,
      "m_x_5_89320": 886.05,
      "m_x_5_89426": 1699,
      "m_x_5_89427": 1350,
      "m_x_5_89428": 1120.27,
      "m_x_5_89310": 6400.67,
      "m_x_5_89347": 879.31,
      "m_x_5_89356": 650.64,
      "m_x_5_89358": 950.93,
      "m_x_5_89326": 1150.86,
      "m_x_5_89334": 998.88,
      "m_x_5_5232": 2.54,
      "m_x_5_5231": 3,
      "m_x_5_5230": 2.97,
      "m_x_5_5229": 1.74,
      "m_x_5_31055": 71.5,
      "m_x_5_31056": 10000,
      "m_x_5_2305": 4440.44,
      "m_x_5_71268": 80.5,
      "m_x_5_71270": 98.42,
      "m_x_5_2302": 500.73,
      "m_x_5_71271": 199.49,
      "m_x_5_71272": 80.45,
      "m_x_5_71273": 101.3,
      "m_x_5_71274": 148.06,
      "m_x_5_71275": 80,
      "m_x_5_71276": 49.99,
      "m_x_5_71279": 44.8,
      "m_x_5_71280": 45.75,
      "m_x_5_3485": 85.75,
      "m_x_5_71282": 55.81,
      "m_x_5_71283": 55.37,
      "m_x_5_71284": 135.78,
      "m_x_5_71286": 91.13,
      "m_x_5_71287": 105.7,
      "m_x_5_71288": 87.23,
      "m_x_5_71290": 35.23,
      "m_x_5_71291": 30.63,
      "m_x_5_71294": 420,
      "m_x_5_71295": 338.1,
      "m_x_5_71296": 300.28,
      "m_x_5_71297": 260.56,
      "m_x_5_71298": 44.99,
      "m_x_5_71299": 500.96,
      "m_x_5_71300": 38.88,
      "m_x_5_89316": 1199.99,
      "m_x_5_89318": 1572,
      "m_x_5_89361": 45.16,
      "m_x_5_89362": 75.58,
      "m_x_5_89363": 79.76,
      "m_x_5_89364": 79.66,
      "m_x_5_89365": 186.46,
      "m_x_5_89366": 267,
      "m_x_8_618": 48.85,
      "m_x_8_616": 1500,
      "m_x_8_21": 1,
      "m_x_8_22": 11.85,
      "m_x_5_2467": 10.55,
      "m_x_8_37": 18.66,
      "m_x_8_38": 63.19,
      "m_x_5_5246": 489,
      "m_x_8_31": 5.42,
      "m_x_8_69": 88.99,
      "m_x_8_70": 80,
      "m_x_5_22145": 69.58,
      "m_x_5_22917": 199.99,
      "m_x_5_22981": 199.99,
      "m_x_5_31252": 100,
      "m_x_5_31254": 666.38,
      "m_x_5_71193": 499,
      "m_x_5_71195": 1050,
      "m_x_5_71196": 749.55,
      "m_x_5_71198": 1263.09,
      "m_x_5_71199": 1181.13,
      "m_x_5_71201": 1202.52,
      "m_x_5_71202": 849,
      "m_x_5_71203": 2295.43,
      "m_x_5_71204": 1314.74,
      "m_x_5_71205": 1097,
      "m_x_5_71206": 1730.7,
      "m_x_5_71207": 1396.11,
      "m_x_5_71211": 2560.06,
      "m_x_5_71214": 1148.69,
      "m_x_5_71215": 1500,
      "m_x_5_71217": 999.8,
      "m_x_5_71219": 511.93,
      "m_x_5_71229": 459,
      "m_x_5_71230": 999.99,
      "m_x_5_71231": 880.18,
      "m_x_5_71237": 666.88,
      "m_x_5_71238": 666.78,
      "m_x_5_71239": 760.19,
      "m_x_5_89461": 879.73,
      "m_x_5_89462": 1140.9,
      "m_x_5_89463": 1219.98,
      "m_x_5_89464": 669.99,
      "m_x_5_89465": 944.4,
      "m_x_5_89466": 580,
      "m_x_5_89467": 994.99,
      "m_x_5_89468": 1023.2,
      "m_x_5_89469": 799,
      "m_x_5_89470": 894.97,
      "m_x_5_89471": 1384.3,
      "m_x_5_89472": 2997.63,
      "m_x_5_89473": 1295.5,
      "m_x_5_90289": 501,
      "m_x_5_31103": 11.93,
      "m_x_5_31104": 88.76,
      "m_x_5_31105": 95.62,
      "m_x_5_31106": 90.47,
      "m_x_5_31107": 173,
      "m_x_5_31108": 99.86,
      "m_x_5_40538": 88.95,
      "m_x_5_71242": 89.11,
      "m_x_5_71243": 102.42,
      "m_x_5_71244": 94.53,
      "m_x_5_71245": 67.17,
      "m_x_5_71246": 103.62,
      "m_x_5_71247": 80.24,
      "m_x_5_71248": 85.15,
      "m_x_5_71249": 83.57,
      "m_x_5_71250": 38,
      "m_x_5_71251": 51.35,
      "m_x_5_71252": 60.32,
      "m_x_5_71253": 68.47,
      "m_x_5_71254": 22.92,
      "m_x_5_71255": 46.61,
      "m_x_5_71256": 80.6,
      "m_x_5_71259": 107.86,
      "m_x_5_71260": 129.65,
      "m_x_5_71261": 80.31,
      "m_x_5_71262": 120,
      "m_x_5_71265": 30.79,
      "m_x_5_89341": 68.98,
      "m_x_5_89342": 70.9,
      "m_x_5_89343": 84.1,
      "m_x_5_89344": 98.96,
      "m_x_5_89345": 55,
      "m_x_5_89724": 220.4,
      "m_x_5_2631": 99.33,
      "m_x_5_2189": 8.63,
      "m_x_5_2603": 10.64,
      "m_x_8_633": 322.23,
      "m_x_5_5044": 14.38,
      "m_x_5_6024": 0.01,
      "m_x_5_6073": 1.01,
      "m_x_5_6247": 1.21,
      "m_x_5_6248": 1.12,
      "m_x_5_10028": 63.23,
      "m_x_5_31142": 674.77,
      "m_x_5_31143": 684.52,
      "m_x_5_40539": 298.74,
      "m_x_5_71129": 120.89,
      "m_x_5_71130": 103.2,
      "m_x_5_71131": 130.9,
      "m_x_5_71132": 189,
      "m_x_5_71133": 1205.7,
      "m_x_5_71134": 1984.41,
      "m_x_5_71135": 1772.66,
      "m_x_5_71136": 1076.87,
      "m_x_5_71138": 3883.99,
      "m_x_5_71139": 1898.1,
      "m_x_5_71140": 2299.91,
      "m_x_5_71141": 1746.94,
      "m_x_5_71144": 1794.66,
      "m_x_5_71145": 999.89,
      "m_x_5_71146": 1897.17,
      "m_x_5_71147": 1981.29,
      "m_x_5_71148": 1112.07,
      "m_x_5_71150": 1390.32,
      "m_x_5_71151": 1232.73,
      "m_x_5_71152": 2157.53,
      "m_x_5_71153": 1500.11,
      "m_x_5_71159": 1683.56,
      "m_x_5_71160": 1192.88,
      "m_x_5_71163": 877.81,
      "m_x_5_71164": 997.15,
      "m_x_5_71166": 999.95,
      "m_x_5_71167": 704,
      "m_x_5_71169": 658.82,
      "m_x_5_71173": 500.9,
      "m_x_5_71174": 591,
      "m_x_5_71176": 699.87,
      "m_x_5_71182": 999.94,
      "m_x_5_71184": 611.39,
      "m_x_5_71186": 999.93,
      "m_x_5_71189": 13.22,
      "m_x_5_71190": 31.66,
      "m_x_5_71191": 28.82,
      "m_x_5_54537": 99.43,
      "m_x_5_89415": 720,
      "m_x_5_89416": 599.36,
      "m_x_5_89417": 899,
      "m_x_5_89418": 881.06,
      "m_x_5_89419": 1450.84,
      "m_x_5_89420": 648.48,
      "m_x_5_89422": 750.98,
      "m_x_5_89423": 737,
      "m_x_5_89424": 800.8,
      "m_x_5_89425": 1099.16,
      "m_x_5_89429": 1393.42,
      "m_x_5_89431": 1888.98,
      "m_x_5_90213": 30.36,
      "m_x_5_35004": 5.88,
      "m_x_5_35005": 3.18,
      "m_x_5_35006": 5.88,
      "m_x_5_35007": 5.88,
      "m_x_10_156": 1299,
      "m_x_5_35771": 545.97,
      "m_x_5_35773": 999.67,
      "m_x_5_35775": 210.59,
      "m_x_10_133": 364.81,
      "m_x_10_122": 788.66,
      "m_x_10_124": 628.88,
      "m_x_5_38127": 869.95,
      "m_x_5_38373": 2219.79,
      "m_x_5_38927": 5.62,
      "m_x_10_671": 887.49,
      "m_x_10_684": 1999.88,
      "m_x_10_1082": 888,
      "m_x_10_1084": 888,
      "m_x_10_688": 1099.99,
      "m_x_10_949": 800.99,
      "m_x_10_954": 678.88,
      "m_x_10_1575": 599.99,
      "m_x_10_1774": 1499.99,
      "m_x_10_1454": 40.83,
      "m_x_10_1455": 39.17,
      "m_x_10_1456": 49.89,
      "m_x_10_1457": 68,
      "m_x_10_1458": 50.26,
      "m_x_10_2036": 1996.05,
      "m_x_10_2097": 2000.05,
      "m_x_10_2098": 2000.65,
      "m_x_10_2099": 1600.02,
      "m_x_10_2100": 882.8,
      "m_x_10_2101": 400,
      "m_x_10_2102": 400.7,
      "m_x_10_2103": 425.26,
      "m_x_10_2104": 425.21,
      "m_x_10_2105": 455.01,
      "m_x_10_2106": 415.69,
      "m_x_10_2107": 424.85,
      "m_x_10_2230": 374.13,
      "m_x_10_2231": 380.9,
      "m_x_10_2232": 421.73,
      "m_x_10_1897": 350.04,
      "m_x_10_1898": 236.09,
      "m_x_10_2029": 998.3,
      "m_x_10_2030": 1079.71,
      "m_x_10_2031": 1098,
      "m_x_10_2032": 999.99,
      "m_x_10_2033": 999.99,
      "m_x_10_2035": 1621.8,
      "m_x_10_2233": 308,
      "m_x_10_2234": 370,
      "m_x_10_2235": 218.8,
      "m_x_10_2236": 378.67,
      "m_x_10_2237": 308.2,
      "m_x_10_2238": 495.28,
      "m_x_10_2242": 1998.4,
      "m_x_10_2243": 1998.4,
      "m_x_10_2244": 1999.35,
      "m_x_5_87873": 580,
      "m_x_5_87870": 388.88,
      "m_x_5_87869": 480,
      "m_x_5_87862": 480,
      "m_x_5_87857": 248.99,
      "m_x_5_90212": 240.33,
      "m_x_5_1830": 12.44,
      "m_x_5_31971": 0.59,
      "m_x_5_32010": 3.72,
      "m_x_5_31982": 4.46,
      "m_x_5_35786": 4,
      "m_x_5_41556": 1.53,
      "m_x_5_6251": 0.89,
      "m_x_5_35780": 8.9,
      "m_x_5_3574": 7.07
    },
    "s_dielianhua": {
      "dimai": 52923.46,
      "fengwangjiang": 178.6,
      "shoupijiao": 58.16,
      "qicaixian": 97.08,
      "bairanxian": 3.37,
      "fengyu_yi": 1493.04,
      "m_m_5_30852": 26,
      "m_m_5_30853": 128.65,
      "m_m_5_30828": 3.23,
      "m_m_5_89165": 10.64,
      "guajian_bei": 50.1,
      "baihua_bu": 60.24,
      "guajian_yao": 80.98,
      "shuran_bu": 67.81,
      "shuran_bag": 35.86,
      "wuseshi": 102.99,
      "m_m_5_30856": 15.95,
      "m_m_5_30855": 180.78,
      "geyin_zhang": 180.1,
      "m_m_5_89298": 21.04,
      "m_m_5_30679": 25.9,
      "m_m_5_30847": 9,
      "m_m_5_30846": 9.99,
      "yinsi_duan": 91.39,
      "m_m_5_30848": 17.1,
      "m_m_5_30850": 135.53,
      "m_m_5_30845": 130.64,
      "m_m_5_31397": 1.02,
      "m_m_5_30844": 0.24,
      "m_m_5_35718": 18,
      "m_m_5_30873": 13.75,
      "m_m_5_90205": 50.21,
      "shanshui_juan": 130.06,
      "m_m_8_36148": 1905.86,
      "m_m_5_89474": 900,
      "m_m_5_30827": 1.27,
      "m_m_5_89970": 119.98,
      "m_m_5_31985": 0.67,
      "lucai": 18,
      "m_m_5_1831": 14.98,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 7.79,
      "m_m_5_71293": 23.18,
      "m_m_5_30826": 1.75,
      "m_m_5_89171": 10.63,
      "m_m_5_31974": 0.66,
      "m_m_5_71292": 22.79,
      "m_m_5_30824": 0.2,
      "m_m_5_71281": 25.24,
      "m_m_5_30823": 1.24,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 49.99,
      "m_m_5_89315": 760.01,
      "m_m_5_89969": 112.34,
      "m_m_5_31976": 0.64,
      "m_m_5_89303": 2476.19,
      "m_m_5_89971": 119,
      "lushui": 13.22,
      "m_m_5_30875": 0.35,
      "m_m_5_30874": 23.99,
      "m_m_5_30842": 0.3,
      "m_m_5_5270": 0.72,
      "m_m_5_31013": 110,
      "gancao": 2.73,
      "m_m_5_31012": 209.7,
      "m_m_5_89172": 22.29,
      "m_m_5_26057": 2800,
      "m_m_5_89352": 419.42,
      "m_m_5_89350": 419.29,
      "m_m_5_71269": 82.02,
      "m_m_5_89346": 460.64,
      "m_m_5_89167": 10.64,
      "m_m_5_89348": 186.14,
      "m_m_5_71285": 129.87,
      "jieyuan_dan": 190.3,
      "m_m_5_30836": 1.07,
      "m_m_5_30832": 3.11,
      "m_m_5_30833": 7.97,
      "m_m_5_89324": 85.51,
      "m_m_5_30831": 3.99,
      "m_m_5_89973": 93.91,
      "m_m_5_71240": 85.55,
      "m_m_5_71266": 49.2,
      "m_m_5_30838": 0.92,
      "shanhu": 2.9,
      "m_m_5_6646": 2.99,
      "m_m_5_30835": 2.42,
      "m_m_5_89974": 50.3,
      "m_m_5_6648": 3.99,
      "m_m_5_71267": 25,
      "m_m_5_90029": 120,
      "m_m_5_89168": 22.38,
      "yaoyin": 96.32,
      "m_m_5_31100": 90.95,
      "m_m_5_89322": 791.63,
      "shaoyao": 3.55,
      "m_m_5_90206": 188,
      "m_m_5_30834": 2.85,
      "m_m_5_31998": 0.67,
      "m_m_5_89328": 479.41,
      "m_m_5_89332": 748.03,
      "m_m_5_89340": 68.6,
      "m_m_5_89325": 479.74,
      "m_m_5_71258": 44.08,
      "m_m_5_89327": 48.37,
      "m_m_5_89966": 60.6,
      "m_m_5_10176": 3.39,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 294.71,
      "m_m_5_89968": 67.77,
      "m_m_5_31993": 0.68,
      "m_m_5_89376": 252.88,
      "m_m_5_89965": 67.86,
      "m_m_5_31992": 0.68,
      "m_m_5_89963": 90.41,
      "m_m_5_31994": 0.68,
      "m_m_5_89962": 80,
      "m_m_5_31139": 4580.83,
      "m_m_5_89964": 64.08,
      "m_m_5_10027": 57.78,
      "m_m_5_89961": 87,
      "tiekuang": 2.99,
      "m_m_5_30676": 2.96,
      "m_m_5_30678": 2,
      "m_m_5_30674": 2.92,
      "m_m_5_30675": 3.18,
      "m_m_5_89967": 75.3,
      "m_m_5_6246": 0.09,
      "m_m_5_6249": 0.46,
      "m_m_8_25762": 28.79,
      "m_m_5_30841": 3.91,
      "m_m_8_636": 100.05,
      "m_m_5_90353": 1500,
      "muban": 24.5,
      "muliao": 2.5,
      "m_m_5_35703": 0.67,
      "qiwuling": 39.89,
      "m_m_5_35716": 89.22,
      "m_m_5_35702": 0.67,
      "m_m_5_35715": 18.32,
      "zhuzi": 3.41,
      "m_m_5_35567": 2.48,
      "m_m_5_35704": 0.65,
      "m_m_5_35714": 17.24,
      "m_m_5_35713": 26.99,
      "m_m_10_1880": 1150,
      "m_m_10_2034": 999,
      "m_m_10_93": 58.99,
      "m_m_10_1882": 1400,
      "m_m_5_35717": 2.23,
      "m_m_10_2037": 999,
      "m_m_10_164": 299.99,
      "m_m_5_52337": 1536.71,
      "m_m_5_35772": 1653.81,
      "m_m_5_87917": 388.75,
      "zasui": 0.2,
      "g_5_30681": 0.89,
      "g_5_30680": 1.42,
      "m_x_5_89353": 569.72,
      "m_x_5_89359": 1555.8,
      "m_x_5_89305": 2499,
      "m_x_5_89349": 468.54,
      "m_x_5_89351": 489.88,
      "m_x_5_89438": 4165.38,
      "m_x_5_89439": 3999.71,
      "m_x_5_89440": 3151.83,
      "m_x_5_89441": 4069.49,
      "m_x_5_89444": 3999.29,
      "m_x_5_89458": 17598.9,
      "m_x_5_89445": 3511.5,
      "m_x_5_89446": 3333.6,
      "m_x_5_89329": 500.44,
      "m_x_5_89335": 1469.48,
      "m_x_5_89331": 490.14,
      "m_x_5_89337": 3666.18,
      "m_x_5_89368": 589.69,
      "m_x_5_89372": 1288.99,
      "m_x_5_89369": 600,
      "m_x_5_90436": 86.59,
      "m_x_5_89379": 3888.47,
      "m_x_5_89380": 4523.02,
      "m_x_5_90437": 49.58,
      "m_x_5_89383": 3222.55,
      "m_x_5_89384": 3511,
      "m_x_5_89388": 3282.49,
      "m_x_5_89389": 3790,
      "m_x_5_89392": 3323.01,
      "m_x_5_89393": 4100.05,
      "m_x_5_89396": 3529.36,
      "m_x_10_1894": 60,
      "m_x_10_2229": 195,
      "m_x_5_89317": 750.5,
      "m_x_10_2028": 632.96,
      "m_x_10_2241": 1299,
      "m_x_5_89320": 500.88,
      "m_x_5_89426": 1384.31,
      "m_x_5_89427": 1399.22,
      "m_x_5_89428": 1308.15,
      "m_x_5_89347": 1665.9,
      "m_x_5_89356": 1665.66,
      "m_x_5_89358": 1888,
      "m_x_5_89326": 1332.08,
      "m_x_5_89334": 2391.91,
      "m_x_5_26232": 0.99,
      "m_x_5_5232": 2.91,
      "m_x_5_5231": 4,
      "m_x_5_5230": 5,
      "m_x_5_31051": 688.59,
      "m_x_5_31052": 688.59,
      "m_x_5_31053": 688.6,
      "m_x_5_31054": 688.6,
      "m_x_5_31056": 1656.49,
      "m_x_5_2300": 15000.55,
      "m_x_5_31057": 887.84,
      "m_x_5_31058": 1,
      "m_x_5_31060": 1888.71,
      "m_x_5_71268": 125.43,
      "m_x_5_71270": 110.79,
      "m_x_5_2302": 2544.84,
      "m_x_5_71271": 111.55,
      "m_x_5_71272": 102.67,
      "m_x_5_71273": 93.22,
      "m_x_5_71274": 97.78,
      "m_x_5_71279": 40.01,
      "m_x_5_71280": 38.99,
      "m_x_5_3485": 238.72,
      "m_x_5_71282": 18.87,
      "m_x_5_3236": 1487.97,
      "m_x_5_71283": 8.17,
      "m_x_5_71284": 80,
      "m_x_5_71286": 93.87,
      "m_x_5_71287": 188.7,
      "m_x_5_71288": 80.33,
      "m_x_5_71289": 8,
      "m_x_5_71290": 7.61,
      "m_x_5_71291": 20.5,
      "m_x_5_71294": 662.84,
      "m_x_5_71295": 519.36,
      "m_x_5_71296": 520.04,
      "m_x_5_71297": 288,
      "m_x_5_71298": 77.99,
      "m_x_5_71299": 1888,
      "m_x_5_71300": 15,
      "m_x_5_89316": 1660,
      "m_x_5_89318": 1440.41,
      "m_x_5_89361": 45.15,
      "m_x_5_89362": 50.33,
      "m_x_5_89363": 60,
      "m_x_8_616": 300.88,
      "m_x_8_625": 300.88,
      "m_x_8_37": 69.98,
      "m_x_5_5245": 70,
      "m_x_8_31": 15,
      "m_x_8_69": 155.85,
      "m_x_8_70": 158.8,
      "m_x_5_22145": 81.47,
      "m_x_5_22917": 99.99,
      "m_x_5_22981": 100.95,
      "m_x_5_31252": 200.03,
      "m_x_5_31254": 205.16,
      "m_x_5_71193": 1610,
      "m_x_5_71194": 1511,
      "m_x_5_71196": 888,
      "m_x_5_71198": 1356,
      "m_x_5_71199": 1029,
      "m_x_5_71200": 1699,
      "m_x_5_71201": 1457.96,
      "m_x_5_71202": 1208,
      "m_x_5_71205": 888.42,
      "m_x_5_71206": 1800.8,
      "m_x_5_71207": 1821,
      "m_x_5_71215": 1956.02,
      "m_x_5_71217": 859.13,
      "m_x_5_71219": 800.63,
      "m_x_5_71222": 246.13,
      "m_x_5_71223": 216.49,
      "m_x_5_71225": 253.58,
      "m_x_5_71226": 314.94,
      "m_x_5_71229": 271.73,
      "m_x_5_71230": 702.89,
      "m_x_5_71237": 688.67,
      "m_x_5_71239": 498.08,
      "m_x_5_89461": 1000,
      "m_x_5_89462": 1014.14,
      "m_x_5_89463": 937.39,
      "m_x_5_89464": 961.78,
      "m_x_5_89465": 1356.92,
      "m_x_5_89466": 854.72,
      "m_x_5_89467": 1133.49,
      "m_x_5_89468": 984.26,
      "m_x_5_89469": 867.19,
      "m_x_5_89470": 935.1,
      "m_x_5_89471": 1100.81,
      "m_x_5_89472": 993.23,
      "m_x_5_89473": 959.69,
      "m_x_5_90289": 666,
      "m_x_5_31103": 12.06,
      "m_x_5_31104": 59.98,
      "m_x_5_31105": 99.98,
      "m_x_5_31106": 30.96,
      "m_x_5_31107": 148.85,
      "m_x_5_31108": 154.94,
      "m_x_5_40538": 180,
      "m_x_5_71242": 209.77,
      "m_x_5_71243": 123.92,
      "m_x_5_71245": 204.15,
      "m_x_5_71246": 179.02,
      "m_x_5_71247": 90.44,
      "m_x_5_71251": 23,
      "m_x_5_71252": 10.08,
      "m_x_5_71253": 80.68,
      "m_x_5_71254": 24.61,
      "m_x_5_71255": 17.6,
      "m_x_5_71257": 33,
      "m_x_5_71259": 80.9,
      "m_x_5_71260": 216.62,
      "m_x_5_71261": 81.9,
      "m_x_5_71262": 98.38,
      "m_x_5_71263": 50.62,
      "m_x_5_71264": 24.81,
      "m_x_5_71265": 24.38,
      "m_x_5_89341": 57.51,
      "m_x_5_89342": 95.97,
      "m_x_5_89343": 74.69,
      "m_x_5_89344": 90.45,
      "m_x_5_89345": 98.16,
      "m_x_8_630": 150.32,
      "m_x_5_2603": 20,
      "m_x_8_633": 250,
      "m_x_5_6247": 0.39,
      "m_x_5_6248": 0.74,
      "m_x_5_10028": 58,
      "m_x_5_31140": 243,
      "m_x_5_31141": 324,
      "m_x_5_31142": 614.99,
      "m_x_5_31143": 337.92,
      "m_x_5_40539": 299.65,
      "m_x_5_71129": 105.5,
      "m_x_5_71130": 147.59,
      "m_x_5_71131": 109.66,
      "m_x_5_71132": 155.3,
      "m_x_5_71133": 2550.54,
      "m_x_5_71134": 2044.34,
      "m_x_5_71136": 1100.74,
      "m_x_5_71140": 1388.88,
      "m_x_5_71141": 1677.85,
      "m_x_5_71145": 1080.29,
      "m_x_5_71146": 1630.65,
      "m_x_5_71147": 2322.5,
      "m_x_5_71148": 997,
      "m_x_5_71149": 2012.51,
      "m_x_5_71151": 1348.83,
      "m_x_5_71152": 2099.69,
      "m_x_5_71160": 999.07,
      "m_x_5_71164": 271.75,
      "m_x_5_71166": 266.79,
      "m_x_5_71168": 352.75,
      "m_x_5_71169": 266.84,
      "m_x_5_71170": 541.29,
      "m_x_5_71171": 623.2,
      "m_x_5_71173": 401.97,
      "m_x_5_71174": 400.9,
      "m_x_5_71175": 989.22,
      "m_x_5_71176": 930.73,
      "m_x_5_71184": 374.33,
      "m_x_5_71185": 427.58,
      "m_x_5_71186": 991.18,
      "m_x_5_71187": 929.86,
      "m_x_5_71189": 80.16,
      "m_x_5_71190": 88.09,
      "m_x_5_54537": 68.36,
      "m_x_5_89415": 880.31,
      "m_x_5_89416": 940.95,
      "m_x_5_89417": 800.57,
      "m_x_5_89418": 910.18,
      "m_x_5_89419": 1054.6,
      "m_x_5_89420": 799.87,
      "m_x_5_89421": 996.95,
      "m_x_5_89422": 803,
      "m_x_5_89423": 738.15,
      "m_x_5_89424": 1075.1,
      "m_x_5_89425": 1122,
      "m_x_5_89429": 937.31,
      "m_x_5_89430": 1400.37,
      "m_x_5_89431": 1151.01,
      "m_x_5_90213": 10.99,
      "m_x_5_35004": 3,
      "m_x_5_35005": 3.59,
      "m_x_5_35006": 3.49,
      "m_x_5_35007": 3.68,
      "m_x_10_94": 299.99,
      "m_x_10_97": 299.99,
      "m_x_10_98": 299.99,
      "m_x_10_99": 299.99,
      "m_x_10_100": 299.99,
      "m_x_10_101": 19.99,
      "m_x_10_103": 9.88,
      "m_x_10_104": 65,
      "m_x_5_35771": 540.97,
      "m_x_5_35775": 870.08,
      "m_x_10_134": 489,
      "m_x_10_111": 299.99,
      "m_x_10_120": 59.99,
      "m_x_10_122": 499.99,
      "m_x_5_38127": 800,
      "m_x_5_38373": 1996.81,
      "m_x_5_38927": 4.58,
      "m_x_10_681": 202.01,
      "m_x_10_1083": 998.92,
      "m_x_10_1454": 34.37,
      "m_x_10_1455": 39,
      "m_x_10_1458": 39,
      "m_x_10_2036": 999,
      "m_x_10_2097": 363.92,
      "m_x_10_2098": 367.9,
      "m_x_10_2099": 364.08,
      "m_x_10_2100": 364.78,
      "m_x_10_1879": 320,
      "m_x_10_1896": 60,
      "m_x_10_1897": 155,
      "m_x_10_1898": 65.02,
      "m_x_10_1881": 759,
      "m_x_10_2029": 632.95,
      "m_x_10_2030": 632.85,
      "m_x_10_2031": 637.55,
      "m_x_10_2032": 387.9,
      "m_x_10_2033": 387.5,
      "m_x_10_2035": 999,
      "m_x_10_2236": 195,
      "m_x_10_2237": 195,
      "m_x_10_2238": 195,
      "m_x_10_2242": 1399.99,
      "m_x_10_2243": 1299.99,
      "m_x_10_2244": 1349,
      "m_x_5_87875": 400,
      "m_x_5_87874": 400,
      "m_x_5_87823": 200,
      "m_x_5_1830": 20.71,
      "m_x_5_32007": 0.78,
      "m_x_5_32010": 3.99,
      "m_x_5_78164": 10,
      "m_x_5_6250": 0.87,
      "m_x_5_3574": 2.99
    },
    "s_jiandan": {
      "fengwangjiang": 172.86,
      "shoupijiao": 62.25,
      "qicaixian": 83,
      "bairanxian": 3.39,
      "fengyu_yi": 2200.03,
      "m_m_5_30852": 23.63,
      "m_m_5_30853": 128.22,
      "m_m_5_30828": 4.2,
      "m_m_5_32000": 0.62,
      "guajian_bei": 54.79,
      "baihua_bu": 64.99,
      "guajian_yao": 67.45,
      "shuran_bu": 95.4,
      "shuran_bag": 46.91,
      "jinfeng_bag": 5998,
      "wuseshi": 80,
      "m_m_5_30856": 18.65,
      "m_m_5_30855": 153.17,
      "geyin_zhang": 218.2,
      "m_m_5_89298": 20.86,
      "m_m_5_30679": 19.57,
      "m_m_5_32004": 0.68,
      "m_m_5_30847": 29.98,
      "m_m_5_30846": 4,
      "yinsi_duan": 90.1,
      "m_m_5_30848": 18.54,
      "m_m_5_30850": 111.94,
      "m_m_5_30845": 125.67,
      "m_m_5_89435": 3000.01,
      "m_m_5_30844": 0.24,
      "m_m_5_90210": 200,
      "m_m_5_30873": 19.14,
      "m_m_5_90205": 20.28,
      "m_m_8_614": 448.33,
      "m_m_8_36148": 1488.88,
      "m_m_5_3820": 5.66,
      "m_m_5_30827": 1.07,
      "m_m_5_89970": 110,
      "m_m_5_32014": 139.99,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.68,
      "lucai": 15.03,
      "m_m_5_1831": 15,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 6,
      "m_m_5_71293": 45.7,
      "m_m_5_30826": 2.91,
      "m_m_5_89171": 10.63,
      "m_m_5_31974": 0.66,
      "m_m_5_31968": 0.57,
      "m_m_5_71292": 58.26,
      "m_m_5_30824": 1.59,
      "m_m_5_71281": 51,
      "m_m_5_30823": 0.3,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 41.23,
      "m_m_5_89315": 1000,
      "m_m_5_89969": 115.1,
      "m_m_5_31976": 0.67,
      "m_m_5_89303": 2000,
      "m_m_5_89971": 123.95,
      "lushui": 14.09,
      "m_m_5_30875": 0.76,
      "m_m_5_30843": 0.27,
      "m_m_5_30874": 28.27,
      "m_m_5_30842": 0.25,
      "m_m_5_5270": 0.92,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.07,
      "m_m_5_31977": 0.68,
      "m_m_5_31013": 124.54,
      "gancao": 3.77,
      "m_m_5_31012": 243.85,
      "m_m_5_89304": 1666.66,
      "m_m_5_26057": 2481.84,
      "m_m_5_26231": 0.7,
      "m_m_5_89352": 500.15,
      "m_m_5_89350": 347.13,
      "m_m_5_71269": 142.81,
      "m_m_5_89346": 560,
      "m_m_5_89167": 10.63,
      "m_m_5_89348": 188.59,
      "m_m_5_71285": 88.17,
      "jieyuan_dan": 180.87,
      "m_m_5_30836": 2.74,
      "m_m_5_30832": 2.27,
      "m_m_5_30833": 2.86,
      "m_m_5_89324": 112.76,
      "m_m_5_30831": 1.92,
      "m_m_5_89973": 78.8,
      "m_m_5_31996": 0.65,
      "m_m_5_71240": 88.71,
      "m_m_5_31995": 0.64,
      "m_m_5_30838": 3.28,
      "shanhu": 3.44,
      "m_m_5_6646": 0.68,
      "m_m_5_30835": 2.88,
      "m_m_5_89974": 99.96,
      "m_m_5_6648": 2,
      "yaoyin": 134.46,
      "m_m_5_31100": 99.77,
      "m_m_5_89322": 550,
      "shaoyao": 5.17,
      "m_m_5_30834": 5.98,
      "m_m_5_31998": 0.67,
      "m_m_5_89328": 759.66,
      "m_m_5_89340": 60,
      "m_m_5_89325": 754.74,
      "m_m_5_71258": 72.84,
      "m_m_5_89327": 58.85,
      "m_m_5_89966": 59.98,
      "m_m_5_10176": 3.48,
      "m_m_5_31991": 0.64,
      "m_m_5_89377": 198.5,
      "m_m_5_89968": 97,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 126.86,
      "m_m_5_89965": 149,
      "m_m_5_31992": 0.64,
      "m_m_5_89963": 60,
      "m_m_5_71192": 38.8,
      "m_m_5_89169": 10.63,
      "m_m_5_31994": 0.68,
      "m_m_5_89962": 46.31,
      "m_m_5_31139": 4498.98,
      "m_m_5_89964": 63,
      "m_m_5_10027": 65.74,
      "m_m_5_89961": 91.27,
      "tiekuang": 3.01,
      "m_m_5_30676": 2.3,
      "m_m_5_30678": 2.42,
      "m_m_5_30674": 3,
      "m_m_5_30675": 3.55,
      "m_m_5_89967": 60,
      "m_m_5_6246": 0.3,
      "m_m_5_6249": 0.48,
      "m_m_8_25762": 30.18,
      "m_m_5_30841": 3.9,
      "m_m_5_10172": 31.97,
      "m_m_5_35708": 6.47,
      "m_m_8_636": 282.82,
      "m_m_5_6066": 0.01,
      "muban": 21.47,
      "muliao": 2.61,
      "m_m_5_35707": 6.46,
      "m_m_5_35703": 0.69,
      "qiwuling": 99.26,
      "m_m_5_35716": 17,
      "m_m_5_35702": 0.65,
      "m_m_5_35715": 15.95,
      "zhuzi": 2.5,
      "m_m_5_35567": 2.59,
      "m_m_5_35704": 0.69,
      "m_m_5_35714": 23.92,
      "m_m_5_35701": 0.68,
      "m_m_5_35713": 17.33,
      "m_m_5_35705": 0.7,
      "m_m_10_93": 11.27,
      "m_m_5_35717": 3.08,
      "m_m_5_52337": 1049.83,
      "m_m_5_35772": 875.99,
      "m_m_5_87917": 269.59,
      "m_m_5_87881": 8000.7,
      "zasui": 0.38,
      "g_5_30681": 0.53,
      "g_5_30680": 0.88,
      "m_x_5_89353": 598.3,
      "m_x_5_89359": 1110,
      "m_x_5_89305": 2222.22,
      "m_x_5_89349": 340.38,
      "m_x_5_89434": 4418.28,
      "m_x_5_89436": 4130.99,
      "m_x_5_89438": 3784.39,
      "m_x_5_89439": 3465.9,
      "m_x_5_89440": 3852.77,
      "m_x_5_89454": 17111.8,
      "m_x_5_89441": 3468.55,
      "m_x_5_89456": 24444.11,
      "m_x_5_89443": 4999.14,
      "m_x_5_89444": 3233,
      "m_x_5_89458": 30001.31,
      "m_x_5_89445": 4800.09,
      "m_x_5_89329": 820.7,
      "m_x_5_89335": 1942,
      "m_x_5_89331": 463.62,
      "m_x_5_89337": 1260.2,
      "m_x_5_89368": 688,
      "m_x_5_89372": 1469.4,
      "m_x_5_90436": 46.66,
      "m_x_5_89379": 3441.62,
      "m_x_5_89397": 18500,
      "m_x_5_90437": 37.22,
      "m_x_5_89384": 9999,
      "m_x_5_89388": 4888.86,
      "m_x_5_89391": 3488.88,
      "m_x_5_89392": 3000.07,
      "m_x_5_89393": 5555.41,
      "m_x_5_89411": 23806.26,
      "m_x_5_89394": 4295.95,
      "m_x_5_89395": 2500.98,
      "m_x_5_89396": 4000.78,
      "m_x_5_89317": 679,
      "m_x_5_89320": 800,
      "m_x_5_89426": 2000.82,
      "m_x_5_89427": 1850.75,
      "m_x_5_89347": 750,
      "m_x_5_89356": 999,
      "m_x_5_89358": 1328.2,
      "m_x_5_89323": 4995,
      "m_x_5_89326": 1000,
      "m_x_5_5232": 2.62,
      "m_x_5_5231": 0.51,
      "m_x_5_5230": 1.05,
      "m_x_5_5229": 1,
      "m_x_5_31054": 743.75,
      "m_x_5_31056": 99.8,
      "m_x_5_31058": 4,
      "m_x_5_31061": 147.99,
      "m_x_5_31062": 200.62,
      "m_x_5_71268": 98.09,
      "m_x_5_71270": 124,
      "m_x_5_2302": 3000.93,
      "m_x_5_71271": 80,
      "m_x_5_71272": 85.14,
      "m_x_5_71273": 113.42,
      "m_x_5_71274": 80.66,
      "m_x_5_71275": 95.9,
      "m_x_5_71276": 77.73,
      "m_x_5_71278": 39.99,
      "m_x_5_71279": 30,
      "m_x_5_3505": 2799.82,
      "m_x_5_71280": 30,
      "m_x_5_3485": 688.99,
      "m_x_5_71282": 50.16,
      "m_x_5_3236": 1900.8,
      "m_x_5_71283": 49.88,
      "m_x_5_2292": 2999.67,
      "m_x_5_71284": 137.93,
      "m_x_5_71286": 120.82,
      "m_x_5_71287": 80.05,
      "m_x_5_71288": 87.9,
      "m_x_5_71289": 40.5,
      "m_x_5_71290": 30,
      "m_x_5_71291": 39.82,
      "m_x_5_71294": 640.18,
      "m_x_5_71295": 208.04,
      "m_x_5_71296": 235.15,
      "m_x_5_71297": 229.99,
      "m_x_5_71298": 199.99,
      "m_x_5_71299": 257.93,
      "m_x_5_2303": 7000.85,
      "m_x_5_71300": 7,
      "m_x_5_89316": 966.96,
      "m_x_5_89318": 1766.9,
      "m_x_5_89361": 60,
      "m_x_5_89362": 68,
      "m_x_5_89363": 92.5,
      "m_x_5_89364": 155,
      "m_x_8_616": 430,
      "m_x_5_2433": 9.99,
      "m_x_5_2467": 17.14,
      "m_x_8_37": 5.08,
      "m_x_5_5245": 110,
      "m_x_8_31": 8.93,
      "m_x_8_69": 159.99,
      "m_x_8_70": 213.21,
      "m_x_5_22145": 63,
      "m_x_5_22917": 84.05,
      "m_x_5_22981": 112.95,
      "m_x_5_31252": 268,
      "m_x_5_71193": 2300.31,
      "m_x_5_71195": 1199.98,
      "m_x_5_71196": 900.32,
      "m_x_5_71198": 1849.42,
      "m_x_5_71199": 1926.87,
      "m_x_5_71200": 1800.34,
      "m_x_5_71201": 1800.29,
      "m_x_5_71202": 1277.24,
      "m_x_5_71203": 2595.23,
      "m_x_5_71204": 950.45,
      "m_x_5_71205": 952.99,
      "m_x_5_71206": 2563.01,
      "m_x_5_71207": 2256.6,
      "m_x_5_71214": 998.1,
      "m_x_5_71216": 185.6,
      "m_x_5_71219": 836.89,
      "m_x_5_71221": 862.49,
      "m_x_5_71223": 440.45,
      "m_x_5_71224": 500.59,
      "m_x_5_71225": 762.4,
      "m_x_5_71226": 861.28,
      "m_x_5_71229": 459,
      "m_x_5_71231": 766.83,
      "m_x_5_71234": 895.33,
      "m_x_5_71239": 463.53,
      "m_x_5_89461": 1189.32,
      "m_x_5_89463": 1185.18,
      "m_x_5_89464": 1222.57,
      "m_x_5_89465": 1298.57,
      "m_x_5_89466": 888.09,
      "m_x_5_89467": 1099.99,
      "m_x_5_89468": 1900.54,
      "m_x_5_89469": 888.88,
      "m_x_5_89470": 800.61,
      "m_x_5_89471": 1900.36,
      "m_x_5_89472": 1300.73,
      "m_x_5_89473": 2888,
      "m_x_5_90289": 440,
      "m_x_5_31103": 13.8,
      "m_x_5_31104": 42.03,
      "m_x_5_31105": 80.01,
      "m_x_5_31106": 10.88,
      "m_x_5_31107": 150.11,
      "m_x_5_31108": 135.18,
      "m_x_5_40538": 150.02,
      "m_x_5_71242": 178.24,
      "m_x_5_71243": 102.89,
      "m_x_5_71244": 99.78,
      "m_x_5_71245": 72.81,
      "m_x_5_71246": 94.82,
      "m_x_5_71247": 117.85,
      "m_x_5_71249": 80,
      "m_x_5_71250": 60,
      "m_x_5_71251": 68,
      "m_x_5_71253": 77.61,
      "m_x_5_71254": 66.21,
      "m_x_5_71255": 68.6,
      "m_x_5_71259": 80,
      "m_x_5_71260": 83.89,
      "m_x_5_71261": 104.3,
      "m_x_5_71262": 159.14,
      "m_x_5_71263": 45.6,
      "m_x_5_71264": 110.87,
      "m_x_5_89341": 63.22,
      "m_x_5_89342": 63.81,
      "m_x_5_89343": 58.87,
      "m_x_5_89344": 158.37,
      "m_x_5_89345": 67.26,
      "m_x_5_89724": 555.55,
      "m_x_5_2589": 8.8,
      "m_x_5_2631": 19.1,
      "m_x_8_629": 299.97,
      "m_x_5_2603": 27.99,
      "m_x_8_17545": 356.05,
      "m_x_5_6069": 0.09,
      "m_x_5_6073": 0.21,
      "m_x_5_6247": 0.55,
      "m_x_5_6248": 0.5,
      "m_x_5_10028": 80.47,
      "m_x_5_31142": 550.39,
      "m_x_5_40539": 450.58,
      "m_x_5_71129": 109.48,
      "m_x_5_71130": 114.46,
      "m_x_5_71131": 98.01,
      "m_x_5_71132": 100.66,
      "m_x_5_71133": 1376.33,
      "m_x_5_71134": 1500,
      "m_x_5_71135": 1700.46,
      "m_x_5_71136": 900,
      "m_x_5_71138": 2120.9,
      "m_x_5_71141": 1664.78,
      "m_x_5_71143": 1562.93,
      "m_x_5_71144": 1639.48,
      "m_x_5_71145": 1103.47,
      "m_x_5_71146": 1388.83,
      "m_x_5_71147": 2618.94,
      "m_x_5_71148": 1078.3,
      "m_x_5_71150": 2000.31,
      "m_x_5_71151": 1498.25,
      "m_x_5_71152": 1600,
      "m_x_5_71160": 1554.64,
      "m_x_5_71164": 299.64,
      "m_x_5_71165": 1109.92,
      "m_x_5_71166": 698.94,
      "m_x_5_71167": 620.78,
      "m_x_5_71168": 798.92,
      "m_x_5_71169": 199.39,
      "m_x_5_71170": 788.83,
      "m_x_5_71171": 717.76,
      "m_x_5_71172": 899.88,
      "m_x_5_71173": 700.43,
      "m_x_5_71174": 333.86,
      "m_x_5_71182": 688.46,
      "m_x_5_71184": 10.21,
      "m_x_5_71185": 593.78,
      "m_x_5_71186": 318.87,
      "m_x_5_71189": 80.5,
      "m_x_5_71190": 50.84,
      "m_x_5_71191": 34,
      "m_x_5_54537": 80.69,
      "m_x_5_89415": 688.88,
      "m_x_5_89416": 888,
      "m_x_5_89417": 1144.44,
      "m_x_5_89418": 1079.98,
      "m_x_5_89419": 1815.48,
      "m_x_5_89420": 1200.3,
      "m_x_5_89421": 697,
      "m_x_5_89422": 777.49,
      "m_x_5_89423": 1238.03,
      "m_x_5_89424": 1200.16,
      "m_x_5_89425": 1221.92,
      "m_x_5_89429": 1000.36,
      "m_x_5_89430": 2524.68,
      "m_x_5_90213": 25.87,
      "m_x_5_35004": 2,
      "m_x_5_35005": 3.05,
      "m_x_5_35006": 4.39,
      "m_x_5_35007": 3.59,
      "m_x_10_153": 900,
      "m_x_10_156": 400,
      "m_x_10_163": 77,
      "m_x_10_168": 900,
      "m_x_10_95": 99.23,
      "m_x_10_98": 59.82,
      "m_x_10_100": 88,
      "m_x_10_103": 110,
      "m_x_10_109": 79.45,
      "m_x_10_110": 161.9,
      "m_x_5_35771": 665.17,
      "m_x_5_35775": 761.94,
      "m_x_10_114": 320,
      "m_x_5_38127": 666.75,
      "m_x_5_38927": 5.87,
      "m_x_10_1083": 597.6,
      "m_x_10_1085": 450,
      "m_x_10_943": 980,
      "m_x_10_950": 280,
      "m_x_10_951": 777.49,
      "m_x_10_955": 940,
      "m_x_10_956": 840,
      "m_x_10_1458": 29,
      "m_x_10_2097": 390,
      "m_x_10_2102": 229,
      "m_x_10_2103": 229,
      "m_x_10_2230": 300,
      "m_x_10_2234": 500,
      "m_x_10_2238": 300.24,
      "m_x_5_87835": 488.88,
      "m_x_5_90212": 130.8,
      "m_x_5_1830": 23.04,
      "m_x_5_31981": 0.66,
      "m_x_5_31971": 0.67,
      "m_x_5_32008": 1.92,
      "m_x_5_32010": 2.47,
      "m_x_5_31982": 0.67,
      "m_x_5_34184": 5,
      "m_x_5_41556": 0.93,
      "m_x_5_54059": 1,
      "m_x_5_6250": 0.74,
      "m_x_5_6251": 0.89,
      "m_x_5_10030": 16.98,
      "m_x_5_35780": 6.44,
      "m_x_5_3574": 3.99
    },
    "s_youyuelun": {
      "fengwangjiang": 157.62,
      "shoupijiao": 60.07,
      "qicaixian": 95.68,
      "bairanxian": 2.99,
      "fengyu_yi": 998.96,
      "m_m_5_30852": 22,
      "m_m_5_30853": 115.97,
      "m_m_5_30828": 6.59,
      "m_m_5_89165": 10.63,
      "guajian_bei": 50,
      "baihua_bu": 59.5,
      "guajian_yao": 69.99,
      "shuran_bu": 66.88,
      "m_m_5_32001": 0.67,
      "shuran_bag": 22.98,
      "m_m_5_10173": 30.64,
      "jinfeng_bag": 5000.66,
      "wuseshi": 109.01,
      "m_m_5_30856": 16.36,
      "m_m_5_30855": 152.1,
      "geyin_zhang": 139.98,
      "m_m_5_89298": 21.85,
      "m_m_5_30679": 18.9,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 11.45,
      "m_m_5_30846": 2.2,
      "yinsi_duan": 90.01,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 26.64,
      "m_m_5_32002": 0.69,
      "m_m_5_30850": 150.08,
      "m_m_5_30845": 120.28,
      "m_m_5_89433": 3792.22,
      "m_m_5_31253": 200,
      "m_m_5_30844": 0.19,
      "m_m_5_90210": 249,
      "m_m_5_30873": 15.9,
      "m_m_5_90205": 33,
      "shanshui_juan": 180.53,
      "m_m_8_36148": 1498,
      "m_m_5_89474": 1624.06,
      "m_m_5_30827": 1.22,
      "m_m_5_89970": 109,
      "m_m_5_32014": 128.98,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.63,
      "lucai": 15.73,
      "m_m_5_1831": 100,
      "m_m_5_31973": 0.64,
      "m_m_5_30849": 6,
      "m_m_5_71293": 45.04,
      "m_m_5_30826": 1.1,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.66,
      "m_m_5_71292": 43.52,
      "m_m_5_30824": 0.2,
      "m_m_5_31967": 0.67,
      "m_m_5_71281": 26.68,
      "m_m_5_30823": 0.29,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 39,
      "m_m_5_89315": 1160.01,
      "m_m_5_89969": 74.47,
      "m_m_5_31976": 0.69,
      "m_m_5_89303": 2798.16,
      "m_m_5_89971": 107.03,
      "lushui": 15.15,
      "m_m_5_30875": 2.06,
      "m_m_5_30829": 0.78,
      "m_m_5_30843": 0.29,
      "m_m_5_30874": 18.48,
      "m_m_5_30842": 0.5,
      "m_m_5_5270": 0.7,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.66,
      "m_m_5_31013": 135.6,
      "gancao": 4,
      "m_m_5_31012": 378,
      "m_m_5_90034": 3331.17,
      "m_m_5_89304": 3000.42,
      "m_m_5_26057": 3000,
      "m_m_5_26231": 4,
      "m_m_5_89352": 336.57,
      "m_m_5_89350": 323.48,
      "m_m_5_71269": 84.1,
      "m_m_5_89346": 388.46,
      "m_m_5_89167": 10.64,
      "m_m_5_89348": 143.79,
      "m_m_5_71285": 99.23,
      "jieyuan_dan": 18,
      "m_m_5_30836": 7.47,
      "m_m_5_30833": 1.85,
      "m_m_5_31997": 0.7,
      "m_m_5_89324": 60.65,
      "m_m_5_30831": 1,
      "m_m_5_89973": 89.66,
      "m_m_5_31996": 0.68,
      "m_m_5_71241": 88.64,
      "m_m_5_71240": 99.85,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 59.98,
      "m_m_5_30838": 1.42,
      "shanhu": 3.16,
      "m_m_5_6646": 1.17,
      "m_m_5_30835": 3.01,
      "m_m_5_89974": 54,
      "m_m_5_6648": 3.96,
      "m_m_5_71267": 85.36,
      "m_m_5_90029": 400,
      "m_m_5_89168": 22.49,
      "yaoyin": 107,
      "m_m_5_31100": 11.52,
      "m_m_5_89322": 1939.91,
      "shaoyao": 3.86,
      "m_m_5_30834": 2.84,
      "m_m_5_31998": 0.68,
      "m_m_5_90035": 3881.5,
      "m_m_5_89328": 415.12,
      "m_m_5_89332": 500,
      "m_m_5_89340": 72.83,
      "m_m_5_89325": 419.68,
      "m_m_5_71258": 65.97,
      "m_m_5_31999": 0.64,
      "m_m_5_89327": 69.85,
      "m_m_5_89966": 98.06,
      "m_m_5_31991": 1.56,
      "m_m_5_89968": 53.8,
      "m_m_5_31993": 0.66,
      "m_m_5_89376": 196,
      "m_m_5_89965": 72.36,
      "m_m_5_31992": 0.94,
      "m_m_5_89375": 199,
      "m_m_5_89963": 55.97,
      "m_m_5_71192": 23.5,
      "m_m_5_89169": 10.65,
      "m_m_5_71188": 200.86,
      "m_m_5_31994": 0.7,
      "m_m_5_89962": 59,
      "m_m_5_31139": 4498,
      "m_m_5_89964": 64.99,
      "m_m_5_10027": 60,
      "m_m_5_89961": 99.22,
      "tiekuang": 3.14,
      "m_m_5_30676": 2.78,
      "m_m_5_30678": 1.72,
      "m_m_5_30674": 2.63,
      "m_m_5_30675": 3.97,
      "m_m_5_89967": 85,
      "m_m_5_89367": 1488.99,
      "m_m_5_6249": 0.6,
      "m_m_8_25762": 7.33,
      "m_m_5_30841": 4.36,
      "m_m_5_10172": 31.99,
      "m_m_5_35708": 6.49,
      "m_m_8_632": 555.55,
      "m_m_8_636": 29.4,
      "m_m_5_90353": 1999.1,
      "m_m_5_2578": 10.99,
      "m_m_5_6072": 0.77,
      "muban": 21.97,
      "muliao": 3.09,
      "m_m_5_35707": 6.99,
      "qiwuling": 33.9,
      "m_m_5_35716": 7.77,
      "m_m_5_35715": 89.66,
      "zhuzi": 3.17,
      "m_m_5_35567": 2.99,
      "m_m_5_35714": 13.2,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 89.03,
      "m_m_5_35705": 0.66,
      "m_m_5_89260": 33333,
      "m_m_10_1880": 1355,
      "m_m_5_35717": 2.78,
      "m_m_10_2037": 1388.59,
      "m_m_5_52337": 949.85,
      "m_m_5_35772": 782.98,
      "m_m_5_87917": 264.72,
      "m_m_5_87881": 8698.41,
      "zasui": 0.4,
      "g_5_30681": 0.54,
      "g_5_30680": 0.73,
      "m_x_5_89353": 489.89,
      "m_x_5_89359": 743.98,
      "m_x_5_89305": 2497.53,
      "m_x_5_89308": 4999.99,
      "m_x_5_89349": 524.57,
      "m_x_5_89355": 1000.11,
      "m_x_5_89351": 549.69,
      "m_x_5_89357": 1244.09,
      "m_x_5_89434": 3991.4,
      "m_x_5_89436": 2998.16,
      "m_x_5_89438": 3111.11,
      "m_x_5_89439": 3387.07,
      "m_x_5_89453": 26888.43,
      "m_x_5_89440": 3678.42,
      "m_x_5_89454": 20181.65,
      "m_x_5_89441": 4100.37,
      "m_x_5_89455": 15549.88,
      "m_x_5_89443": 4499.09,
      "m_x_5_89444": 5803.7,
      "m_x_5_89445": 3770,
      "m_x_5_89446": 4430.98,
      "m_x_5_89329": 984.33,
      "m_x_5_89335": 1587.83,
      "m_x_5_89330": 641.19,
      "m_x_5_89336": 2590.79,
      "m_x_5_89331": 459.92,
      "m_x_5_89337": 1100,
      "m_x_5_89368": 520.62,
      "m_x_5_89372": 1998.66,
      "m_x_5_89369": 967.22,
      "m_x_5_89373": 2599.95,
      "m_x_5_90436": 48.51,
      "m_x_5_89379": 3540,
      "m_x_5_89380": 4385.36,
      "m_x_5_90437": 59.5,
      "m_x_5_89381": 4555.59,
      "m_x_5_89383": 3196,
      "m_x_5_89384": 2795,
      "m_x_5_89385": 3800.73,
      "m_x_5_89386": 3000.09,
      "m_x_5_89388": 3888.49,
      "m_x_5_89406": 19999.94,
      "m_x_5_89389": 5449.91,
      "m_x_5_89407": 31118.99,
      "m_x_5_89390": 3098.48,
      "m_x_5_89408": 18748.87,
      "m_x_5_89391": 3830.08,
      "m_x_5_89392": 3997.5,
      "m_x_5_89393": 5587.8,
      "m_x_5_89411": 21305.11,
      "m_x_5_89394": 4298,
      "m_x_5_89395": 3500.77,
      "m_x_5_89396": 3411.86,
      "m_x_10_2229": 388.88,
      "m_x_5_89317": 680.09,
      "m_x_10_2241": 1280,
      "m_x_5_89320": 817.82,
      "m_x_5_89426": 1000,
      "m_x_5_89428": 1265.92,
      "m_x_5_89310": 14376.79,
      "m_x_5_89347": 729.96,
      "m_x_5_89356": 986,
      "m_x_5_89358": 1794,
      "m_x_5_89326": 899,
      "m_x_5_89334": 1399.28,
      "m_x_5_26232": 0.52,
      "m_x_5_5232": 1,
      "m_x_5_5231": 0.8,
      "m_x_5_5230": 0.98,
      "m_x_5_5229": 0.75,
      "m_x_5_31051": 380.87,
      "m_x_5_31052": 391.22,
      "m_x_5_31055": 0.48,
      "m_x_5_31056": 20.65,
      "m_x_5_2300": 16866.2,
      "m_x_5_31058": 4.99,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 5555.26,
      "m_x_5_71268": 83.56,
      "m_x_5_71270": 90.01,
      "m_x_5_71271": 80.41,
      "m_x_5_71272": 80.14,
      "m_x_5_71273": 88.93,
      "m_x_5_71274": 149.15,
      "m_x_5_71275": 80,
      "m_x_5_71276": 44.53,
      "m_x_5_71278": 33.32,
      "m_x_5_71279": 44,
      "m_x_5_3505": 1200,
      "m_x_5_71280": 47.02,
      "m_x_5_3485": 197,
      "m_x_5_71282": 30.98,
      "m_x_5_71283": 55.89,
      "m_x_5_2292": 2200.41,
      "m_x_5_71284": 88.2,
      "m_x_5_71286": 115.87,
      "m_x_5_71287": 150.5,
      "m_x_5_71288": 87.2,
      "m_x_5_71289": 20.55,
      "m_x_5_71290": 28.88,
      "m_x_5_71291": 30.13,
      "m_x_5_71294": 615.6,
      "m_x_5_71295": 464.23,
      "m_x_5_71296": 1457.56,
      "m_x_5_71297": 59,
      "m_x_5_71298": 44.09,
      "m_x_5_71299": 222.41,
      "m_x_5_2303": 9899.12,
      "m_x_5_71300": 4.34,
      "m_x_5_89316": 1085.78,
      "m_x_5_89318": 1199.99,
      "m_x_5_89361": 68.94,
      "m_x_5_89362": 60,
      "m_x_5_89363": 78,
      "m_x_5_89364": 130.99,
      "m_x_5_89365": 170.74,
      "m_x_8_616": 999.5,
      "m_x_8_617": 999.58,
      "m_x_5_3810": 80.88,
      "m_x_8_25": 25,
      "m_x_8_24": 1,
      "m_x_5_2467": 7.55,
      "m_x_8_30": 51.83,
      "m_x_8_37": 20.12,
      "m_x_8_38": 17.88,
      "m_x_5_6077": 1,
      "m_x_8_31": 20.98,
      "m_x_8_69": 87.98,
      "m_x_8_70": 106.92,
      "m_x_5_22145": 69.98,
      "m_x_5_22917": 92.93,
      "m_x_5_22981": 128.99,
      "m_x_5_31252": 287,
      "m_x_5_31254": 178,
      "m_x_5_71194": 1812.61,
      "m_x_5_71196": 948.18,
      "m_x_5_71198": 1167.29,
      "m_x_5_71199": 1298.18,
      "m_x_5_71200": 1856.42,
      "m_x_5_71201": 1109.76,
      "m_x_5_71202": 1124.9,
      "m_x_5_71203": 2000.29,
      "m_x_5_71204": 1157.21,
      "m_x_5_71205": 1049.21,
      "m_x_5_71206": 1891.41,
      "m_x_5_71207": 1488.44,
      "m_x_5_71214": 1009.27,
      "m_x_5_71215": 1902.34,
      "m_x_5_71216": 311,
      "m_x_5_71221": 208.2,
      "m_x_5_71222": 390,
      "m_x_5_71224": 400,
      "m_x_5_71225": 500,
      "m_x_5_71226": 500,
      "m_x_5_71227": 200,
      "m_x_5_71228": 299,
      "m_x_5_71229": 300.22,
      "m_x_5_71231": 502.44,
      "m_x_5_71237": 230,
      "m_x_5_71238": 390,
      "m_x_5_71239": 265.89,
      "m_x_5_89461": 888.5,
      "m_x_5_89462": 1068.52,
      "m_x_5_89463": 1102,
      "m_x_5_89464": 849.9,
      "m_x_5_89465": 1433.81,
      "m_x_5_89466": 699.5,
      "m_x_5_89467": 1050.84,
      "m_x_5_89468": 1306.14,
      "m_x_5_89469": 954.47,
      "m_x_5_89470": 1499.97,
      "m_x_5_89471": 1500,
      "m_x_5_89472": 1399,
      "m_x_5_89473": 1500,
      "m_x_5_31099": 37.72,
      "m_x_5_31103": 19.71,
      "m_x_5_31104": 79.52,
      "m_x_5_31105": 91.27,
      "m_x_5_31106": 20,
      "m_x_5_31107": 35.79,
      "m_x_5_31108": 99.48,
      "m_x_5_40538": 43.48,
      "m_x_5_71242": 80.08,
      "m_x_5_71243": 82.22,
      "m_x_5_71244": 99,
      "m_x_5_71245": 52.31,
      "m_x_5_71246": 122.16,
      "m_x_5_71247": 86.9,
      "m_x_5_71248": 240.03,
      "m_x_5_71249": 106,
      "m_x_5_71251": 49.23,
      "m_x_5_71253": 110.27,
      "m_x_5_71254": 49.51,
      "m_x_5_71255": 70.87,
      "m_x_5_71256": 143.26,
      "m_x_5_71259": 87.92,
      "m_x_5_71260": 111.91,
      "m_x_5_71261": 80.01,
      "m_x_5_71262": 106.89,
      "m_x_5_71264": 88.88,
      "m_x_5_71265": 44.18,
      "m_x_5_89341": 82.41,
      "m_x_5_89342": 80,
      "m_x_5_89343": 89,
      "m_x_5_89344": 85.83,
      "m_x_5_89345": 90.18,
      "m_x_5_89724": 287.9,
      "m_x_5_2589": 11.98,
      "m_x_5_2631": 12.18,
      "m_x_8_629": 120,
      "m_x_8_635": 699,
      "m_x_5_5044": 5.4,
      "m_x_8_17547": 1750.07,
      "m_x_5_6073": 0.99,
      "m_x_5_6247": 0.77,
      "m_x_5_6248": 0.69,
      "m_x_5_10028": 63.98,
      "m_x_5_31140": 120.88,
      "m_x_5_40539": 109.47,
      "m_x_5_71129": 140.13,
      "m_x_5_71130": 140,
      "m_x_5_71131": 150.2,
      "m_x_5_71132": 226.2,
      "m_x_5_71133": 1085.17,
      "m_x_5_71134": 2090.45,
      "m_x_5_71135": 1680.11,
      "m_x_5_71136": 1299.19,
      "m_x_5_71139": 1599,
      "m_x_5_71141": 1440.56,
      "m_x_5_71143": 1782.86,
      "m_x_5_71144": 1575,
      "m_x_5_71146": 1987.08,
      "m_x_5_71147": 1778.83,
      "m_x_5_71148": 1168.51,
      "m_x_5_71149": 1877.02,
      "m_x_5_71150": 1269.22,
      "m_x_5_71151": 1284.91,
      "m_x_5_71152": 2090,
      "m_x_5_71153": 1479.4,
      "m_x_5_71159": 1597.89,
      "m_x_5_71160": 1160.32,
      "m_x_5_71163": 320,
      "m_x_5_71164": 200.76,
      "m_x_5_71166": 290,
      "m_x_5_71167": 448.97,
      "m_x_5_71168": 200,
      "m_x_5_71169": 310,
      "m_x_5_71170": 550.87,
      "m_x_5_71171": 390,
      "m_x_5_71172": 242,
      "m_x_5_71173": 340,
      "m_x_5_71174": 319.76,
      "m_x_5_71175": 336.83,
      "m_x_5_71176": 428.48,
      "m_x_5_71182": 350,
      "m_x_5_71184": 558.13,
      "m_x_5_71185": 448.91,
      "m_x_5_71186": 410.29,
      "m_x_5_71187": 468.97,
      "m_x_5_71189": 49,
      "m_x_5_71190": 90.09,
      "m_x_5_71191": 61.33,
      "m_x_5_54537": 99.82,
      "m_x_5_89415": 1130,
      "m_x_5_89416": 1100.13,
      "m_x_5_89417": 930.75,
      "m_x_5_89418": 742.17,
      "m_x_5_89419": 1640.3,
      "m_x_5_89420": 949.2,
      "m_x_5_89421": 1606,
      "m_x_5_89422": 964.03,
      "m_x_5_89423": 709.99,
      "m_x_5_89424": 1119.01,
      "m_x_5_89425": 1200.24,
      "m_x_5_89429": 1469,
      "m_x_5_89430": 1400,
      "m_x_5_90213": 11.4,
      "m_x_5_35004": 3.86,
      "m_x_5_35005": 3.93,
      "m_x_5_35006": 2,
      "m_x_5_35007": 3.88,
      "m_x_10_151": 1300,
      "m_x_10_155": 1400,
      "m_x_10_158": 700,
      "m_x_10_159": 600,
      "m_x_10_170": 29,
      "m_x_10_97": 99.1,
      "m_x_10_99": 99,
      "m_x_10_100": 99.45,
      "m_x_10_101": 99,
      "m_x_10_104": 99.89,
      "m_x_10_106": 99.94,
      "m_x_5_35771": 600.58,
      "m_x_5_35773": 15.4,
      "m_x_5_35774": 1888.89,
      "m_x_5_35775": 399.98,
      "m_x_10_145": 799.3,
      "m_x_10_148": 12.88,
      "m_x_10_114": 190,
      "m_x_10_120": 320,
      "m_x_10_121": 800,
      "m_x_10_122": 298.77,
      "m_x_10_433": 480,
      "m_x_5_38373": 1888.62,
      "m_x_5_38927": 4.09,
      "m_x_10_671": 999,
      "m_x_10_676": 720,
      "m_x_10_1085": 190,
      "m_x_10_688": 920,
      "m_x_10_955": 450.75,
      "m_x_10_1454": 49,
      "m_x_10_1455": 50.75,
      "m_x_10_1456": 49,
      "m_x_10_1458": 49,
      "m_x_10_2036": 1299,
      "m_x_10_2098": 389,
      "m_x_10_2101": 290,
      "m_x_10_2102": 290,
      "m_x_10_2103": 290,
      "m_x_10_2104": 290,
      "m_x_10_2105": 290,
      "m_x_10_2106": 290,
      "m_x_10_2107": 290,
      "m_x_10_2230": 388.88,
      "m_x_10_2231": 588.88,
      "m_x_10_2029": 660,
      "m_x_10_2030": 660,
      "m_x_10_2031": 660.3,
      "m_x_10_2032": 412.29,
      "m_x_10_2033": 415.5,
      "m_x_10_2035": 1265,
      "m_x_10_2233": 244,
      "m_x_10_2234": 266.14,
      "m_x_10_2236": 350.81,
      "m_x_10_2242": 1288,
      "m_x_10_2243": 1280,
      "m_x_5_87875": 383.71,
      "m_x_5_87874": 375.48,
      "m_x_5_87873": 488.88,
      "m_x_5_87871": 588.54,
      "m_x_5_87869": 288.37,
      "m_x_5_87862": 188,
      "m_x_5_87848": 288.88,
      "m_x_5_87805": 288.88,
      "m_x_5_90212": 980,
      "m_x_5_31983": 0.1,
      "m_x_5_1830": 10.39,
      "m_x_5_31975": 0.67,
      "m_x_5_31971": 0.66,
      "m_x_5_32010": 0.93,
      "m_x_5_31980": 0.65,
      "m_x_5_35786": 1233,
      "m_x_5_41556": 1.91,
      "m_x_5_40562": 42.15,
      "m_x_5_6250": 1.4,
      "m_x_5_10030": 18.48,
      "m_x_5_35780": 6.38,
      "m_x_5_3573": 0.5,
      "m_x_5_3574": 5.95,
      "m_x_5_32009": 1
    },
    "s_longzheng": {
      "fengwangjiang": 158.72,
      "shoupijiao": 72.12,
      "qicaixian": 84.39,
      "bairanxian": 3.09,
      "fengyu_yi": 1466.42,
      "m_m_5_30852": 23,
      "m_m_5_30853": 117.63,
      "m_m_5_30828": 4.85,
      "m_m_5_89165": 10.63,
      "guajian_bei": 54.99,
      "baihua_bu": 70,
      "guajian_yao": 76.88,
      "shuran_bu": 90.17,
      "m_m_5_32001": 0.65,
      "shuran_bag": 15.02,
      "m_m_5_10173": 32.99,
      "jinfeng_bag": 11001.32,
      "wuseshi": 83.1,
      "m_m_5_30856": 16.02,
      "m_m_5_30855": 155.96,
      "geyin_zhang": 220,
      "m_m_5_89298": 20.89,
      "m_m_5_30679": 15.24,
      "m_m_5_32004": 0.68,
      "m_m_5_30847": 11.33,
      "m_m_5_30846": 2.6,
      "yinsi_duan": 96.88,
      "m_m_5_32003": 0.7,
      "m_m_5_30848": 20.32,
      "m_m_5_30850": 115.23,
      "m_m_5_30845": 126.2,
      "m_m_5_31397": 0.99,
      "m_m_5_89433": 3400.54,
      "m_m_5_89435": 2700,
      "m_m_5_31253": 399.31,
      "tongpao_fan": 3300.19,
      "m_m_5_30844": 0.4,
      "m_m_5_90210": 103,
      "m_m_5_35718": 16,
      "m_m_5_35719": 32.39,
      "m_m_5_30873": 18,
      "m_m_5_90205": 44.01,
      "m_m_5_3779": 4.46,
      "m_m_8_36148": 1000.68,
      "m_m_5_89475": 1288.2,
      "m_m_5_89474": 999.8,
      "m_m_5_30827": 1.48,
      "m_m_5_89970": 125.77,
      "m_m_5_32014": 128.76,
      "m_m_5_31985": 0.66,
      "lucai": 16.65,
      "m_m_5_1831": 13.99,
      "m_m_5_31973": 1.99,
      "m_m_5_30849": 6.13,
      "m_m_5_71293": 28.29,
      "m_m_5_30826": 0.49,
      "m_m_5_89171": 10.74,
      "m_m_5_31974": 0.67,
      "m_m_5_31968": 1.39,
      "m_m_5_71292": 44.22,
      "m_m_5_30824": 0.53,
      "m_m_5_31967": 0.68,
      "m_m_5_71281": 27.07,
      "m_m_5_30823": 0.54,
      "m_m_5_31969": 0.65,
      "m_m_5_71277": 25.4,
      "m_m_5_89315": 868.43,
      "m_m_5_89969": 99.05,
      "m_m_5_31976": 0.67,
      "m_m_5_89303": 2907.18,
      "m_m_5_89971": 129.99,
      "lushui": 15.14,
      "m_m_5_30875": 0.52,
      "m_m_5_30829": 1.09,
      "m_m_5_30843": 0.64,
      "m_m_5_30874": 16.98,
      "m_m_5_30842": 0.5,
      "m_m_5_5270": 1.25,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.66,
      "m_m_5_31013": 134.74,
      "gancao": 3.97,
      "m_m_5_31012": 240.53,
      "m_m_5_90034": 3050,
      "m_m_5_89304": 2798.14,
      "m_m_5_26057": 2454.76,
      "m_m_5_26231": 1,
      "m_m_5_89352": 331.47,
      "m_m_5_89350": 520,
      "m_m_5_71269": 80.97,
      "m_m_5_89346": 403.08,
      "m_m_5_89167": 10.69,
      "m_m_5_89348": 104.85,
      "m_m_5_71285": 80,
      "jieyuan_dan": 54.88,
      "m_m_5_30836": 5.3,
      "m_m_5_30832": 2.8,
      "m_m_5_30833": 1.55,
      "m_m_5_89324": 46.1,
      "m_m_5_30831": 3.98,
      "m_m_5_89973": 125.29,
      "m_m_5_31996": 0.67,
      "m_m_5_71240": 87.38,
      "m_m_5_31995": 0.68,
      "m_m_5_71266": 58.45,
      "m_m_5_30838": 3.19,
      "shanhu": 3.36,
      "m_m_5_6646": 1.99,
      "m_m_5_30835": 4.5,
      "m_m_5_89974": 33,
      "m_m_5_6648": 3.97,
      "m_m_5_71267": 40.43,
      "m_m_5_90029": 350,
      "m_m_5_89168": 22.65,
      "yaoyin": 95.08,
      "m_m_5_31100": 27.15,
      "m_m_5_89322": 500,
      "shaoyao": 3.55,
      "m_m_5_90206": 120,
      "m_m_5_30834": 2.76,
      "m_m_5_31998": 0.68,
      "m_m_5_90035": 5400.6,
      "m_m_5_89332": 493.8,
      "m_m_5_89340": 58.4,
      "m_m_5_89325": 432.57,
      "m_m_5_71258": 50.53,
      "m_m_5_89327": 64.39,
      "m_m_5_89966": 80.91,
      "m_m_5_31991": 0.68,
      "m_m_5_89968": 69.17,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 197.38,
      "m_m_5_89965": 91.61,
      "m_m_5_31992": 0.62,
      "m_m_5_89375": 300.96,
      "m_m_5_89963": 64.99,
      "m_m_5_89370": 999,
      "m_m_5_89169": 10.62,
      "m_m_5_71188": 588.58,
      "m_m_5_89962": 29.5,
      "m_m_5_31139": 4162.68,
      "m_m_5_89964": 65.55,
      "m_m_5_10027": 154.8,
      "m_m_5_89961": 72.57,
      "tiekuang": 2.83,
      "m_m_5_30676": 2.49,
      "m_m_5_30678": 1.87,
      "m_m_5_30674": 2.9,
      "m_m_5_30675": 3.04,
      "m_m_5_89967": 67.8,
      "m_m_5_89367": 700.07,
      "m_m_5_6246": 0.05,
      "m_m_5_6249": 0.42,
      "m_m_8_25762": 15,
      "m_m_5_30841": 4.9,
      "m_m_5_35708": 6.49,
      "m_m_5_90032": 5555,
      "m_m_8_632": 102.39,
      "m_m_5_90353": 2300,
      "muban": 22.37,
      "muliao": 2.49,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.66,
      "qiwuling": 33.08,
      "m_m_5_35716": 7.55,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 18.83,
      "zhuzi": 2.78,
      "m_m_5_35567": 2.36,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 15,
      "m_m_5_35701": 0.65,
      "m_m_5_35713": 18.22,
      "m_m_5_35705": 0.5,
      "m_m_10_948": 599.99,
      "m_m_10_1880": 1180,
      "m_m_10_2034": 1888.88,
      "m_m_10_1882": 1450,
      "m_m_5_35717": 1.33,
      "m_m_10_2037": 1999.99,
      "m_m_5_52337": 1399.62,
      "m_m_5_40232": 2980,
      "m_m_5_35772": 1159.96,
      "m_m_5_87917": 247.95,
      "m_m_5_87881": 7000,
      "zasui": 0.54,
      "g_5_30681": 0.81,
      "g_5_30680": 0.88,
      "m_x_5_89353": 407.99,
      "m_x_5_89359": 520.71,
      "m_x_5_89305": 3198.63,
      "m_x_5_89308": 2300.6,
      "m_x_5_89349": 520,
      "m_x_5_89355": 743.62,
      "m_x_5_89351": 498.69,
      "m_x_5_89357": 974.99,
      "m_x_5_89434": 2955.92,
      "m_x_5_89448": 24068.94,
      "m_x_5_89436": 3969.11,
      "m_x_5_89450": 24888.45,
      "m_x_5_89438": 3400.72,
      "m_x_5_89452": 25555,
      "m_x_5_89439": 3430.86,
      "m_x_5_89453": 22500.92,
      "m_x_5_89440": 3588.09,
      "m_x_5_89454": 22222.98,
      "m_x_5_89441": 3988.37,
      "m_x_5_89455": 18886,
      "m_x_5_89456": 18587,
      "m_x_5_89443": 3820.91,
      "m_x_5_89445": 3220,
      "m_x_5_89446": 3666.52,
      "m_x_5_89460": 29997.9,
      "m_x_5_89329": 684.47,
      "m_x_5_89335": 850.74,
      "m_x_5_89330": 489.89,
      "m_x_5_89336": 1288.86,
      "m_x_5_89331": 508.61,
      "m_x_5_89337": 1100.41,
      "m_x_5_89368": 753.78,
      "m_x_5_89372": 1300,
      "m_x_5_89369": 650.43,
      "m_x_5_89373": 2444.76,
      "m_x_5_90436": 47.99,
      "m_x_5_89379": 3500.81,
      "m_x_5_89397": 17776,
      "m_x_5_89380": 3550.99,
      "m_x_5_90437": 42.73,
      "m_x_5_89381": 3988.9,
      "m_x_5_89383": 3300.49,
      "m_x_5_89384": 2800,
      "m_x_5_89385": 2900,
      "m_x_5_89386": 4481.86,
      "m_x_5_89404": 20000,
      "m_x_5_89388": 3090.81,
      "m_x_5_89389": 3110.97,
      "m_x_5_89390": 2555.66,
      "m_x_5_89391": 3598.67,
      "m_x_5_89409": 21900.95,
      "m_x_5_89392": 4887.96,
      "m_x_5_89393": 3800.99,
      "m_x_5_89411": 20886.05,
      "m_x_5_89412": 22600.98,
      "m_x_5_89396": 3298,
      "m_x_10_1281": 599.99,
      "m_x_10_1894": 199.99,
      "m_x_10_2229": 599.99,
      "m_x_5_89317": 874.2,
      "m_x_10_2241": 1449.12,
      "m_x_5_89320": 1150.17,
      "m_x_5_89426": 995.97,
      "m_x_5_89427": 887.41,
      "m_x_5_89428": 999.62,
      "m_x_5_89347": 988.88,
      "m_x_5_89356": 1200.09,
      "m_x_5_89358": 869.93,
      "m_x_5_89326": 985.33,
      "m_x_5_89334": 1190,
      "m_x_5_89338": 798.84,
      "m_x_5_26232": 1.22,
      "m_x_5_5232": 3.76,
      "m_x_5_5231": 1.05,
      "m_x_5_5230": 7.5,
      "m_x_5_5229": 1.5,
      "m_x_5_31053": 807.54,
      "m_x_5_31054": 900,
      "m_x_5_31056": 24.53,
      "m_x_5_2300": 18888.88,
      "m_x_5_2305": 4328.16,
      "m_x_5_31060": 688.88,
      "m_x_5_31061": 700.71,
      "m_x_5_31062": 500.57,
      "m_x_5_71268": 92.98,
      "m_x_5_71270": 93.82,
      "m_x_5_71271": 142.74,
      "m_x_5_71272": 85.41,
      "m_x_5_71273": 90,
      "m_x_5_71274": 113.08,
      "m_x_5_71275": 180.11,
      "m_x_5_71276": 24,
      "m_x_5_71278": 11.01,
      "m_x_5_71279": 55.2,
      "m_x_5_71280": 88.99,
      "m_x_5_3485": 159.55,
      "m_x_5_71282": 29.04,
      "m_x_5_71283": 11.38,
      "m_x_5_2292": 3999.89,
      "m_x_5_71284": 121.11,
      "m_x_5_71286": 82.11,
      "m_x_5_71287": 80.22,
      "m_x_5_71288": 80.17,
      "m_x_5_71290": 27.16,
      "m_x_5_71291": 30,
      "m_x_5_71294": 696.1,
      "m_x_5_71295": 490,
      "m_x_5_71296": 440.33,
      "m_x_5_71297": 215.06,
      "m_x_5_71298": 43.99,
      "m_x_5_71299": 702.57,
      "m_x_5_2303": 6370.16,
      "m_x_5_89316": 998.49,
      "m_x_5_89318": 1239.98,
      "m_x_5_89361": 42,
      "m_x_5_89362": 76.79,
      "m_x_5_89363": 80.68,
      "m_x_5_89364": 120.32,
      "m_x_5_89365": 180.83,
      "m_x_8_616": 314.21,
      "m_x_5_3810": 50.16,
      "m_x_8_25": 36.25,
      "m_x_8_621": 650,
      "m_x_8_23": 30.69,
      "m_x_5_2467": 9.53,
      "m_x_8_38": 110,
      "m_x_5_5245": 91.15,
      "m_x_5_5246": 99.99,
      "m_x_8_31": 6.35,
      "m_x_8_69": 199.8,
      "m_x_8_70": 135.99,
      "m_x_5_22145": 86.55,
      "m_x_5_22917": 88.88,
      "m_x_5_22981": 107.84,
      "m_x_5_31252": 370.29,
      "m_x_5_31254": 138.23,
      "m_x_5_71196": 1565.04,
      "m_x_5_71198": 1280.58,
      "m_x_5_71199": 1384.96,
      "m_x_5_71200": 1665.81,
      "m_x_5_71201": 1501.75,
      "m_x_5_71202": 1619.5,
      "m_x_5_71203": 1680,
      "m_x_5_71204": 1788.74,
      "m_x_5_71205": 1362.63,
      "m_x_5_71206": 1651.53,
      "m_x_5_71214": 1087.86,
      "m_x_5_71216": 657.98,
      "m_x_5_71219": 688.11,
      "m_x_5_71220": 588.79,
      "m_x_5_71221": 400.14,
      "m_x_5_71222": 478.08,
      "m_x_5_71223": 464.18,
      "m_x_5_71224": 255.83,
      "m_x_5_71226": 630.52,
      "m_x_5_71227": 260.62,
      "m_x_5_71229": 430.15,
      "m_x_5_71237": 546,
      "m_x_5_71239": 463.83,
      "m_x_5_89461": 955.99,
      "m_x_5_89462": 1055.96,
      "m_x_5_89463": 891,
      "m_x_5_89464": 890.79,
      "m_x_5_89465": 1058.88,
      "m_x_5_89466": 886,
      "m_x_5_89467": 925.21,
      "m_x_5_89468": 996,
      "m_x_5_89469": 996.88,
      "m_x_5_89470": 1099.82,
      "m_x_5_89471": 1299.54,
      "m_x_5_89472": 1269.95,
      "m_x_5_89473": 1285.11,
      "m_x_5_90289": 800,
      "m_x_5_31099": 11.39,
      "m_x_5_31103": 19.77,
      "m_x_5_31104": 74.19,
      "m_x_5_31105": 74.57,
      "m_x_5_31106": 70.97,
      "m_x_5_31107": 89.9,
      "m_x_5_31108": 153,
      "m_x_5_40538": 85,
      "m_x_5_71242": 80.78,
      "m_x_5_71243": 95.07,
      "m_x_5_71244": 90.02,
      "m_x_5_71245": 46.76,
      "m_x_5_71246": 103.61,
      "m_x_5_71247": 84.86,
      "m_x_5_71248": 80.05,
      "m_x_5_71249": 180,
      "m_x_5_71250": 30,
      "m_x_5_71251": 35,
      "m_x_5_71252": 25.79,
      "m_x_5_71253": 78.22,
      "m_x_5_71254": 88.56,
      "m_x_5_71255": 54.99,
      "m_x_5_71257": 81,
      "m_x_5_71259": 80,
      "m_x_5_71260": 80.06,
      "m_x_5_71261": 80.26,
      "m_x_5_71262": 80.09,
      "m_x_5_71264": 32.99,
      "m_x_5_71265": 26,
      "m_x_5_89341": 49.96,
      "m_x_5_89342": 59,
      "m_x_5_89343": 87.1,
      "m_x_5_89344": 69,
      "m_x_5_89345": 44.98,
      "m_x_5_89724": 172.97,
      "m_x_5_2631": 58,
      "m_x_8_629": 132.21,
      "m_x_8_630": 123.27,
      "m_x_5_2603": 10.66,
      "m_x_8_633": 649.5,
      "m_x_8_635": 599.49,
      "m_x_5_5044": 4.88,
      "m_x_5_6069": 0.01,
      "m_x_5_6073": 1,
      "m_x_5_6247": 0.87,
      "m_x_5_6248": 0.77,
      "m_x_5_10028": 56.27,
      "m_x_5_31140": 399.15,
      "m_x_5_31141": 76.44,
      "m_x_5_31142": 349,
      "m_x_5_31143": 70,
      "m_x_5_40539": 222,
      "m_x_5_71129": 126.58,
      "m_x_5_71130": 150.51,
      "m_x_5_71131": 89.18,
      "m_x_5_71132": 199,
      "m_x_5_71133": 1238.45,
      "m_x_5_71134": 1998.29,
      "m_x_5_71135": 1500,
      "m_x_5_71141": 1864.97,
      "m_x_5_71143": 1590.06,
      "m_x_5_71144": 1866,
      "m_x_5_71145": 1288.39,
      "m_x_5_71146": 1500,
      "m_x_5_71147": 1999.48,
      "m_x_5_71148": 1193,
      "m_x_5_71149": 1800.99,
      "m_x_5_71150": 1628.25,
      "m_x_5_71151": 1643.59,
      "m_x_5_71152": 2222.3,
      "m_x_5_71153": 2597.11,
      "m_x_5_71159": 1700.25,
      "m_x_5_71160": 1264.91,
      "m_x_5_71165": 500,
      "m_x_5_71167": 650,
      "m_x_5_71168": 495.49,
      "m_x_5_71169": 300.16,
      "m_x_5_71170": 699.95,
      "m_x_5_71171": 687.5,
      "m_x_5_71174": 508,
      "m_x_5_71176": 1188.88,
      "m_x_5_71182": 566.41,
      "m_x_5_71184": 536,
      "m_x_5_71185": 300.86,
      "m_x_5_71187": 294.93,
      "m_x_5_71189": 40.37,
      "m_x_5_71190": 80.4,
      "m_x_5_71191": 65,
      "m_x_5_54537": 222,
      "m_x_5_89415": 850.02,
      "m_x_5_89416": 893.1,
      "m_x_5_89417": 1099.99,
      "m_x_5_89418": 875.27,
      "m_x_5_89419": 1049.95,
      "m_x_5_89420": 990.8,
      "m_x_5_89421": 858.92,
      "m_x_5_89422": 840.8,
      "m_x_5_89423": 850,
      "m_x_5_89424": 1110.86,
      "m_x_5_89425": 1079.99,
      "m_x_5_89429": 1499.93,
      "m_x_5_89431": 900.09,
      "m_x_5_90213": 15,
      "m_x_5_35004": 5.99,
      "m_x_5_35005": 5.99,
      "m_x_5_35006": 5.99,
      "m_x_5_35007": 4.43,
      "m_x_10_152": 994.25,
      "m_x_10_155": 1399.99,
      "m_x_10_159": 1099.99,
      "m_x_10_170": 23.31,
      "m_x_10_94": 299.99,
      "m_x_10_95": 299.99,
      "m_x_10_97": 299.99,
      "m_x_10_98": 299.99,
      "m_x_10_100": 299.99,
      "m_x_10_104": 299.99,
      "m_x_10_105": 299.99,
      "m_x_10_106": 299.99,
      "m_x_10_108": 299.99,
      "m_x_10_109": 299.99,
      "m_x_10_110": 299.99,
      "m_x_5_35771": 520.8,
      "m_x_5_35773": 59.43,
      "m_x_5_35774": 850.99,
      "m_x_5_35775": 376.57,
      "m_x_10_133": 499.99,
      "m_x_10_135": 499.99,
      "m_x_10_111": 299.99,
      "m_x_10_112": 299.99,
      "m_x_10_117": 894.25,
      "m_x_10_122": 499.99,
      "m_x_10_427": 1788.85,
      "m_x_10_438": 1699.99,
      "m_x_5_38373": 2000.03,
      "m_x_5_38374": 1386.73,
      "m_x_5_38927": 5.99,
      "m_x_10_681": 599.99,
      "m_x_10_685": 2888.62,
      "m_x_10_686": 1299.99,
      "m_x_10_1085": 799.99,
      "m_x_10_1277": 499.99,
      "m_x_10_1278": 499.99,
      "m_x_10_1279": 499.99,
      "m_x_10_1280": 499.99,
      "m_x_10_687": 2199.99,
      "m_x_10_688": 1299.99,
      "m_x_10_946": 999.99,
      "m_x_10_950": 799.99,
      "m_x_10_951": 699.99,
      "m_x_10_1573": 250,
      "m_x_10_1577": 290,
      "m_x_10_1587": 200,
      "m_x_10_1282": 599.99,
      "m_x_10_1283": 599.99,
      "m_x_10_1284": 599.99,
      "m_x_10_1285": 599.99,
      "m_x_10_1286": 599.99,
      "m_x_10_1454": 35.55,
      "m_x_10_1455": 120,
      "m_x_10_1456": 120,
      "m_x_10_1457": 299.99,
      "m_x_10_1458": 35.2,
      "m_x_10_2036": 1999.99,
      "m_x_10_2097": 290,
      "m_x_10_2098": 888.88,
      "m_x_10_2099": 290,
      "m_x_10_2100": 888.88,
      "m_x_10_2101": 160,
      "m_x_10_2102": 599.99,
      "m_x_10_2103": 160,
      "m_x_10_2104": 160,
      "m_x_10_2105": 160,
      "m_x_10_2106": 599.99,
      "m_x_10_2107": 160,
      "m_x_10_2230": 599.99,
      "m_x_10_2231": 599.99,
      "m_x_10_2232": 599.99,
      "m_x_10_1895": 199.99,
      "m_x_10_1896": 199.99,
      "m_x_10_1897": 199.99,
      "m_x_10_1898": 199.99,
      "m_x_10_1881": 750,
      "m_x_10_2035": 999,
      "m_x_10_2233": 599.99,
      "m_x_10_2234": 599.99,
      "m_x_10_2235": 599.99,
      "m_x_10_2236": 599.99,
      "m_x_10_2237": 599.99,
      "m_x_10_2238": 599.99,
      "m_x_10_2242": 1888.86,
      "m_x_10_2243": 1449,
      "m_x_10_2244": 1499.99,
      "m_x_5_87874": 200.83,
      "m_x_5_87872": 350.99,
      "m_x_5_31983": 0.66,
      "m_x_5_1830": 21.96,
      "m_x_5_31979": 0.67,
      "m_x_5_31981": 0.67,
      "m_x_5_31971": 0.67,
      "m_x_5_32010": 1.48,
      "m_x_5_31980": 0.66,
      "m_x_5_31982": 1.68,
      "m_x_5_35786": 5.01,
      "m_x_5_81662": 15.01,
      "m_x_5_40562": 39.99,
      "m_x_5_6250": 0.89,
      "m_x_5_6251": 1.35,
      "m_x_5_10030": 16.98,
      "m_x_5_35780": 6.4,
      "m_x_5_2871": 1.92,
      "m_x_5_3843": 3.93,
      "m_x_5_3574": 2.76
    },
    "s_changancheng": {
      "fengwangjiang": 166.54,
      "shoupijiao": 54.29,
      "qicaixian": 95.3,
      "bairanxian": 3.38,
      "fengyu_yi": 2300.64,
      "m_m_5_30852": 23.1,
      "m_m_5_30853": 127.94,
      "m_m_5_30828": 4.41,
      "m_m_5_89165": 10.64,
      "m_m_5_32000": 1.62,
      "guajian_bei": 53.12,
      "baihua_bu": 61.92,
      "guajian_yao": 72.68,
      "shuran_bu": 85.32,
      "m_m_5_32001": 0.66,
      "m_m_5_10173": 30.97,
      "wuseshi": 99.99,
      "m_m_5_30856": 17.08,
      "m_m_5_30855": 151.38,
      "geyin_zhang": 142,
      "m_m_5_89298": 21.99,
      "m_m_5_30679": 17.19,
      "m_m_5_32004": 0.67,
      "m_m_5_30847": 9.12,
      "m_m_5_30846": 3,
      "yinsi_duan": 78.22,
      "m_m_5_32003": 0.68,
      "m_m_5_30848": 17.19,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 133.63,
      "m_m_5_30845": 118.49,
      "m_m_5_31397": 9.12,
      "m_m_5_89435": 4999.99,
      "m_m_5_31253": 200,
      "m_m_5_30844": 0.25,
      "m_m_5_30873": 14.71,
      "m_m_5_90205": 12.33,
      "m_m_8_36148": 1245.13,
      "m_m_5_89474": 2254.44,
      "m_m_5_30827": 1.98,
      "m_m_5_89970": 124.5,
      "m_m_5_32014": 128.99,
      "m_m_5_31978": 0.65,
      "m_m_5_31985": 0.63,
      "lucai": 20.13,
      "m_m_5_1831": 14.99,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6.54,
      "m_m_5_71293": 25.15,
      "m_m_5_30826": 0.2,
      "m_m_5_30825": 0.03,
      "m_m_5_89171": 10.62,
      "m_m_5_31974": 0.67,
      "m_m_5_71292": 8.57,
      "m_m_5_30824": 1.7,
      "m_m_5_31967": 0.64,
      "m_m_5_71281": 12.55,
      "m_m_5_30823": 1,
      "m_m_5_89315": 799.95,
      "m_m_5_89969": 95,
      "m_m_5_31976": 0.66,
      "m_m_5_89303": 1766.75,
      "m_m_5_89971": 109.95,
      "lushui": 13.32,
      "m_m_5_30875": 0.34,
      "m_m_5_30829": 0.55,
      "m_m_5_30843": 0.5,
      "m_m_5_30874": 13.27,
      "m_m_5_30842": 0.48,
      "m_m_5_5270": 0.85,
      "m_m_5_31013": 118.47,
      "gancao": 3.74,
      "m_m_5_31012": 300,
      "m_m_5_89304": 2694.15,
      "m_m_5_26057": 1000,
      "m_m_5_89352": 378,
      "m_m_5_89350": 442.84,
      "m_m_5_71269": 156.63,
      "m_m_5_89346": 420.88,
      "m_m_5_89167": 10.64,
      "m_m_5_89348": 185,
      "m_m_5_71285": 80.05,
      "jieyuan_dan": 150.56,
      "m_m_5_30836": 2.84,
      "m_m_5_30832": 1,
      "m_m_5_30833": 1.77,
      "m_m_5_89324": 57.31,
      "m_m_5_30831": 1,
      "m_m_5_89973": 106,
      "m_m_5_31996": 0.67,
      "m_m_5_71240": 80.75,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 15.09,
      "m_m_5_30838": 1.2,
      "shanhu": 2.8,
      "m_m_5_6646": 0.68,
      "m_m_5_30835": 2.63,
      "m_m_5_89974": 80.7,
      "m_m_5_6648": 2.92,
      "m_m_5_71267": 25.15,
      "m_m_5_90029": 150,
      "m_m_5_89168": 22.46,
      "yaoyin": 140.32,
      "m_m_5_31100": 16.26,
      "shaoyao": 8.15,
      "m_m_5_90206": 119.83,
      "m_m_5_30834": 2.78,
      "m_m_5_31998": 0.59,
      "m_m_5_89328": 500,
      "m_m_5_89332": 748.23,
      "m_m_5_89340": 84.52,
      "m_m_5_89325": 575.55,
      "m_m_5_31999": 0.63,
      "m_m_5_89327": 58.53,
      "m_m_5_89966": 86.15,
      "m_m_5_31991": 0.66,
      "m_m_5_89968": 84.92,
      "m_m_5_31993": 0.68,
      "m_m_5_89376": 299.9,
      "m_m_5_89965": 65.3,
      "m_m_5_31992": 1.63,
      "m_m_5_89963": 56.4,
      "m_m_5_31994": 0.67,
      "m_m_5_89962": 67.87,
      "m_m_5_31139": 5489.99,
      "m_m_5_89964": 64.1,
      "m_m_5_10027": 57.45,
      "m_m_5_89961": 75.85,
      "tiekuang": 2.22,
      "m_m_5_30676": 2.99,
      "m_m_5_30678": 1.6,
      "m_m_5_30674": 2.91,
      "m_m_5_30675": 2.5,
      "m_m_5_89967": 75,
      "m_m_5_6246": 0.08,
      "m_m_8_25762": 9.6,
      "m_m_5_30841": 3.92,
      "m_m_5_35708": 6.48,
      "m_m_8_632": 480,
      "m_m_8_634": 480,
      "m_m_8_636": 485,
      "m_m_5_90257": 300,
      "muban": 20.45,
      "muliao": 2.44,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.66,
      "qiwuling": 23.99,
      "m_m_5_35716": 10.99,
      "m_m_5_35702": 0.65,
      "m_m_5_35715": 16.95,
      "zhuzi": 2.34,
      "m_m_5_35567": 2.47,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 16.99,
      "m_m_5_35701": 0.66,
      "m_m_5_35713": 17.99,
      "m_m_5_89260": 50000,
      "m_m_10_1880": 1158,
      "m_m_10_1882": 2249,
      "m_m_5_35717": 19.98,
      "m_m_5_52337": 994.78,
      "m_m_5_35772": 1183.3,
      "m_m_5_87917": 250.02,
      "m_m_5_87881": 7379.01,
      "zasui": 0.5,
      "g_5_30681": 0.51,
      "g_5_30680": 0.52,
      "m_x_5_89353": 556.3,
      "m_x_5_89305": 2502,
      "m_x_5_89349": 447.4,
      "m_x_5_89355": 1222.02,
      "m_x_5_89351": 488,
      "m_x_5_89357": 1100.69,
      "m_x_5_89436": 4884.69,
      "m_x_5_89438": 4772.94,
      "m_x_5_89452": 14884.97,
      "m_x_5_89439": 4084.73,
      "m_x_5_89453": 16488.74,
      "m_x_5_89440": 3887.87,
      "m_x_5_89454": 13536.73,
      "m_x_5_89441": 3477.63,
      "m_x_5_89455": 15886.46,
      "m_x_5_89443": 4677.99,
      "m_x_5_89444": 6640.31,
      "m_x_5_89458": 16666,
      "m_x_5_89445": 4247.7,
      "m_x_5_89446": 4440.11,
      "m_x_5_89329": 681.84,
      "m_x_5_89335": 995,
      "m_x_5_89330": 500.24,
      "m_x_5_89336": 2546.63,
      "m_x_5_89331": 578.48,
      "m_x_5_89337": 930.82,
      "m_x_5_89368": 648.52,
      "m_x_5_89372": 1655.3,
      "m_x_5_90436": 43.7,
      "m_x_5_89379": 3270.35,
      "m_x_5_89397": 20000,
      "m_x_5_89380": 4688.9,
      "m_x_5_90437": 69.04,
      "m_x_5_89381": 4602.97,
      "m_x_5_89383": 5587,
      "m_x_5_89384": 4386,
      "m_x_5_89385": 4898,
      "m_x_5_89386": 3900.02,
      "m_x_5_89388": 5299.99,
      "m_x_5_89406": 19985.25,
      "m_x_5_89390": 3333.07,
      "m_x_5_89408": 22450.98,
      "m_x_5_89391": 4988.15,
      "m_x_5_89392": 4000,
      "m_x_5_89393": 4500.33,
      "m_x_5_89394": 4966.71,
      "m_x_5_89395": 8800,
      "m_x_5_89396": 3799.99,
      "m_x_5_38122": 1554.61,
      "m_x_10_2229": 540,
      "m_x_5_89317": 399.36,
      "m_x_10_2241": 1321.23,
      "m_x_5_89319": 300,
      "m_x_5_89320": 300,
      "m_x_5_89426": 2045.88,
      "m_x_5_89428": 1311,
      "m_x_5_89310": 6199.63,
      "m_x_5_89347": 999.89,
      "m_x_5_89356": 1352.51,
      "m_x_5_89358": 899.99,
      "m_x_5_89326": 1200,
      "m_x_5_89334": 1300,
      "m_x_5_5232": 1.19,
      "m_x_5_5231": 3,
      "m_x_5_5230": 1.44,
      "m_x_5_5229": 2.38,
      "m_x_5_31051": 485,
      "m_x_5_31054": 495,
      "m_x_5_31055": 199.99,
      "m_x_5_71268": 106.93,
      "m_x_5_71270": 109.49,
      "m_x_5_2302": 554,
      "m_x_5_71271": 109.78,
      "m_x_5_71272": 84.93,
      "m_x_5_71273": 166.18,
      "m_x_5_71274": 130.95,
      "m_x_5_71276": 17.97,
      "m_x_5_71278": 15.55,
      "m_x_5_71279": 22,
      "m_x_5_3505": 1985.88,
      "m_x_5_71280": 12.2,
      "m_x_5_3485": 999.84,
      "m_x_5_71282": 40.9,
      "m_x_5_3236": 1896.99,
      "m_x_5_71283": 15,
      "m_x_5_71284": 126.69,
      "m_x_5_71286": 89.59,
      "m_x_5_71287": 180.6,
      "m_x_5_71288": 80.02,
      "m_x_5_71289": 18.86,
      "m_x_5_71290": 14.8,
      "m_x_5_71291": 21.87,
      "m_x_5_71294": 693.08,
      "m_x_5_71296": 490.95,
      "m_x_5_71297": 500,
      "m_x_5_71298": 44.54,
      "m_x_5_71299": 755.59,
      "m_x_5_71300": 8.83,
      "m_x_5_89316": 897.14,
      "m_x_5_89318": 1300.49,
      "m_x_5_89361": 37.05,
      "m_x_5_89362": 60.65,
      "m_x_5_89363": 79.78,
      "m_x_5_89364": 77.63,
      "m_x_5_3810": 42.51,
      "m_x_8_25": 29,
      "m_x_8_26": 28.82,
      "m_x_8_23": 23.8,
      "m_x_5_2467": 55,
      "m_x_8_37": 22.47,
      "m_x_8_38": 15.5,
      "m_x_8_69": 199,
      "m_x_8_70": 178.66,
      "m_x_5_22145": 75,
      "m_x_5_22917": 87.99,
      "m_x_5_22981": 85.35,
      "m_x_5_31252": 298.41,
      "m_x_5_31254": 222.17,
      "m_x_5_71196": 1499.99,
      "m_x_5_71198": 1800.41,
      "m_x_5_71199": 1388.76,
      "m_x_5_71200": 1993.25,
      "m_x_5_71201": 1750.01,
      "m_x_5_71202": 1299,
      "m_x_5_71203": 1880.86,
      "m_x_5_71205": 1997.29,
      "m_x_5_71206": 1888.75,
      "m_x_5_71207": 1300.91,
      "m_x_5_71214": 1500.15,
      "m_x_5_71216": 988.88,
      "m_x_5_71221": 590.05,
      "m_x_5_71222": 169.2,
      "m_x_5_71223": 880.97,
      "m_x_5_71224": 954.11,
      "m_x_5_71225": 931,
      "m_x_5_71226": 366.01,
      "m_x_5_71227": 983,
      "m_x_5_71229": 443.99,
      "m_x_5_71230": 555.11,
      "m_x_5_71239": 464.22,
      "m_x_5_89462": 1456,
      "m_x_5_89463": 1586.45,
      "m_x_5_89464": 810.52,
      "m_x_5_89465": 1191,
      "m_x_5_89466": 800.4,
      "m_x_5_89467": 1300.35,
      "m_x_5_89468": 1610.94,
      "m_x_5_89469": 1090,
      "m_x_5_89470": 1276.99,
      "m_x_5_89471": 1700.15,
      "m_x_5_89472": 1459.99,
      "m_x_5_89473": 999.22,
      "m_x_5_90289": 600,
      "m_x_5_31099": 18.52,
      "m_x_5_31103": 19.99,
      "m_x_5_31104": 20,
      "m_x_5_31105": 76.88,
      "m_x_5_31106": 35,
      "m_x_5_31107": 21.82,
      "m_x_5_31108": 33,
      "m_x_5_40538": 136.08,
      "m_x_5_71242": 105.76,
      "m_x_5_71243": 158.89,
      "m_x_5_71244": 78.03,
      "m_x_5_71245": 126.99,
      "m_x_5_71246": 173.88,
      "m_x_5_71247": 99.38,
      "m_x_5_71248": 80,
      "m_x_5_71249": 48.88,
      "m_x_5_71250": 20.69,
      "m_x_5_71251": 16,
      "m_x_5_71252": 48.95,
      "m_x_5_71253": 88.8,
      "m_x_5_71254": 44.43,
      "m_x_5_71255": 20.49,
      "m_x_5_71256": 45,
      "m_x_5_71259": 80.01,
      "m_x_5_71260": 80.06,
      "m_x_5_71261": 289.43,
      "m_x_5_71262": 110.57,
      "m_x_5_71264": 44,
      "m_x_5_71265": 41.41,
      "m_x_5_89341": 69.98,
      "m_x_5_89342": 54.99,
      "m_x_5_89343": 53.18,
      "m_x_5_89344": 59.01,
      "m_x_5_89345": 59.07,
      "m_x_5_89724": 150,
      "m_x_5_2631": 55.53,
      "m_x_8_629": 143.7,
      "m_x_8_630": 485,
      "m_x_8_631": 480,
      "m_x_5_2603": 39.6,
      "m_x_8_633": 485,
      "m_x_8_635": 485,
      "m_x_5_6069": 0.19,
      "m_x_5_6073": 1,
      "m_x_5_6247": 0.99,
      "m_x_5_6248": 0.67,
      "m_x_5_10028": 55.32,
      "m_x_5_31140": 72.81,
      "m_x_5_31141": 68.88,
      "m_x_5_31142": 555,
      "m_x_5_31143": 425.23,
      "m_x_5_40539": 485.93,
      "m_x_5_71129": 115,
      "m_x_5_71130": 120.04,
      "m_x_5_71131": 85.18,
      "m_x_5_71132": 288.88,
      "m_x_5_71133": 1227.5,
      "m_x_5_71134": 2600.5,
      "m_x_5_71135": 1440.63,
      "m_x_5_71141": 1855.84,
      "m_x_5_71144": 1300.75,
      "m_x_5_71145": 1830.11,
      "m_x_5_71147": 1800.58,
      "m_x_5_71149": 2359.77,
      "m_x_5_71150": 1560.22,
      "m_x_5_71153": 3358.78,
      "m_x_5_71160": 1907.06,
      "m_x_5_71161": 666.66,
      "m_x_5_71164": 973.01,
      "m_x_5_71166": 555.32,
      "m_x_5_71167": 787.12,
      "m_x_5_71170": 549,
      "m_x_5_71171": 360,
      "m_x_5_71172": 860.01,
      "m_x_5_71174": 699.87,
      "m_x_5_71176": 999.95,
      "m_x_5_71184": 889.99,
      "m_x_5_71185": 366.66,
      "m_x_5_71186": 318.99,
      "m_x_5_71189": 80.08,
      "m_x_5_71190": 53.65,
      "m_x_5_54537": 33.79,
      "m_x_5_89415": 1153.67,
      "m_x_5_89416": 999.99,
      "m_x_5_89417": 980.25,
      "m_x_5_89418": 1099.99,
      "m_x_5_89419": 1150,
      "m_x_5_89420": 1500,
      "m_x_5_89421": 1051,
      "m_x_5_89422": 1102.86,
      "m_x_5_89423": 1207.44,
      "m_x_5_89424": 1507.08,
      "m_x_5_89425": 1277.55,
      "m_x_5_89429": 1311.11,
      "m_x_5_89430": 1555.73,
      "m_x_5_90213": 55.5,
      "m_x_5_35004": 5.36,
      "m_x_5_35005": 2,
      "m_x_5_35006": 4.25,
      "m_x_5_35007": 4.26,
      "m_x_10_151": 1399.99,
      "m_x_10_154": 1299.99,
      "m_x_10_155": 1155.35,
      "m_x_10_159": 999.99,
      "m_x_10_161": 1999.99,
      "m_x_10_169": 1199.99,
      "m_x_10_170": 31.5,
      "m_x_10_94": 299.99,
      "m_x_10_105": 299.99,
      "m_x_10_106": 299.99,
      "m_x_10_109": 299.99,
      "m_x_10_110": 299.99,
      "m_x_5_35771": 619.24,
      "m_x_5_35773": 181.85,
      "m_x_10_143": 200,
      "m_x_10_148": 88.24,
      "m_x_10_112": 299.99,
      "m_x_10_114": 599.99,
      "m_x_10_433": 400,
      "m_x_10_434": 888.88,
      "m_x_10_492": 1999.99,
      "m_x_5_38127": 888.63,
      "m_x_5_38373": 1899.19,
      "m_x_5_38374": 1148.11,
      "m_x_5_38927": 5.15,
      "m_x_10_676": 1299.99,
      "m_x_10_677": 1999.99,
      "m_x_10_683": 999.99,
      "m_x_10_957": 999.99,
      "m_x_10_945": 735,
      "m_x_10_953": 1499.99,
      "m_x_10_955": 1299.99,
      "m_x_10_956": 999.99,
      "m_x_10_1570": 1099.99,
      "m_x_10_1775": 1530,
      "m_x_10_1453": 699.99,
      "m_x_10_1454": 24.24,
      "m_x_10_1458": 24.21,
      "m_x_10_2097": 356.96,
      "m_x_10_2098": 356.86,
      "m_x_10_2099": 356.86,
      "m_x_10_2100": 341.98,
      "m_x_10_2230": 380,
      "m_x_10_2231": 195,
      "m_x_10_2232": 570.36,
      "m_x_10_1879": 456.4,
      "m_x_10_1881": 1298,
      "m_x_10_2031": 570,
      "m_x_10_2035": 1398.85,
      "m_x_10_2233": 195,
      "m_x_10_2234": 540,
      "m_x_10_2235": 195,
      "m_x_10_2236": 540,
      "m_x_10_2237": 515,
      "m_x_10_2238": 195,
      "m_x_10_2242": 1396,
      "m_x_10_2243": 1599.98,
      "m_x_10_2244": 1599.96,
      "m_x_5_87875": 188.88,
      "m_x_5_87874": 300,
      "m_x_5_87872": 300.94,
      "m_x_5_90212": 200,
      "m_x_5_31983": 0.65,
      "m_x_5_1830": 17.14,
      "m_x_5_1832": 17.97,
      "m_x_5_32010": 2.96,
      "m_x_5_32011": 0.94,
      "m_x_5_31982": 0.64,
      "m_x_5_39235": 500,
      "m_x_5_54059": 1,
      "m_x_5_6250": 1.19,
      "m_x_5_6251": 1.09,
      "m_x_5_10030": 18,
      "m_x_5_35780": 6.99,
      "m_x_5_3573": 0.5,
      "m_x_5_3574": 2.44
    },
    "s_douzhuang": {
      "fengwangjiang": 170.12,
      "shoupijiao": 61.36,
      "qicaixian": 110.79,
      "bairanxian": 3.44,
      "fengyu_yi": 880,
      "m_m_5_30852": 22,
      "m_m_5_30853": 117.19,
      "m_m_5_30828": 5.87,
      "m_m_5_32000": 0.68,
      "guajian_bei": 54.99,
      "baihua_bu": 52.72,
      "guajian_yao": 88.01,
      "shuran_bu": 87.4,
      "m_m_5_32001": 0.59,
      "shuran_bag": 39.98,
      "m_m_5_10173": 31.87,
      "wuseshi": 116.98,
      "m_m_5_30856": 19.18,
      "m_m_5_30855": 152.33,
      "geyin_zhang": 180.66,
      "m_m_5_89298": 20.28,
      "m_m_5_30679": 18.1,
      "m_m_5_32004": 0.65,
      "m_m_5_30847": 11.9,
      "m_m_5_30846": 1.97,
      "yinsi_duan": 85,
      "m_m_5_32003": 0.6,
      "m_m_5_30848": 18.18,
      "m_m_5_32002": 0.67,
      "m_m_5_30850": 111.91,
      "m_m_5_30845": 119.96,
      "m_m_5_31397": 3.65,
      "m_m_5_89433": 3249.87,
      "m_m_5_89435": 3150.77,
      "m_m_5_30844": 0.28,
      "m_m_5_90210": 87.14,
      "m_m_5_35718": 16.19,
      "m_m_5_30873": 18.03,
      "m_m_5_90205": 9.25,
      "m_m_8_614": 566.33,
      "shanshui_juan": 200,
      "m_m_5_3779": 9.99,
      "m_m_8_36148": 666.76,
      "m_m_5_89475": 1999,
      "m_m_5_89474": 2971.72,
      "m_m_5_30827": 2.15,
      "m_m_5_89970": 114.15,
      "m_m_5_32014": 139.99,
      "m_m_5_31978": 0.67,
      "m_m_5_31985": 0.69,
      "lucai": 16.66,
      "m_m_5_1831": 12.04,
      "m_m_5_31973": 0.6,
      "m_m_5_30849": 6.06,
      "m_m_5_71293": 41,
      "m_m_5_30826": 0.99,
      "m_m_5_89171": 10.74,
      "m_m_5_31974": 0.68,
      "m_m_5_71292": 22,
      "m_m_5_30824": 0.2,
      "m_m_5_71281": 7.58,
      "m_m_5_30823": 0.2,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 36.11,
      "m_m_5_89315": 979.32,
      "m_m_5_89969": 96,
      "m_m_5_31976": 0.68,
      "m_m_5_89303": 2098.65,
      "m_m_5_89971": 117,
      "lushui": 14.9,
      "m_m_5_30875": 0.95,
      "m_m_5_30829": 0.99,
      "m_m_5_30843": 0.41,
      "m_m_5_30874": 28,
      "m_m_5_30842": 0.4,
      "m_m_5_5270": 1.55,
      "m_m_5_31970": 0.67,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 126,
      "gancao": 4.98,
      "m_m_5_31012": 219.82,
      "m_m_5_89172": 22.49,
      "m_m_5_26057": 1666.66,
      "m_m_5_26231": 5.94,
      "m_m_5_89352": 350.11,
      "m_m_5_89350": 547.79,
      "m_m_5_71269": 95.41,
      "m_m_5_89346": 401.46,
      "m_m_5_89167": 10.63,
      "m_m_5_89348": 197.43,
      "m_m_5_71285": 132.67,
      "jieyuan_dan": 150.41,
      "m_m_5_30836": 0.87,
      "m_m_5_30832": 1.72,
      "m_m_5_30833": 2.48,
      "m_m_5_89324": 76,
      "m_m_5_30831": 3.79,
      "m_m_5_89973": 130.41,
      "m_m_5_31996": 0.68,
      "m_m_5_71240": 98,
      "m_m_5_31995": 0.68,
      "m_m_5_71266": 50,
      "m_m_5_30838": 1,
      "shanhu": 3.65,
      "m_m_5_6646": 1.94,
      "m_m_5_30835": 3.16,
      "m_m_5_89974": 64.11,
      "m_m_5_71267": 88.17,
      "m_m_5_90029": 990,
      "m_m_5_89168": 22.49,
      "yaoyin": 110.03,
      "m_m_5_31100": 44.99,
      "m_m_5_89322": 550,
      "shaoyao": 2.53,
      "m_m_5_90206": 50,
      "m_m_5_30834": 2.77,
      "m_m_5_31998": 0.68,
      "m_m_5_89328": 535.28,
      "m_m_5_89340": 84.02,
      "m_m_5_89325": 571.6,
      "m_m_5_71258": 56.59,
      "m_m_5_31999": 0.63,
      "m_m_5_89327": 57.49,
      "m_m_5_89966": 55,
      "m_m_5_10176": 3.4,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 135.1,
      "m_m_5_89968": 106.99,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 196.92,
      "m_m_5_89965": 95.24,
      "m_m_5_31992": 0.67,
      "m_m_5_89375": 109.44,
      "m_m_5_89963": 71.75,
      "m_m_5_89169": 10.63,
      "m_m_5_31994": 0.7,
      "m_m_5_89962": 50.26,
      "m_m_5_31139": 4050,
      "m_m_5_89964": 48.75,
      "m_m_5_10027": 53.7,
      "m_m_5_89961": 75.88,
      "tiekuang": 3.03,
      "m_m_5_30676": 3.46,
      "m_m_5_30678": 1.73,
      "m_m_5_30674": 4.55,
      "m_m_5_30675": 3.91,
      "m_m_5_89967": 78.81,
      "m_m_5_89367": 2398,
      "m_m_5_6246": 0.11,
      "m_m_5_6249": 1.38,
      "m_m_8_25762": 5.25,
      "m_m_5_30841": 3.32,
      "m_m_5_35708": 6.49,
      "m_m_8_632": 300.03,
      "m_m_8_636": 300.18,
      "m_m_5_90353": 2000.5,
      "m_m_5_2578": 9.99,
      "m_m_5_6068": 0.01,
      "muban": 20.97,
      "muliao": 4.29,
      "m_m_5_35703": 0.67,
      "qiwuling": 34,
      "m_m_5_35716": 16.85,
      "m_m_5_35715": 17.92,
      "zhuzi": 2.8,
      "m_m_5_35567": 2.5,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 35,
      "m_m_5_35701": 0.6,
      "m_m_5_35713": 25.73,
      "m_m_5_35705": 0.66,
      "m_m_10_948": 555.43,
      "m_m_10_1779": 859.97,
      "m_m_10_2034": 1199.98,
      "m_m_5_35717": 1.98,
      "m_m_10_2037": 1279.97,
      "m_m_5_52337": 1855.3,
      "m_m_5_35772": 996.81,
      "m_m_5_87917": 254.1,
      "zasui": 0.43,
      "g_5_30681": 1,
      "g_5_30680": 0.4,
      "m_x_5_89353": 489.42,
      "m_x_5_89305": 3655.13,
      "m_x_5_89351": 574.93,
      "m_x_5_89434": 2777.12,
      "m_x_5_89436": 3665.37,
      "m_x_5_89450": 18054.71,
      "m_x_5_89438": 3627.2,
      "m_x_5_89439": 2940.34,
      "m_x_5_89441": 3196.39,
      "m_x_5_89455": 20135.29,
      "m_x_5_89443": 3600.98,
      "m_x_5_89444": 3400.37,
      "m_x_5_89445": 3580.96,
      "m_x_5_89329": 633.64,
      "m_x_5_89335": 1350.05,
      "m_x_5_89331": 520.6,
      "m_x_5_89337": 951,
      "m_x_5_89368": 519.99,
      "m_x_5_89372": 1366.11,
      "m_x_5_89369": 556.99,
      "m_x_5_89373": 1887.97,
      "m_x_5_90436": 69.67,
      "m_x_5_89379": 3196.22,
      "m_x_5_89380": 3400.27,
      "m_x_5_90437": 54.65,
      "m_x_5_89384": 3286.09,
      "m_x_5_89385": 3997,
      "m_x_5_89388": 3286.46,
      "m_x_5_89389": 3300.65,
      "m_x_5_89391": 3499.12,
      "m_x_5_89393": 4200,
      "m_x_5_89394": 3900.73,
      "m_x_5_89396": 3199,
      "m_x_10_2229": 398.98,
      "m_x_5_89317": 698,
      "m_x_10_2028": 999,
      "m_x_10_2241": 1299.98,
      "m_x_5_89319": 72.5,
      "m_x_5_89320": 699.91,
      "m_x_5_89426": 1114.81,
      "m_x_5_89427": 1994.59,
      "m_x_5_89428": 1960.67,
      "m_x_5_89310": 7985,
      "m_x_5_89347": 978.01,
      "m_x_5_89356": 1200,
      "m_x_5_89358": 985.3,
      "m_x_5_89326": 842.13,
      "m_x_5_89334": 1682.31,
      "m_x_5_26232": 0.94,
      "m_x_5_5232": 1.49,
      "m_x_5_5231": 1.06,
      "m_x_5_5230": 22,
      "m_x_5_5229": 0.88,
      "m_x_5_31050": 5,
      "m_x_5_2304": 12221.01,
      "m_x_5_31051": 1583.16,
      "m_x_5_31055": 10000,
      "m_x_5_2299": 14000.02,
      "m_x_5_31056": 10000,
      "m_x_5_31057": 498.77,
      "m_x_5_31058": 3.3,
      "m_x_5_31059": 4111,
      "m_x_5_2305": 7000,
      "m_x_5_31060": 220.08,
      "m_x_5_31062": 1888.88,
      "m_x_5_71268": 193.49,
      "m_x_5_71270": 99.43,
      "m_x_5_2302": 988,
      "m_x_5_71271": 86.74,
      "m_x_5_71272": 145.26,
      "m_x_5_71273": 145.26,
      "m_x_5_71274": 122.02,
      "m_x_5_71275": 80.39,
      "m_x_5_71276": 19.25,
      "m_x_5_71278": 8.97,
      "m_x_5_71279": 8,
      "m_x_5_3505": 10000,
      "m_x_5_71280": 16,
      "m_x_5_3485": 148.87,
      "m_x_5_71282": 9.99,
      "m_x_5_71283": 20.97,
      "m_x_5_71284": 91.2,
      "m_x_5_71286": 91.54,
      "m_x_5_71287": 167.63,
      "m_x_5_71288": 150.7,
      "m_x_5_71289": 38.8,
      "m_x_5_71290": 13.99,
      "m_x_5_71291": 14,
      "m_x_5_71294": 750.24,
      "m_x_5_71295": 480,
      "m_x_5_71296": 530,
      "m_x_5_71297": 289,
      "m_x_5_71298": 44.17,
      "m_x_5_71300": 8.99,
      "m_x_5_89316": 1199.48,
      "m_x_5_89318": 1450,
      "m_x_5_89361": 62.43,
      "m_x_5_89362": 50.51,
      "m_x_5_89363": 55.79,
      "m_x_5_89364": 130.96,
      "m_x_5_89366": 104,
      "m_x_8_616": 499,
      "m_x_8_617": 300.12,
      "m_x_5_3810": 43.65,
      "m_x_8_26": 18.64,
      "m_x_5_3782": 2,
      "m_x_8_621": 507.89,
      "m_x_8_622": 688,
      "m_x_8_623": 466.66,
      "m_x_8_627": 499.92,
      "m_x_5_2467": 45.51,
      "m_x_8_37": 1.01,
      "m_x_5_6077": 1,
      "m_x_8_31": 2.93,
      "m_x_8_69": 99.12,
      "m_x_8_70": 98.6,
      "m_x_5_22145": 75.69,
      "m_x_5_22917": 79,
      "m_x_5_22981": 98.65,
      "m_x_5_31252": 224,
      "m_x_5_31254": 66.66,
      "m_x_5_71193": 999.9,
      "m_x_5_71194": 2641.04,
      "m_x_5_71195": 2316.37,
      "m_x_5_71196": 950.82,
      "m_x_5_71198": 1188.68,
      "m_x_5_71199": 1111.54,
      "m_x_5_71200": 1620.29,
      "m_x_5_71201": 1106.09,
      "m_x_5_71203": 1800.66,
      "m_x_5_71204": 1136.18,
      "m_x_5_71205": 920.92,
      "m_x_5_71206": 1710.11,
      "m_x_5_71207": 1550.79,
      "m_x_5_71214": 1000,
      "m_x_5_71217": 990,
      "m_x_5_71219": 175.79,
      "m_x_5_71221": 200.52,
      "m_x_5_71222": 254.99,
      "m_x_5_71223": 174.07,
      "m_x_5_71224": 158.58,
      "m_x_5_71225": 200.11,
      "m_x_5_71226": 255.1,
      "m_x_5_71227": 175.85,
      "m_x_5_71228": 158.86,
      "m_x_5_71229": 200.15,
      "m_x_5_71230": 496.13,
      "m_x_5_71231": 183.99,
      "m_x_5_71239": 313.5,
      "m_x_5_89461": 798.88,
      "m_x_5_89462": 1237.61,
      "m_x_5_89463": 854.26,
      "m_x_5_89464": 745.02,
      "m_x_5_89465": 1311.11,
      "m_x_5_89466": 912.38,
      "m_x_5_89467": 999.88,
      "m_x_5_89468": 1111.11,
      "m_x_5_89469": 1000,
      "m_x_5_89470": 1824.68,
      "m_x_5_89471": 2999,
      "m_x_5_89472": 1931.13,
      "m_x_5_89473": 1899.44,
      "m_x_5_90289": 558.53,
      "m_x_5_31099": 39.93,
      "m_x_5_31103": 9.4,
      "m_x_5_31104": 40.62,
      "m_x_5_31105": 96.12,
      "m_x_5_31106": 33.63,
      "m_x_5_31107": 89.86,
      "m_x_5_31108": 98.03,
      "m_x_5_40538": 68.9,
      "m_x_5_71242": 186.9,
      "m_x_5_71243": 173.65,
      "m_x_5_71244": 187.25,
      "m_x_5_71245": 107.71,
      "m_x_5_71246": 198.99,
      "m_x_5_71247": 101.53,
      "m_x_5_71248": 95.69,
      "m_x_5_71249": 66.17,
      "m_x_5_71250": 20,
      "m_x_5_71251": 63.85,
      "m_x_5_71252": 17,
      "m_x_5_71253": 50,
      "m_x_5_71254": 44.88,
      "m_x_5_71255": 90.82,
      "m_x_5_71256": 68.54,
      "m_x_5_71259": 101.61,
      "m_x_5_71260": 181.08,
      "m_x_5_71261": 114.5,
      "m_x_5_71262": 80.6,
      "m_x_5_71263": 88.25,
      "m_x_5_71264": 41.31,
      "m_x_5_71265": 51.51,
      "m_x_5_89341": 59.99,
      "m_x_5_89342": 56.59,
      "m_x_5_89343": 89.26,
      "m_x_5_89345": 68.95,
      "m_x_5_89724": 900,
      "m_x_5_2589": 10.99,
      "m_x_5_2631": 10.92,
      "m_x_8_629": 252.46,
      "m_x_8_631": 588.88,
      "m_x_5_2603": 5.47,
      "m_x_8_635": 100.99,
      "m_x_5_6076": 0.75,
      "m_x_5_6073": 0.01,
      "m_x_5_6247": 1,
      "m_x_5_6248": 1.55,
      "m_x_5_10028": 69.65,
      "m_x_5_31140": 188.42,
      "m_x_5_40539": 81.54,
      "m_x_5_71129": 125.3,
      "m_x_5_71130": 109,
      "m_x_5_71131": 98.01,
      "m_x_5_71133": 1057.7,
      "m_x_5_71134": 1830.01,
      "m_x_5_71135": 1600.52,
      "m_x_5_71137": 2800.99,
      "m_x_5_71139": 2258.04,
      "m_x_5_71140": 1400,
      "m_x_5_71142": 1290,
      "m_x_5_71143": 1800.85,
      "m_x_5_71144": 1709.43,
      "m_x_5_71145": 1040.42,
      "m_x_5_71146": 1685,
      "m_x_5_71147": 1610.72,
      "m_x_5_71148": 1100.03,
      "m_x_5_71149": 2243.68,
      "m_x_5_71150": 1443.88,
      "m_x_5_71151": 1210.95,
      "m_x_5_71152": 2491.73,
      "m_x_5_71159": 1995.74,
      "m_x_5_71165": 180,
      "m_x_5_71166": 200.11,
      "m_x_5_71167": 253.62,
      "m_x_5_71168": 175.85,
      "m_x_5_71169": 158.79,
      "m_x_5_71170": 200.57,
      "m_x_5_71171": 255.79,
      "m_x_5_71172": 175.89,
      "m_x_5_71173": 158.68,
      "m_x_5_71174": 200.01,
      "m_x_5_71175": 553.88,
      "m_x_5_71176": 175.55,
      "m_x_5_71184": 159.99,
      "m_x_5_71185": 200.12,
      "m_x_5_71186": 261.65,
      "m_x_5_71189": 58.34,
      "m_x_5_71190": 200.63,
      "m_x_5_71191": 80.01,
      "m_x_5_54537": 59.06,
      "m_x_5_89415": 897,
      "m_x_5_89416": 880,
      "m_x_5_89417": 967,
      "m_x_5_89418": 1111,
      "m_x_5_89420": 997.01,
      "m_x_5_89421": 1037.06,
      "m_x_5_89422": 800.48,
      "m_x_5_89423": 780.99,
      "m_x_5_89425": 1514,
      "m_x_5_89429": 1435,
      "m_x_5_89430": 1444.15,
      "m_x_5_89431": 1573.76,
      "m_x_5_90213": 10.06,
      "m_x_5_35004": 3.88,
      "m_x_5_35005": 2.8,
      "m_x_5_35006": 3,
      "m_x_5_35007": 2.97,
      "m_x_5_35044": 0.17,
      "m_x_10_155": 1399,
      "m_x_10_105": 888,
      "m_x_10_110": 90.11,
      "m_x_5_35771": 579,
      "m_x_5_35773": 999.38,
      "m_x_5_35774": 1467.81,
      "m_x_5_35775": 260.52,
      "m_x_10_133": 93.62,
      "m_x_10_113": 31.99,
      "m_x_10_120": 8.88,
      "m_x_10_125": 719.99,
      "m_x_10_129": 709.99,
      "m_x_10_421": 1100,
      "m_x_10_469": 2099.99,
      "m_x_5_38127": 1888,
      "m_x_5_38373": 2554.39,
      "m_x_5_38374": 2400.49,
      "m_x_5_38927": 5.28,
      "m_x_10_674": 1270,
      "m_x_10_676": 865.92,
      "m_x_10_684": 2350,
      "m_x_10_685": 2819.99,
      "m_x_10_957": 688.2,
      "m_x_10_1083": 550,
      "m_x_10_1085": 555,
      "m_x_10_1086": 888.21,
      "m_x_10_945": 928.57,
      "m_x_10_946": 448.88,
      "m_x_10_947": 886,
      "m_x_10_949": 999,
      "m_x_10_954": 1990.99,
      "m_x_10_955": 780,
      "m_x_10_1573": 888,
      "m_x_10_1575": 999,
      "m_x_10_1576": 999,
      "m_x_10_1578": 999,
      "m_x_10_1774": 994.99,
      "m_x_10_1453": 244.9,
      "m_x_10_1454": 33.8,
      "m_x_10_1455": 27.16,
      "m_x_10_1456": 28.38,
      "m_x_10_1457": 30,
      "m_x_10_1458": 34.05,
      "m_x_10_2036": 1289.97,
      "m_x_10_2097": 888.66,
      "m_x_10_2098": 389.99,
      "m_x_10_2099": 888.46,
      "m_x_10_2232": 327.98,
      "m_x_10_1897": 98.98,
      "m_x_10_1898": 123.09,
      "m_x_10_2029": 686,
      "m_x_10_2030": 687,
      "m_x_10_2031": 999,
      "m_x_10_2033": 999.85,
      "m_x_10_2035": 1199.97,
      "m_x_5_87875": 250.31,
      "m_x_5_87874": 350.71,
      "m_x_5_87873": 588.93,
      "m_x_5_87871": 233.4,
      "m_x_5_87870": 233.5,
      "m_x_5_87867": 588.88,
      "m_x_5_87862": 588.88,
      "m_x_5_87854": 587,
      "m_x_5_87804": 188.88,
      "m_x_5_32010": 1.99,
      "m_x_5_31982": 0.66,
      "m_x_5_36491": 2,
      "m_x_5_41556": 1.92,
      "m_x_5_47758": 26.67,
      "m_x_5_54059": 1,
      "m_x_5_85795": 300.81,
      "m_x_5_40562": 36.99,
      "m_x_5_6250": 0.79,
      "m_x_5_6251": 0.98,
      "m_x_5_35780": 6.35,
      "m_x_5_3573": 0.39,
      "m_x_5_3843": 3.99,
      "m_x_5_3574": 1.1
    },
    "s_qiankun": {
      "fengwangjiang": 177.45,
      "shoupijiao": 61.34,
      "qicaixian": 112,
      "bairanxian": 3.55,
      "fengyu_yi": 1498.13,
      "m_m_5_30852": 24.56,
      "m_m_5_30853": 115.6,
      "m_m_5_30828": 7.71,
      "m_m_5_89165": 10.63,
      "m_m_5_32000": 0.66,
      "guajian_bei": 54,
      "baihua_bu": 63.99,
      "guajian_yao": 72.85,
      "shuran_bu": 64.54,
      "m_m_5_32001": 0.66,
      "shuran_bag": 23.32,
      "m_m_5_10173": 32.99,
      "jinfeng_bag": 8500,
      "wuseshi": 94.76,
      "m_m_5_30856": 17.48,
      "m_m_5_30855": 162.98,
      "geyin_zhang": 127.88,
      "m_m_5_89298": 22.92,
      "m_m_5_30679": 19.28,
      "m_m_5_32004": 0.68,
      "m_m_5_30847": 9.3,
      "m_m_5_30846": 1.22,
      "yinsi_duan": 109.65,
      "m_m_5_32003": 0.58,
      "m_m_5_30848": 18.1,
      "m_m_5_32002": 0.69,
      "m_m_5_30850": 137.84,
      "m_m_5_30845": 137.71,
      "m_m_5_31397": 1,
      "m_m_5_89433": 3600.36,
      "m_m_5_89435": 3887.33,
      "m_m_5_31253": 200,
      "m_m_5_30844": 0.2,
      "m_m_5_90210": 186.21,
      "m_m_5_35718": 16.18,
      "m_m_5_35719": 32.48,
      "m_m_5_30873": 16.8,
      "m_m_5_90205": 20,
      "m_m_8_614": 319.8,
      "shanshui_juan": 199.4,
      "m_m_5_3819": 100.74,
      "m_m_8_36148": 885.97,
      "m_m_5_89474": 1288.83,
      "m_m_5_3820": 1.5,
      "m_m_5_30827": 1.3,
      "m_m_5_89970": 120.9,
      "m_m_5_32014": 123.17,
      "m_m_5_31978": 0.67,
      "m_m_5_31985": 0.68,
      "lucai": 17.47,
      "m_m_5_1831": 17,
      "m_m_5_31973": 0.66,
      "m_m_5_30849": 6.76,
      "m_m_5_71293": 38,
      "m_m_5_30826": 0.55,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.77,
      "m_m_5_31974": 0.65,
      "m_m_5_31968": 0.55,
      "m_m_5_71292": 30.49,
      "m_m_5_30824": 0.19,
      "m_m_5_31967": 0.69,
      "m_m_5_71281": 25.93,
      "m_m_5_30823": 2.41,
      "m_m_5_31969": 0.5,
      "m_m_5_71277": 24.69,
      "m_m_5_89315": 995.85,
      "m_m_5_89969": 98.29,
      "m_m_5_31976": 0.68,
      "m_m_5_89303": 1995.9,
      "m_m_5_89971": 129.61,
      "lushui": 15.2,
      "m_m_5_30875": 1.29,
      "m_m_5_30829": 0.96,
      "m_m_5_30843": 0.37,
      "m_m_5_30874": 16.24,
      "m_m_5_30842": 0.3,
      "m_m_5_5270": 0.97,
      "m_m_5_31970": 0.66,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 139.95,
      "gancao": 8,
      "m_m_5_31012": 264.09,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 2348.04,
      "m_m_5_26057": 1333.8,
      "m_m_5_26231": 18.2,
      "m_m_5_89352": 345.63,
      "m_m_5_89350": 495.8,
      "m_m_5_71269": 92.38,
      "m_m_5_89346": 428,
      "m_m_5_89167": 10.73,
      "m_m_5_89348": 147.43,
      "m_m_5_71285": 80.04,
      "jieyuan_dan": 64.99,
      "m_m_5_30836": 1.2,
      "m_m_5_30832": 2.62,
      "m_m_5_30833": 1.99,
      "m_m_5_89324": 55.15,
      "m_m_5_30831": 2.61,
      "m_m_5_89973": 84.93,
      "m_m_5_31996": 0.68,
      "m_m_5_71241": 63.58,
      "m_m_5_71240": 87.67,
      "m_m_5_31995": 0.62,
      "m_m_5_71266": 40.42,
      "m_m_5_30838": 1.86,
      "shanhu": 2.99,
      "m_m_5_6646": 1.98,
      "m_m_5_89333": 646.53,
      "m_m_5_30835": 3.94,
      "m_m_5_89974": 61.67,
      "m_m_5_6648": 3.69,
      "m_m_5_71267": 44.49,
      "m_m_5_90029": 460,
      "m_m_5_89168": 22.99,
      "yaoyin": 110,
      "m_m_5_31100": 12,
      "m_m_5_89322": 600,
      "shaoyao": 3.25,
      "m_m_5_90206": 9,
      "m_m_5_30834": 3.79,
      "m_m_5_31998": 0.69,
      "m_m_5_89328": 519.11,
      "m_m_5_89332": 440.5,
      "m_m_5_89340": 65.8,
      "m_m_5_89325": 509.83,
      "m_m_5_71258": 99.28,
      "m_m_5_31999": 0.66,
      "m_m_5_89327": 59.15,
      "m_m_5_89966": 50.34,
      "m_m_5_10176": 2.37,
      "m_m_5_31991": 0.68,
      "m_m_5_89377": 541.51,
      "m_m_5_89968": 67.32,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 121,
      "m_m_5_89965": 67.08,
      "m_m_5_31992": 0.64,
      "m_m_5_89375": 285,
      "m_m_5_89963": 68.87,
      "m_m_5_71188": 310.49,
      "m_m_5_31994": 0.74,
      "m_m_5_89962": 40.01,
      "m_m_5_31139": 3999.99,
      "m_m_5_89964": 65.61,
      "m_m_5_10027": 55.66,
      "m_m_5_89961": 60,
      "tiekuang": 3.68,
      "m_m_5_30676": 3.47,
      "m_m_5_30678": 1.93,
      "m_m_5_30674": 3.49,
      "m_m_5_30675": 4.6,
      "m_m_5_89967": 60.74,
      "m_m_5_6246": 0.04,
      "m_m_5_6249": 0.8,
      "m_m_5_32787": 1,
      "m_m_8_25762": 45,
      "m_m_5_30841": 9.03,
      "m_m_5_10172": 31.99,
      "m_m_5_90032": 10000,
      "m_m_8_636": 50,
      "m_m_5_90353": 2999.1,
      "m_m_5_90257": 59.48,
      "muban": 25.06,
      "muliao": 3.95,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.67,
      "qiwuling": 24.07,
      "m_m_5_35716": 15.03,
      "m_m_5_35702": 0.59,
      "m_m_5_35715": 19.99,
      "zhuzi": 3.13,
      "m_m_5_35567": 2.45,
      "m_m_5_35704": 0.6,
      "m_m_5_35714": 23.55,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 30.57,
      "m_m_5_35705": 0.65,
      "m_m_5_89260": 54550,
      "m_m_10_93": 23.42,
      "m_m_5_35717": 2.26,
      "m_m_10_164": 92.97,
      "m_m_5_52337": 999.76,
      "m_m_5_40232": 2329.95,
      "m_m_5_35772": 849.27,
      "m_m_5_87917": 243,
      "m_m_5_87881": 8999,
      "zasui": 0.29,
      "g_5_30681": 0.47,
      "g_5_30680": 0.63,
      "m_x_5_89353": 498.07,
      "m_x_5_89359": 900,
      "m_x_5_89305": 2478.83,
      "m_x_5_89349": 549.11,
      "m_x_5_89355": 1100.89,
      "m_x_5_89351": 250.3,
      "m_x_5_89357": 1354.6,
      "m_x_5_89434": 3166.99,
      "m_x_5_89448": 21999,
      "m_x_5_89436": 5617.73,
      "m_x_5_89450": 21288.88,
      "m_x_5_89438": 6178.87,
      "m_x_5_89452": 17000,
      "m_x_5_89439": 3795.67,
      "m_x_5_89453": 19953.66,
      "m_x_5_89440": 3980.76,
      "m_x_5_89454": 18781.71,
      "m_x_5_89441": 3268.7,
      "m_x_5_89455": 19975.95,
      "m_x_5_89443": 3900.95,
      "m_x_5_89458": 18888.7,
      "m_x_5_89445": 3500.02,
      "m_x_5_89446": 3998,
      "m_x_5_89329": 445.98,
      "m_x_5_89335": 888.97,
      "m_x_5_89330": 432.21,
      "m_x_5_89336": 1080,
      "m_x_5_89331": 510.88,
      "m_x_5_89337": 1284.43,
      "m_x_5_89368": 497.24,
      "m_x_5_89372": 1488,
      "m_x_5_89369": 1229.19,
      "m_x_5_89373": 1695.12,
      "m_x_5_90436": 49,
      "m_x_5_89379": 3977.63,
      "m_x_5_89380": 4745.46,
      "m_x_5_90437": 40,
      "m_x_5_89381": 6999.99,
      "m_x_5_89383": 2787.99,
      "m_x_5_89384": 3773.65,
      "m_x_5_89385": 3000,
      "m_x_5_89386": 3399.75,
      "m_x_5_89388": 4399,
      "m_x_5_89406": 16599.52,
      "m_x_5_89407": 16400,
      "m_x_5_89390": 4389.45,
      "m_x_5_89391": 4312.93,
      "m_x_5_89392": 3471.55,
      "m_x_5_89393": 4196.72,
      "m_x_5_89394": 4179.57,
      "m_x_5_89395": 4500,
      "m_x_5_89396": 4769.12,
      "m_x_10_157": 600.91,
      "m_x_5_38122": 884.55,
      "m_x_10_1894": 90.74,
      "m_x_10_2229": 400,
      "m_x_5_89317": 878.39,
      "m_x_10_2241": 1258.78,
      "m_x_5_89319": 170.85,
      "m_x_5_89320": 400,
      "m_x_5_89426": 2340.65,
      "m_x_5_89427": 1150.23,
      "m_x_5_89428": 1224.99,
      "m_x_5_89310": 12447.78,
      "m_x_5_89347": 779.98,
      "m_x_5_89356": 900.94,
      "m_x_5_89358": 1099.99,
      "m_x_5_89447": 16666.55,
      "m_x_5_89323": 888,
      "m_x_5_89326": 924.96,
      "m_x_5_89334": 1621.32,
      "m_x_5_89338": 999,
      "m_x_5_89339": 800,
      "m_x_5_26232": 2.69,
      "m_x_5_5232": 3.88,
      "m_x_5_5231": 2.42,
      "m_x_5_5230": 4.04,
      "m_x_5_5229": 2.89,
      "m_x_5_31050": 21.77,
      "m_x_5_2304": 9000,
      "m_x_5_31051": 335.8,
      "m_x_5_31052": 404.19,
      "m_x_5_31054": 420.39,
      "m_x_5_31055": 131,
      "m_x_5_2299": 8499.81,
      "m_x_5_31056": 10000,
      "m_x_5_2300": 12666.45,
      "m_x_5_31057": 1000.13,
      "m_x_5_31058": 0.37,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 2673.3,
      "m_x_5_31060": 1000.77,
      "m_x_5_31061": 1000.15,
      "m_x_5_31062": 1000.45,
      "m_x_5_71268": 107.76,
      "m_x_5_71270": 87.58,
      "m_x_5_2302": 1388.66,
      "m_x_5_71271": 93.43,
      "m_x_5_71272": 87.46,
      "m_x_5_71273": 188.09,
      "m_x_5_71274": 97.19,
      "m_x_5_71275": 90.09,
      "m_x_5_71276": 50.73,
      "m_x_5_71278": 23.79,
      "m_x_5_71279": 44.54,
      "m_x_5_3505": 3198.7,
      "m_x_5_71280": 45.01,
      "m_x_5_71282": 24.09,
      "m_x_5_3236": 2299.81,
      "m_x_5_71283": 25.91,
      "m_x_5_2292": 3800,
      "m_x_5_71284": 87.38,
      "m_x_5_71286": 80.27,
      "m_x_5_71287": 82.56,
      "m_x_5_71288": 89.82,
      "m_x_5_71289": 30.81,
      "m_x_5_71290": 24.18,
      "m_x_5_71291": 30.13,
      "m_x_5_71294": 560,
      "m_x_5_71295": 450,
      "m_x_5_71296": 380.49,
      "m_x_5_71297": 297.92,
      "m_x_5_71298": 30.97,
      "m_x_5_71299": 300.23,
      "m_x_5_71300": 8.88,
      "m_x_5_89316": 1000.73,
      "m_x_5_89318": 1400.58,
      "m_x_5_89361": 56.06,
      "m_x_5_89362": 49.23,
      "m_x_5_89363": 90,
      "m_x_5_89364": 100,
      "m_x_5_89365": 140,
      "m_x_8_618": 599.29,
      "m_x_8_616": 250.83,
      "m_x_8_617": 399,
      "m_x_5_3810": 79,
      "m_x_8_25": 34.57,
      "m_x_8_26": 28.4,
      "m_x_8_21": 0.26,
      "m_x_5_3782": 7.93,
      "m_x_5_3797": 1.22,
      "m_x_5_2433": 11.99,
      "m_x_8_621": 499.99,
      "m_x_8_623": 865,
      "m_x_8_22": 25.68,
      "m_x_8_23": 25.65,
      "m_x_8_24": 1.98,
      "m_x_8_28": 0.7,
      "m_x_8_626": 455,
      "m_x_8_627": 399.99,
      "m_x_5_2467": 15.86,
      "m_x_8_30": 3.44,
      "m_x_8_37": 24.98,
      "m_x_5_5245": 83.38,
      "m_x_5_5246": 21.83,
      "m_x_8_31": 4.08,
      "m_x_8_69": 114.34,
      "m_x_8_70": 100.99,
      "m_x_5_22145": 59.82,
      "m_x_5_22917": 85.78,
      "m_x_5_22981": 117.46,
      "m_x_5_71193": 999.92,
      "m_x_5_71194": 1650.09,
      "m_x_5_71195": 1501.12,
      "m_x_5_71196": 1050.01,
      "m_x_5_71198": 1596.78,
      "m_x_5_71199": 1490.44,
      "m_x_5_71200": 1720.01,
      "m_x_5_71201": 1150.63,
      "m_x_5_71202": 1300,
      "m_x_5_71203": 2019.92,
      "m_x_5_71204": 1200.06,
      "m_x_5_71205": 1119.37,
      "m_x_5_71206": 1990.8,
      "m_x_5_71207": 1400,
      "m_x_5_71214": 1318,
      "m_x_5_71215": 1901.27,
      "m_x_5_71216": 354.13,
      "m_x_5_71219": 428.01,
      "m_x_5_71221": 597.47,
      "m_x_5_71225": 655.12,
      "m_x_5_71226": 798.44,
      "m_x_5_71227": 478.88,
      "m_x_5_71229": 329.98,
      "m_x_5_71230": 396.1,
      "m_x_5_71231": 568.38,
      "m_x_5_71234": 988.88,
      "m_x_5_71237": 188.4,
      "m_x_5_71239": 295.31,
      "m_x_5_89461": 850.5,
      "m_x_5_89462": 1200,
      "m_x_5_89463": 952,
      "m_x_5_89464": 900,
      "m_x_5_89465": 882,
      "m_x_5_89466": 763,
      "m_x_5_89467": 990,
      "m_x_5_89468": 1000,
      "m_x_5_89469": 1600.51,
      "m_x_5_89470": 1068.95,
      "m_x_5_89471": 1460.17,
      "m_x_5_89472": 999.83,
      "m_x_5_89473": 1240.6,
      "m_x_5_31103": 19.99,
      "m_x_5_31104": 40.82,
      "m_x_5_31105": 270,
      "m_x_5_31106": 99.99,
      "m_x_5_31107": 99.43,
      "m_x_5_31108": 153.26,
      "m_x_5_40538": 35.21,
      "m_x_5_71242": 108.41,
      "m_x_5_71243": 189.1,
      "m_x_5_71244": 110.27,
      "m_x_5_71245": 65.17,
      "m_x_5_71246": 299.95,
      "m_x_5_71247": 99.59,
      "m_x_5_71248": 160.83,
      "m_x_5_71250": 53.95,
      "m_x_5_71251": 56.8,
      "m_x_5_71252": 69.31,
      "m_x_5_71253": 56.84,
      "m_x_5_71254": 40.06,
      "m_x_5_71255": 37.01,
      "m_x_5_71256": 70.22,
      "m_x_5_71257": 75.19,
      "m_x_5_71259": 91.43,
      "m_x_5_71260": 107.69,
      "m_x_5_71261": 87.81,
      "m_x_5_71262": 92.95,
      "m_x_5_71263": 55.7,
      "m_x_5_71264": 30,
      "m_x_5_71265": 40.94,
      "m_x_5_89341": 95,
      "m_x_5_89342": 67.99,
      "m_x_5_89343": 119.54,
      "m_x_5_89344": 99.87,
      "m_x_5_89345": 66.56,
      "m_x_5_89724": 250.31,
      "m_x_5_2589": 6.98,
      "m_x_5_2631": 28.87,
      "m_x_8_629": 697,
      "m_x_8_630": 338.76,
      "m_x_8_631": 599.99,
      "m_x_5_2594": 3,
      "m_x_5_2603": 6.66,
      "m_x_8_635": 399,
      "m_x_8_17545": 500.6,
      "m_x_8_17546": 1999.3,
      "m_x_8_17547": 1900,
      "m_x_5_6247": 1.7,
      "m_x_5_6248": 0.94,
      "m_x_5_10028": 70.83,
      "m_x_5_31140": 86.68,
      "m_x_5_31141": 153.76,
      "m_x_5_31142": 50,
      "m_x_5_31143": 44.49,
      "m_x_5_40539": 45.05,
      "m_x_5_71129": 200,
      "m_x_5_71130": 99.97,
      "m_x_5_71131": 107.01,
      "m_x_5_71132": 167.11,
      "m_x_5_71133": 1078.82,
      "m_x_5_71134": 1950.96,
      "m_x_5_71135": 1550.15,
      "m_x_5_71136": 1050.5,
      "m_x_5_71139": 1490.8,
      "m_x_5_71140": 1695.99,
      "m_x_5_71141": 1645.01,
      "m_x_5_71143": 1910.6,
      "m_x_5_71144": 1430.38,
      "m_x_5_71145": 1040.73,
      "m_x_5_71146": 1688.47,
      "m_x_5_71147": 1675.68,
      "m_x_5_71148": 1158.53,
      "m_x_5_71149": 2565.1,
      "m_x_5_71150": 1280,
      "m_x_5_71151": 1210.93,
      "m_x_5_71152": 2100,
      "m_x_5_71153": 1599.25,
      "m_x_5_71157": 999.66,
      "m_x_5_71160": 1005,
      "m_x_5_71161": 207.1,
      "m_x_5_71162": 199.98,
      "m_x_5_71163": 699,
      "m_x_5_71164": 254.73,
      "m_x_5_71165": 194.92,
      "m_x_5_71166": 199,
      "m_x_5_71167": 544.24,
      "m_x_5_71168": 398.4,
      "m_x_5_71169": 245.49,
      "m_x_5_71170": 499.06,
      "m_x_5_71171": 480.53,
      "m_x_5_71172": 498.99,
      "m_x_5_71173": 597,
      "m_x_5_71174": 310.24,
      "m_x_5_71175": 470.34,
      "m_x_5_71176": 378.74,
      "m_x_5_71182": 220.19,
      "m_x_5_71184": 549.44,
      "m_x_5_71185": 688.15,
      "m_x_5_71189": 32.29,
      "m_x_5_71190": 26,
      "m_x_5_71191": 20.38,
      "m_x_5_54537": 15,
      "m_x_5_89415": 1198.9,
      "m_x_5_89416": 1300,
      "m_x_5_89417": 948.34,
      "m_x_5_89418": 837.07,
      "m_x_5_89419": 1488.53,
      "m_x_5_89420": 899.8,
      "m_x_5_89421": 859.2,
      "m_x_5_89422": 757.78,
      "m_x_5_89423": 849.5,
      "m_x_5_89424": 1520,
      "m_x_5_89425": 1070,
      "m_x_5_89429": 1419.28,
      "m_x_5_89430": 1588.17,
      "m_x_5_89431": 1472.83,
      "m_x_5_90213": 9,
      "m_x_5_35004": 3.88,
      "m_x_5_35005": 3.43,
      "m_x_5_35006": 2.42,
      "m_x_5_35007": 3.42,
      "m_x_5_35044": 0.5,
      "m_x_10_155": 1348,
      "m_x_10_159": 487.02,
      "m_x_10_163": 94,
      "m_x_10_167": 688.98,
      "m_x_10_95": 90.93,
      "m_x_10_97": 90.85,
      "m_x_10_103": 91.01,
      "m_x_10_106": 58,
      "m_x_5_35771": 480.84,
      "m_x_5_35773": 55,
      "m_x_5_35774": 527.69,
      "m_x_5_35775": 419.97,
      "m_x_10_133": 181.89,
      "m_x_10_150": 1500,
      "m_x_10_111": 90.93,
      "m_x_10_114": 210,
      "m_x_10_115": 160,
      "m_x_10_120": 136.07,
      "m_x_10_434": 450.44,
      "m_x_10_447": 1209.98,
      "m_x_10_478": 3343.64,
      "m_x_10_492": 2699,
      "m_x_5_38373": 1888.55,
      "m_x_10_686": 700.9,
      "m_x_10_1083": 588.91,
      "m_x_10_1085": 400,
      "m_x_10_1086": 307.98,
      "m_x_10_1087": 307.98,
      "m_x_10_1088": 307.98,
      "m_x_10_1089": 307.98,
      "m_x_10_1090": 308.96,
      "m_x_10_687": 2959,
      "m_x_10_945": 918.95,
      "m_x_10_951": 190,
      "m_x_10_954": 948.85,
      "m_x_10_955": 1000,
      "m_x_10_956": 888,
      "m_x_10_1587": 200,
      "m_x_10_1774": 949.99,
      "m_x_10_1286": 300.83,
      "m_x_10_1454": 75.48,
      "m_x_10_1455": 75.45,
      "m_x_10_1458": 36.47,
      "m_x_10_1460": 425.49,
      "m_x_10_2097": 371.99,
      "m_x_10_2098": 372.85,
      "m_x_10_2099": 372.85,
      "m_x_10_2100": 380,
      "m_x_10_2230": 512.31,
      "m_x_10_2231": 426,
      "m_x_10_2232": 555.84,
      "m_x_10_1895": 90.69,
      "m_x_10_1896": 90.74,
      "m_x_10_1897": 95.34,
      "m_x_10_1898": 90.33,
      "m_x_10_2233": 495.02,
      "m_x_10_2234": 339.05,
      "m_x_10_2235": 340.37,
      "m_x_10_2236": 300.99,
      "m_x_10_2237": 358.64,
      "m_x_10_2238": 412.52,
      "m_x_10_2242": 1248.79,
      "m_x_10_2243": 1154.8,
      "m_x_10_2244": 1151.79,
      "m_x_5_87874": 465,
      "m_x_5_87873": 588.88,
      "m_x_5_87868": 666.21,
      "m_x_5_87867": 435.28,
      "m_x_5_87866": 650,
      "m_x_5_90212": 300,
      "m_x_5_31983": 0.66,
      "m_x_5_1830": 20.2,
      "m_x_5_31975": 0.65,
      "m_x_5_1832": 30,
      "m_x_5_31981": 0.65,
      "m_x_5_31971": 0.68,
      "m_x_5_32007": 1.67,
      "m_x_5_32010": 1,
      "m_x_5_31980": 0.68,
      "m_x_5_31982": 0.66,
      "m_x_5_35786": 2,
      "m_x_5_41556": 3.32,
      "m_x_5_47758": 50,
      "m_x_5_40562": 58.12,
      "m_x_5_6250": 0.66,
      "m_x_5_6251": 3.99,
      "m_x_5_35780": 6.2,
      "m_x_5_2871": 3.99,
      "m_x_5_3573": 1.96,
      "m_x_5_3574": 3.99
    },
    "s_weiwo": {
      "dimai": 51579.9,
      "fengwangjiang": 190.78,
      "shoupijiao": 99.56,
      "qicaixian": 94,
      "bairanxian": 3,
      "fengyu_yi": 1102.82,
      "m_m_5_30852": 23.69,
      "m_m_5_30853": 125.32,
      "m_m_5_30828": 6.99,
      "m_m_5_32000": 0.69,
      "guajian_bei": 53.41,
      "baihua_bu": 58.25,
      "guajian_yao": 75.98,
      "shuran_bu": 73.14,
      "shuran_bag": 20,
      "m_m_5_10173": 30,
      "jinfeng_bag": 6000,
      "wuseshi": 94,
      "m_m_5_30856": 20.32,
      "m_m_5_30855": 171.5,
      "geyin_zhang": 157,
      "m_m_5_89298": 23.8,
      "m_m_5_30679": 16.9,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 10.95,
      "m_m_5_30846": 2.22,
      "yinsi_duan": 98,
      "m_m_5_32003": 0.62,
      "m_m_5_30848": 18.8,
      "m_m_5_32002": 0.6,
      "m_m_5_30850": 117.11,
      "m_m_5_30845": 134.17,
      "m_m_5_31397": 1.14,
      "m_m_5_89433": 3560.42,
      "tongpao_fan": 1900,
      "m_m_5_30844": 0.68,
      "m_m_5_90210": 80.97,
      "m_m_5_35718": 16.19,
      "m_m_5_35719": 32.99,
      "m_m_5_30873": 15.54,
      "m_m_5_90205": 20.38,
      "m_m_8_614": 1099.99,
      "shanshui_juan": 150,
      "m_m_5_3819": 169.99,
      "m_m_8_36148": 650.53,
      "m_m_8_19": 0.07,
      "m_m_5_89474": 1414.42,
      "m_m_5_30827": 1.86,
      "m_m_5_89970": 121.99,
      "m_m_5_32014": 149.98,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.66,
      "lucai": 17.08,
      "m_m_5_1831": 14.02,
      "m_m_5_31973": 0.6,
      "m_m_5_30849": 6.18,
      "m_m_5_71293": 28.78,
      "m_m_5_30826": 0.58,
      "m_m_5_89171": 10.66,
      "m_m_5_31974": 0.66,
      "m_m_5_31968": 0.43,
      "m_m_5_71292": 18.77,
      "m_m_5_30824": 2.08,
      "m_m_5_31967": 0.66,
      "m_m_5_71281": 88.06,
      "m_m_5_30823": 1.27,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 80.2,
      "m_m_5_89315": 1050.88,
      "m_m_5_89969": 89.1,
      "m_m_5_31976": 0.72,
      "m_m_5_89303": 2000.42,
      "m_m_5_89971": 114.89,
      "lushui": 15.91,
      "m_m_5_30875": 0.8,
      "m_m_5_30829": 0.69,
      "m_m_5_30843": 0.52,
      "m_m_5_30874": 19,
      "m_m_5_30842": 0.99,
      "m_m_5_5270": 0.75,
      "m_m_5_31970": 0.66,
      "m_m_5_31977": 0.69,
      "m_m_5_31013": 123.84,
      "gancao": 3.65,
      "m_m_5_31012": 239.97,
      "m_m_5_90034": 3000,
      "m_m_5_89172": 22.39,
      "m_m_5_26057": 949.96,
      "m_m_5_26231": 1.23,
      "m_m_5_89352": 333.33,
      "m_m_5_89350": 297.8,
      "m_m_5_71269": 98.68,
      "m_m_5_89346": 386.68,
      "m_m_5_89167": 10.61,
      "m_m_5_89348": 138.59,
      "m_m_5_71285": 80.22,
      "jieyuan_dan": 33.07,
      "m_m_5_30836": 1.23,
      "m_m_5_30832": 1.6,
      "m_m_5_30833": 2.16,
      "m_m_5_89324": 51.34,
      "m_m_5_30831": 3.24,
      "m_m_5_89973": 102.17,
      "m_m_5_31996": 0.72,
      "m_m_5_71241": 72.18,
      "m_m_5_71240": 149.99,
      "m_m_5_31995": 0.66,
      "m_m_5_71266": 21.44,
      "m_m_5_30838": 1.85,
      "shanhu": 4.1,
      "m_m_5_6646": 0.64,
      "m_m_5_89333": 300.27,
      "m_m_5_30835": 4.94,
      "m_m_5_89974": 66.42,
      "m_m_5_6648": 2,
      "m_m_5_71267": 58,
      "m_m_5_90029": 339.72,
      "m_m_5_89168": 22.48,
      "yaoyin": 117.49,
      "m_m_5_31100": 39.98,
      "m_m_5_89322": 615,
      "shaoyao": 2.77,
      "m_m_5_90206": 122,
      "m_m_5_30834": 2.9,
      "m_m_5_31998": 0.66,
      "m_m_5_90035": 3890.5,
      "m_m_5_89328": 550,
      "m_m_5_89332": 440,
      "m_m_5_89340": 62.66,
      "m_m_5_89325": 442.1,
      "m_m_5_71258": 250,
      "m_m_5_31999": 0.66,
      "m_m_5_89327": 67.88,
      "juling_chou": 600,
      "m_m_5_89966": 54,
      "m_m_5_10176": 3.8,
      "m_m_5_31991": 0.65,
      "m_m_5_89377": 299.99,
      "m_m_5_89968": 66.08,
      "m_m_5_31993": 0.74,
      "m_m_5_89376": 152.49,
      "m_m_5_89965": 70.8,
      "m_m_5_31992": 0.75,
      "m_m_5_89375": 360.12,
      "m_m_5_89963": 67.48,
      "m_m_5_89370": 1570,
      "m_m_5_71192": 55.14,
      "m_m_5_89169": 10.61,
      "m_m_5_71188": 240.86,
      "m_m_5_31994": 0.69,
      "m_m_5_89962": 43.89,
      "m_m_5_31139": 5479,
      "m_m_5_89964": 60.66,
      "m_m_5_10027": 90,
      "m_m_5_89961": 58.5,
      "tiekuang": 2.71,
      "m_m_5_30676": 3.29,
      "m_m_5_30678": 2.04,
      "m_m_5_30674": 3.68,
      "m_m_5_30675": 5.5,
      "m_m_5_89967": 54.47,
      "m_m_5_89367": 778,
      "m_m_5_6246": 0.22,
      "m_m_5_6249": 0.35,
      "m_m_8_25762": 24.98,
      "m_m_5_30841": 5.84,
      "m_m_5_35708": 6.58,
      "m_m_8_634": 386.88,
      "m_m_5_90257": 500.66,
      "muban": 23.39,
      "muliao": 3.28,
      "m_m_5_35707": 6.54,
      "m_m_5_35703": 0.64,
      "qiwuling": 29.92,
      "m_m_5_35716": 16.39,
      "m_m_5_35715": 19.69,
      "zhuzi": 3.01,
      "m_m_5_35567": 2.54,
      "m_m_5_35704": 0.64,
      "m_m_5_35714": 18.02,
      "m_m_5_35701": 0.64,
      "m_m_5_35713": 24.77,
      "m_m_5_35705": 0.64,
      "m_m_10_948": 248.35,
      "m_m_5_89260": 19999,
      "m_m_10_1880": 1300,
      "m_m_10_2034": 1860.74,
      "m_m_10_93": 40,
      "m_m_10_1882": 3399.8,
      "m_m_5_35717": 1.74,
      "m_m_10_2037": 1260,
      "m_m_5_52337": 1033.37,
      "m_m_5_40232": 2456.99,
      "m_m_5_35772": 900.28,
      "m_m_5_87917": 264.93,
      "m_m_5_87881": 9895.09,
      "zasui": 0.8,
      "g_5_30681": 0.81,
      "g_5_30680": 0.55,
      "m_x_5_89353": 468.4,
      "m_x_5_89359": 721.06,
      "m_x_5_89354": 563,
      "m_x_5_89360": 1000,
      "m_x_5_89305": 2435.45,
      "m_x_5_89308": 1499,
      "m_x_5_89349": 388.78,
      "m_x_5_89355": 844.77,
      "m_x_5_89351": 318.77,
      "m_x_5_89357": 3397.85,
      "m_x_5_89434": 3859.47,
      "m_x_5_89436": 3166,
      "m_x_5_89450": 18888,
      "m_x_5_89438": 3800,
      "m_x_5_89452": 20979,
      "m_x_5_89439": 3059.85,
      "m_x_5_89440": 2940.86,
      "m_x_5_89454": 15863.45,
      "m_x_5_89441": 3062,
      "m_x_5_89455": 19600,
      "m_x_5_89456": 14999.56,
      "m_x_5_89443": 3088,
      "m_x_5_89445": 3550.88,
      "m_x_5_89459": 20888,
      "m_x_5_89446": 3098.14,
      "m_x_5_89329": 537.4,
      "m_x_5_89335": 670.83,
      "m_x_5_89330": 409.82,
      "m_x_5_89331": 430.33,
      "m_x_5_89337": 1437.25,
      "m_x_5_89368": 514.9,
      "m_x_5_89372": 1888.5,
      "m_x_5_89369": 665.55,
      "m_x_5_89373": 2390.43,
      "m_x_5_90436": 65.99,
      "m_x_5_89379": 2975.23,
      "m_x_5_89397": 20000,
      "m_x_5_89380": 5137.95,
      "m_x_5_90437": 25.2,
      "m_x_5_89381": 3604.61,
      "m_x_5_89383": 3799.94,
      "m_x_5_89384": 3441.13,
      "m_x_5_89385": 4197.92,
      "m_x_5_89386": 3880.94,
      "m_x_5_89388": 4876.2,
      "m_x_5_89389": 3699.61,
      "m_x_5_89407": 20207.97,
      "m_x_5_89390": 3225.65,
      "m_x_5_89391": 2500.51,
      "m_x_5_89409": 23588.88,
      "m_x_5_89392": 3540.44,
      "m_x_5_89393": 3500.82,
      "m_x_5_89411": 19999,
      "m_x_5_89394": 4067,
      "m_x_5_89395": 2998.21,
      "m_x_5_89396": 3298.78,
      "m_x_10_1894": 100,
      "m_x_10_2229": 281.38,
      "m_x_5_89317": 776,
      "m_x_10_2028": 687.64,
      "m_x_5_89320": 333.26,
      "m_x_5_89426": 855.04,
      "m_x_5_89427": 699,
      "m_x_5_89428": 1095,
      "m_x_5_89310": 7999.55,
      "m_x_5_89347": 930.61,
      "m_x_5_89356": 589.99,
      "m_x_5_89358": 848.8,
      "m_x_5_89323": 999,
      "m_x_5_89326": 898.98,
      "m_x_5_89334": 888.7,
      "m_x_5_89371": 1630.87,
      "m_x_5_26232": 1.65,
      "m_x_5_5232": 2.37,
      "m_x_5_5231": 2.08,
      "m_x_5_5230": 9.19,
      "m_x_5_5229": 17.88,
      "m_x_5_31050": 17.98,
      "m_x_5_2304": 9590.41,
      "m_x_5_31051": 1888.85,
      "m_x_5_31052": 1888.88,
      "m_x_5_31053": 145,
      "m_x_5_31054": 666.08,
      "m_x_5_31055": 10000,
      "m_x_5_2299": 7000,
      "m_x_5_31056": 10000,
      "m_x_5_2300": 8879.99,
      "m_x_5_31057": 148.69,
      "m_x_5_31059": 18.92,
      "m_x_5_2305": 9999.34,
      "m_x_5_31060": 166.94,
      "m_x_5_31061": 205.92,
      "m_x_5_71268": 97.17,
      "m_x_5_71270": 117.24,
      "m_x_5_2302": 1371.33,
      "m_x_5_71271": 96.35,
      "m_x_5_71272": 91.44,
      "m_x_5_71273": 110.78,
      "m_x_5_71274": 106.47,
      "m_x_5_71275": 300.28,
      "m_x_5_71276": 21.88,
      "m_x_5_71278": 16.05,
      "m_x_5_71279": 100.67,
      "m_x_5_3505": 2499.54,
      "m_x_5_71280": 33.78,
      "m_x_5_71282": 55.19,
      "m_x_5_3236": 6099.39,
      "m_x_5_71283": 55.06,
      "m_x_5_2292": 2124.05,
      "m_x_5_71284": 101.88,
      "m_x_5_71286": 84.81,
      "m_x_5_71287": 83.57,
      "m_x_5_71288": 90.66,
      "m_x_5_71289": 10,
      "m_x_5_71290": 20.57,
      "m_x_5_71291": 19.5,
      "m_x_5_71294": 510.11,
      "m_x_5_71295": 379.23,
      "m_x_5_71296": 447.21,
      "m_x_5_71297": 255.45,
      "m_x_5_71298": 199.92,
      "m_x_5_71299": 282.77,
      "m_x_5_2303": 15555.92,
      "m_x_5_89316": 1077.37,
      "m_x_5_89318": 1496.43,
      "m_x_5_89361": 46.66,
      "m_x_5_89362": 60.03,
      "m_x_5_89363": 50.36,
      "m_x_5_89364": 79.72,
      "m_x_5_89365": 153.2,
      "m_x_5_89366": 87,
      "m_x_8_616": 1599.88,
      "m_x_8_617": 400,
      "m_x_5_3810": 60.96,
      "m_x_8_25": 25.21,
      "m_x_8_26": 29.4,
      "m_x_8_21": 0.28,
      "m_x_5_2433": 10.51,
      "m_x_8_20": 0.05,
      "m_x_8_625": 1599.99,
      "m_x_8_22": 20.86,
      "m_x_8_23": 18.12,
      "m_x_8_24": 0.18,
      "m_x_8_28": 0.42,
      "m_x_8_626": 1599.99,
      "m_x_8_627": 1599.99,
      "m_x_5_2467": 60,
      "m_x_8_38": 27.12,
      "m_x_5_5245": 41.85,
      "m_x_5_6077": 1.16,
      "m_x_8_31": 3.24,
      "m_x_8_69": 99.8,
      "m_x_8_70": 139.16,
      "m_x_5_22145": 70.93,
      "m_x_5_22917": 129.99,
      "m_x_5_22981": 130,
      "m_x_5_31252": 40.46,
      "m_x_5_31254": 190,
      "m_x_5_71193": 990.49,
      "m_x_5_71194": 1881.31,
      "m_x_5_71195": 1710.66,
      "m_x_5_71196": 977.96,
      "m_x_5_71198": 1298.99,
      "m_x_5_71199": 1200.07,
      "m_x_5_71200": 1798,
      "m_x_5_71201": 1250.26,
      "m_x_5_71202": 1149.06,
      "m_x_5_71203": 1920.2,
      "m_x_5_71204": 1200.1,
      "m_x_5_71205": 1100.57,
      "m_x_5_71206": 1900.84,
      "m_x_5_71207": 1399,
      "m_x_5_71210": 1800,
      "m_x_5_71212": 1200,
      "m_x_5_71214": 1057.45,
      "m_x_5_71215": 1896.39,
      "m_x_5_71216": 353.85,
      "m_x_5_71217": 499,
      "m_x_5_71218": 599,
      "m_x_5_71219": 350.82,
      "m_x_5_71221": 200.52,
      "m_x_5_71222": 250.26,
      "m_x_5_71223": 175.52,
      "m_x_5_71224": 157.88,
      "m_x_5_71225": 202.08,
      "m_x_5_71226": 255.29,
      "m_x_5_71229": 213.74,
      "m_x_5_71230": 290.79,
      "m_x_5_71231": 441.8,
      "m_x_5_71232": 382.54,
      "m_x_5_71235": 353.96,
      "m_x_5_71237": 289.71,
      "m_x_5_71238": 478.33,
      "m_x_5_71239": 449.98,
      "m_x_5_89461": 819.76,
      "m_x_5_89462": 1018.61,
      "m_x_5_89463": 788.01,
      "m_x_5_89464": 1129.99,
      "m_x_5_89465": 999.69,
      "m_x_5_89466": 749.68,
      "m_x_5_89467": 1098.63,
      "m_x_5_89468": 886.64,
      "m_x_5_89469": 1286.09,
      "m_x_5_89470": 900.08,
      "m_x_5_89471": 1265.61,
      "m_x_5_89472": 1249.07,
      "m_x_5_89473": 999.03,
      "m_x_5_90289": 522.34,
      "m_x_5_31099": 12.08,
      "m_x_5_31103": 19.47,
      "m_x_5_31104": 155.99,
      "m_x_5_31105": 88.55,
      "m_x_5_31106": 88.77,
      "m_x_5_31107": 59.25,
      "m_x_5_31108": 153.45,
      "m_x_5_40538": 50,
      "m_x_5_71242": 80.06,
      "m_x_5_71243": 116.59,
      "m_x_5_71244": 339.99,
      "m_x_5_71245": 41.61,
      "m_x_5_71246": 122.12,
      "m_x_5_71247": 106.84,
      "m_x_5_71248": 86.86,
      "m_x_5_71249": 198.6,
      "m_x_5_71250": 38,
      "m_x_5_71251": 54.64,
      "m_x_5_71252": 29,
      "m_x_5_71253": 35.91,
      "m_x_5_71254": 88.73,
      "m_x_5_71255": 75.11,
      "m_x_5_71256": 59,
      "m_x_5_71259": 91.42,
      "m_x_5_71260": 88.35,
      "m_x_5_71261": 114.22,
      "m_x_5_71262": 91.26,
      "m_x_5_71263": 30.95,
      "m_x_5_71264": 63.4,
      "m_x_5_71265": 38.87,
      "m_x_5_89341": 203,
      "m_x_5_89342": 45.64,
      "m_x_5_89343": 94.96,
      "m_x_5_89344": 77.46,
      "m_x_5_89345": 59.63,
      "m_x_5_89724": 160,
      "m_x_5_2589": 16.88,
      "m_x_8_17540": 199,
      "m_x_5_2631": 49.37,
      "m_x_8_629": 173.74,
      "m_x_8_630": 222.6,
      "m_x_8_631": 200,
      "m_x_5_2189": 15.16,
      "m_x_5_2603": 13.44,
      "m_x_8_633": 398.69,
      "m_x_8_17544": 1099.99,
      "m_x_5_5044": 10.12,
      "m_x_8_17546": 1054,
      "m_x_8_17549": 1099.99,
      "m_x_5_6073": 0.15,
      "m_x_5_6247": 1.4,
      "m_x_5_6248": 0.76,
      "m_x_5_10028": 71.74,
      "m_x_5_31140": 399.3,
      "m_x_5_31141": 108.69,
      "m_x_5_31142": 80.89,
      "m_x_5_31143": 345.38,
      "m_x_5_40539": 37.65,
      "m_x_5_71129": 111.92,
      "m_x_5_71130": 113.37,
      "m_x_5_71131": 107.56,
      "m_x_5_71132": 300.42,
      "m_x_5_71133": 1198.88,
      "m_x_5_71134": 2000.1,
      "m_x_5_71135": 1740.88,
      "m_x_5_71136": 1198,
      "m_x_5_71137": 2398.29,
      "m_x_5_71139": 1486.79,
      "m_x_5_71140": 1878.44,
      "m_x_5_71141": 1600.01,
      "m_x_5_71143": 1900,
      "m_x_5_71144": 1699.67,
      "m_x_5_71145": 1249.43,
      "m_x_5_71146": 2099.98,
      "m_x_5_71147": 1600.32,
      "m_x_5_71148": 1288.21,
      "m_x_5_71149": 2281,
      "m_x_5_71150": 1274.99,
      "m_x_5_71151": 1319.11,
      "m_x_5_71152": 2222.71,
      "m_x_5_71153": 1500.17,
      "m_x_5_71157": 2098.64,
      "m_x_5_71159": 1716.88,
      "m_x_5_71160": 1165,
      "m_x_5_71161": 300.99,
      "m_x_5_71164": 468.32,
      "m_x_5_71166": 210.81,
      "m_x_5_71167": 287.75,
      "m_x_5_71168": 170.82,
      "m_x_5_71169": 157.68,
      "m_x_5_71170": 201.94,
      "m_x_5_71171": 248,
      "m_x_5_71172": 334.19,
      "m_x_5_71173": 230.71,
      "m_x_5_71174": 180,
      "m_x_5_71175": 474.95,
      "m_x_5_71182": 200.79,
      "m_x_5_71184": 152.75,
      "m_x_5_71185": 300.84,
      "m_x_5_71186": 255.6,
      "m_x_5_71190": 35.1,
      "m_x_5_71191": 99.07,
      "m_x_5_54537": 99.99,
      "m_x_5_89415": 986.99,
      "m_x_5_89416": 775.86,
      "m_x_5_89417": 970.99,
      "m_x_5_89418": 779.64,
      "m_x_5_89419": 969,
      "m_x_5_89420": 1400,
      "m_x_5_89421": 619.56,
      "m_x_5_89422": 702.9,
      "m_x_5_89423": 680.96,
      "m_x_5_89424": 700,
      "m_x_5_89425": 999.94,
      "m_x_5_89429": 1239,
      "m_x_5_89430": 1680.48,
      "m_x_5_89431": 831.55,
      "m_x_5_90213": 9.95,
      "m_x_10_172": 3399.99,
      "m_x_5_35004": 5.74,
      "m_x_5_35005": 4.39,
      "m_x_5_35006": 3.53,
      "m_x_5_35007": 3.36,
      "m_x_5_35044": 0.2,
      "m_x_10_151": 2669.87,
      "m_x_10_154": 1600,
      "m_x_10_159": 2199,
      "m_x_10_160": 5998.01,
      "m_x_10_161": 4859,
      "m_x_10_163": 38.74,
      "m_x_10_165": 500,
      "m_x_10_169": 1398.8,
      "m_x_10_170": 200,
      "m_x_10_95": 292.6,
      "m_x_10_96": 48.44,
      "m_x_10_97": 50,
      "m_x_10_98": 498.87,
      "m_x_10_99": 40.33,
      "m_x_10_100": 155.62,
      "m_x_10_101": 50,
      "m_x_10_105": 59.31,
      "m_x_10_107": 60,
      "m_x_10_108": 150,
      "m_x_5_35771": 555.48,
      "m_x_5_35773": 999.99,
      "m_x_5_35774": 400,
      "m_x_5_35775": 400,
      "m_x_10_131": 200,
      "m_x_10_133": 199.03,
      "m_x_10_140": 1990.73,
      "m_x_10_141": 3289.56,
      "m_x_10_150": 2638.38,
      "m_x_10_111": 46.81,
      "m_x_10_113": 50,
      "m_x_10_115": 200,
      "m_x_10_116": 555.19,
      "m_x_10_117": 1998.65,
      "m_x_10_120": 68.6,
      "m_x_10_125": 1271.29,
      "m_x_10_427": 1400,
      "m_x_10_434": 3498.64,
      "m_x_10_438": 2191.63,
      "m_x_10_469": 2691.28,
      "m_x_10_490": 2190.45,
      "m_x_10_492": 2191.53,
      "m_x_5_38127": 800,
      "m_x_5_38373": 3000.17,
      "m_x_5_38374": 1569.43,
      "m_x_5_38927": 7.4,
      "m_x_10_671": 636.26,
      "m_x_10_676": 500,
      "m_x_10_686": 900,
      "m_x_10_957": 888,
      "m_x_10_1083": 666,
      "m_x_10_1085": 350,
      "m_x_10_1280": 350,
      "m_x_10_943": 700,
      "m_x_10_944": 599.21,
      "m_x_10_945": 860,
      "m_x_10_946": 555.99,
      "m_x_10_947": 850,
      "m_x_10_949": 399.95,
      "m_x_10_950": 250,
      "m_x_10_951": 250,
      "m_x_10_952": 3190.38,
      "m_x_10_953": 1258.09,
      "m_x_10_954": 1147.48,
      "m_x_10_956": 600,
      "m_x_10_1572": 950,
      "m_x_10_1573": 290,
      "m_x_10_1575": 455.06,
      "m_x_10_1576": 290,
      "m_x_10_1577": 350,
      "m_x_10_1578": 350,
      "m_x_10_1605": 500,
      "m_x_10_1607": 2104.47,
      "m_x_10_1772": 2987.56,
      "m_x_10_1776": 1898.07,
      "m_x_10_1283": 499.99,
      "m_x_10_1285": 499.99,
      "m_x_10_1286": 200,
      "m_x_10_1453": 399.99,
      "m_x_10_1454": 49,
      "m_x_10_1455": 60,
      "m_x_10_1456": 40.87,
      "m_x_10_1457": 120,
      "m_x_10_1458": 48.99,
      "m_x_10_1459": 500,
      "m_x_10_1460": 500,
      "m_x_10_1461": 599.99,
      "m_x_10_1462": 599.99,
      "m_x_10_1463": 430,
      "m_x_10_1464": 699.99,
      "m_x_10_1465": 600,
      "m_x_10_2036": 1260,
      "m_x_10_2097": 439.03,
      "m_x_10_2100": 1099.73,
      "m_x_10_2105": 598.99,
      "m_x_10_2106": 599.99,
      "m_x_10_2107": 598.55,
      "m_x_10_2230": 299.66,
      "m_x_10_2231": 288.98,
      "m_x_10_2232": 289.55,
      "m_x_10_1879": 400,
      "m_x_10_1895": 100,
      "m_x_10_1896": 96.98,
      "m_x_10_1897": 98.31,
      "m_x_10_1898": 90.25,
      "m_x_10_1881": 899.98,
      "m_x_10_2029": 690,
      "m_x_10_2030": 686.31,
      "m_x_10_2031": 690,
      "m_x_10_2032": 430,
      "m_x_10_2033": 430,
      "m_x_10_2035": 1153.7,
      "m_x_10_2233": 269.64,
      "m_x_10_2234": 299.4,
      "m_x_10_2235": 292.18,
      "m_x_10_2236": 289.43,
      "m_x_10_2237": 298.91,
      "m_x_10_2238": 273.54,
      "m_x_10_2243": 1000.73,
      "m_x_5_87875": 400.17,
      "m_x_5_87874": 440.22,
      "m_x_5_87873": 386.97,
      "m_x_5_87872": 380,
      "m_x_5_87871": 350,
      "m_x_5_87870": 410.42,
      "m_x_5_87869": 430.19,
      "m_x_5_87868": 420.27,
      "m_x_5_87867": 410.79,
      "m_x_5_87866": 410.71,
      "m_x_5_87865": 360.97,
      "m_x_5_87864": 370.54,
      "m_x_5_87860": 400.29,
      "m_x_5_87857": 350.57,
      "m_x_5_87855": 320.98,
      "m_x_5_87848": 330.29,
      "m_x_5_87844": 399.3,
      "m_x_5_87843": 410.5,
      "m_x_5_87839": 370.42,
      "m_x_5_87836": 364.5,
      "m_x_5_87835": 445.71,
      "m_x_5_87834": 370.8,
      "m_x_5_87831": 370.01,
      "m_x_5_87830": 360.46,
      "m_x_5_87829": 350.8,
      "m_x_5_87828": 364.99,
      "m_x_5_87827": 370,
      "m_x_5_87826": 380.1,
      "m_x_5_87825": 360.6,
      "m_x_5_87824": 400.09,
      "m_x_5_87823": 360.99,
      "m_x_5_87822": 390,
      "m_x_5_87821": 400.86,
      "m_x_5_87820": 360.07,
      "m_x_5_87817": 385.9,
      "m_x_5_87815": 350.13,
      "m_x_5_87813": 355.82,
      "m_x_5_87812": 385.48,
      "m_x_5_87810": 365.95,
      "m_x_5_87809": 370.02,
      "m_x_5_87808": 360.04,
      "m_x_5_87807": 370.13,
      "m_x_5_87805": 370,
      "m_x_5_90212": 216.49,
      "m_x_5_31983": 0.6,
      "m_x_5_1830": 10.64,
      "m_x_5_31975": 0.6,
      "m_x_5_1832": 50,
      "m_x_5_31979": 0.64,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 0.64,
      "m_x_5_32010": 2.99,
      "m_x_5_32011": 0.64,
      "m_x_5_31982": 0.6,
      "m_x_5_35786": 10,
      "m_x_5_36491": 5.86,
      "m_x_5_39235": 88.01,
      "m_x_5_41556": 0.81,
      "m_x_5_47758": 1.55,
      "m_x_5_54059": 0.95,
      "m_x_5_68121": 10000,
      "m_x_5_78164": 1,
      "m_x_5_81662": 10.07,
      "m_x_5_40562": 37.53,
      "m_x_5_6250": 0.69,
      "m_x_5_6251": 1.34,
      "m_x_5_10030": 12.99,
      "m_x_5_35780": 6.59,
      "m_x_5_2871": 2.29,
      "m_x_5_3573": 0.2,
      "m_x_5_3574": 2.19,
      "m_x_5_32009": 0.64
    },
    "s_juedai": {
      "dimai": 48887.99,
      "fengwangjiang": 161.95,
      "shoupijiao": 57.93,
      "qicaixian": 100,
      "bairanxian": 3.45,
      "fengyu_yi": 1887.53,
      "m_m_5_30852": 20.75,
      "m_m_5_30853": 120,
      "m_m_5_30828": 4.39,
      "m_m_5_89165": 10.33,
      "m_m_5_32000": 1.7,
      "guajian_bei": 51.05,
      "baihua_bu": 67.49,
      "guajian_yao": 68.2,
      "shuran_bu": 65.32,
      "m_m_5_32001": 0.61,
      "shuran_bag": 33.77,
      "m_m_5_10173": 31.98,
      "jinfeng_bag": 6000.75,
      "wuseshi": 100.92,
      "m_m_5_30856": 32.79,
      "m_m_5_30855": 160.61,
      "geyin_zhang": 297.46,
      "m_m_5_89298": 25.54,
      "m_m_5_30679": 16.34,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 11.9,
      "m_m_5_30846": 1.99,
      "yinsi_duan": 84.8,
      "m_m_5_32003": 0.68,
      "m_m_5_30848": 27,
      "m_m_5_32002": 0.65,
      "m_m_5_30850": 132.83,
      "m_m_5_30845": 128.94,
      "m_m_5_89433": 3600.23,
      "m_m_5_89435": 3302.73,
      "m_m_5_31253": 389.82,
      "m_m_5_30844": 0.41,
      "m_m_5_90210": 200.68,
      "m_m_5_35718": 16.19,
      "m_m_5_35719": 32.39,
      "m_m_5_30873": 17.85,
      "m_m_5_90205": 25.29,
      "m_m_8_614": 955.67,
      "shanshui_juan": 200.6,
      "m_m_5_3779": 8.99,
      "m_m_8_36148": 830.11,
      "m_m_5_89475": 1699,
      "m_m_5_89474": 870,
      "m_m_5_30827": 1.28,
      "m_m_5_89970": 113.21,
      "m_m_5_32014": 119.74,
      "m_m_5_31978": 0.57,
      "m_m_5_31985": 0.68,
      "lucai": 17,
      "m_m_5_1831": 15.97,
      "m_m_5_31973": 0.61,
      "m_m_5_30849": 6.1,
      "m_m_5_71293": 30.77,
      "m_m_5_30826": 1,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.75,
      "m_m_5_31974": 0.69,
      "m_m_5_31968": 0.44,
      "m_m_5_71292": 45.11,
      "m_m_5_30824": 0.12,
      "m_m_5_31967": 0.65,
      "m_m_5_71281": 20,
      "m_m_5_30823": 0.33,
      "m_m_5_31969": 0.61,
      "m_m_5_71277": 39.67,
      "m_m_5_89315": 1039.75,
      "m_m_5_89969": 98,
      "m_m_5_31976": 0.67,
      "m_m_5_89971": 119.99,
      "lushui": 14.23,
      "m_m_5_30875": 0.7,
      "m_m_5_30829": 0.99,
      "m_m_5_30843": 0.22,
      "m_m_5_30874": 21.16,
      "m_m_5_30842": 0.26,
      "m_m_5_5270": 2.99,
      "m_m_5_31970": 1.7,
      "m_m_5_31977": 0.6,
      "m_m_5_31013": 129.99,
      "gancao": 3.68,
      "m_m_5_31012": 228.99,
      "m_m_5_89172": 22.39,
      "m_m_5_89304": 3366.66,
      "m_m_5_26057": 2200,
      "m_m_5_26231": 2.11,
      "m_m_5_89352": 385.35,
      "m_m_5_89350": 475.2,
      "m_m_5_71269": 83.27,
      "m_m_5_89346": 419.25,
      "m_m_5_89167": 10.63,
      "m_m_5_89348": 140.99,
      "m_m_5_71285": 151.14,
      "jieyuan_dan": 10.12,
      "m_m_5_30836": 1.65,
      "m_m_5_30832": 1.61,
      "m_m_5_30833": 1.39,
      "m_m_5_31997": 0.69,
      "m_m_5_89324": 38,
      "m_m_5_30831": 1.49,
      "m_m_5_89973": 120.07,
      "m_m_5_31996": 0.68,
      "m_m_5_71241": 400.37,
      "m_m_5_71240": 80.9,
      "m_m_5_31995": 0.69,
      "m_m_5_71266": 38.88,
      "m_m_5_30838": 0.83,
      "shanhu": 3.9,
      "m_m_5_6646": 1.99,
      "m_m_5_30835": 3.06,
      "m_m_5_89974": 72.5,
      "m_m_5_6648": 3.89,
      "m_m_5_71267": 41.01,
      "m_m_5_90029": 290,
      "m_m_5_89168": 23.99,
      "yaoyin": 112.4,
      "m_m_5_31100": 29.96,
      "shaoyao": 3.09,
      "m_m_5_90206": 96.13,
      "m_m_5_31102": 0.1,
      "m_m_5_30834": 3.4,
      "m_m_5_31998": 0.69,
      "m_m_5_89328": 429.5,
      "m_m_5_89340": 82.85,
      "m_m_5_89325": 501.59,
      "m_m_5_71258": 118.37,
      "m_m_5_31999": 0.68,
      "m_m_5_89327": 60.39,
      "m_m_5_89966": 63,
      "m_m_5_10176": 3.39,
      "m_m_5_31991": 0.68,
      "m_m_5_89377": 400.56,
      "m_m_5_89968": 76.3,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 333.94,
      "m_m_5_89965": 79.97,
      "m_m_5_31992": 0.69,
      "m_m_5_89375": 269.76,
      "m_m_5_89963": 79.91,
      "m_m_5_71192": 4.3,
      "m_m_5_89169": 10.75,
      "m_m_5_31994": 0.64,
      "m_m_5_89962": 52,
      "m_m_5_31139": 3888,
      "m_m_5_89964": 49.75,
      "m_m_5_10027": 62,
      "m_m_5_89961": 45.55,
      "tiekuang": 3.02,
      "m_m_5_30676": 3.24,
      "m_m_5_30678": 3,
      "m_m_5_30674": 3.6,
      "m_m_5_30675": 3.88,
      "m_m_5_89967": 65,
      "m_m_5_6246": 0.44,
      "m_m_5_6249": 0.48,
      "m_m_5_32787": 1,
      "m_m_8_25762": 5.62,
      "m_m_5_30841": 20,
      "m_m_5_35708": 6.49,
      "m_m_8_632": 500.73,
      "m_m_8_634": 1288.41,
      "m_m_5_90353": 3788.76,
      "m_m_5_90257": 420,
      "m_m_5_2578": 4,
      "m_m_5_6066": 0.07,
      "muban": 22.06,
      "muliao": 3.22,
      "m_m_5_35707": 6.35,
      "m_m_5_35703": 0.64,
      "qiwuling": 30.89,
      "m_m_5_35716": 89.33,
      "m_m_5_35702": 0.55,
      "m_m_5_35715": 15.56,
      "zhuzi": 3.62,
      "m_m_5_35567": 3.67,
      "m_m_5_35704": 0.68,
      "m_m_5_35714": 18,
      "m_m_5_35701": 0.69,
      "m_m_5_35713": 66.89,
      "m_m_5_35705": 0.68,
      "m_m_10_1778": 915.99,
      "m_m_10_1779": 818.57,
      "m_m_10_1880": 1195.44,
      "m_m_10_2034": 1199.52,
      "m_m_10_1882": 1684.84,
      "m_m_5_35717": 3.4,
      "m_m_10_2037": 1282.2,
      "m_m_10_164": 54.95,
      "m_m_5_52337": 1199.49,
      "m_m_5_35772": 1365.99,
      "m_m_5_87917": 283.41,
      "m_m_5_87881": 10000.99,
      "zasui": 0.4,
      "g_5_30681": 0.41,
      "g_5_30680": 0.38,
      "m_x_5_89353": 500.13,
      "m_x_5_89359": 877.98,
      "m_x_5_89305": 3166.66,
      "m_x_5_89308": 6004.98,
      "m_x_5_89349": 387.95,
      "m_x_5_89355": 777.77,
      "m_x_5_89351": 250.8,
      "m_x_5_89357": 989,
      "m_x_5_89434": 4449.88,
      "m_x_5_89436": 3701,
      "m_x_5_89438": 4197.84,
      "m_x_5_89452": 17999,
      "m_x_5_89439": 3700.69,
      "m_x_5_89453": 21111.11,
      "m_x_5_89440": 3573.06,
      "m_x_5_89454": 16588.31,
      "m_x_5_89441": 3550.25,
      "m_x_5_89443": 3979.47,
      "m_x_5_89444": 3751.04,
      "m_x_5_89458": 18863.4,
      "m_x_5_89445": 3947,
      "m_x_5_89459": 20000,
      "m_x_5_89446": 3549.93,
      "m_x_5_89329": 487.6,
      "m_x_5_89335": 928.84,
      "m_x_5_89330": 654.8,
      "m_x_5_89336": 1357.98,
      "m_x_5_89331": 488.86,
      "m_x_5_89337": 918.99,
      "m_x_5_89368": 602.1,
      "m_x_5_89372": 1400.79,
      "m_x_5_90436": 50,
      "m_x_5_89379": 3000.32,
      "m_x_5_89380": 3600.5,
      "m_x_5_90437": 29.53,
      "m_x_5_89381": 1900,
      "m_x_5_89383": 3980,
      "m_x_5_89384": 3411.21,
      "m_x_5_89385": 4700.71,
      "m_x_5_89386": 4832.98,
      "m_x_5_89404": 21000.53,
      "m_x_5_89388": 3999.3,
      "m_x_5_89389": 4797.16,
      "m_x_5_89390": 3699.99,
      "m_x_5_89408": 16000,
      "m_x_5_89391": 3399,
      "m_x_5_89392": 4374.03,
      "m_x_5_89393": 4749.21,
      "m_x_5_89411": 20000,
      "m_x_5_89394": 4875.03,
      "m_x_5_89395": 4850,
      "m_x_5_89396": 3264.7,
      "m_x_5_20971": 1,
      "m_x_5_38122": 897.87,
      "m_x_10_1894": 54.32,
      "m_x_10_2229": 382.2,
      "m_x_5_89317": 399.5,
      "m_x_10_2028": 888,
      "m_x_5_89319": 49.74,
      "m_x_5_89320": 939.99,
      "m_x_5_89426": 1146.27,
      "m_x_5_89427": 1111,
      "m_x_5_89428": 1500.52,
      "m_x_5_89310": 12666.92,
      "m_x_5_89347": 765.79,
      "m_x_5_89356": 1036,
      "m_x_5_89358": 914.95,
      "m_x_5_89326": 850.35,
      "m_x_5_89334": 1200.46,
      "m_x_5_26232": 2.5,
      "m_x_5_5232": 2,
      "m_x_5_5231": 2.29,
      "m_x_5_5230": 2.22,
      "m_x_5_31050": 12,
      "m_x_5_2304": 18888.88,
      "m_x_5_31051": 683.68,
      "m_x_5_31052": 318.1,
      "m_x_5_31055": 20.16,
      "m_x_5_2299": 9999,
      "m_x_5_31056": 10000,
      "m_x_5_2300": 8000.89,
      "m_x_5_31057": 333.86,
      "m_x_5_31059": 9.83,
      "m_x_5_2305": 3880.08,
      "m_x_5_31060": 1888.87,
      "m_x_5_71268": 82.86,
      "m_x_5_71270": 108.49,
      "m_x_5_2302": 1998.99,
      "m_x_5_71271": 99,
      "m_x_5_71272": 96.25,
      "m_x_5_71273": 160.75,
      "m_x_5_71274": 83.2,
      "m_x_5_71276": 43.93,
      "m_x_5_71278": 66.22,
      "m_x_5_71279": 44.05,
      "m_x_5_3505": 2500.51,
      "m_x_5_71280": 38.04,
      "m_x_5_3485": 90.99,
      "m_x_5_71283": 77.79,
      "m_x_5_2292": 3799.89,
      "m_x_5_71284": 85.25,
      "m_x_5_71286": 118.65,
      "m_x_5_71287": 118.64,
      "m_x_5_71288": 80.06,
      "m_x_5_71289": 16.51,
      "m_x_5_71290": 88.88,
      "m_x_5_71291": 25,
      "m_x_5_71294": 541.29,
      "m_x_5_71295": 300.16,
      "m_x_5_71296": 430.4,
      "m_x_5_71297": 234.81,
      "m_x_5_71298": 44.43,
      "m_x_5_71299": 136.49,
      "m_x_5_89316": 1200.25,
      "m_x_5_89318": 1630.37,
      "m_x_5_89361": 35,
      "m_x_5_89362": 45.13,
      "m_x_5_89363": 42,
      "m_x_5_89364": 97.69,
      "m_x_5_89365": 184.89,
      "m_x_8_618": 1255.5,
      "m_x_8_616": 44.44,
      "m_x_8_617": 188.83,
      "m_x_8_615": 130,
      "m_x_5_3810": 50.17,
      "m_x_8_21": 0.8,
      "m_x_5_3782": 1.57,
      "m_x_5_3797": 2.22,
      "m_x_5_2433": 9.95,
      "m_x_8_621": 900.28,
      "m_x_8_622": 955.99,
      "m_x_8_625": 955.69,
      "m_x_8_22": 27.22,
      "m_x_8_23": 20.55,
      "m_x_8_24": 1,
      "m_x_8_28": 0.88,
      "m_x_5_2467": 10.41,
      "m_x_8_38": 9.7,
      "m_x_5_5245": 80,
      "m_x_8_31": 4.25,
      "m_x_8_69": 188.46,
      "m_x_8_70": 80.94,
      "m_x_5_22145": 66.25,
      "m_x_5_22917": 90,
      "m_x_5_22981": 154,
      "m_x_5_31252": 250,
      "m_x_5_31254": 387.76,
      "m_x_5_71194": 2599.6,
      "m_x_5_71195": 900.5,
      "m_x_5_71196": 899.62,
      "m_x_5_71198": 1300.26,
      "m_x_5_71199": 1200.8,
      "m_x_5_71200": 1888.05,
      "m_x_5_71201": 1953.39,
      "m_x_5_71202": 1000,
      "m_x_5_71203": 2220.46,
      "m_x_5_71204": 2842.75,
      "m_x_5_71205": 1197.26,
      "m_x_5_71206": 1888.06,
      "m_x_5_71207": 2296.23,
      "m_x_5_71210": 818.88,
      "m_x_5_71214": 1299.16,
      "m_x_5_71215": 2000.49,
      "m_x_5_71219": 411.38,
      "m_x_5_71221": 398.63,
      "m_x_5_71222": 448.67,
      "m_x_5_71223": 474.62,
      "m_x_5_71224": 418.89,
      "m_x_5_71225": 364.38,
      "m_x_5_71226": 438.98,
      "m_x_5_71227": 421.7,
      "m_x_5_71229": 280.85,
      "m_x_5_71230": 681.58,
      "m_x_5_71234": 725.44,
      "m_x_5_71235": 921,
      "m_x_5_71237": 477.96,
      "m_x_5_71239": 300.1,
      "m_x_5_89461": 939.95,
      "m_x_5_89462": 913.88,
      "m_x_5_89463": 1076,
      "m_x_5_89464": 750.03,
      "m_x_5_89465": 736.74,
      "m_x_5_89466": 779.07,
      "m_x_5_89467": 900.56,
      "m_x_5_89468": 986,
      "m_x_5_89469": 758.68,
      "m_x_5_89470": 1000,
      "m_x_5_89471": 1058.65,
      "m_x_5_89472": 920.44,
      "m_x_5_89473": 1000,
      "m_x_5_90289": 350.31,
      "m_x_5_31103": 11.18,
      "m_x_5_31104": 155.8,
      "m_x_5_31105": 74.25,
      "m_x_5_31106": 20.78,
      "m_x_5_31107": 130.99,
      "m_x_5_31108": 69.99,
      "m_x_5_40538": 99.24,
      "m_x_5_71242": 136.39,
      "m_x_5_71243": 88.61,
      "m_x_5_71244": 94.64,
      "m_x_5_71245": 120.09,
      "m_x_5_71246": 96.05,
      "m_x_5_71247": 134.98,
      "m_x_5_71248": 156.43,
      "m_x_5_71250": 48.88,
      "m_x_5_71251": 38.88,
      "m_x_5_71252": 66.86,
      "m_x_5_71253": 88.37,
      "m_x_5_71254": 47.27,
      "m_x_5_71255": 33.26,
      "m_x_5_71256": 60.78,
      "m_x_5_71259": 113.31,
      "m_x_5_71260": 116.67,
      "m_x_5_71261": 116.77,
      "m_x_5_71262": 110,
      "m_x_5_71263": 20.33,
      "m_x_5_71264": 37.76,
      "m_x_5_71265": 50,
      "m_x_5_89341": 42.32,
      "m_x_5_89342": 60.93,
      "m_x_5_89343": 69.84,
      "m_x_5_89344": 85.99,
      "m_x_5_89345": 55.66,
      "m_x_5_89724": 278.17,
      "m_x_5_2589": 7.7,
      "m_x_5_2631": 122.62,
      "m_x_8_629": 1255.99,
      "m_x_8_630": 1291.95,
      "m_x_8_631": 955.4,
      "m_x_5_2189": 8.88,
      "m_x_8_633": 1255.8,
      "m_x_8_17545": 999,
      "m_x_5_6024": 5,
      "m_x_5_6247": 0.69,
      "m_x_5_6248": 0.99,
      "m_x_5_10028": 79.94,
      "m_x_5_31140": 103.29,
      "m_x_5_31141": 200.33,
      "m_x_5_31142": 1255.56,
      "m_x_5_31143": 1222.15,
      "m_x_5_40539": 499.96,
      "m_x_5_71129": 99.13,
      "m_x_5_71130": 114.96,
      "m_x_5_71131": 144.77,
      "m_x_5_71132": 165.6,
      "m_x_5_71133": 1400.85,
      "m_x_5_71134": 1996.04,
      "m_x_5_71135": 1788.4,
      "m_x_5_71136": 886.22,
      "m_x_5_71137": 2235.81,
      "m_x_5_71138": 2067.67,
      "m_x_5_71139": 1595.1,
      "m_x_5_71140": 2771.44,
      "m_x_5_71141": 1440.27,
      "m_x_5_71143": 1900.98,
      "m_x_5_71144": 1399.83,
      "m_x_5_71145": 1199.74,
      "m_x_5_71146": 1799.05,
      "m_x_5_71147": 2817.99,
      "m_x_5_71148": 1555.05,
      "m_x_5_71149": 2444.51,
      "m_x_5_71150": 1699.43,
      "m_x_5_71151": 1238.48,
      "m_x_5_71152": 2338.94,
      "m_x_5_71160": 1220.66,
      "m_x_5_71164": 360.91,
      "m_x_5_71166": 466.17,
      "m_x_5_71167": 548.71,
      "m_x_5_71169": 358.85,
      "m_x_5_71170": 498.16,
      "m_x_5_71171": 548.36,
      "m_x_5_71172": 408.91,
      "m_x_5_71173": 423.32,
      "m_x_5_71174": 290,
      "m_x_5_71182": 499.9,
      "m_x_5_71184": 464.06,
      "m_x_5_71185": 544.7,
      "m_x_5_71186": 555.68,
      "m_x_5_71187": 430.71,
      "m_x_5_71189": 34.22,
      "m_x_5_71190": 30.51,
      "m_x_5_71191": 58.31,
      "m_x_5_54537": 30.98,
      "m_x_5_89415": 680.37,
      "m_x_5_89416": 760.15,
      "m_x_5_89417": 986,
      "m_x_5_89418": 660.66,
      "m_x_5_89419": 999.73,
      "m_x_5_89420": 805.36,
      "m_x_5_89421": 695.76,
      "m_x_5_89422": 685.1,
      "m_x_5_89423": 660,
      "m_x_5_89424": 1385.06,
      "m_x_5_89425": 1196.97,
      "m_x_5_89429": 1499.98,
      "m_x_5_89430": 1400,
      "m_x_5_90213": 32.75,
      "m_x_5_35004": 3.48,
      "m_x_5_35005": 3,
      "m_x_5_35006": 3.12,
      "m_x_5_35007": 3.09,
      "m_x_10_155": 1240.48,
      "m_x_10_159": 700,
      "m_x_10_160": 3400,
      "m_x_10_161": 2899,
      "m_x_10_163": 70.92,
      "m_x_10_170": 35.95,
      "m_x_10_95": 89,
      "m_x_10_97": 89.75,
      "m_x_10_103": 77.27,
      "m_x_10_105": 79.32,
      "m_x_10_106": 75.75,
      "m_x_10_107": 79.72,
      "m_x_5_35771": 596.61,
      "m_x_5_35773": 18.85,
      "m_x_5_35775": 1299,
      "m_x_10_145": 450,
      "m_x_10_148": 5,
      "m_x_10_150": 1390.88,
      "m_x_10_111": 82.72,
      "m_x_10_112": 99,
      "m_x_10_113": 10,
      "m_x_10_116": 339.87,
      "m_x_10_122": 194.87,
      "m_x_10_421": 1655.05,
      "m_x_10_434": 431.43,
      "m_x_10_444": 3699,
      "m_x_10_471": 1500.68,
      "m_x_10_479": 3899.51,
      "m_x_10_490": 1760.69,
      "m_x_5_38127": 858,
      "m_x_5_38373": 1798.99,
      "m_x_5_38374": 1237.69,
      "m_x_5_38927": 4.97,
      "m_x_10_671": 790,
      "m_x_10_675": 537.44,
      "m_x_10_676": 999.08,
      "m_x_10_679": 889.62,
      "m_x_10_681": 205.56,
      "m_x_10_685": 2999,
      "m_x_10_686": 778.89,
      "m_x_10_1083": 660,
      "m_x_10_1085": 223.2,
      "m_x_10_1086": 312.55,
      "m_x_10_1087": 300.42,
      "m_x_10_1089": 307.59,
      "m_x_10_1090": 319.51,
      "m_x_10_687": 1279.93,
      "m_x_10_949": 462.45,
      "m_x_10_950": 602.12,
      "m_x_10_951": 219,
      "m_x_10_1571": 1111.07,
      "m_x_10_1572": 1119.65,
      "m_x_10_1575": 1199,
      "m_x_10_1578": 289.33,
      "m_x_10_1587": 200.68,
      "m_x_10_1605": 685.65,
      "m_x_10_1606": 685.53,
      "m_x_10_1607": 888.37,
      "m_x_10_1772": 1958.54,
      "m_x_10_1774": 924.53,
      "m_x_10_1775": 1736.01,
      "m_x_10_1776": 1766.11,
      "m_x_10_1777": 1787.02,
      "m_x_10_1477": 556.43,
      "m_x_10_1453": 576.64,
      "m_x_10_1454": 34.05,
      "m_x_10_1455": 30.1,
      "m_x_10_1456": 27.08,
      "m_x_10_1457": 25.36,
      "m_x_10_1458": 60.47,
      "m_x_10_1459": 429.86,
      "m_x_10_1461": 424.96,
      "m_x_10_1462": 435.04,
      "m_x_10_1463": 380.16,
      "m_x_10_1464": 555.05,
      "m_x_10_1465": 2499,
      "m_x_10_2036": 1269.4,
      "m_x_10_2230": 322.8,
      "m_x_10_2231": 355.01,
      "m_x_10_2232": 888.19,
      "m_x_10_1895": 250.65,
      "m_x_10_1896": 144.89,
      "m_x_10_1898": 54.39,
      "m_x_10_1881": 799.65,
      "m_x_10_2029": 845.78,
      "m_x_10_2030": 841.91,
      "m_x_10_2031": 840.4,
      "m_x_10_2035": 1295.83,
      "m_x_10_2233": 360.33,
      "m_x_10_2234": 380.01,
      "m_x_10_2235": 302.68,
      "m_x_10_2236": 388.1,
      "m_x_10_2237": 335.01,
      "m_x_10_2238": 340.1,
      "m_x_10_2242": 1200,
      "m_x_10_2243": 1200,
      "m_x_10_2244": 1200,
      "m_x_5_87875": 420,
      "m_x_5_87874": 388,
      "m_x_5_87873": 499.01,
      "m_x_5_87872": 621.01,
      "m_x_5_87870": 399,
      "m_x_5_87862": 600.21,
      "m_x_5_87830": 200.88,
      "m_x_5_87824": 288,
      "m_x_5_90212": 225.2,
      "m_x_5_31983": 0.68,
      "m_x_5_1830": 17.96,
      "m_x_5_31975": 0.67,
      "m_x_5_1832": 30,
      "m_x_5_31981": 0.69,
      "m_x_5_31971": 0.64,
      "m_x_5_32008": 1,
      "m_x_5_32010": 0.68,
      "m_x_5_31982": 0.67,
      "m_x_5_35786": 1.12,
      "m_x_5_36491": 1.02,
      "m_x_5_41556": 0.79,
      "m_x_5_47758": 1,
      "m_x_5_54059": 1.11,
      "m_x_5_6250": 1.31,
      "m_x_5_6251": 0.9,
      "m_x_5_10030": 18.65,
      "m_x_5_35780": 6.49,
      "m_x_5_2871": 3.9,
      "m_x_5_3843": 3.99,
      "m_x_5_3574": 3.99
    },
    "s_tianeping": {
      "dimai": 50000,
      "fengwangjiang": 159.54,
      "shoupijiao": 65.66,
      "qicaixian": 125.41,
      "bairanxian": 3.4,
      "fengyu_yi": 1280,
      "m_m_5_30852": 21.65,
      "m_m_5_30853": 118.17,
      "m_m_5_30828": 4.48,
      "m_m_5_89165": 60.35,
      "m_m_5_32000": 0.82,
      "guajian_bei": 54.69,
      "baihua_bu": 61.19,
      "guajian_yao": 76.93,
      "shuran_bu": 91,
      "m_m_5_32001": 0.6,
      "m_m_5_10173": 36.77,
      "jinfeng_bag": 5641.04,
      "wuseshi": 100,
      "m_m_5_30856": 15.01,
      "m_m_5_30855": 150.42,
      "geyin_zhang": 124.81,
      "m_m_5_89298": 23.15,
      "m_m_5_30679": 15.39,
      "m_m_5_32004": 0.94,
      "m_m_5_30847": 10.94,
      "m_m_5_30846": 1.95,
      "yinsi_duan": 89,
      "m_m_5_32003": 1.72,
      "m_m_5_30848": 20.15,
      "m_m_5_32002": 0.6,
      "m_m_5_30850": 126.09,
      "m_m_5_30845": 138.79,
      "m_m_5_31397": 0.98,
      "m_m_5_89433": 6458.85,
      "m_m_5_31253": 150,
      "m_m_5_30844": 0.21,
      "m_m_5_90210": 116,
      "m_m_5_30873": 19.8,
      "m_m_5_90205": 21.5,
      "m_m_8_614": 150.17,
      "shanshui_juan": 200,
      "m_m_5_3779": 20.92,
      "m_m_8_36148": 986,
      "m_m_8_19": 0.01,
      "m_m_5_89474": 900.1,
      "m_m_5_30827": 1.68,
      "m_m_5_89970": 115,
      "m_m_5_32014": 126.93,
      "m_m_5_31978": 0.48,
      "m_m_5_31985": 0.89,
      "lucai": 17.97,
      "m_m_5_1831": 16.75,
      "m_m_5_31973": 0.79,
      "m_m_5_30849": 6.38,
      "m_m_5_71293": 39.73,
      "m_m_5_30826": 0.3,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 14.54,
      "m_m_5_31974": 0.89,
      "m_m_5_31968": 2.48,
      "m_m_5_71292": 38,
      "m_m_5_30824": 0.14,
      "m_m_5_31967": 0.56,
      "m_m_5_71281": 19.56,
      "m_m_5_30823": 0.37,
      "m_m_5_31969": 0.58,
      "m_m_5_71277": 30.46,
      "m_m_5_89315": 1050,
      "m_m_5_89969": 86.18,
      "m_m_5_31976": 0.7,
      "m_m_5_89303": 2320.52,
      "m_m_5_89971": 125.59,
      "lushui": 16.08,
      "m_m_5_30875": 0.99,
      "m_m_5_30829": 1.23,
      "m_m_5_30843": 0.2,
      "m_m_5_30874": 20.2,
      "m_m_5_30842": 0.41,
      "m_m_5_5270": 0.66,
      "m_m_5_31970": 0.61,
      "m_m_5_31977": 1.66,
      "m_m_5_31013": 138,
      "gancao": 4.17,
      "m_m_5_31012": 240,
      "m_m_5_90034": 4497,
      "m_m_5_89172": 54.64,
      "m_m_5_89304": 2520,
      "m_m_5_26057": 1350.09,
      "m_m_5_26231": 4.88,
      "m_m_5_89352": 334.83,
      "m_m_5_89350": 333.94,
      "m_m_5_71269": 189.91,
      "m_m_5_89346": 375,
      "m_m_5_89167": 22.95,
      "m_m_5_89348": 175.32,
      "m_m_5_71285": 154.22,
      "jieyuan_dan": 65.89,
      "m_m_5_30836": 2.17,
      "m_m_5_30832": 2.21,
      "m_m_5_30833": 2.96,
      "m_m_5_89324": 50.48,
      "m_m_5_30831": 2.08,
      "m_m_5_89973": 91.97,
      "m_m_5_31996": 0.78,
      "m_m_5_71241": 54.03,
      "m_m_5_71240": 87.66,
      "m_m_5_31995": 1.19,
      "m_m_5_71266": 69,
      "m_m_5_30838": 2.99,
      "shanhu": 3.05,
      "m_m_5_6646": 1.08,
      "m_m_5_89333": 548.37,
      "m_m_5_30835": 3.25,
      "m_m_5_89974": 30.99,
      "m_m_5_71267": 57.24,
      "m_m_5_90029": 199.52,
      "m_m_5_89168": 24,
      "yaoyin": 115,
      "m_m_5_31100": 49.94,
      "m_m_5_89322": 765.7,
      "shaoyao": 2.99,
      "m_m_5_90206": 300,
      "m_m_5_31102": 0.08,
      "m_m_5_30834": 2.72,
      "m_m_5_31998": 0.5,
      "m_m_5_89328": 584.34,
      "m_m_5_89332": 614.16,
      "m_m_5_89340": 60.83,
      "m_m_5_89325": 505.14,
      "m_m_5_71258": 89.59,
      "m_m_5_31999": 1.1,
      "m_m_5_89327": 55.48,
      "m_m_5_89966": 68,
      "m_m_5_10176": 2.41,
      "m_m_5_31991": 1.2,
      "m_m_5_89377": 349.25,
      "m_m_5_89968": 76.1,
      "m_m_5_31993": 0.68,
      "m_m_5_89376": 137.97,
      "m_m_5_89965": 73.88,
      "m_m_5_31992": 0.66,
      "m_m_5_89375": 99.44,
      "m_m_5_89963": 70.51,
      "m_m_5_71192": 5.7,
      "m_m_5_71188": 250.12,
      "m_m_5_31994": 0.89,
      "m_m_5_89962": 53.01,
      "m_m_5_31139": 4399.75,
      "m_m_5_89964": 59.04,
      "m_m_5_10027": 59.11,
      "m_m_5_89961": 50,
      "tiekuang": 3.39,
      "m_m_5_30676": 2.69,
      "m_m_5_30678": 2.59,
      "m_m_5_30674": 2.74,
      "m_m_5_30675": 3.42,
      "m_m_5_89967": 64.94,
      "m_m_5_6246": 0.09,
      "m_m_5_6249": 0.39,
      "m_m_5_32787": 133.64,
      "m_m_8_25762": 15.32,
      "m_m_5_30841": 2.89,
      "m_m_5_35708": 9.38,
      "m_m_5_90032": 5000,
      "m_m_8_634": 965.2,
      "m_m_5_90353": 1999,
      "m_m_5_2578": 2.5,
      "muban": 26.25,
      "muliao": 2.78,
      "m_m_5_35707": 8.89,
      "m_m_5_35703": 0.7,
      "qiwuling": 24.13,
      "m_m_5_35716": 12.02,
      "m_m_5_35715": 18.98,
      "zhuzi": 2.68,
      "m_m_5_35567": 2.61,
      "m_m_5_35704": 1.99,
      "m_m_5_35714": 26.99,
      "m_m_5_35701": 0.76,
      "m_m_5_35713": 27.28,
      "m_m_5_35705": 0.62,
      "m_m_10_1778": 2693.8,
      "m_m_10_948": 418.43,
      "m_m_10_1880": 1469.85,
      "m_m_10_2034": 1954.59,
      "m_m_10_93": 20,
      "m_m_10_1882": 1540.88,
      "m_m_5_35717": 2,
      "m_m_10_2037": 1083.15,
      "m_m_10_164": 166.91,
      "m_m_5_52337": 1093.93,
      "m_m_5_40232": 2000,
      "m_m_5_35772": 1344.41,
      "m_m_5_87917": 300.84,
      "m_m_5_87881": 7499.64,
      "zasui": 1.46,
      "g_5_30681": 0.3,
      "g_5_30680": 0.38,
      "m_x_5_89353": 519.57,
      "m_x_5_89359": 700,
      "m_x_5_89305": 2150.74,
      "m_x_5_89349": 387.99,
      "m_x_5_89355": 1300,
      "m_x_5_89351": 328,
      "m_x_5_89357": 793,
      "m_x_5_89434": 3700.55,
      "m_x_5_89448": 28888.83,
      "m_x_5_89436": 4569.45,
      "m_x_5_89450": 20666,
      "m_x_5_89438": 4394.61,
      "m_x_5_89439": 3999.26,
      "m_x_5_89441": 3388,
      "m_x_5_89456": 9980.36,
      "m_x_5_89443": 3350.94,
      "m_x_5_89444": 5410.17,
      "m_x_5_89458": 20994.88,
      "m_x_5_89445": 3987.96,
      "m_x_5_89446": 5888.04,
      "m_x_5_89329": 596.78,
      "m_x_5_89335": 995.08,
      "m_x_5_89330": 499.33,
      "m_x_5_89336": 1333.36,
      "m_x_5_89331": 490.53,
      "m_x_5_89337": 1221.99,
      "m_x_5_89368": 620.82,
      "m_x_5_89372": 1328.66,
      "m_x_5_89369": 991.7,
      "m_x_5_89373": 3337.92,
      "m_x_5_90436": 250.5,
      "m_x_5_89379": 3139.88,
      "m_x_5_90437": 28.19,
      "m_x_5_89381": 3500.64,
      "m_x_5_89383": 2770.73,
      "m_x_5_89384": 3664.42,
      "m_x_5_89385": 4888.88,
      "m_x_5_89386": 3589.99,
      "m_x_5_89404": 20799.98,
      "m_x_5_89388": 3769.64,
      "m_x_5_89389": 3429.08,
      "m_x_5_89390": 3886.35,
      "m_x_5_89391": 3553.98,
      "m_x_5_89409": 20989,
      "m_x_5_89392": 4000,
      "m_x_5_89393": 3221.99,
      "m_x_5_89394": 4548.47,
      "m_x_5_89395": 4286.66,
      "m_x_5_89413": 26888.99,
      "m_x_5_89396": 3500.62,
      "m_x_5_89432": 1021.99,
      "m_x_10_1281": 1499,
      "m_x_10_1894": 59.99,
      "m_x_10_2229": 380,
      "m_x_5_89317": 633.95,
      "m_x_10_2028": 1527.59,
      "m_x_10_2241": 1398.95,
      "m_x_5_89319": 89.62,
      "m_x_5_89320": 200,
      "m_x_5_89426": 2164.27,
      "m_x_5_89427": 1798.9,
      "m_x_5_89428": 1280,
      "m_x_5_89310": 8450.92,
      "m_x_5_89347": 869.99,
      "m_x_5_89356": 1301.81,
      "m_x_5_89358": 759,
      "m_x_5_89447": 19999.99,
      "m_x_5_89323": 2200,
      "m_x_5_89326": 1278.88,
      "m_x_5_89334": 1457.99,
      "m_x_5_26232": 4,
      "m_x_5_5232": 2,
      "m_x_5_5231": 1.07,
      "m_x_5_5230": 1.55,
      "m_x_5_5229": 1,
      "m_x_5_31050": 10,
      "m_x_5_2304": 5795.24,
      "m_x_5_31052": 388.07,
      "m_x_5_31055": 4.92,
      "m_x_5_31056": 10000,
      "m_x_5_2300": 5554.93,
      "m_x_5_31058": 1.11,
      "m_x_5_31059": 50,
      "m_x_5_2305": 3999.98,
      "m_x_5_31062": 275.54,
      "m_x_5_71268": 109.45,
      "m_x_5_71270": 110.1,
      "m_x_5_2302": 1899.53,
      "m_x_5_71271": 202.8,
      "m_x_5_71272": 167.24,
      "m_x_5_71273": 132.46,
      "m_x_5_71274": 136.25,
      "m_x_5_71276": 35.87,
      "m_x_5_71278": 29.94,
      "m_x_5_71279": 44.09,
      "m_x_5_3505": 2100.04,
      "m_x_5_71280": 30.06,
      "m_x_5_3485": 888.73,
      "m_x_5_71282": 45.67,
      "m_x_5_3236": 3923.36,
      "m_x_5_71283": 27.96,
      "m_x_5_2292": 1536.1,
      "m_x_5_71284": 212.81,
      "m_x_5_71286": 111.26,
      "m_x_5_71287": 93.36,
      "m_x_5_71288": 79.65,
      "m_x_5_71289": 30,
      "m_x_5_71290": 28.23,
      "m_x_5_71291": 29.98,
      "m_x_5_71294": 580.88,
      "m_x_5_71295": 398,
      "m_x_5_71297": 150.22,
      "m_x_5_71298": 44.68,
      "m_x_5_71299": 423,
      "m_x_5_71300": 5.77,
      "m_x_5_89316": 1900.58,
      "m_x_5_89318": 1567,
      "m_x_5_89361": 45.82,
      "m_x_5_89362": 74.94,
      "m_x_5_89363": 175.83,
      "m_x_5_89364": 98,
      "m_x_5_89365": 100,
      "m_x_8_618": 300.44,
      "m_x_8_616": 1199.06,
      "m_x_8_617": 1399.46,
      "m_x_8_615": 100,
      "m_x_5_3810": 40,
      "m_x_8_21": 0.24,
      "m_x_5_2433": 19,
      "m_x_8_22": 20.77,
      "m_x_8_23": 30.32,
      "m_x_8_24": 0.43,
      "m_x_8_28": 0.07,
      "m_x_8_626": 1399.56,
      "m_x_5_2467": 60.99,
      "m_x_5_5245": 50.58,
      "m_x_5_6077": 1.99,
      "m_x_8_31": 5.1,
      "m_x_8_69": 120.14,
      "m_x_8_70": 149.95,
      "m_x_5_22145": 61.35,
      "m_x_5_22917": 88.06,
      "m_x_5_22981": 110.97,
      "m_x_5_31252": 90,
      "m_x_5_31254": 169.97,
      "m_x_5_71193": 1411.91,
      "m_x_5_71194": 1887.03,
      "m_x_5_71195": 1877.06,
      "m_x_5_71196": 1100.93,
      "m_x_5_71197": 1999.65,
      "m_x_5_71198": 1374.59,
      "m_x_5_71199": 1030.57,
      "m_x_5_71200": 1559.23,
      "m_x_5_71201": 1198.99,
      "m_x_5_71202": 1055.37,
      "m_x_5_71203": 1700.46,
      "m_x_5_71204": 1717.99,
      "m_x_5_71205": 1100,
      "m_x_5_71206": 1825,
      "m_x_5_71207": 1600.49,
      "m_x_5_71211": 1578.21,
      "m_x_5_71215": 1760,
      "m_x_5_71216": 500.31,
      "m_x_5_71217": 604.51,
      "m_x_5_71218": 543,
      "m_x_5_71219": 267.01,
      "m_x_5_71220": 260,
      "m_x_5_71221": 342.85,
      "m_x_5_71222": 317.29,
      "m_x_5_71223": 250.27,
      "m_x_5_71224": 343.99,
      "m_x_5_71225": 387.94,
      "m_x_5_71226": 355.51,
      "m_x_5_71227": 349.69,
      "m_x_5_71228": 298.01,
      "m_x_5_71229": 478.9,
      "m_x_5_71230": 666.78,
      "m_x_5_71231": 730.13,
      "m_x_5_71232": 488.25,
      "m_x_5_71233": 555.25,
      "m_x_5_71234": 598.38,
      "m_x_5_71235": 470.6,
      "m_x_5_71236": 559,
      "m_x_5_71237": 333.04,
      "m_x_5_71238": 400.68,
      "m_x_5_71239": 348.48,
      "m_x_5_89461": 1228,
      "m_x_5_89462": 1399,
      "m_x_5_89463": 2980.06,
      "m_x_5_89464": 793.55,
      "m_x_5_89466": 948.68,
      "m_x_5_89467": 1845.7,
      "m_x_5_89468": 1200,
      "m_x_5_89469": 1155.98,
      "m_x_5_89470": 795.01,
      "m_x_5_89471": 1381,
      "m_x_5_89472": 1025.67,
      "m_x_5_89473": 932.13,
      "m_x_5_90289": 322.29,
      "m_x_5_31099": 37.27,
      "m_x_5_31103": 10.59,
      "m_x_5_31104": 88.3,
      "m_x_5_31105": 95.63,
      "m_x_5_31106": 90.24,
      "m_x_5_31107": 99.93,
      "m_x_5_31108": 69.89,
      "m_x_5_40538": 28.75,
      "m_x_5_71242": 198.98,
      "m_x_5_71243": 150.59,
      "m_x_5_71244": 199,
      "m_x_5_71245": 73.94,
      "m_x_5_71246": 168.85,
      "m_x_5_71247": 106.51,
      "m_x_5_71248": 249,
      "m_x_5_71250": 90.47,
      "m_x_5_71251": 84.75,
      "m_x_5_71252": 45.46,
      "m_x_5_71253": 70.6,
      "m_x_5_71254": 88.47,
      "m_x_5_71255": 44.11,
      "m_x_5_71256": 70,
      "m_x_5_71259": 146.45,
      "m_x_5_71260": 118.79,
      "m_x_5_71261": 182.67,
      "m_x_5_71262": 122.74,
      "m_x_5_71263": 55,
      "m_x_5_71264": 50,
      "m_x_5_71265": 31.92,
      "m_x_5_89341": 128.89,
      "m_x_5_89342": 259.95,
      "m_x_5_89343": 95,
      "m_x_5_89344": 260.07,
      "m_x_5_89345": 199.97,
      "m_x_5_89724": 250.54,
      "m_x_5_2589": 5,
      "m_x_5_2631": 24.2,
      "m_x_8_629": 180.7,
      "m_x_8_630": 126.16,
      "m_x_8_631": 160,
      "m_x_5_2189": 8.9,
      "m_x_5_2594": 1.74,
      "m_x_5_2603": 12.02,
      "m_x_8_633": 299,
      "m_x_8_635": 1000,
      "m_x_8_17543": 573.53,
      "m_x_5_6024": 0.93,
      "m_x_5_6073": 0.8,
      "m_x_5_6247": 1,
      "m_x_5_6248": 1.95,
      "m_x_5_10028": 60.01,
      "m_x_5_31140": 119.09,
      "m_x_5_31141": 272.25,
      "m_x_5_31142": 216.92,
      "m_x_5_31143": 100.37,
      "m_x_5_40539": 45.14,
      "m_x_5_71129": 105.49,
      "m_x_5_71130": 107.1,
      "m_x_5_71131": 96,
      "m_x_5_71132": 278.93,
      "m_x_5_71133": 1175.41,
      "m_x_5_71134": 2050.69,
      "m_x_5_71135": 1650.01,
      "m_x_5_71137": 2644.24,
      "m_x_5_71138": 1500.11,
      "m_x_5_71139": 1698.62,
      "m_x_5_71140": 1899,
      "m_x_5_71141": 1535.31,
      "m_x_5_71142": 2888.88,
      "m_x_5_71143": 1962.08,
      "m_x_5_71144": 1445.04,
      "m_x_5_71145": 1233.92,
      "m_x_5_71146": 1640.45,
      "m_x_5_71147": 1655.81,
      "m_x_5_71148": 1111.85,
      "m_x_5_71149": 2058.18,
      "m_x_5_71150": 1666.69,
      "m_x_5_71151": 1420.02,
      "m_x_5_71152": 2700.84,
      "m_x_5_71156": 2703.11,
      "m_x_5_71157": 2500.61,
      "m_x_5_71159": 1500.61,
      "m_x_5_71160": 1111.19,
      "m_x_5_71161": 88.38,
      "m_x_5_71164": 298,
      "m_x_5_71165": 250,
      "m_x_5_71166": 455.98,
      "m_x_5_71167": 309,
      "m_x_5_71168": 333.64,
      "m_x_5_71169": 200.33,
      "m_x_5_71170": 521.23,
      "m_x_5_71171": 555.78,
      "m_x_5_71172": 333.89,
      "m_x_5_71173": 334.05,
      "m_x_5_71174": 494.43,
      "m_x_5_71175": 500.44,
      "m_x_5_71176": 883.46,
      "m_x_5_71180": 555.05,
      "m_x_5_71181": 298.88,
      "m_x_5_71182": 332.73,
      "m_x_5_71183": 400.54,
      "m_x_5_71184": 443.78,
      "m_x_5_71185": 555.22,
      "m_x_5_71186": 300.12,
      "m_x_5_71187": 220,
      "m_x_5_71189": 50.78,
      "m_x_5_71190": 50.51,
      "m_x_5_71191": 84.28,
      "m_x_5_54537": 99.23,
      "m_x_5_89415": 1388.12,
      "m_x_5_89416": 1095,
      "m_x_5_89417": 989.44,
      "m_x_5_89418": 898.59,
      "m_x_5_89419": 1387.01,
      "m_x_5_89420": 912.66,
      "m_x_5_89421": 939.88,
      "m_x_5_89422": 999.55,
      "m_x_5_89423": 990.85,
      "m_x_5_89424": 998,
      "m_x_5_89425": 1198.98,
      "m_x_5_89429": 1552.99,
      "m_x_5_89430": 1907.21,
      "m_x_5_90213": 4,
      "m_x_10_171": 1880.88,
      "m_x_10_172": 2844.94,
      "m_x_5_35004": 4.55,
      "m_x_5_35005": 2.54,
      "m_x_5_35006": 3.7,
      "m_x_5_35007": 3.55,
      "m_x_5_35044": 0.01,
      "m_x_10_151": 1499.93,
      "m_x_10_152": 1967.88,
      "m_x_10_154": 1852.75,
      "m_x_10_155": 2641.95,
      "m_x_10_158": 729,
      "m_x_10_159": 1959.82,
      "m_x_10_160": 2841.95,
      "m_x_10_161": 2855.94,
      "m_x_10_166": 1661.94,
      "m_x_10_167": 1475.59,
      "m_x_10_168": 1995.87,
      "m_x_10_169": 1653.94,
      "m_x_10_94": 396.07,
      "m_x_10_95": 276.05,
      "m_x_10_96": 176.97,
      "m_x_10_97": 143.97,
      "m_x_10_98": 277.78,
      "m_x_10_99": 115.88,
      "m_x_10_100": 346.99,
      "m_x_10_101": 124.88,
      "m_x_10_103": 246.77,
      "m_x_10_104": 283.99,
      "m_x_10_105": 146.79,
      "m_x_10_106": 199,
      "m_x_10_107": 157.94,
      "m_x_10_108": 120,
      "m_x_10_110": 396.99,
      "m_x_5_35771": 599.24,
      "m_x_5_35773": 150,
      "m_x_5_35774": 597.97,
      "m_x_5_35775": 499.92,
      "m_x_10_131": 946.77,
      "m_x_10_133": 449.95,
      "m_x_10_134": 600.41,
      "m_x_10_135": 158.88,
      "m_x_10_137": 756.94,
      "m_x_10_139": 667.94,
      "m_x_10_140": 1451.94,
      "m_x_10_141": 1999.03,
      "m_x_10_143": 1096.71,
      "m_x_10_145": 1254.52,
      "m_x_10_146": 876.76,
      "m_x_10_147": 1089,
      "m_x_10_149": 2411.91,
      "m_x_10_130": 514.89,
      "m_x_10_111": 209,
      "m_x_10_114": 257.88,
      "m_x_10_115": 427.88,
      "m_x_10_116": 617.75,
      "m_x_10_117": 1691.7,
      "m_x_10_120": 99.96,
      "m_x_10_121": 445.89,
      "m_x_10_122": 298.95,
      "m_x_10_123": 1777,
      "m_x_10_124": 2481.87,
      "m_x_10_125": 1144.75,
      "m_x_10_126": 1195.2,
      "m_x_10_127": 2441.67,
      "m_x_10_128": 2482.8,
      "m_x_10_129": 1456.9,
      "m_x_10_421": 1640.75,
      "m_x_10_427": 1396.98,
      "m_x_10_429": 971.89,
      "m_x_10_433": 1451.94,
      "m_x_10_434": 725.89,
      "m_x_10_436": 1996.97,
      "m_x_10_437": 1996.96,
      "m_x_10_438": 2171.9,
      "m_x_10_444": 1899,
      "m_x_10_446": 1455.96,
      "m_x_10_447": 1962.35,
      "m_x_10_450": 1192.05,
      "m_x_10_469": 1997.87,
      "m_x_10_470": 973.61,
      "m_x_10_490": 3126.17,
      "m_x_10_492": 1996.96,
      "m_x_10_493": 3641.76,
      "m_x_10_504": 2220.71,
      "m_x_5_38127": 980.66,
      "m_x_5_38374": 1199.78,
      "m_x_5_38927": 3.95,
      "m_x_10_672": 2641.85,
      "m_x_10_673": 1175.98,
      "m_x_10_675": 400,
      "m_x_10_676": 1786.99,
      "m_x_10_677": 2241.8,
      "m_x_10_678": 1622.76,
      "m_x_10_679": 898.89,
      "m_x_10_680": 1197.89,
      "m_x_10_681": 444.13,
      "m_x_10_682": 2156.7,
      "m_x_10_683": 1664.83,
      "m_x_10_685": 2950.73,
      "m_x_10_686": 1555.87,
      "m_x_10_957": 669.93,
      "m_x_10_1085": 408.41,
      "m_x_10_1086": 1286.68,
      "m_x_10_1087": 378.44,
      "m_x_10_1088": 1274.91,
      "m_x_10_1089": 1194.69,
      "m_x_10_1090": 871.59,
      "m_x_10_1277": 1199,
      "m_x_10_1278": 237.65,
      "m_x_10_1279": 268.44,
      "m_x_10_1280": 1190.82,
      "m_x_10_687": 2959,
      "m_x_10_688": 1197,
      "m_x_10_943": 1380.73,
      "m_x_10_944": 659.58,
      "m_x_10_945": 1023.95,
      "m_x_10_946": 964.87,
      "m_x_10_947": 1357.52,
      "m_x_10_949": 466.08,
      "m_x_10_950": 563.07,
      "m_x_10_951": 465.07,
      "m_x_10_952": 1596,
      "m_x_10_953": 1055.45,
      "m_x_10_954": 1084.35,
      "m_x_10_955": 805.68,
      "m_x_10_956": 1185.72,
      "m_x_10_1570": 588.46,
      "m_x_10_1571": 1894.78,
      "m_x_10_1572": 1947.98,
      "m_x_10_1573": 317.94,
      "m_x_10_1574": 375.86,
      "m_x_10_1575": 541.89,
      "m_x_10_1576": 522.89,
      "m_x_10_1577": 407.87,
      "m_x_10_1578": 398.86,
      "m_x_10_1587": 342.29,
      "m_x_10_1605": 2099,
      "m_x_10_1606": 1696.93,
      "m_x_10_1607": 1195.74,
      "m_x_10_1772": 2880.81,
      "m_x_10_1773": 2869.81,
      "m_x_10_1775": 1718.3,
      "m_x_10_1776": 1767.62,
      "m_x_10_1282": 398.39,
      "m_x_10_1283": 1241.68,
      "m_x_10_1284": 298.91,
      "m_x_10_1285": 998.2,
      "m_x_10_1286": 1482.82,
      "m_x_10_1477": 695.82,
      "m_x_10_1453": 649.87,
      "m_x_10_1454": 60.37,
      "m_x_10_1455": 45.8,
      "m_x_10_1456": 60.49,
      "m_x_10_1457": 34,
      "m_x_10_1458": 45.62,
      "m_x_10_1460": 1005.59,
      "m_x_10_1461": 439.98,
      "m_x_10_1462": 2097.8,
      "m_x_10_1463": 198.88,
      "m_x_10_1464": 975.84,
      "m_x_10_1465": 1099.98,
      "m_x_10_2036": 3054.87,
      "m_x_10_2097": 483.82,
      "m_x_10_2098": 1590.79,
      "m_x_10_2099": 1497.94,
      "m_x_10_2100": 954.96,
      "m_x_10_2101": 1596,
      "m_x_10_2102": 1599,
      "m_x_10_2103": 200,
      "m_x_10_2104": 1597,
      "m_x_10_2105": 1599,
      "m_x_10_2107": 1599,
      "m_x_10_2230": 362.11,
      "m_x_10_2231": 388.36,
      "m_x_10_2232": 300.13,
      "m_x_10_1780": 595.91,
      "m_x_10_1879": 940.98,
      "m_x_10_1895": 287.66,
      "m_x_10_1896": 147.09,
      "m_x_10_1897": 164.11,
      "m_x_10_1898": 108.11,
      "m_x_10_1881": 888.09,
      "m_x_10_2029": 2477.72,
      "m_x_10_2030": 1061.23,
      "m_x_10_2031": 896.94,
      "m_x_10_2032": 378.88,
      "m_x_10_2033": 1582.81,
      "m_x_10_2035": 1496.91,
      "m_x_10_2233": 263.54,
      "m_x_10_2234": 195.01,
      "m_x_10_2235": 194.1,
      "m_x_10_2236": 209.01,
      "m_x_10_2237": 199.09,
      "m_x_10_2238": 200.49,
      "m_x_10_2242": 1400.77,
      "m_x_10_2243": 1399.99,
      "m_x_10_2244": 1264.85,
      "m_x_5_87875": 303.43,
      "m_x_5_87874": 372.08,
      "m_x_5_87873": 388.19,
      "m_x_5_87871": 800,
      "m_x_5_87869": 799.88,
      "m_x_5_87867": 400,
      "m_x_5_87866": 400,
      "m_x_5_87865": 400,
      "m_x_5_87862": 400,
      "m_x_5_87855": 400,
      "m_x_5_87849": 398,
      "m_x_5_87840": 380,
      "m_x_5_87839": 798.88,
      "m_x_5_87833": 800,
      "m_x_5_87832": 800,
      "m_x_5_87828": 400,
      "m_x_5_87827": 399,
      "m_x_5_87824": 799.77,
      "m_x_5_87822": 799.88,
      "m_x_5_87820": 798.88,
      "m_x_5_87816": 796.99,
      "m_x_5_87814": 780,
      "m_x_5_87813": 798.77,
      "m_x_5_87810": 800,
      "m_x_5_90212": 62.71,
      "m_x_5_31983": 0.9,
      "m_x_5_1830": 86.1,
      "m_x_5_31975": 1.05,
      "m_x_5_31971": 0.88,
      "m_x_5_32010": 1.59,
      "m_x_5_31982": 0.59,
      "m_x_5_35786": 2.05,
      "m_x_5_36491": 0.97,
      "m_x_5_41556": 1.8,
      "m_x_5_47758": 0.89,
      "m_x_5_54059": 1,
      "m_x_5_68121": 10000,
      "m_x_5_81662": 2.8,
      "m_x_5_40562": 38.39,
      "m_x_5_6250": 0.96,
      "m_x_5_6251": 8.09,
      "m_x_5_10030": 90,
      "m_x_5_35780": 5.16,
      "m_x_5_2871": 5.26,
      "m_x_5_3573": 0.38,
      "m_x_5_3843": 1.99,
      "m_x_5_3574": 1.99
    },
    "s_feilong": {
      "fengwangjiang": 179.72,
      "shoupijiao": 49.9,
      "qicaixian": 88.22,
      "bairanxian": 5.04,
      "fengyu_yi": 877,
      "m_m_5_30852": 20.19,
      "m_m_5_30853": 111.54,
      "m_m_5_30828": 4,
      "guajian_bei": 56.7,
      "baihua_bu": 55.41,
      "guajian_yao": 84,
      "shuran_bu": 78.09,
      "shuran_bag": 50,
      "m_m_5_10173": 99.1,
      "jinfeng_bag": 10000,
      "wuseshi": 80.68,
      "m_m_5_30856": 17.39,
      "m_m_5_30855": 150.23,
      "geyin_zhang": 160.96,
      "m_m_5_89298": 20.86,
      "m_m_5_30679": 15.21,
      "m_m_5_30847": 9.7,
      "m_m_5_30846": 4.75,
      "yinsi_duan": 80.02,
      "m_m_5_32003": 25.99,
      "m_m_5_30848": 18.22,
      "m_m_5_30850": 121.89,
      "m_m_5_30845": 118.51,
      "m_m_5_31397": 3.5,
      "m_m_5_89433": 2966,
      "m_m_5_89435": 3111,
      "m_m_5_31253": 360,
      "m_m_5_30844": 0.49,
      "m_m_5_30873": 15,
      "m_m_5_90205": 14.98,
      "m_m_8_614": 1666,
      "m_m_8_36148": 1200.74,
      "m_m_5_89474": 1333,
      "m_m_5_3820": 4,
      "m_m_5_30827": 1.15,
      "m_m_5_89970": 107.97,
      "m_m_5_32014": 202.77,
      "m_m_5_31985": 2.01,
      "lucai": 17,
      "m_m_5_1831": 18.03,
      "m_m_5_31973": 3.13,
      "m_m_5_30849": 6.09,
      "m_m_5_71293": 31.98,
      "m_m_5_30826": 0.26,
      "m_m_5_89171": 21.54,
      "m_m_5_31974": 1,
      "m_m_5_71292": 34,
      "m_m_5_30824": 0.19,
      "m_m_5_71281": 24,
      "m_m_5_30823": 0.45,
      "m_m_5_71277": 50.17,
      "m_m_5_89315": 936,
      "m_m_5_89969": 85.57,
      "m_m_5_31976": 1.76,
      "m_m_5_89971": 137.65,
      "lushui": 14.07,
      "m_m_5_30875": 0.67,
      "m_m_5_30829": 5.19,
      "m_m_5_30843": 0.24,
      "m_m_5_30874": 16.4,
      "m_m_5_30842": 0.38,
      "m_m_5_5270": 1.55,
      "m_m_5_31970": 2.19,
      "m_m_5_31013": 130.02,
      "gancao": 3.59,
      "m_m_5_31012": 239.69,
      "m_m_5_26057": 2555,
      "m_m_5_26231": 1.25,
      "m_m_5_89352": 334.98,
      "m_m_5_89350": 298.42,
      "m_m_5_71269": 145.34,
      "m_m_5_89346": 382.85,
      "m_m_5_89348": 115.4,
      "m_m_5_71285": 109.84,
      "jieyuan_dan": 66.65,
      "m_m_5_30836": 1.83,
      "m_m_5_30832": 1.45,
      "m_m_5_30833": 2.06,
      "m_m_5_89324": 99.99,
      "m_m_5_30831": 0.99,
      "m_m_5_89973": 103.74,
      "m_m_5_71240": 85,
      "m_m_5_71266": 37.52,
      "m_m_5_30838": 2.77,
      "shanhu": 3.73,
      "m_m_5_30835": 2.85,
      "m_m_5_89974": 58,
      "m_m_5_71267": 25.83,
      "m_m_5_90029": 500,
      "yaoyin": 119,
      "m_m_5_31100": 153.24,
      "shaoyao": 2.8,
      "m_m_5_90206": 100,
      "m_m_5_30834": 3.87,
      "m_m_5_89328": 433,
      "m_m_5_89332": 500,
      "m_m_5_89340": 59,
      "m_m_5_89325": 417.7,
      "m_m_5_71258": 99.53,
      "m_m_5_89327": 49.97,
      "m_m_5_89966": 119,
      "m_m_5_10176": 8.77,
      "m_m_5_31991": 3.97,
      "m_m_5_89968": 60.49,
      "m_m_5_31993": 5.2,
      "m_m_5_89376": 97,
      "m_m_5_89965": 70.53,
      "m_m_5_31992": 4.79,
      "m_m_5_89963": 68.02,
      "m_m_5_31994": 25.98,
      "m_m_5_89962": 56,
      "m_m_5_31139": 3999,
      "m_m_5_89964": 74.67,
      "m_m_5_10027": 99,
      "m_m_5_89961": 55.69,
      "tiekuang": 3.02,
      "m_m_5_30676": 3.5,
      "m_m_5_30678": 1.5,
      "m_m_5_30674": 3.6,
      "m_m_5_30675": 4.69,
      "m_m_5_89967": 65,
      "m_m_8_25762": 18.11,
      "m_m_5_30841": 9.92,
      "m_m_5_10172": 32,
      "m_m_8_634": 1666,
      "m_m_5_90353": 2500,
      "m_m_5_2578": 5.44,
      "m_m_5_6066": 0.03,
      "muban": 23.5,
      "muliao": 3.6,
      "m_m_5_35707": 35.7,
      "m_m_5_35703": 23.99,
      "qiwuling": 24.7,
      "m_m_5_35716": 88.98,
      "m_m_5_35702": 24,
      "m_m_5_35715": 27.3,
      "zhuzi": 9.24,
      "m_m_5_35567": 2.68,
      "m_m_5_35704": 25,
      "m_m_5_35714": 89,
      "m_m_5_35701": 5.69,
      "m_m_5_35713": 111.01,
      "m_m_5_35705": 2.31,
      "m_m_5_35717": 2.21,
      "m_m_5_52337": 1195,
      "m_m_5_35772": 1399.87,
      "m_m_5_87917": 298.52,
      "m_m_5_87881": 8000.77,
      "zasui": 0.2,
      "g_5_30681": 0.53,
      "g_5_30680": 0.58,
      "m_x_5_89353": 490.52,
      "m_x_5_89305": 2544.96,
      "m_x_5_89349": 400,
      "m_x_5_89355": 750,
      "m_x_5_89351": 350,
      "m_x_5_89357": 866.87,
      "m_x_5_89434": 2888,
      "m_x_5_89436": 3175,
      "m_x_5_89438": 3377,
      "m_x_5_89439": 3133,
      "m_x_5_89440": 2633,
      "m_x_5_89441": 3222,
      "m_x_5_89455": 18888,
      "m_x_5_89444": 3333,
      "m_x_5_89445": 3388,
      "m_x_5_89446": 3111,
      "m_x_5_89335": 3331,
      "m_x_5_89330": 421.92,
      "m_x_5_89331": 444.92,
      "m_x_5_89337": 1111,
      "m_x_5_89368": 574.04,
      "m_x_5_89372": 1422,
      "m_x_5_90436": 96,
      "m_x_5_89379": 2777,
      "m_x_5_89397": 16999,
      "m_x_5_89380": 3555,
      "m_x_5_90437": 40.2,
      "m_x_5_89385": 2966,
      "m_x_5_89388": 3110,
      "m_x_5_89406": 18800,
      "m_x_5_89389": 3444,
      "m_x_5_89390": 3833,
      "m_x_5_89391": 3111,
      "m_x_5_89392": 2999,
      "m_x_5_89393": 3711,
      "m_x_5_89411": 31888,
      "m_x_5_89394": 3687,
      "m_x_5_89395": 2555,
      "m_x_5_89396": 3111,
      "m_x_5_89317": 710.49,
      "m_x_5_89320": 1664.65,
      "m_x_5_89426": 1033,
      "m_x_5_89347": 710.31,
      "m_x_5_89356": 630,
      "m_x_5_89358": 720,
      "m_x_5_89326": 932,
      "m_x_5_89334": 1033,
      "m_x_5_5232": 1,
      "m_x_5_5231": 1.62,
      "m_x_5_5230": 1.5,
      "m_x_5_5229": 1.16,
      "m_x_5_31050": 20,
      "m_x_5_31053": 1888.82,
      "m_x_5_31056": 286.4,
      "m_x_5_31059": 10000,
      "m_x_5_71268": 101.46,
      "m_x_5_71270": 88,
      "m_x_5_2302": 2654.99,
      "m_x_5_71271": 56.17,
      "m_x_5_71272": 100.78,
      "m_x_5_71273": 104.19,
      "m_x_5_71274": 120.62,
      "m_x_5_71278": 34.03,
      "m_x_5_71279": 35.01,
      "m_x_5_71280": 36,
      "m_x_5_71282": 3.85,
      "m_x_5_71284": 80.05,
      "m_x_5_71286": 118.17,
      "m_x_5_71287": 80.4,
      "m_x_5_71288": 109.25,
      "m_x_5_71290": 18.59,
      "m_x_5_71294": 432.3,
      "m_x_5_71295": 400.08,
      "m_x_5_71296": 400.02,
      "m_x_5_71297": 70.91,
      "m_x_5_71298": 67.51,
      "m_x_5_89316": 972,
      "m_x_5_89318": 1456.17,
      "m_x_5_89361": 41.9,
      "m_x_5_89362": 52.98,
      "m_x_5_89363": 99,
      "m_x_5_89364": 96.17,
      "m_x_5_89365": 131.96,
      "m_x_8_616": 199.13,
      "m_x_5_3810": 80.2,
      "m_x_8_21": 1,
      "m_x_8_37": 18,
      "m_x_8_31": 3.8,
      "m_x_8_69": 199.12,
      "m_x_8_70": 245.23,
      "m_x_5_22145": 58.51,
      "m_x_5_22917": 79.16,
      "m_x_5_22981": 99.9,
      "m_x_5_31252": 245.5,
      "m_x_5_31254": 113.17,
      "m_x_5_71194": 1466,
      "m_x_5_71196": 866.88,
      "m_x_5_71198": 1574.34,
      "m_x_5_71199": 1200,
      "m_x_5_71200": 1599,
      "m_x_5_71202": 1999.99,
      "m_x_5_71203": 1977,
      "m_x_5_71205": 888,
      "m_x_5_71207": 1432,
      "m_x_5_71215": 1966,
      "m_x_5_71219": 265,
      "m_x_5_71221": 266,
      "m_x_5_71223": 311,
      "m_x_5_71224": 266,
      "m_x_5_71225": 365,
      "m_x_5_71226": 355,
      "m_x_5_71227": 200,
      "m_x_5_71228": 298,
      "m_x_5_71229": 422,
      "m_x_5_71237": 299,
      "m_x_5_89461": 1000.63,
      "m_x_5_89462": 988.25,
      "m_x_5_89464": 844,
      "m_x_5_89465": 999.16,
      "m_x_5_89466": 787.85,
      "m_x_5_89467": 998,
      "m_x_5_89468": 1400.29,
      "m_x_5_89469": 1436.08,
      "m_x_5_89471": 1924.45,
      "m_x_5_89473": 1110.99,
      "m_x_5_90289": 427.79,
      "m_x_5_31103": 8.24,
      "m_x_5_31104": 89.99,
      "m_x_5_31105": 88.85,
      "m_x_5_31107": 211.96,
      "m_x_5_40538": 223.16,
      "m_x_5_71242": 104.6,
      "m_x_5_71243": 119.53,
      "m_x_5_71244": 109,
      "m_x_5_71245": 50.72,
      "m_x_5_71246": 115.38,
      "m_x_5_71247": 143.91,
      "m_x_5_71248": 80,
      "m_x_5_71249": 80,
      "m_x_5_71252": 29,
      "m_x_5_71253": 99.7,
      "m_x_5_71254": 44,
      "m_x_5_71255": 30.99,
      "m_x_5_71259": 79.84,
      "m_x_5_71260": 120.61,
      "m_x_5_71261": 118.39,
      "m_x_5_71262": 107.89,
      "m_x_5_71264": 39,
      "m_x_5_71265": 31,
      "m_x_5_89341": 71.91,
      "m_x_5_89342": 38.88,
      "m_x_5_89343": 62,
      "m_x_5_89344": 127.57,
      "m_x_5_89345": 40.11,
      "m_x_5_89724": 374.94,
      "m_x_5_2631": 83.98,
      "m_x_5_2189": 35.87,
      "m_x_5_2603": 18.04,
      "m_x_8_17543": 1278.85,
      "m_x_5_5044": 6.7,
      "m_x_8_17549": 3858.04,
      "m_x_5_6247": 1.5,
      "m_x_5_6248": 1.92,
      "m_x_5_10028": 73,
      "m_x_5_31140": 330.79,
      "m_x_5_31141": 200.44,
      "m_x_5_31142": 555,
      "m_x_5_40539": 74.12,
      "m_x_5_71129": 138.97,
      "m_x_5_71130": 117.65,
      "m_x_5_71131": 80.14,
      "m_x_5_71132": 200,
      "m_x_5_71133": 955,
      "m_x_5_71134": 2000.95,
      "m_x_5_71135": 1799,
      "m_x_5_71136": 870,
      "m_x_5_71137": 1999,
      "m_x_5_71139": 1666,
      "m_x_5_71141": 1422,
      "m_x_5_71143": 1696,
      "m_x_5_71145": 1333,
      "m_x_5_71148": 1088,
      "m_x_5_71151": 1222,
      "m_x_5_71159": 1555,
      "m_x_5_71165": 333,
      "m_x_5_71166": 277,
      "m_x_5_71167": 311,
      "m_x_5_71168": 160,
      "m_x_5_71169": 511.1,
      "m_x_5_71170": 266,
      "m_x_5_71171": 544,
      "m_x_5_71174": 699,
      "m_x_5_71175": 355,
      "m_x_5_71176": 366,
      "m_x_5_71179": 666,
      "m_x_5_71184": 333,
      "m_x_5_71185": 411.55,
      "m_x_5_71186": 299,
      "m_x_5_71189": 29,
      "m_x_5_71190": 24,
      "m_x_5_54537": 88.87,
      "m_x_5_89415": 850,
      "m_x_5_89416": 1200,
      "m_x_5_89417": 795.11,
      "m_x_5_89418": 750.95,
      "m_x_5_89419": 1189,
      "m_x_5_89420": 759.34,
      "m_x_5_89421": 798.85,
      "m_x_5_89422": 750.02,
      "m_x_5_89423": 796.97,
      "m_x_5_89424": 999,
      "m_x_5_89425": 1135,
      "m_x_5_89429": 2399.93,
      "m_x_5_90213": 7.34,
      "m_x_5_35004": 4.98,
      "m_x_5_35005": 3.87,
      "m_x_5_35006": 3.95,
      "m_x_5_35007": 2.39,
      "m_x_10_100": 340.88,
      "m_x_5_35771": 801.4,
      "m_x_10_148": 100.88,
      "m_x_10_124": 998,
      "m_x_5_38927": 7.64,
      "m_x_10_688": 998,
      "m_x_10_955": 1459,
      "m_x_10_1578": 499,
      "m_x_10_1454": 48,
      "m_x_10_1455": 49.05,
      "m_x_10_1456": 50.98,
      "m_x_10_1457": 78.69,
      "m_x_10_1458": 49.57,
      "m_x_5_87873": 688.87,
      "m_x_5_90212": 58,
      "m_x_5_1832": 10000,
      "m_x_5_32010": 0.5,
      "m_x_5_34184": 6,
      "m_x_5_39235": 8.88,
      "m_x_5_41556": 1,
      "m_x_5_10030": 40.5,
      "m_x_5_35780": 6.98
    },
    "s_jiutian": {
      "shoupijiao": 54,
      "qicaixian": 74.47,
      "bairanxian": 4.38,
      "m_m_5_30852": 26.33,
      "m_m_5_30853": 496.89,
      "m_m_5_30828": 9.88,
      "m_m_5_89165": 50,
      "guajian_bei": 51.66,
      "baihua_bu": 43,
      "guajian_yao": 60.35,
      "shuran_bu": 54.5,
      "m_m_5_32001": 1.39,
      "m_m_5_10173": 43.89,
      "wuseshi": 60,
      "m_m_5_30856": 17.47,
      "m_m_5_30855": 90.99,
      "geyin_zhang": 173.4,
      "m_m_5_89298": 7.2,
      "m_m_5_30679": 20.66,
      "m_m_5_32004": 1.28,
      "m_m_5_30847": 8.2,
      "m_m_5_30846": 8.84,
      "yinsi_duan": 44.66,
      "m_m_5_30848": 12,
      "m_m_5_32002": 0.79,
      "m_m_5_30850": 133.77,
      "m_m_5_30845": 149.27,
      "m_m_5_89435": 3745,
      "m_m_5_31253": 270,
      "m_m_5_30844": 0.2,
      "m_m_5_90210": 188,
      "m_m_5_30873": 13.9,
      "m_m_8_614": 36.5,
      "shanshui_juan": 24.14,
      "m_m_5_3779": 0.55,
      "m_m_5_89474": 1377.79,
      "m_m_5_30827": 3.88,
      "m_m_5_89970": 70.3,
      "lucai": 10,
      "m_m_5_1831": 37.66,
      "m_m_5_31973": 0.99,
      "m_m_5_30849": 5.23,
      "m_m_5_71293": 98.98,
      "m_m_5_30826": 0.2,
      "m_m_5_89171": 17,
      "m_m_5_31974": 1,
      "m_m_5_71292": 84.31,
      "m_m_5_30824": 0.28,
      "m_m_5_31967": 0.75,
      "m_m_5_71281": 134.88,
      "m_m_5_30823": 0.2,
      "m_m_5_31969": 0.75,
      "m_m_5_71277": 157,
      "m_m_5_89315": 700,
      "m_m_5_89969": 30.28,
      "m_m_5_89303": 2237,
      "m_m_5_89971": 65.92,
      "lushui": 8.16,
      "m_m_5_30875": 2.91,
      "m_m_5_30843": 0.48,
      "m_m_5_30874": 15,
      "m_m_5_30842": 0.39,
      "m_m_5_5270": 1,
      "m_m_5_31970": 0.8,
      "m_m_5_31977": 1.5,
      "m_m_5_31013": 155.19,
      "gancao": 4.29,
      "m_m_5_31012": 315.53,
      "m_m_5_89304": 1833,
      "m_m_5_26231": 2.9,
      "m_m_5_89352": 1410.33,
      "m_m_5_89350": 1616,
      "m_m_5_89346": 688,
      "m_m_5_89348": 193.99,
      "m_m_5_71285": 397.92,
      "jieyuan_dan": 23,
      "m_m_5_30836": 4.22,
      "m_m_5_30832": 5.58,
      "m_m_5_30833": 2.33,
      "m_m_5_89324": 78.33,
      "m_m_5_30831": 3.99,
      "m_m_5_89973": 93.5,
      "m_m_5_31995": 1,
      "m_m_5_71266": 333,
      "m_m_5_30838": 3.23,
      "shanhu": 3.3,
      "m_m_5_30835": 9.99,
      "m_m_5_89974": 70,
      "m_m_5_89168": 66.04,
      "yaoyin": 79.65,
      "m_m_5_31100": 49.22,
      "shaoyao": 3.87,
      "m_m_5_30834": 3.6,
      "m_m_5_31998": 0.68,
      "m_m_5_89340": 200.84,
      "m_m_5_89325": 733.21,
      "m_m_5_31999": 0.79,
      "m_m_5_89327": 150.84,
      "m_m_5_89966": 59,
      "m_m_5_89968": 60,
      "m_m_5_89376": 274.67,
      "m_m_5_89965": 59.54,
      "m_m_5_31992": 6.61,
      "m_m_5_89963": 50.41,
      "m_m_5_89169": 30,
      "m_m_5_89964": 40,
      "m_m_5_10027": 40.63,
      "m_m_5_89961": 44.45,
      "tiekuang": 4.82,
      "m_m_5_30676": 6.2,
      "m_m_5_30678": 4.25,
      "m_m_5_30674": 9.99,
      "m_m_5_30675": 5.35,
      "m_m_5_89967": 99.05,
      "m_m_5_6246": 0.08,
      "m_m_5_30841": 19.63,
      "m_m_8_17541": 399.5,
      "m_m_8_632": 200,
      "m_m_8_636": 37.31,
      "m_m_5_2578": 20,
      "muban": 20.45,
      "qiwuling": 58,
      "m_m_5_35716": 29.32,
      "m_m_5_35715": 23.91,
      "zhuzi": 3.8,
      "m_m_5_35567": 1.56,
      "m_m_5_35704": 1,
      "m_m_5_35713": 22,
      "m_m_5_35717": 3.83,
      "m_m_5_52337": 1382.99,
      "m_m_5_35772": 1119.97,
      "m_m_5_87917": 600.18,
      "zasui": 0.9,
      "g_5_30681": 1.23,
      "g_5_30680": 0.93,
      "m_x_5_89305": 2433,
      "m_x_5_89308": 3263,
      "m_x_5_89349": 1665,
      "m_x_5_89351": 961,
      "m_x_5_89434": 5500,
      "m_x_5_89439": 15942,
      "m_x_5_89440": 4686,
      "m_x_5_89441": 4988,
      "m_x_5_89445": 13000.28,
      "m_x_5_89330": 1196.85,
      "m_x_5_89331": 681,
      "m_x_5_89337": 1999.78,
      "m_x_5_89368": 822.11,
      "m_x_5_89372": 2998.7,
      "m_x_5_90436": 46.01,
      "m_x_5_89379": 6333.75,
      "m_x_5_90437": 40.45,
      "m_x_5_89388": 6331.66,
      "m_x_5_89391": 4000.83,
      "m_x_5_89317": 765.65,
      "m_x_5_89320": 499.01,
      "m_x_5_89426": 2111.34,
      "m_x_5_89428": 2218.22,
      "m_x_5_89347": 1249.9,
      "m_x_5_89358": 2084.29,
      "m_x_5_89326": 1883,
      "m_x_5_89334": 2700.95,
      "m_x_5_26232": 4,
      "m_x_5_5232": 4,
      "m_x_5_5231": 55.06,
      "m_x_5_5230": 3.75,
      "m_x_5_31057": 88.88,
      "m_x_5_71276": 168,
      "m_x_5_71279": 160.84,
      "m_x_5_71280": 151.99,
      "m_x_5_71286": 530,
      "m_x_5_71287": 399,
      "m_x_5_71288": 420,
      "m_x_5_71290": 120.09,
      "m_x_5_71291": 122,
      "m_x_5_71294": 850,
      "m_x_5_71295": 780.23,
      "m_x_5_71296": 1200.48,
      "m_x_5_71297": 900,
      "m_x_5_89316": 599.07,
      "m_x_5_89318": 1097,
      "m_x_5_89361": 108.9,
      "m_x_5_89362": 158.93,
      "m_x_5_89363": 228.33,
      "m_x_5_89364": 137,
      "m_x_5_89365": 588,
      "m_x_8_21": 0.58,
      "m_x_5_2433": 1,
      "m_x_8_22": 19,
      "m_x_5_2467": 37.84,
      "m_x_8_30": 24.15,
      "m_x_5_5246": 39.99,
      "m_x_8_69": 80.47,
      "m_x_8_70": 179,
      "m_x_5_22145": 62.55,
      "m_x_5_22917": 80.51,
      "m_x_5_22981": 89.62,
      "m_x_5_31252": 195.66,
      "m_x_5_31254": 195,
      "m_x_5_71198": 2555.44,
      "m_x_5_71201": 2666,
      "m_x_5_71204": 2111,
      "m_x_5_71207": 2777.16,
      "m_x_5_71225": 777.46,
      "m_x_5_71239": 700.21,
      "m_x_5_89461": 800.81,
      "m_x_5_89462": 1800.7,
      "m_x_5_89463": 1037,
      "m_x_5_89464": 627.87,
      "m_x_5_89466": 1220,
      "m_x_5_89467": 995.08,
      "m_x_5_89468": 1226,
      "m_x_5_89469": 1094.9,
      "m_x_5_89470": 1589.9,
      "m_x_5_89471": 1666.66,
      "m_x_5_89472": 1890,
      "m_x_5_89473": 2666.43,
      "m_x_5_90289": 699.59,
      "m_x_5_31099": 37.99,
      "m_x_5_31103": 24.99,
      "m_x_5_31104": 120.36,
      "m_x_5_31105": 147.5,
      "m_x_5_31106": 19.81,
      "m_x_5_31107": 8,
      "m_x_5_31108": 59.99,
      "m_x_5_40538": 60,
      "m_x_5_71247": 453.86,
      "m_x_5_89341": 399.41,
      "m_x_5_89342": 333.94,
      "m_x_5_89343": 244.88,
      "m_x_5_89344": 666.21,
      "m_x_5_2631": 49.99,
      "m_x_5_2603": 40,
      "m_x_8_633": 199.33,
      "m_x_8_635": 880.88,
      "m_x_8_17544": 100.52,
      "m_x_8_17546": 888.81,
      "m_x_8_17547": 388.52,
      "m_x_8_17548": 888.88,
      "m_x_8_17549": 552.06,
      "m_x_5_6247": 1.4,
      "m_x_5_6248": 1.47,
      "m_x_5_10028": 38,
      "m_x_5_31140": 49,
      "m_x_5_31141": 150.98,
      "m_x_5_31142": 200.08,
      "m_x_5_31143": 188.83,
      "m_x_5_40539": 86.01,
      "m_x_5_71129": 685.15,
      "m_x_5_71130": 280,
      "m_x_5_71131": 208.23,
      "m_x_5_71141": 2221,
      "m_x_5_71144": 2210,
      "m_x_5_71150": 2221,
      "m_x_5_71153": 3666,
      "m_x_5_71160": 4888.53,
      "m_x_5_71185": 250.33,
      "m_x_5_71189": 159,
      "m_x_5_54537": 98,
      "m_x_5_89415": 730.7,
      "m_x_5_89416": 639,
      "m_x_5_89417": 950,
      "m_x_5_89418": 622.33,
      "m_x_5_89419": 1100.71,
      "m_x_5_89420": 1100,
      "m_x_5_89421": 867.9,
      "m_x_5_89422": 1777,
      "m_x_5_89423": 1013.17,
      "m_x_5_89424": 1444.6,
      "m_x_5_89425": 1444.88,
      "m_x_5_89429": 1998.07,
      "m_x_5_89431": 1995,
      "m_x_5_35004": 3.09,
      "m_x_5_35005": 2.98,
      "m_x_5_35006": 1.15,
      "m_x_5_35007": 0.92,
      "m_x_10_96": 390,
      "m_x_10_101": 400,
      "m_x_10_103": 350,
      "m_x_10_104": 388,
      "m_x_10_108": 430,
      "m_x_10_110": 150,
      "m_x_5_35771": 840.99,
      "m_x_5_35774": 843,
      "m_x_5_35775": 2000,
      "m_x_5_38373": 4758.99,
      "m_x_5_38374": 2095.9,
      "m_x_5_38927": 9,
      "m_x_5_87856": 550,
      "m_x_5_87852": 550,
      "m_x_5_87816": 550,
      "m_x_5_32010": 5,
      "m_x_5_32011": 0.79,
      "m_x_5_36491": 6.75,
      "m_x_5_41556": 3.9,
      "m_x_5_40562": 55,
      "m_x_5_6251": 8,
      "m_x_5_10030": 11.08
    },
    "s_meijianxue": {
      "fengwangjiang": 204.76,
      "shoupijiao": 77.97,
      "qicaixian": 86.16,
      "m_m_5_30852": 26.08,
      "m_m_5_30853": 125,
      "m_m_5_30828": 3.5,
      "guajian_bei": 49.79,
      "baihua_bu": 54.23,
      "guajian_yao": 66.79,
      "shuran_bu": 137.75,
      "shuran_bag": 19.99,
      "wuseshi": 85.6,
      "m_m_5_30856": 19.8,
      "m_m_5_30855": 165.74,
      "geyin_zhang": 333.96,
      "m_m_5_89298": 23.49,
      "m_m_5_30679": 14.9,
      "m_m_5_30847": 19,
      "m_m_5_30846": 2.33,
      "yinsi_duan": 81.99,
      "m_m_5_30848": 19.08,
      "m_m_5_30850": 152.85,
      "m_m_5_30845": 174.74,
      "m_m_5_31397": 1.33,
      "m_m_5_89433": 4666.99,
      "m_m_5_30844": 0.2,
      "m_m_5_30873": 21.3,
      "m_m_5_90205": 150.23,
      "m_m_8_36148": 990,
      "m_m_5_89475": 1666,
      "m_m_5_30827": 1.29,
      "m_m_5_89970": 146.98,
      "m_m_5_32014": 204.99,
      "m_m_5_31985": 1.33,
      "lucai": 20.87,
      "m_m_5_1831": 13.92,
      "m_m_5_31973": 4.86,
      "m_m_5_30849": 6,
      "m_m_5_71293": 22,
      "m_m_5_30826": 0.2,
      "m_m_5_30825": 0.09,
      "m_m_5_31968": 4,
      "m_m_5_71292": 33.22,
      "m_m_5_30824": 0.88,
      "m_m_5_71281": 30.07,
      "m_m_5_30823": 0.8,
      "m_m_5_71277": 66.93,
      "m_m_5_89315": 788.85,
      "m_m_5_89969": 115.91,
      "m_m_5_31976": 6.01,
      "m_m_5_89303": 2887.87,
      "m_m_5_89971": 109.9,
      "lushui": 12.89,
      "m_m_5_30875": 0.7,
      "m_m_5_30843": 1.78,
      "m_m_5_30874": 15.38,
      "m_m_5_30842": 0.5,
      "m_m_5_5270": 0.77,
      "m_m_5_31013": 140.6,
      "gancao": 3.98,
      "m_m_5_31012": 230.57,
      "m_m_5_89304": 2990.56,
      "m_m_5_26057": 4000,
      "m_m_5_26231": 2.33,
      "m_m_5_89352": 348.05,
      "m_m_5_89350": 449.99,
      "m_m_5_71269": 156.99,
      "m_m_5_89346": 419.99,
      "m_m_5_89348": 147.66,
      "m_m_5_71285": 142,
      "jieyuan_dan": 110.67,
      "m_m_5_30836": 2.53,
      "m_m_5_30832": 2.48,
      "m_m_5_30833": 1.33,
      "m_m_5_89324": 110,
      "m_m_5_30831": 0.85,
      "m_m_5_89973": 159,
      "m_m_5_71240": 40,
      "m_m_5_30838": 3.5,
      "shanhu": 6.98,
      "m_m_5_6646": 11,
      "m_m_5_30835": 4.77,
      "m_m_5_89974": 80.01,
      "yaoyin": 160.37,
      "m_m_5_31100": 53.09,
      "shaoyao": 3.8,
      "m_m_5_90206": 77,
      "m_m_5_30834": 3.77,
      "m_m_5_89328": 518.78,
      "m_m_5_89332": 549.92,
      "m_m_5_89340": 60.37,
      "m_m_5_89325": 597,
      "m_m_5_71258": 100.22,
      "m_m_5_89327": 63.33,
      "m_m_5_89966": 59,
      "m_m_5_89968": 73,
      "m_m_5_89376": 279.37,
      "m_m_5_89965": 70,
      "m_m_5_89963": 50,
      "m_m_5_31994": 5,
      "m_m_5_89962": 55.87,
      "m_m_5_31139": 4150,
      "m_m_5_89964": 57.55,
      "m_m_5_10027": 73.61,
      "m_m_5_89961": 48.94,
      "tiekuang": 4.11,
      "m_m_5_30676": 4.4,
      "m_m_5_30678": 1.65,
      "m_m_5_30674": 3.48,
      "m_m_5_30675": 4.45,
      "m_m_5_89967": 40,
      "m_m_5_89367": 3333,
      "m_m_5_6246": 0.3,
      "m_m_8_25762": 16.69,
      "m_m_5_30841": 10.21,
      "m_m_8_636": 9.67,
      "m_m_5_90353": 2444,
      "muban": 24,
      "muliao": 3.34,
      "qiwuling": 27.99,
      "m_m_5_35716": 89.69,
      "m_m_5_35715": 88.2,
      "zhuzi": 5.29,
      "m_m_5_35567": 3.75,
      "m_m_5_35714": 24,
      "m_m_5_35701": 0.55,
      "m_m_5_35713": 23,
      "m_m_5_35705": 6.66,
      "m_m_5_89260": 18888,
      "m_m_5_52337": 1362.42,
      "m_m_5_35772": 900.79,
      "m_m_5_87917": 439.57,
      "m_m_5_87881": 8575.88,
      "zasui": 0.42,
      "g_5_30681": 0.94,
      "g_5_30680": 1.13,
      "m_x_5_89353": 348,
      "m_x_5_89305": 2900.94,
      "m_x_5_89349": 499.86,
      "m_x_5_89355": 990.45,
      "m_x_5_89351": 576.04,
      "m_x_5_89357": 1111.72,
      "m_x_5_89434": 5111,
      "m_x_5_89436": 5444.38,
      "m_x_5_89438": 4777.48,
      "m_x_5_89439": 4222.32,
      "m_x_5_89440": 3174.24,
      "m_x_5_89441": 4222.03,
      "m_x_5_89443": 4002,
      "m_x_5_89445": 4110.76,
      "m_x_5_89446": 4444,
      "m_x_5_89329": 559.97,
      "m_x_5_89335": 699.75,
      "m_x_5_89330": 519.9,
      "m_x_5_89331": 599,
      "m_x_5_89337": 1111,
      "m_x_5_89368": 549.11,
      "m_x_5_89372": 1868.12,
      "m_x_5_90436": 59,
      "m_x_5_89379": 3000,
      "m_x_5_89380": 3800,
      "m_x_5_90437": 44,
      "m_x_5_89383": 4500.94,
      "m_x_5_89384": 4000,
      "m_x_5_89385": 4310,
      "m_x_5_89386": 4911,
      "m_x_5_89388": 3281.97,
      "m_x_5_89406": 18888.88,
      "m_x_5_89389": 3100,
      "m_x_5_89407": 19999,
      "m_x_5_89390": 4011,
      "m_x_5_89391": 2900,
      "m_x_5_89392": 2800,
      "m_x_5_89393": 3299.96,
      "m_x_5_89395": 3199.4,
      "m_x_5_89396": 3050,
      "m_x_5_89432": 988.95,
      "m_x_10_2229": 400.8,
      "m_x_5_89317": 999.99,
      "m_x_5_89320": 804,
      "m_x_5_89426": 1300.01,
      "m_x_5_89427": 1333.71,
      "m_x_5_89428": 2453.08,
      "m_x_5_89310": 23640,
      "m_x_5_89347": 785.77,
      "m_x_5_89356": 789.91,
      "m_x_5_89358": 1100,
      "m_x_5_89326": 2500.08,
      "m_x_5_89338": 800.72,
      "m_x_5_5231": 1.06,
      "m_x_5_5230": 1.08,
      "m_x_5_31058": 2.06,
      "m_x_5_71270": 229.45,
      "m_x_5_71271": 95.87,
      "m_x_5_71272": 129.21,
      "m_x_5_71273": 158,
      "m_x_5_71274": 116.76,
      "m_x_5_71275": 105.68,
      "m_x_5_71278": 16.19,
      "m_x_5_71279": 35,
      "m_x_5_71280": 30,
      "m_x_5_71282": 15,
      "m_x_5_3236": 1500,
      "m_x_5_71283": 3,
      "m_x_5_71284": 150.48,
      "m_x_5_71286": 122,
      "m_x_5_71287": 107,
      "m_x_5_71288": 128.1,
      "m_x_5_71289": 17.97,
      "m_x_5_71290": 25.74,
      "m_x_5_71294": 651.57,
      "m_x_5_71295": 598.83,
      "m_x_5_71296": 540.88,
      "m_x_5_71297": 93.44,
      "m_x_5_71299": 210.81,
      "m_x_5_71300": 8,
      "m_x_5_89316": 1178.85,
      "m_x_5_89318": 1372.36,
      "m_x_5_89361": 49,
      "m_x_5_89362": 48.99,
      "m_x_5_89363": 65.97,
      "m_x_5_89364": 99,
      "m_x_5_89365": 166.83,
      "m_x_8_37": 22.72,
      "m_x_8_31": 11.17,
      "m_x_8_69": 128,
      "m_x_8_70": 158,
      "m_x_5_22917": 98.99,
      "m_x_5_22981": 125,
      "m_x_5_71196": 1433,
      "m_x_5_71197": 2988.88,
      "m_x_5_71199": 1397.07,
      "m_x_5_71202": 1099,
      "m_x_5_71203": 1937,
      "m_x_5_71205": 1000.7,
      "m_x_5_71206": 1937.97,
      "m_x_5_71214": 848.84,
      "m_x_5_71215": 1000,
      "m_x_5_71222": 388,
      "m_x_5_71226": 680.28,
      "m_x_5_71227": 180,
      "m_x_5_71229": 399,
      "m_x_5_71237": 430.53,
      "m_x_5_71239": 999,
      "m_x_5_89461": 1592.89,
      "m_x_5_89463": 650.99,
      "m_x_5_89464": 885.57,
      "m_x_5_89465": 2088.88,
      "m_x_5_89466": 1095.35,
      "m_x_5_89467": 1630,
      "m_x_5_89468": 1514,
      "m_x_5_89469": 1185,
      "m_x_5_89471": 1998,
      "m_x_5_89473": 1666,
      "m_x_5_31099": 51.91,
      "m_x_5_31103": 15.57,
      "m_x_5_31104": 99.97,
      "m_x_5_31105": 40.62,
      "m_x_5_31106": 98.97,
      "m_x_5_31107": 170,
      "m_x_5_31108": 152.94,
      "m_x_5_40538": 36.28,
      "m_x_5_71242": 155.72,
      "m_x_5_71243": 141.99,
      "m_x_5_71244": 140,
      "m_x_5_71245": 76.98,
      "m_x_5_71246": 166.48,
      "m_x_5_71247": 149,
      "m_x_5_71248": 155.98,
      "m_x_5_71250": 45.22,
      "m_x_5_71251": 38.99,
      "m_x_5_71254": 60,
      "m_x_5_71255": 30.01,
      "m_x_5_71256": 45.33,
      "m_x_5_71259": 126.52,
      "m_x_5_71260": 143.93,
      "m_x_5_71261": 120.78,
      "m_x_5_71262": 133.99,
      "m_x_5_71263": 78,
      "m_x_5_71264": 36.44,
      "m_x_5_71265": 37.05,
      "m_x_5_89341": 49.99,
      "m_x_5_89342": 80.05,
      "m_x_5_89343": 179.92,
      "m_x_5_89345": 73.91,
      "m_x_5_89724": 199,
      "m_x_5_2631": 60.01,
      "m_x_5_5044": 8.88,
      "m_x_5_6247": 0.82,
      "m_x_5_6248": 1.22,
      "m_x_5_10028": 72.76,
      "m_x_5_31140": 246.77,
      "m_x_5_31142": 513.66,
      "m_x_5_40539": 328.95,
      "m_x_5_71129": 97.83,
      "m_x_5_71130": 155.51,
      "m_x_5_71131": 90.35,
      "m_x_5_71133": 997,
      "m_x_5_71134": 1845,
      "m_x_5_71135": 1188.84,
      "m_x_5_71140": 1993,
      "m_x_5_71144": 1880,
      "m_x_5_71145": 1248.99,
      "m_x_5_71147": 1455.84,
      "m_x_5_71148": 1133.99,
      "m_x_5_71149": 719.99,
      "m_x_5_71151": 1431,
      "m_x_5_71152": 2407.64,
      "m_x_5_71159": 1700,
      "m_x_5_71160": 1298,
      "m_x_5_71161": 788.88,
      "m_x_5_71167": 437.06,
      "m_x_5_71169": 118,
      "m_x_5_71171": 454.87,
      "m_x_5_71172": 497,
      "m_x_5_71174": 565.58,
      "m_x_5_71175": 500,
      "m_x_5_71182": 300.46,
      "m_x_5_71184": 420.15,
      "m_x_5_71189": 45,
      "m_x_5_71190": 30.75,
      "m_x_5_54537": 49,
      "m_x_5_89415": 1099.89,
      "m_x_5_89416": 1125.11,
      "m_x_5_89417": 978,
      "m_x_5_89418": 998.88,
      "m_x_5_89419": 1200,
      "m_x_5_89420": 1080,
      "m_x_5_89422": 1296.95,
      "m_x_5_89423": 1300.45,
      "m_x_5_89424": 1111.55,
      "m_x_5_89429": 1658.58,
      "m_x_5_89430": 2000.57,
      "m_x_5_89431": 1000.32,
      "m_x_5_90213": 9,
      "m_x_5_35004": 4.36,
      "m_x_5_35005": 3.65,
      "m_x_5_35006": 3.55,
      "m_x_5_35007": 3.59,
      "m_x_5_35771": 700.58,
      "m_x_5_35775": 486,
      "m_x_10_132": 666,
      "m_x_5_38373": 2540.39,
      "m_x_5_38927": 5.6,
      "m_x_10_1574": 468.88,
      "m_x_10_1576": 1278.88,
      "m_x_10_1458": 48.99,
      "m_x_10_2097": 2000.55,
      "m_x_10_2098": 555.99,
      "m_x_10_2099": 878.26,
      "m_x_10_2231": 189.5,
      "m_x_5_44402": 1,
      "m_x_5_54059": 5,
      "m_x_5_40562": 109
    },
    "s_shanhai": {
      "fengwangjiang": 227.37,
      "shoupijiao": 54.22,
      "qicaixian": 78.52,
      "bairanxian": 16.58,
      "m_m_5_30852": 22.5,
      "m_m_5_30853": 106.23,
      "m_m_5_30828": 7,
      "guajian_bei": 60.45,
      "baihua_bu": 55.96,
      "guajian_yao": 63,
      "shuran_bu": 69.99,
      "shuran_bag": 22.62,
      "wuseshi": 78.79,
      "m_m_5_30856": 18.42,
      "m_m_5_30855": 150.06,
      "geyin_zhang": 300,
      "m_m_5_89298": 19.85,
      "m_m_5_30679": 15.83,
      "m_m_5_30847": 8.99,
      "m_m_5_30846": 2.9,
      "yinsi_duan": 55,
      "m_m_5_30848": 22,
      "m_m_5_30850": 179.49,
      "m_m_5_30845": 143,
      "m_m_5_30844": 0.2,
      "m_m_5_30873": 19.9,
      "m_m_5_90205": 35,
      "m_m_5_3779": 2.6,
      "m_m_8_36148": 1000.48,
      "m_m_5_30827": 0.98,
      "m_m_5_89970": 159.1,
      "m_m_5_32014": 216.95,
      "lucai": 15,
      "m_m_5_1831": 11,
      "m_m_5_30849": 8.45,
      "m_m_5_71293": 30.08,
      "m_m_5_30826": 0.3,
      "m_m_5_30824": 0.2,
      "m_m_5_71281": 5.9,
      "m_m_5_30823": 0.25,
      "m_m_5_71277": 5.92,
      "m_m_5_89315": 1111.3,
      "m_m_5_89969": 77.88,
      "m_m_5_31976": 0.99,
      "m_m_5_89303": 2150,
      "m_m_5_89971": 104.82,
      "lushui": 12.87,
      "m_m_5_30875": 0.4,
      "m_m_5_30843": 1,
      "m_m_5_30874": 14.45,
      "m_m_5_30842": 0.51,
      "m_m_5_5270": 9.76,
      "m_m_5_31970": 0.5,
      "m_m_5_5269": 0.08,
      "m_m_5_31013": 149.43,
      "gancao": 5.98,
      "m_m_5_31012": 233.98,
      "m_m_5_89304": 2700,
      "m_m_5_26057": 1210.33,
      "m_m_5_89352": 420.72,
      "m_m_5_89350": 460.86,
      "m_m_5_71269": 176.85,
      "m_m_5_89346": 450.34,
      "m_m_5_89348": 181,
      "m_m_5_71285": 117.5,
      "jieyuan_dan": 175.41,
      "m_m_5_30836": 1.45,
      "m_m_5_30832": 3,
      "m_m_5_30833": 1.33,
      "m_m_5_89324": 60.79,
      "m_m_5_30831": 5.94,
      "m_m_5_89973": 119.66,
      "m_m_5_31996": 4.72,
      "m_m_5_71266": 20.19,
      "m_m_5_30838": 1.4,
      "shanhu": 4,
      "m_m_5_30835": 5.05,
      "m_m_5_89974": 91,
      "m_m_5_71267": 36.99,
      "m_m_5_90029": 200,
      "yaoyin": 107.51,
      "shaoyao": 1.65,
      "m_m_5_30834": 8.07,
      "m_m_5_89328": 588.64,
      "m_m_5_89340": 65.98,
      "m_m_5_89325": 497.41,
      "m_m_5_71258": 169.27,
      "m_m_5_89327": 82.04,
      "m_m_5_89966": 93,
      "m_m_5_10176": 2.8,
      "m_m_5_89968": 54.47,
      "m_m_5_89376": 210,
      "m_m_5_89965": 59,
      "m_m_5_89963": 70,
      "m_m_5_89962": 59.64,
      "m_m_5_31139": 6000,
      "m_m_5_89964": 60,
      "m_m_5_10027": 90.1,
      "m_m_5_89961": 65.68,
      "tiekuang": 3.58,
      "m_m_5_30676": 2,
      "m_m_5_30678": 2.28,
      "m_m_5_30674": 2.89,
      "m_m_5_30675": 3.35,
      "m_m_5_89967": 80.45,
      "m_m_8_25762": 7,
      "m_m_5_30841": 16.92,
      "m_m_8_636": 35,
      "muban": 25.6,
      "muliao": 3.5,
      "qiwuling": 29.98,
      "m_m_5_35716": 7.74,
      "m_m_5_35715": 22.9,
      "zhuzi": 3,
      "m_m_5_35567": 2.79,
      "m_m_5_35714": 89.1,
      "m_m_5_35713": 22.86,
      "m_m_5_35717": 10.64,
      "m_m_5_52337": 1150.29,
      "m_m_5_35772": 1108,
      "m_m_5_87917": 279.23,
      "m_m_5_87881": 8999,
      "zasui": 0.2,
      "g_5_30681": 0.35,
      "g_5_30680": 0.4,
      "m_x_5_89353": 650,
      "m_x_5_89305": 2499.97,
      "m_x_5_89349": 449.7,
      "m_x_5_89351": 600.87,
      "m_x_5_89450": 20000,
      "m_x_5_89438": 4600,
      "m_x_5_89439": 4221.89,
      "m_x_5_89440": 3899,
      "m_x_5_89454": 15000.66,
      "m_x_5_89441": 4199.86,
      "m_x_5_89443": 5316.72,
      "m_x_5_89444": 4000,
      "m_x_5_89446": 3803.43,
      "m_x_5_89329": 758.91,
      "m_x_5_89335": 949,
      "m_x_5_89331": 489.55,
      "m_x_5_89337": 998,
      "m_x_5_89368": 984.98,
      "m_x_5_89372": 1190.5,
      "m_x_5_90436": 76.3,
      "m_x_5_89379": 4999,
      "m_x_5_89397": 32000.18,
      "m_x_5_89380": 5400,
      "m_x_5_90437": 53.96,
      "m_x_5_89386": 4222,
      "m_x_5_89388": 4478,
      "m_x_5_89406": 39999.99,
      "m_x_5_89390": 4111,
      "m_x_5_89391": 4558,
      "m_x_5_89409": 36552.98,
      "m_x_5_89392": 4539,
      "m_x_5_89393": 5666,
      "m_x_5_89394": 5000.93,
      "m_x_5_89395": 3846,
      "m_x_5_89396": 4199,
      "m_x_5_38122": 2128.83,
      "m_x_5_89317": 998,
      "m_x_5_89426": 1999,
      "m_x_5_89347": 766,
      "m_x_5_89356": 665.02,
      "m_x_5_89358": 1000,
      "m_x_5_89326": 722.99,
      "m_x_5_5232": 1.1,
      "m_x_5_5230": 1.09,
      "m_x_5_71268": 188,
      "m_x_5_71270": 139.63,
      "m_x_5_71271": 84.57,
      "m_x_5_71272": 169.04,
      "m_x_5_71273": 141.96,
      "m_x_5_71275": 177.63,
      "m_x_5_71278": 4.99,
      "m_x_5_71282": 4.3,
      "m_x_5_71284": 117.58,
      "m_x_5_71286": 99.99,
      "m_x_5_71287": 107.82,
      "m_x_5_71288": 96.52,
      "m_x_5_71289": 5.95,
      "m_x_5_71290": 2.98,
      "m_x_5_71294": 600.02,
      "m_x_5_71295": 400.55,
      "m_x_5_71296": 297.95,
      "m_x_5_71298": 67.07,
      "m_x_5_71300": 40,
      "m_x_5_89316": 1220,
      "m_x_5_89318": 1590.44,
      "m_x_5_89361": 64.99,
      "m_x_5_89362": 88.69,
      "m_x_5_89363": 176.91,
      "m_x_5_89364": 123.6,
      "m_x_8_22": 10,
      "m_x_8_31": 10,
      "m_x_5_22917": 83.74,
      "m_x_5_22981": 114,
      "m_x_5_71193": 1552.62,
      "m_x_5_71196": 1000.42,
      "m_x_5_71198": 1660.22,
      "m_x_5_71199": 1050.64,
      "m_x_5_71202": 1918.89,
      "m_x_5_71203": 2100.02,
      "m_x_5_71204": 1540,
      "m_x_5_71205": 1400.34,
      "m_x_5_71223": 384.93,
      "m_x_5_71229": 600,
      "m_x_5_89461": 1230,
      "m_x_5_89462": 1398.1,
      "m_x_5_89463": 866,
      "m_x_5_89464": 980,
      "m_x_5_89465": 890,
      "m_x_5_89466": 800,
      "m_x_5_89467": 1498,
      "m_x_5_89468": 1295,
      "m_x_5_89469": 789,
      "m_x_5_89470": 1800,
      "m_x_5_89472": 1450,
      "m_x_5_90289": 600,
      "m_x_5_31104": 40.3,
      "m_x_5_31105": 89,
      "m_x_5_31107": 153.75,
      "m_x_5_40538": 180.18,
      "m_x_5_71242": 112.41,
      "m_x_5_71243": 214.91,
      "m_x_5_71244": 110.02,
      "m_x_5_71245": 67.7,
      "m_x_5_71246": 251.88,
      "m_x_5_71247": 129.72,
      "m_x_5_71248": 255.08,
      "m_x_5_71251": 29.92,
      "m_x_5_71252": 32.48,
      "m_x_5_71259": 105.7,
      "m_x_5_71260": 187.34,
      "m_x_5_71261": 122.95,
      "m_x_5_71262": 110.79,
      "m_x_5_71263": 39.96,
      "m_x_5_89341": 98,
      "m_x_5_89342": 48,
      "m_x_5_89343": 98,
      "m_x_5_6073": 0.01,
      "m_x_5_6247": 0.59,
      "m_x_5_6248": 0.79,
      "m_x_5_71129": 110,
      "m_x_5_71130": 109.4,
      "m_x_5_71133": 1155.97,
      "m_x_5_71136": 600.66,
      "m_x_5_71141": 1500.07,
      "m_x_5_71143": 1750.32,
      "m_x_5_71144": 1450.94,
      "m_x_5_71145": 1488.73,
      "m_x_5_71147": 1199.98,
      "m_x_5_71148": 1334,
      "m_x_5_71151": 1738,
      "m_x_5_71160": 1988,
      "m_x_5_71161": 541.19,
      "m_x_5_71171": 450.24,
      "m_x_5_71174": 846.41,
      "m_x_5_71185": 888,
      "m_x_5_71189": 22,
      "m_x_5_89415": 1900.85,
      "m_x_5_89416": 1300.42,
      "m_x_5_89417": 1298,
      "m_x_5_89418": 829.8,
      "m_x_5_89420": 1400,
      "m_x_5_89422": 666.1,
      "m_x_5_89423": 966,
      "m_x_5_89425": 1300.5,
      "m_x_5_89429": 2000,
      "m_x_5_89430": 3000,
      "m_x_5_90213": 9,
      "m_x_5_35004": 5.7,
      "m_x_5_35005": 3.77,
      "m_x_5_35006": 3.72,
      "m_x_5_35007": 5.76,
      "m_x_5_35771": 620.69,
      "m_x_5_38927": 7.98,
      "m_x_5_90212": 66,
      "m_x_5_54059": 4,
      "m_x_5_6251": 0.75
    },
    "s_aoxue": {
      "fengwangjiang": 555,
      "shoupijiao": 35.19,
      "qicaixian": 240,
      "m_m_5_30852": 24.56,
      "m_m_5_30853": 64.74,
      "m_m_5_30828": 3.78,
      "guajian_bei": 65,
      "baihua_bu": 240,
      "guajian_yao": 55,
      "shuran_bu": 200.74,
      "shuran_bag": 35.01,
      "wuseshi": 260,
      "m_m_5_30856": 60,
      "m_m_5_30855": 130,
      "geyin_zhang": 80.16,
      "m_m_5_89298": 76.3,
      "m_m_5_30679": 11.94,
      "m_m_5_30847": 3.5,
      "m_m_5_30846": 13.01,
      "yinsi_duan": 240,
      "m_m_5_30848": 55,
      "m_m_5_30850": 143.3,
      "m_m_5_30845": 159.2,
      "m_m_5_30844": 0.28,
      "m_m_5_30873": 9,
      "m_m_8_36148": 1900,
      "m_m_5_30827": 0.43,
      "m_m_5_89970": 280,
      "lucai": 59,
      "m_m_5_30826": 1.09,
      "m_m_5_30825": 0.1,
      "m_m_5_30824": 1.4,
      "m_m_5_71281": 12.65,
      "m_m_5_30823": 1.02,
      "m_m_5_89315": 2610,
      "m_m_5_89969": 270,
      "m_m_5_89303": 4700,
      "m_m_5_89971": 300,
      "lushui": 4.47,
      "m_m_5_30843": 0.44,
      "m_m_5_30874": 48.01,
      "m_m_5_30842": 0.84,
      "m_m_5_31013": 180,
      "gancao": 1.03,
      "m_m_5_31012": 449.5,
      "m_m_5_89304": 8000,
      "m_m_5_89352": 800,
      "m_m_5_89350": 730,
      "m_m_5_71269": 349.93,
      "m_m_5_89346": 800,
      "m_m_5_89348": 243,
      "m_m_5_71285": 81.6,
      "jieyuan_dan": 25.49,
      "m_m_5_30832": 0.92,
      "m_m_5_30833": 1.22,
      "m_m_5_89324": 129.94,
      "m_m_5_30831": 0.99,
      "m_m_5_89973": 350,
      "m_m_5_71240": 38.5,
      "m_m_5_30838": 1,
      "shanhu": 1.2,
      "m_m_5_30835": 1,
      "m_m_5_89974": 300,
      "m_m_5_90029": 1111,
      "yaoyin": 254.5,
      "m_m_5_31100": 180.99,
      "shaoyao": 1.09,
      "m_m_5_31102": 0.09,
      "m_m_5_30834": 1.52,
      "m_m_5_89328": 850,
      "m_m_5_89332": 1399,
      "m_m_5_89340": 149.49,
      "m_m_5_89325": 850,
      "m_m_5_71258": 140,
      "m_m_5_89327": 100,
      "m_m_5_89968": 300,
      "m_m_5_89965": 200,
      "m_m_5_89963": 200,
      "m_m_5_89962": 239.99,
      "m_m_5_31139": 5000.59,
      "m_m_5_89964": 200,
      "m_m_5_10027": 180,
      "m_m_5_89961": 216.08,
      "tiekuang": 1.89,
      "m_m_5_30676": 6.49,
      "m_m_5_30678": 7.5,
      "m_m_5_30674": 1.62,
      "m_m_5_30675": 1.69,
      "m_m_5_89967": 230,
      "m_m_5_6246": 0.02,
      "muban": 30,
      "muliao": 4.49,
      "qiwuling": 4.3,
      "m_m_5_35716": 25,
      "m_m_5_35715": 21.01,
      "zhuzi": 1.76,
      "m_m_5_35567": 0.95,
      "m_m_5_35714": 30,
      "m_m_5_35713": 20,
      "m_m_10_1880": 2170,
      "m_m_5_35717": 8.88,
      "m_m_5_52337": 2000,
      "m_m_5_35772": 900,
      "g_5_30681": 2.22,
      "g_5_30680": 0.53,
      "m_x_5_89305": 4700,
      "m_x_5_89349": 750,
      "m_x_5_89355": 1000,
      "m_x_5_89436": 9000,
      "m_x_5_89438": 8400,
      "m_x_5_89440": 4666,
      "m_x_5_89441": 4500,
      "m_x_5_89443": 8500,
      "m_x_5_89329": 1030,
      "m_x_5_89330": 1555,
      "m_x_5_89331": 1496,
      "m_x_5_89337": 1400,
      "m_x_5_89368": 1100,
      "m_x_5_89372": 1999,
      "m_x_5_89373": 2500,
      "m_x_5_90436": 210,
      "m_x_5_89379": 4000.35,
      "m_x_5_90437": 210,
      "m_x_5_89388": 4329.98,
      "m_x_5_89391": 4800,
      "m_x_5_20971": 1,
      "m_x_5_89317": 2800,
      "m_x_5_89310": 8000,
      "m_x_5_89347": 900,
      "m_x_5_89356": 820,
      "m_x_5_89326": 1100.88,
      "m_x_5_89334": 1000,
      "m_x_5_71268": 350.88,
      "m_x_5_71272": 348.97,
      "m_x_5_71273": 349.93,
      "m_x_5_71274": 340,
      "m_x_5_71279": 15.06,
      "m_x_5_71282": 2,
      "m_x_5_71284": 140,
      "m_x_5_71286": 119.99,
      "m_x_5_71287": 139.09,
      "m_x_5_71288": 70,
      "m_x_5_71290": 23.66,
      "m_x_5_71294": 587.4,
      "m_x_5_71295": 510,
      "m_x_5_71296": 600.53,
      "m_x_5_71297": 470,
      "m_x_5_89316": 2300,
      "m_x_5_89361": 180,
      "m_x_5_89362": 250,
      "m_x_5_89364": 250,
      "m_x_5_3810": 155,
      "m_x_8_69": 330,
      "m_x_8_70": 350,
      "m_x_5_22145": 399.99,
      "m_x_5_22917": 115,
      "m_x_5_22981": 200,
      "m_x_5_71198": 1080,
      "m_x_5_71199": 1000.98,
      "m_x_5_71201": 1190,
      "m_x_5_71202": 400.48,
      "m_x_5_71206": 1150,
      "m_x_5_71214": 400.73,
      "m_x_5_71229": 799.99,
      "m_x_5_71239": 1000.97,
      "m_x_5_89461": 2000,
      "m_x_5_89463": 1600,
      "m_x_5_89464": 1260,
      "m_x_5_89465": 1850,
      "m_x_5_89467": 2000,
      "m_x_5_31103": 25.35,
      "m_x_5_31104": 100.27,
      "m_x_5_31107": 50,
      "m_x_5_40538": 9.99,
      "m_x_5_71242": 60,
      "m_x_5_71243": 270,
      "m_x_5_71244": 199.27,
      "m_x_5_71245": 50.8,
      "m_x_5_71246": 270,
      "m_x_5_71247": 90,
      "m_x_5_71248": 70,
      "m_x_5_71253": 15,
      "m_x_5_71255": 80.08,
      "m_x_5_71259": 50,
      "m_x_5_71260": 350,
      "m_x_5_71261": 90,
      "m_x_5_71262": 60,
      "m_x_5_89342": 295.5,
      "m_x_5_89343": 120,
      "m_x_5_89344": 160,
      "m_x_5_89345": 200,
      "m_x_5_6076": 0.5,
      "m_x_5_6073": 1,
      "m_x_5_6247": 0.6,
      "m_x_5_6248": 1.65,
      "m_x_5_10028": 399.98,
      "m_x_5_31143": 200,
      "m_x_5_40539": 60,
      "m_x_5_71129": 93.25,
      "m_x_5_71130": 130,
      "m_x_5_71131": 120.86,
      "m_x_5_71132": 320,
      "m_x_5_71134": 1300,
      "m_x_5_71143": 1290,
      "m_x_5_71144": 1260,
      "m_x_5_71146": 1290,
      "m_x_5_71147": 2200,
      "m_x_5_71148": 660,
      "m_x_5_71151": 1100,
      "m_x_5_71174": 600.04,
      "m_x_5_71189": 20,
      "m_x_5_54537": 99,
      "m_x_5_89415": 1610,
      "m_x_5_89416": 1650,
      "m_x_5_89418": 1200,
      "m_x_5_89419": 1800,
      "m_x_5_35004": 2.99,
      "m_x_5_35005": 0.96,
      "m_x_5_35006": 1.19,
      "m_x_5_35007": 1.94,
      "m_x_5_35044": 0.02,
      "m_x_10_159": 999,
      "m_x_5_35771": 600,
      "m_x_5_35773": 1111.99,
      "m_x_5_38927": 3.3,
      "m_x_10_1879": 969.99,
      "m_x_10_1881": 1299
    }
  },
  "stoneMeta": {
    "version": "cs50-stone-2026-11-19",
    "season": "苍生铸世",
    "verifiedAt": "2026-11-19",
    "taxRate": 0.05,
    "scope": "1-8 级五行石；快速合成 / 最优合成 / 7-8 级爆率盈亏线",
    "note": "当前赛季官方未逐条公布五行石合成公式；3-6 级默认值来自 2026-07 精炼面板攻略，并用 2026-09 官方「精炼公式未调整」与测试服精六成本交叉核对。7-8 级无稳定保底公式，按可编辑爆率建模。所有公式均可在页面内修改。",
    "sources": [
      {
        "label": "面向萌新的五行石精炼方法与成本（2026-07-29 更新）",
        "url": "https://www.jx3box.com/community/6363",
        "note": "三级 12×一级；四级 3×三级+7×一级；五级 3×四级+2×三级；六级 3×五级+2×四级；含成功率、加工费与精力。"
      },
      {
        "label": "【苍生铸世】版本测试服全身精六汇算（2026-10-08 更新）",
        "url": "https://www.jx3box.com/community/6496",
        "note": "当前赛季测试服精六成本；6 级五行石约 518 金/块（2026-09-10 样本）。"
      },
      {
        "label": "《剑网3》新赛季门派动作与精炼规则持续优化中（2026-09-15）",
        "url": "https://news.17173.com/content/09152026/160051947.shtml",
        "note": "官方说明：这次精炼公式本身没有调整；衣服/下装精六为 16 颗 6 级五行石 100% 成功。"
      },
      {
        "label": "【苍生铸世】开荒必看！新赛季剥七&剥八一图示（2026-11-08 更新）",
        "url": "https://www.jx3box.com/community/6597",
        "note": "当前赛季 7/8 级剥离成本；6 级五行石按 520 金/块样本计算。"
      },
      {
        "label": "五行石精炼方式的成本及毛利计算（2025-03-16 更新）",
        "url": "https://www.jx3box.com/community/2815",
        "note": "快速合成 1-6 级成本/精力表；4 精 6 出 8 的 252 次实验与累积概率表。"
      },
      {
        "label": "JX3BOX 拍卖 · 五行石 1-8 级（2026-11-19）",
        "url": "https://next2.jx3box.com/api/auction/",
        "note": "17 个服务器 1-8 级五行石拍卖样本，用于本模块默认价。"
      }
    ]
  },
  "stones": [
    {
      "level": 1,
      "itemId": "5_24423",
      "name": "五行石（一级）",
      "quality": 2,
      "color": "#94A3B8",
      "base": 0.81
    },
    {
      "level": 2,
      "itemId": "5_24424",
      "name": "五行石（二级）",
      "quality": 2,
      "color": "#94A3B8",
      "base": 4.58
    },
    {
      "level": 3,
      "itemId": "5_24425",
      "name": "五行石（三级）",
      "quality": 3,
      "color": "#60A5FA",
      "base": 14.79
    },
    {
      "level": 4,
      "itemId": "5_24426",
      "name": "五行石（四级）",
      "quality": 3,
      "color": "#60A5FA",
      "base": 48.26
    },
    {
      "level": 5,
      "itemId": "5_24427",
      "name": "五行石（五级）",
      "quality": 4,
      "color": "#C084FC",
      "base": 164.08
    },
    {
      "level": 6,
      "itemId": "5_24428",
      "name": "五行石（六级）",
      "quality": 4,
      "color": "#C084FC",
      "base": 549.8
    },
    {
      "level": 7,
      "itemId": "5_24429",
      "name": "五行石（七级）",
      "quality": 5,
      "color": "#FBBF24",
      "base": 8720.66
    },
    {
      "level": 8,
      "itemId": "5_24430",
      "name": "五行石（八级）",
      "quality": 5,
      "color": "#FBBF24",
      "base": 27990.5
    }
  ],
  "stonePrices": {
    "s_mengjiangnan": {
      "1": 0.81,
      "2": 4.19,
      "3": 13.48,
      "4": 45.49,
      "5": 153.94,
      "6": 530,
      "7": 8826.59,
      "8": 25956.39
    },
    "s_pozhenzi": {
      "1": 0.81,
      "2": 4.53,
      "3": 12.29,
      "4": 47.39,
      "5": 149.31,
      "6": 510.26,
      "7": 7700,
      "8": 23000.93
    },
    "s_dielianhua": {
      "1": 0.8,
      "2": 3.35,
      "3": 13.76,
      "4": 45.27,
      "5": 143.97,
      "6": 511.43,
      "7": 10888.88,
      "8": 24588.76
    },
    "s_jiandan": {
      "1": 0.84,
      "2": 4.38,
      "3": 12.76,
      "4": 45.75,
      "5": 165.8,
      "6": 511.13,
      "7": 8550,
      "8": 23000
    },
    "s_youyuelun": {
      "1": 0.81,
      "2": 4.34,
      "3": 12.48,
      "4": 45.95,
      "5": 155.05,
      "6": 510.24,
      "7": 7997,
      "8": 23300
    },
    "s_longzheng": {
      "1": 0.83,
      "2": 3.19,
      "3": 12.17,
      "4": 45.06,
      "5": 149.25,
      "6": 510.24,
      "7": 9998,
      "8": 25000.73
    },
    "s_changancheng": {
      "1": 0.82,
      "2": 4.42,
      "3": 11.74,
      "4": 48,
      "5": 144.67,
      "6": 510.26,
      "7": 7499.99,
      "8": 24388
    },
    "s_douzhuang": {
      "1": 0.85,
      "2": 4.77,
      "3": 13,
      "4": 45.85,
      "5": 147.03,
      "6": 510.22,
      "7": 8800,
      "8": 22222
    },
    "s_qiankun": {
      "1": 0.81,
      "2": 4.3,
      "3": 12.97,
      "4": 59.46,
      "5": 149.73,
      "6": 510.76,
      "7": 8533,
      "8": 23241
    },
    "s_weiwo": {
      "1": 0.81,
      "2": 5.17,
      "3": 13.49,
      "4": 45.99,
      "5": 158.09,
      "6": 535.2,
      "7": 8500.81,
      "8": 26100.58
    },
    "s_juedai": {
      "1": 0.81,
      "2": 3.83,
      "3": 13.68,
      "4": 46.58,
      "5": 151.1,
      "6": 510.22,
      "7": 7888.39,
      "8": 27999
    },
    "s_tianeping": {
      "1": 0.81,
      "2": 4.86,
      "3": 13.69,
      "4": 47.63,
      "5": 149.09,
      "6": 510.25,
      "7": 9697.11,
      "8": 27000
    },
    "s_feilong": {
      "1": 0.81,
      "2": 4.97,
      "3": 15.43,
      "4": 55.49,
      "5": 151.46,
      "6": 507.99,
      "7": 8800,
      "8": 28888
    },
    "s_jiutian": {
      "1": 0.83,
      "2": 4.68,
      "3": 14.55,
      "4": 51,
      "5": 159.99,
      "6": 574.92,
      "7": 18200.73,
      "8": 43400.29
    },
    "s_meijianxue": {
      "1": 0.81,
      "2": 4.64,
      "3": 11.9,
      "4": 42.5,
      "5": 168.88,
      "6": 517,
      "7": 9177,
      "8": 24000
    },
    "s_shanhai": {
      "1": 0.81,
      "2": 4,
      "3": 14.34,
      "4": 48.98,
      "5": 149.88,
      "6": 517.81,
      "7": 10888.88,
      "8": 24000
    },
    "s_aoxue": {
      "1": 1.01,
      "3": 66,
      "4": 88.99,
      "6": 580,
      "7": 5400.74,
      "8": 23998.44
    }
  },
  "stoneRecipes": [
    {
      "id": "fast_2",
      "name": "快速合成 · 二级",
      "mode": "fast",
      "target": 2,
      "primary": 2,
      "inputs": [
        {
          "level": 1,
          "qty": 4
        }
      ],
      "fee": 0.12,
      "energy": 10,
      "outcomes": [
        {
          "level": 2,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表（2026-09 官方确认公式未调整）",
      "note": "快速精炼自动填入 1 级五行石，无需中间产物。"
    },
    {
      "id": "fast_3",
      "name": "快速合成 · 三级",
      "mode": "fast",
      "target": 3,
      "primary": 3,
      "inputs": [
        {
          "level": 1,
          "qty": 13
        }
      ],
      "fee": 0.39,
      "energy": 10,
      "outcomes": [
        {
          "level": 3,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "13 颗一级加 0.39 金加工费，100% 出三级。"
    },
    {
      "id": "fast_4",
      "name": "快速合成 · 四级",
      "mode": "fast",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 1,
          "qty": 46
        }
      ],
      "fee": 2.76,
      "energy": 47,
      "outcomes": [
        {
          "level": 4,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 46 颗一级，精力 47 点。"
    },
    {
      "id": "fast_5",
      "name": "快速合成 · 五级",
      "mode": "fast",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 1,
          "qty": 170
        }
      ],
      "fee": 10.2,
      "energy": 147,
      "outcomes": [
        {
          "level": 5,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 170 颗一级，精力 147 点。"
    },
    {
      "id": "fast_6",
      "name": "快速合成 · 六级",
      "mode": "fast",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 1,
          "qty": 599
        }
      ],
      "fee": 53.91,
      "energy": 554,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 599 颗一级，精力 554 点；2026 赛季仍可在精炼面板快速填充。"
    },
    {
      "id": "opt_3",
      "name": "最优合成 · 三级（12×一级）",
      "mode": "optimal",
      "target": 3,
      "primary": 3,
      "inputs": [
        {
          "level": 1,
          "qty": 12
        }
      ],
      "fee": 0.36,
      "energy": 10,
      "outcomes": [
        {
          "level": 3,
          "chance": 0.9276
        },
        {
          "level": 2,
          "chance": 0.0724
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "比快速三级略省金币，但只有 92.76% 出三级，其余 7.24% 为二级。"
    },
    {
      "id": "opt_4",
      "name": "最优合成 · 四级（3×三级 + 7×一级）",
      "mode": "optimal",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 3,
          "qty": 3
        },
        {
          "level": 1,
          "qty": 7
        }
      ],
      "fee": 1.4421,
      "energy": 10,
      "outcomes": [
        {
          "level": 4,
          "chance": 0.9911
        },
        {
          "level": 5,
          "chance": 0.0072
        },
        {
          "level": 3,
          "chance": 0.0017
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "16 格配方；99.11% 出四级，0.72% 跳五级，0.17% 退回三级。"
    },
    {
      "id": "opt_4_alt",
      "name": "四级（4×三级）",
      "mode": "optimal",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 3,
          "qty": 4
        }
      ],
      "fee": 1.6428,
      "energy": 10,
      "outcomes": [
        {
          "level": 4,
          "chance": 0.9436
        },
        {
          "level": 5,
          "chance": 0.0564
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 5 同源配方",
      "note": "94.36% 出四级，5.64% 跳五级；按当前价格有时比 3+7 更省金币，但更耗精力。"
    },
    {
      "id": "opt_5",
      "name": "最优合成 · 五级（3×四级 + 2×三级）",
      "mode": "optimal",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 4,
          "qty": 3
        },
        {
          "level": 3,
          "qty": 2
        }
      ],
      "fee": 5.3801,
      "energy": 10,
      "outcomes": [
        {
          "level": 5,
          "chance": 0.9915
        },
        {
          "level": 6,
          "chance": 0.0085
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "99.15% 出五级，0.85% 跳六级。"
    },
    {
      "id": "opt_5_alt",
      "name": "五级（4×四级）",
      "mode": "optimal",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 4,
          "qty": 4
        }
      ],
      "fee": 6.0783,
      "energy": 10,
      "outcomes": [
        {
          "level": 5,
          "chance": 0.9436
        },
        {
          "level": 6,
          "chance": 0.0564
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 5",
      "note": "94.36% 出五级，5.64% 跳六级。"
    },
    {
      "id": "opt_6_a",
      "name": "最优合成 · 六级（12×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 12
        }
      ],
      "fee": 18.24,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9276
        },
        {
          "level": 5,
          "chance": 0.0724
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 6",
      "note": "92.76% 出六级，7.24% 出五级；通常是最省金币的六级路线。"
    },
    {
      "id": "opt_6_b",
      "name": "高成功率 · 六级（11×四级 + 6×三级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 11
        },
        {
          "level": 3,
          "qty": 6
        }
      ],
      "fee": 19.18,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9885
        },
        {
          "level": 5,
          "chance": 0.0115
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 6",
      "note": "98.85% 出六级，1.15% 出五级；金币成本略高，但成功更稳。"
    },
    {
      "id": "opt_6_c",
      "name": "稳妥 · 六级（3×五级 + 2×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 5,
          "qty": 3
        },
        {
          "level": 4,
          "qty": 2
        }
      ],
      "fee": 19.9066,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9955
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "99.55% 出六级，0.45% 失败；成功率最高但五级底料更贵。"
    },
    {
      "id": "opt_6_d",
      "name": "保底 · 六级（13×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 13
        }
      ],
      "fee": 19.75,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        }
      ],
      "verified": false,
      "source": "社区常用 13×四级保底公式",
      "note": "社区常用保底路线，2026 赛季面板待复核；默认按 100% 出六级。"
    },
    {
      "id": "jack_7",
      "name": "赌跳 · 七级（4×六级）",
      "mode": "jackpot",
      "target": 7,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 4
        }
      ],
      "fee": 40,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 7,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "默认 0% 爆率，仅计算“要多少爆率才不亏”。请按游戏内面板或实测把七级概率改成实际值。"
    },
    {
      "id": "jack_8",
      "name": "赌跳 · 八级（15×六级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 15
        }
      ],
      "fee": 100,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "默认 0% 爆率；15 颗六级是常见的冲八模板，实际配方与爆率请按面板校准。"
    },
    {
      "id": "jack_8_alt",
      "name": "赌跳 · 八级（16×六级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 16
        }
      ],
      "fee": 100,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "填满 16 格的冲八模板；与 15 颗方案对比单次成本与盈亏线。"
    },
    {
      "id": "jack_8_from4",
      "name": "赌跳 · 4 精 6 冲八（12×四级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 12
        }
      ],
      "fee": 18.24,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9276
        },
        {
          "level": 5,
          "chance": 0.0724
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "2025-03 实验：252 次 4 精 6 未出 8",
      "note": "基础产出六级通常已盈利，八级是额外收益；252 次未出八，95% 置信上限约 1.2%。"
    }
  ]
};
