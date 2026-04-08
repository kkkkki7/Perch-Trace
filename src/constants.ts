export type GlobalPoint = {
  x: number;
  y: number;
  intensity: number; // 1-10
  size: number; // 1-10
  label: string;
};

export const GLOBAL_HABITATS: GlobalPoint[] = [
  // North America
  { x: 180, y: 180, intensity: 7, size: 4, label: "Arctic Tundra" },
  { x: 220, y: 220, intensity: 8, size: 5, label: "Boreal Forests" },
  { x: 150, y: 250, intensity: 6, size: 3, label: "Pacific Northwest" },
  { x: 280, y: 280, intensity: 9, size: 6, label: "Mississippi Flyway" },
  { x: 320, y: 240, intensity: 7, size: 4, label: "Atlantic Coast" },
  { x: 200, y: 320, intensity: 5, size: 3, label: "Sonoran Desert" },
  { x: 250, y: 350, intensity: 8, size: 5, label: "Yucatan Peninsula" },
  
  // South America
  { x: 350, y: 420, intensity: 10, size: 8, label: "Amazon Rainforest" },
  { x: 380, y: 480, intensity: 9, size: 7, label: "Pantanal Wetlands" },
  { x: 320, y: 550, intensity: 7, size: 4, label: "Patagonian Steppe" },
  { x: 300, y: 450, intensity: 6, size: 3, label: "Andean Cloud Forest" },
  { x: 420, y: 400, intensity: 8, size: 5, label: "Atlantic Forest" },
  
  // Europe
  { x: 520, y: 180, intensity: 7, size: 4, label: "Scandinavian Fjords" },
  { x: 550, y: 220, intensity: 8, size: 5, label: "Central European Forests" },
  { x: 500, y: 250, intensity: 6, size: 3, label: "Iberian Peninsula" },
  { x: 580, y: 240, intensity: 7, size: 4, label: "Danube Delta" },
  
  // Africa
  { x: 520, y: 350, intensity: 9, size: 7, label: "Congo Basin" },
  { x: 550, y: 300, intensity: 6, size: 4, label: "Sahara Oases" },
  { x: 600, y: 380, intensity: 8, size: 6, label: "Serengeti Plains" },
  { x: 580, y: 450, intensity: 7, size: 5, label: "Okavango Delta" },
  { x: 530, y: 520, intensity: 6, size: 4, label: "Cape Floral Region" },
  
  // Asia
  { x: 750, y: 250, intensity: 9, size: 7, label: "Tibetan Plateau" },
  { x: 820, y: 220, intensity: 8, size: 6, label: "Amur River Basin" },
  { x: 700, y: 300, intensity: 7, size: 5, label: "Himalayan Foothills" },
  { x: 850, y: 350, intensity: 10, size: 8, label: "Southeast Asian Rainforests" },
  { x: 780, y: 320, intensity: 8, size: 6, label: "Mekong Delta" },
  { x: 900, y: 280, intensity: 7, size: 5, label: "Japanese Archipelago" },
  { x: 680, y: 220, intensity: 6, size: 4, label: "Central Asian Steppes" },
  
  // Oceania
  { x: 850, y: 500, intensity: 8, size: 6, label: "Great Barrier Reef" },
  { x: 800, y: 550, intensity: 7, size: 5, label: "Murray-Darling Basin" },
  { x: 920, y: 580, intensity: 6, size: 4, label: "New Zealand Forests" },
  { x: 880, y: 450, intensity: 9, size: 7, label: "New Guinea Highlands" },

  // Additional points for density
  { x: 260, y: 220, intensity: 4, size: 2, label: "Hudson Bay" },
  { x: 340, y: 320, intensity: 5, size: 3, label: "Caribbean Islands" },
  { x: 480, y: 280, intensity: 4, size: 2, label: "Mediterranean Basin" },
  { x: 620, y: 320, intensity: 5, size: 3, label: "Red Sea Coast" },
  { x: 720, y: 380, intensity: 6, size: 4, label: "Indian Subcontinent" },
  { x: 800, y: 400, intensity: 5, size: 3, label: "Indonesian Archipelago" },
  { x: 120, y: 200, intensity: 3, size: 2, label: "Alaska Range" },
  { x: 400, y: 520, intensity: 4, size: 2, label: "Southern Atlantic" },
  { x: 580, y: 150, intensity: 3, size: 2, label: "Ural Mountains" },
  { x: 850, y: 180, intensity: 4, size: 2, label: "Kamchatka" },
  { x: 650, y: 450, intensity: 5, size: 3, label: "Madagascar" },
  { x: 280, y: 420, intensity: 4, size: 2, label: "Galapagos Islands" },
  { x: 500, y: 320, intensity: 3, size: 2, label: "Sahara Fringe" },
  { x: 750, y: 480, intensity: 4, size: 2, label: "Northern Australia" },
];

export const BIRD_ORIGINS: GlobalPoint[] = [
  { x: 450, y: 450, intensity: 10, size: 10, label: "Gondwana Supercontinent" },
  { x: 520, y: 280, intensity: 8, size: 8, label: "Laurasia Diversification" },
  { x: 380, y: 520, intensity: 9, size: 7, label: "Southern Hemisphere Radiance" },
  { x: 600, y: 350, intensity: 7, size: 6, label: "Tethys Sea Rim" },
  { x: 750, y: 400, intensity: 8, size: 7, label: "East Asian Speciation Center" },
  { x: 250, y: 300, intensity: 6, size: 5, label: "North American Ancestral Path" },
  { x: 550, y: 450, intensity: 7, size: 6, label: "African Evolutionary Hub" },
  { x: 850, y: 500, intensity: 9, size: 8, label: "Australasian Endemic Origin" },
];

export type Stopover = {
  x: number;
  y: number;
  name: string;
  role: string;
  coords: string;
  fact?: string;
};

export type Bird = {
  id: string;
  nameCn: string;
  nameLatin: string;
  description: string;
  wikiUrl: string;
  milestones: string[];
  path: string;
  distance: string;
  duration: string;
  habitat: string;
  story: string;
  journeyFacts: string[];
  origin: {
    x: number;
    y: number;
    label: string;
    coords: string;
  };
  arrival: {
    x: number;
    y: number;
    label: string;
    coords: string;
  };
  stopovers: Stopover[];
};

export const BIRDS: Bird[] = [
  {
    id: "egret",
    nameCn: "白鹭",
    nameLatin: "Egretta garzetta",
    description: "白鹭以其优雅的姿态著称，迁徙时常成小群飞行，在沿海湿地寻找丰富的鱼虾资源。",
    wikiUrl: "https://zh.wikipedia.org/wiki/小白鹭",
    distance: "2,800 km",
    duration: "35 days",
    habitat: "沿海湿地 / 稻田",
    story: "我是大白鹭。当辽东半岛的第一缕晨曦穿透薄雾，我便知道，出发的时刻到了。我如同一片洁白的云朵，掠过江苏起伏的滩涂，在风暴的边缘起舞。这不仅是两千公里的迁徙，更是我关于生存与优雅的生命礼赞。",
    journeyFacts: [
      "利用上升热气流节省体力",
      "夜间飞行以避开捕食者",
      "在风暴来临前会集群停歇"
    ],
    milestones: ["起点：辽东半岛", "停歇：江苏沿海", "终点：海南岛"],
    path: "M110 330 C250 250, 360 180, 520 220 C680 260, 760 180, 900 120",
    origin: { x: 110, y: 330, label: "辽东半岛", coords: "38.5°N, 121.6°E" },
    arrival: { x: 900, y: 120, label: "海南岛", coords: "19.2°N, 110.5°E" },
    stopovers: [
      { x: 525, y: 220, name: "江苏沿海", role: "中转停歇点", coords: "32.5°N, 120.8°E", fact: "此处有丰富的滩涂食物" }
    ],
  },
  {
    id: "cormorant",
    nameCn: "普通鸬鹚",
    nameLatin: "Phalacrocorax carbo",
    description: "卓越的潜水捕鱼者，迁徙路径紧贴海岸线，对水质变化非常敏感。",
    wikiUrl: "https://zh.wikipedia.org/wiki/普通鸬鹚",
    distance: "3,500 km",
    duration: "50 days",
    habitat: "湖泊 / 浅海",
    story: "我是普通鸬鹚，是黑色的闪电。我紧贴着渤海湾的浪尖飞行，在贝加尔湖的寒风中磨砺意志。每一次潜入深海，都是为了积蓄飞向北部湾的力量。在我的眼中，海岸线不是边界，而是通往温暖家园的指引。",
    journeyFacts: [
      "飞行高度通常低于500米",
      "每日飞行约6-8小时",
      "依赖视觉定位地标"
    ],
    milestones: ["起点：贝加尔湖", "停歇：渤海湾", "终点：北部湾"],
    path: "M120 350 C260 320, 360 260, 500 220 C650 180, 770 150, 900 110",
    origin: { x: 120, y: 350, label: "贝加尔湖", coords: "53.5°N, 108.1°E" },
    arrival: { x: 900, y: 110, label: "北部湾", coords: "21.5°N, 108.3°E" },
    stopovers: [
      { x: 500, y: 220, name: "渤海湾", role: "关键补给站", coords: "38.2°N, 118.5°E", fact: "迁徙途中的重要能量补充地" }
    ],
  },
  {
    id: "goose",
    nameCn: "鸿雁",
    nameLatin: "Anser cygnoides",
    description: "典型的大型迁徙水鸟，以其V字形编队飞行闻名，具有极强的家族纽带。",
    wikiUrl: "https://zh.wikipedia.org/wiki/鸿雁",
    distance: "4,200 km",
    duration: "60 days",
    habitat: "草原湖泊 / 农田",
    story: "我是鸿雁。西伯利亚的草场已是一片金黄，我们排成巨大的V字，那是家族的图腾，也是破风的利刃。在华北平原的农田里，我们短暂停留，分享着丰收的余温，然后继续向着鄱阳湖的深处进发。",
    journeyFacts: [
      "V字编队可节省20%体力",
      "领头雁会轮流更换",
      "通过鸣叫保持队形联系"
    ],
    milestones: ["起点：西伯利亚草原", "停歇：华北平原", "终点：鄱阳湖"],
    path: "M120 170 C260 260, 420 360, 620 360 C760 360, 850 300, 920 220",
    origin: { x: 120, y: 170, label: "西伯利亚草原", coords: "52.3°N, 104.5°E" },
    arrival: { x: 920, y: 220, label: "鄱阳湖", coords: "29.1°N, 116.2°E" },
    stopovers: [
      { x: 620, y: 360, name: "华北平原", role: "传统停歇区", coords: "36.8°N, 115.2°E", fact: "农田收割后的残余谷物是主食" }
    ],
  },
  {
    id: "swan",
    nameCn: "大天鹅",
    nameLatin: "Cygnus cygnus",
    description: "纯净与优雅的象征，迁徙时在高空飞行，跨越崇山峻岭。",
    wikiUrl: "https://zh.wikipedia.org/wiki/大天鹅",
    distance: "5,500 km",
    duration: "75 days",
    habitat: "大型淡水湖泊",
    story: "它是冰雪的精灵，跨越了海拔八千米的巅峰。在稀薄的空气中，它听见了地磁的脉动。蒙古国的湖水已结冰，但它的心始终向着荣成的暖阳。这是一场跨越山河的纯净之旅，也是对忠贞不渝的最好诠释。",
    journeyFacts: [
      "飞行高度可达海拔8000米",
      "能感应地磁场导航",
      "一生通常只有一个伴侣"
    ],
    milestones: ["起点：蒙古国湖泊", "停歇：黄河三角洲", "终点：荣成天鹅湖"],
    path: "M150 150 C300 200, 450 400, 600 400 C750 400, 850 350, 950 300",
    origin: { x: 150, y: 150, label: "蒙古国湖泊", coords: "48.1°N, 105.2°E" },
    arrival: { x: 950, y: 300, label: "荣成天鹅湖", coords: "37.2°N, 122.6°E" },
    stopovers: [
      { x: 600, y: 400, name: "黄河三角洲", role: "核心停歇地", coords: "37.8°N, 119.2°E", fact: "淡水与海水交汇处资源丰富" }
    ],
  },
  {
    id: "crane",
    nameCn: "丹顶鹤",
    nameLatin: "Grus japonensis",
    description: "湿地之神，迁徙路径相对固定，对栖息地质量要求极高。",
    wikiUrl: "https://zh.wikipedia.org/wiki/丹顶鹤",
    distance: "2,200 km",
    duration: "40 days",
    habitat: "芦苇沼泽",
    story: "我是丹顶鹤。在扎龙的芦苇丛中，我跳起最后一场告别之舞。我是湿地的守护者，每一步都踏在岁月的节奏上。两千公里的航程，我的每一声鸣叫都回荡在盐城的滩涂。当我在崇明东滩降落，那是生命最优雅的归航。",
    journeyFacts: [
      "鸣叫声可传播至数公里外",
      "迁徙前会进行复杂的求偶舞",
      "幼鸟随父母学习迁徙路线"
    ],
    milestones: ["起点：扎龙湿地", "停歇：盐城湿地", "终点：崇明东滩"],
    path: "M180 120 C300 250, 400 350, 550 450 C700 550, 800 500, 900 400",
    origin: { x: 180, y: 120, label: "扎龙湿地", coords: "47.2°N, 124.2°E" },
    arrival: { x: 900, y: 400, label: "崇明东滩", coords: "31.5°N, 121.9°E" },
    stopovers: [
      { x: 550, y: 450, name: "盐城湿地", role: "重要补给站", coords: "33.6°N, 120.3°E", fact: "世界上最大的丹顶鹤越冬地" }
    ],
  },
  {
    id: "swallow",
    nameCn: "家燕",
    nameLatin: "Hirundo rustica",
    description: "最亲近人类的候鸟，飞行极其敏捷，在飞行中捕食昆虫。",
    wikiUrl: "https://zh.wikipedia.org/wiki/家燕",
    distance: "8,000 km",
    duration: "90 days",
    habitat: "村落 / 农田",
    story: "我是家燕，是春天的信使。从北京的屋檐出发，我跨越了广阔的海洋，飞向遥远的澳洲。八千公里的距离，只为在下一个春天，再次回到那个熟悉的旧巢，与你重逢。",
    journeyFacts: [
      "单日飞行可达300公里",
      "能跨越广阔的海洋",
      "每年回到同一个巢穴"
    ],
    milestones: ["起点：北京郊区", "停歇：东南亚丛林", "终点：澳洲北部"],
    path: "M200 100 C350 200, 450 350, 500 450 C550 550, 600 650, 650 750",
    origin: { x: 200, y: 100, label: "北京", coords: "39.9°N, 116.4°E" },
    arrival: { x: 650, y: 550, label: "澳洲北部", coords: "12.4°S, 130.8°E" },
    stopovers: [
      { x: 500, y: 450, name: "东南亚丛林", role: "中继站", coords: "15.8°N, 100.5°E", fact: "热带雨林提供充足昆虫" }
    ],
  },
  {
    id: "falcon",
    nameCn: "红隼",
    nameLatin: "Falco tinnunculus",
    description: "小型猛禽，迁徙时常利用山脊产生的上升气流。",
    wikiUrl: "https://zh.wikipedia.org/wiki/红隼",
    distance: "4,500 km",
    duration: "55 days",
    habitat: "开阔原野 / 山区",
    story: "我是红隼，是荒野的猎手。我的视力是人类的八倍。在阿尔泰山的脊梁上，我利用气流盘旋上升。我不依赖群体，孤独是我的勋章。跨越河西走廊的荒漠，我在南亚的暖风中，寻找着下一次俯冲的机会。",
    journeyFacts: [
      "具有悬停捕食的特殊技能",
      "视力是人类的8倍",
      "迁徙时多为独自飞行"
    ],
    milestones: ["起点：阿尔泰山", "停歇：河西走廊", "终点：南亚次大陆"],
    path: "M100 100 C200 200, 300 350, 400 450 C500 550, 600 600, 700 650",
    origin: { x: 100, y: 100, label: "阿尔泰山", coords: "48.0°N, 87.5°E" },
    arrival: { x: 700, y: 500, label: "南亚次大陆", coords: "20.5°N, 78.9°E" },
    stopovers: [
      { x: 400, y: 450, name: "河西走廊", role: "生态走廊", coords: "39.4°N, 98.5°E", fact: "绿洲是重要的休息点" }
    ],
  },
  {
    id: "plover",
    nameCn: "金斑鸻",
    nameLatin: "Pluvialis fulva",
    description: "长距离迁徙的冠军，能不间断跨越太平洋。",
    wikiUrl: "https://zh.wikipedia.org/wiki/金斑鸻",
    distance: "12,000 km",
    duration: "100 days",
    habitat: "苔原 / 海滩",
    story: "我是斑尾塍鹬，是跨越太平洋的勇者。在阿拉斯加的苔原上，我将体重翻倍，只为那场连续八十小时的不间断飞行。我不看地图，只看星辰。当我抵达新西兰的海滩，我已完成了地球上最伟大的跨海壮举。",
    journeyFacts: [
      "能连续飞行超过80小时",
      "迁徙前体重会翻倍",
      "利用星辰进行导航"
    ],
    milestones: ["起点：阿拉斯加", "停歇：夏威夷群岛", "终点：新西兰"],
    path: "M800 50 C850 150, 900 300, 850 450 C800 550, 750 650, 700 750",
    origin: { x: 800, y: 50, label: "阿拉斯加", coords: "64.2°N, 149.5°W" },
    arrival: { x: 700, y: 500, label: "新西兰", coords: "40.9°S, 174.8°E" },
    stopovers: [
      { x: 850, y: 450, name: "夏威夷", role: "大洋中转站", coords: "21.3°N, 157.8°W", fact: "太平洋中心的唯一补给点" }
    ],
  },
  {
    id: "stork",
    nameCn: "东方白鹳",
    nameLatin: "Ciconia boyciana",
    description: "大型涉禽，全球濒危物种，迁徙路线主要沿松嫩平原南下。",
    wikiUrl: "https://zh.wikipedia.org/wiki/东方白鹳",
    distance: "3,000 km",
    duration: "45 days",
    habitat: "开阔湿地",
    story: "我是东方白鹳。我喜欢在电线杆上筑巢，在人类的视线中穿梭。我伸直颈部，像一支离弦的箭，穿透三江平原的迷雾。长江的怀抱是我最终的归宿，在那里，我能寻得一处安身之所，静候春天的归来。",
    journeyFacts: [
      "在电线杆上筑巢的习惯",
      "飞行时颈部向前伸直",
      "对农药污染非常敏感"
    ],
    milestones: ["起点：三江平原", "停歇：天津北大港", "终点：长江中下游"],
    path: "M200 50 C300 150, 400 250, 500 350 C600 450, 700 500, 800 550",
    origin: { x: 200, y: 50, label: "三江平原", coords: "47.5°N, 133.5°E" },
    arrival: { x: 800, y: 500, label: "长江中下游", coords: "30.5°N, 114.3°E" },
    stopovers: [
      { x: 500, y: 350, name: "天津北大港", role: "关键停歇地", coords: "38.6°N, 117.4°E", fact: "东亚-澳大利西亚迁飞区的重要节点" }
    ],
  },
  {
    id: "warbler",
    nameCn: "柳莺",
    nameLatin: "Phylloscopus proregulus",
    description: "极小的鸣禽，虽然体型微小，但迁徙能力惊人。",
    wikiUrl: "https://zh.wikipedia.org/wiki/黄腰柳莺",
    distance: "3,800 km",
    duration: "60 days",
    habitat: "针阔混交林",
    story: "我是柳莺。虽然我的体重只有十克，但我的心脏里装着整个世界。我是森林里的微型旅行家，在大兴安岭的针叶间穿梭。我对气候的变化极其敏锐，在秦岭的山脉中寻找避风港，最终在东南亚的丛林里，唱响生命的赞歌。",
    journeyFacts: [
      "体重仅约10克",
      "迁徙时常混群飞行",
      "对气候变化反应迅速"
    ],
    milestones: ["起点：大兴安岭", "停歇：秦岭山区", "终点：中南半岛"],
    path: "M250 80 C300 200, 350 350, 400 450 C450 550, 500 600, 550 650",
    origin: { x: 250, y: 80, label: "大兴安岭", coords: "52.3°N, 124.5°E" },
    arrival: { x: 550, y: 500, label: "中南半岛", coords: "15.8°N, 100.5°E" },
    stopovers: [
      { x: 400, y: 450, name: "秦岭", role: "南北分界线", coords: "33.8°N, 107.8°E", fact: "山脉提供了良好的避风港" }
    ],
  },
  {
    id: "godwit",
    nameCn: "斑尾塍鹬",
    nameLatin: "Limosa lapponica",
    description: "创造了候鸟不间断飞行的世界纪录。",
    wikiUrl: "https://zh.wikipedia.org/wiki/斑尾塍鹬",
    distance: "11,000 km",
    duration: "9 days (non-stop)",
    habitat: "泥质滩涂",
    story: "它是候鸟中的马拉松冠军。连续九天九夜，不吃不喝不睡，只为跨越一万一千公里的汪洋。它的大脑轮流休息，它的器官为了减轻重量而萎缩。黄海的滩涂是它唯一的加油站，也是它生存的最后希望。",
    journeyFacts: [
      "能连续飞行9天不休息",
      "飞行中大脑可轮流半球睡眠",
      "内脏器官在迁徙前会萎缩以减轻重量"
    ],
    milestones: ["起点：阿拉斯加", "停歇：黄海滩涂", "终点：新西兰"],
    path: "M850 80 C800 200, 700 350, 550 400 C400 450, 300 600, 250 750",
    origin: { x: 850, y: 80, label: "阿拉斯加", coords: "64.2°N, 149.5°W" },
    arrival: { x: 250, y: 550, label: "新西兰", coords: "40.9°S, 174.8°E" },
    stopovers: [
      { x: 550, y: 400, name: "黄海滩涂", role: "唯一加油站", coords: "35.5°N, 119.5°E", fact: "如果失去这片滩涂，它们将无法完成迁徙" }
    ],
  },
  {
    id: "tern",
    nameCn: "北极燕鸥",
    nameLatin: "Sterna paradisaea",
    description: "一生都在追逐夏天的鸟，经历地球上最长的迁徙路线。",
    wikiUrl: "https://zh.wikipedia.org/wiki/北极燕鸥",
    distance: "70,000 km (annual)",
    duration: "Year-round",
    habitat: "海洋 / 沿岸",
    story: "我是北极燕鸥，是地球上最贪婪的夏天追逐者。我的一生都在南极与北极之间往返，永远生活在极昼的阳光下。我飞行的距离足以往返月球三次。在大西洋的浪花中，我书写着永不停歇的海洋传奇。",
    journeyFacts: [
      "一生飞行的距离相当于往返月球3次",
      "能活到30岁以上",
      "在南极和北极之间往返"
    ],
    milestones: ["起点：北极圈", "停歇：大西洋中部", "终点：南极边缘"],
    path: "M500 20 C550 150, 600 300, 550 450 C500 550, 450 650, 400 750",
    origin: { x: 500, y: 20, label: "北极圈", coords: "70.5°N, 0.0°E" },
    arrival: { x: 400, y: 550, label: "南极边缘", coords: "65.0°S, 0.0°E" },
    stopovers: [
      { x: 550, y: 450, name: "大西洋", role: "海洋补给区", coords: "0.0°N, 25.0°W", fact: "在海面上捕食小鱼补充能量" }
    ],
  },
  {
    id: "bustard",
    nameCn: "大鸨",
    nameLatin: "Otis tarda",
    description: "世界上最重的飞行鸟类之一，迁徙时飞行高度较低。",
    wikiUrl: "https://zh.wikipedia.org/wiki/大鸨",
    distance: "2,000 km",
    duration: "30 days",
    habitat: "开阔草原",
    story: "我是大鸨，是草原上的重装骑士。十五公斤的体重，让我的每一次起飞都需要漫长的助跑。我对人类的干扰极其敏感，在内蒙古的广袤草场上，我小心翼翼地守护着家族的迁徙路线，在黄河的河滩上，寻找着宁静的夜色。",
    journeyFacts: [
      "雄鸟体重可达15公斤",
      "起飞需要较长的助跑",
      "对人类干扰极度敏感"
    ],
    milestones: ["起点：内蒙古草原", "停歇：黄河中游", "终点：华中农田"],
    path: "M300 150 C350 250, 400 350, 450 450 C500 500, 550 550, 600 600",
    origin: { x: 300, y: 150, label: "内蒙古草原", coords: "44.5°N, 115.2°E" },
    arrival: { x: 600, y: 500, label: "华中农田", coords: "32.5°N, 113.5°E" },
    stopovers: [
      { x: 450, y: 450, name: "黄河中游", role: "休息区", coords: "35.2°N, 110.5°E", fact: "河滩地提供了安全的夜宿场所" }
    ],
  },
  {
    id: "spoonbill",
    nameCn: "黑脸琵鹭",
    nameLatin: "Platalea minor",
    description: "因其琵琶形的嘴部而得名，是全球最稀有的涉禽之一。",
    wikiUrl: "https://zh.wikipedia.org/wiki/黑脸琵鹭",
    distance: "2,500 km",
    duration: "35 days",
    habitat: "河口滩涂",
    story: "我是黑脸琵鹭，人们叫我‘黑面舞者’。每当秋风起时，我便会从北方的家乡出发，沿着漫长的海岸线起舞。我那琵琶形状的嘴在浅水中左右扫动，寻找着大地的馈赠。在台湾海峡的暖风里，我曾短暂停留，那是生命中最优雅的一段旅程。",
    journeyFacts: [
      "全球种群数量仅数千只",
      "独特的左右扫动式捕食",
      "迁徙路线紧贴东亚海岸线"
    ],
    milestones: ["起点：朝鲜半岛", "停歇：台湾海峡", "终点：越南红河口"],
    path: "M350 100 C400 200, 450 350, 500 450 C550 550, 600 600, 650 650",
    origin: { x: 350, y: 100, label: "朝鲜半岛", coords: "38.5°N, 125.5°E" },
    arrival: { x: 650, y: 550, label: "红河口", coords: "20.2°N, 106.5°E" },
    stopovers: [
      { x: 500, y: 450, name: "台湾海峡", role: "越冬/停歇地", coords: "23.5°N, 120.2°E", fact: "曾是全球最重要的越冬地" }
    ],
  },
  {
    id: "curlew",
    nameCn: "大杓鹬",
    nameLatin: "Numenius madagascariensis",
    description: "拥有极长的向下弯曲的嘴，专门在深泥中寻找猎物。",
    wikiUrl: "https://zh.wikipedia.org/wiki/大杓鹬",
    distance: "10,000 km",
    duration: "80 days",
    habitat: "潮间带滩涂",
    story: "我是大杓鹬。我拥有极长的、向下弯曲的嘴，那是我的生存利器。我在西伯利亚的冻土带繁衍，在黄海的泥滩中补充脂肪。我对湿地的依赖近乎痴迷，每一片消失的滩涂，都是我迁徙路上无法逾越的鸿沟。",
    journeyFacts: [
      "嘴长可达20厘米",
      "迁徙时发出清脆的哨音",
      "对湿地围垦非常脆弱"
    ],
    milestones: ["起点：西伯利亚东部", "停歇：黄海", "终点：澳大利亚"],
    path: "M400 50 C450 150, 500 300, 450 450 C400 550, 350 650, 300 750",
    origin: { x: 400, y: 50, label: "西伯利亚", coords: "60.5°N, 130.5°E" },
    arrival: { x: 300, y: 550, label: "澳大利亚", coords: "25.0°S, 135.0°E" },
    stopovers: [
      { x: 450, y: 450, name: "黄海", role: "关键补给站", coords: "36.5°N, 120.5°E", fact: "必须在此停留数周以补充脂肪" }
    ],
  },
  {
    id: "honey_buzzard",
    nameCn: "凤头蜂鹰",
    nameLatin: "Pernis ptilorhynchus",
    description: "以蜂类为食的奇特猛禽，迁徙时常成大群飞越海峡。",
    wikiUrl: "https://zh.wikipedia.org/wiki/凤头蜂鹰",
    distance: "6,000 km",
    duration: "45 days",
    habitat: "森林 / 山地",
    story: "我是凤头蜂鹰，是以蜂类为食的奇特猛禽。我能感应地磁场的脉动，在大海的上方寻找最窄的跨越点。在冲绳群岛的集结地，成千上万只同伴汇聚成云，那是自然界最壮观的猛禽迁徙，也是我对生命本能的最高致敬。",
    journeyFacts: [
      "能感应地磁场进行长途导航",
      "迁徙时避开大面积水域",
      "羽毛致密以防蜂蛰"
    ],
    milestones: ["起点：西伯利亚南部", "停歇：冲绳群岛", "终点：东南亚"],
    path: "M200 100 C300 150, 400 200, 500 300 C600 400, 700 500, 800 550",
    origin: { x: 200, y: 100, label: "西伯利亚", coords: "52.0°N, 105.0°E" },
    arrival: { x: 800, y: 550, label: "东南亚", coords: "10.0°N, 105.0°E" },
    stopovers: [
      { x: 500, y: 300, name: "冲绳群岛", role: "海上跳板", coords: "26.2°N, 127.6°E", fact: "成千上万只蜂鹰在此集结" }
    ],
  },
  {
    id: "black_necked_crane",
    nameCn: "黑颈鹤",
    nameLatin: "Grus nigricollis",
    description: "世界上唯一生长、繁衍在高原的鹤类。",
    wikiUrl: "https://zh.wikipedia.org/wiki/黑颈鹤",
    distance: "1,500 km",
    duration: "20 days",
    habitat: "高山草甸 / 沼泽",
    story: "我是黑颈鹤，是高原上的神鸟。我在海拔五千米的云端飞行，是藏族文化中的吉祥象征。在若尔盖的湿地中孕育生命，跨越横断山脉的险峻，我在拉萨河谷的暖阳中，静静地度过高原的严冬。",
    journeyFacts: [
      "在海拔3000-5000米飞行",
      "藏族文化中的神鸟",
      "迁徙路线相对较短但艰辛"
    ],
    milestones: ["起点：若尔盖湿地", "停歇：横断山脉", "终点：拉萨河谷"],
    path: "M300 300 C350 350, 400 400, 450 450 C500 500, 550 550, 600 560",
    origin: { x: 300, y: 300, label: "若尔盖", coords: "33.5°N, 102.9°E" },
    arrival: { x: 600, y: 560, label: "拉萨", coords: "29.6°N, 91.1°E" },
    stopovers: [
      { x: 450, y: 450, name: "横断山脉", role: "高山屏障", coords: "30.0°N, 98.0°E", fact: "必须跨越险峻的山脊" }
    ],
  },
  {
    id: "siberian_crane",
    nameCn: "白鹤",
    nameLatin: "Leucogeranus leucogeranus",
    description: "极度濒危物种，全身洁白，仅飞羽为黑色。",
    wikiUrl: "https://zh.wikipedia.org/wiki/白鹤",
    distance: "5,000 km",
    duration: "60 days",
    habitat: "浅水湿地",
    story: "我是白鹤，是极度濒危的雪白精灵。全球百分之九十八的同伴，都汇聚在鄱阳湖的怀抱。我对水位的变化极其敏感，每一次迁徙都是一场豪赌。我在雅库特的苔原上起飞，只为在长江的余晖里，寻得一线生机。",
    journeyFacts: [
      "全球98%的种群在鄱阳湖越冬",
      "迁徙时发出清脆如笛的鸣叫",
      "对水位变化极其敏感"
    ],
    milestones: ["起点：雅库特苔原", "停歇：扎龙湿地", "终点：鄱阳湖"],
    path: "M100 50 C200 150, 350 250, 500 350 C650 450, 800 500, 950 550",
    origin: { x: 100, y: 50, label: "雅库特", coords: "70.0°N, 130.0°E" },
    arrival: { x: 950, y: 550, label: "鄱阳湖", coords: "29.1°N, 116.2°E" },
    stopovers: [
      { x: 500, y: 350, name: "扎龙", role: "重要补给站", coords: "47.2°N, 124.2°E", fact: "在此停留补充体力" }
    ],
  },
  {
    id: "bar_headed_goose",
    nameCn: "斑头雁",
    nameLatin: "Anser indicus",
    description: "飞越珠穆朗玛峰的奇迹，能在极高海拔飞行。",
    wikiUrl: "https://zh.wikipedia.org/wiki/斑头雁",
    distance: "3,000 km",
    duration: "30 days",
    habitat: "高原湖泊",
    story: "我是斑头雁，是飞越珠穆朗玛峰的奇迹。在稀薄到无法呼吸的高空，我利用夜间的冷空气向上攀升。我的血液里流淌着对氧气的极度渴望。在喜马拉雅的巅峰之上，我俯瞰着世界，完成了一场超越极限的生命跨越。",
    journeyFacts: [
      "能飞越海拔8848米的山峰",
      "血液中血红蛋白结合氧的能力极强",
      "利用夜间冷空气产生的升力"
    ],
    milestones: ["起点：青海湖", "停歇：喜马拉雅山脉", "终点：印度河平原"],
    path: "M400 200 C450 300, 500 400, 550 500 C600 600, 650 700, 700 750",
    origin: { x: 400, y: 200, label: "青海湖", coords: "36.7°N, 100.2°E" },
    arrival: { x: 700, y: 550, label: "印度河", coords: "25.0°N, 68.0°E" },
    stopovers: [
      { x: 550, y: 500, name: "喜马拉雅", role: "巅峰挑战", coords: "28.0°N, 86.9°E", fact: "在世界之巅飞行" }
    ],
  },
  {
    id: "cuckoo",
    nameCn: "大杜鹃",
    nameLatin: "Cuculus canorus",
    description: "著名的巢寄生鸟类，迁徙路线跨越亚非大陆。",
    wikiUrl: "https://zh.wikipedia.org/wiki/大杜鹃",
    distance: "12,000 km",
    duration: "120 days",
    habitat: "开阔林地",
    story: "我是大杜鹃，是著名的远行者。我能精准地感知季节的律动，在没有父母指引的情况下，独自飞向遥远的非洲。在印度洋的波涛之上，我听见了远方大陆的召唤，那是生命最原始的律动。",
    journeyFacts: [
      "跨越阿拉伯海不休息",
      "幼鸟独自迁徙到非洲",
      "能精准感知季节变化"
    ],
    milestones: ["起点：北京", "停歇：印度沿海", "终点：东非高原"],
    path: "M200 150 C300 250, 450 400, 600 450 C750 500, 850 600, 950 700",
    origin: { x: 200, y: 150, label: "北京", coords: "39.9°N, 116.4°E" },
    arrival: { x: 950, y: 550, label: "东非", coords: "0.0°N, 37.0°E" },
    stopovers: [
      { x: 600, y: 450, name: "印度沿海", role: "跨海前站", coords: "15.0°N, 75.0°E", fact: "准备跨越印度洋" }
    ],
  },
  {
    id: "amur_falcon",
    nameCn: "阿穆尔隼",
    nameLatin: "Falco amurensis",
    description: "跨海迁徙的猛禽，每年往返于东亚与南非之间。",
    wikiUrl: "https://zh.wikipedia.org/wiki/阿穆尔隼",
    distance: "14,000 km",
    duration: "130 days",
    habitat: "开阔原野",
    story: "我是阿穆尔隼，是跨越印度洋的猛禽。在印度东北部的山谷里，数百万只同伴集结成云。我们以昆虫为食，在广阔的海洋上空连续飞行数千公里。这是一场关于勇气与耐力的极致考验，最终在南非的草场上，画下完美的句点。",
    journeyFacts: [
      "跨越印度洋飞行数千公里",
      "以昆虫为主要能量来源",
      "在印度东北部形成巨大集群"
    ],
    milestones: ["起点：黑龙江流域", "停歇：印度那加兰邦", "终点：南非草原"],
    path: "M300 50 C400 150, 500 300, 600 450 C700 600, 800 700, 900 800",
    origin: { x: 300, y: 50, label: "黑龙江", coords: "50.0°N, 125.0°E" },
    arrival: { x: 900, y: 550, label: "南非", coords: "30.0°S, 25.0°E" },
    stopovers: [
      { x: 600, y: 450, name: "那加兰邦", role: "补给核心", coords: "26.0°N, 94.0°E", fact: "数百万只隼在此集结" }
    ],
  },
  {
    id: "great_knot",
    nameCn: "大滨鹬",
    nameLatin: "Calidris tenuirostris",
    description: "长距离迁徙的鸻鹬类，依赖黄海滩涂补给。",
    wikiUrl: "https://zh.wikipedia.org/wiki/大滨鹬",
    distance: "9,000 km",
    duration: "70 days",
    habitat: "泥滩 / 沙滩",
    story: "我是大滨鹬。我依赖黄海的每一寸滩涂。在迁徙前，我的体重会迅速增加，那是跨越大洋的燃料。我在西伯利亚的苔原上出生，在澳洲北部的海滩上越冬。我是湿地保护的晴雨表，也是东亚迁飞区最忠实的旅人。",
    journeyFacts: [
      "迁徙时体重会迅速增加",
      "依赖潮间带的贝类",
      "飞行速度极快"
    ],
    milestones: ["起点：西伯利亚苔原", "停歇：鸭绿江口", "终点：澳大利亚北部"],
    path: "M400 50 C450 150, 500 250, 550 350 C600 450, 650 550, 700 650",
    origin: { x: 400, y: 50, label: "西伯利亚", coords: "65.0°N, 140.0°E" },
    arrival: { x: 700, y: 550, label: "澳洲北部", coords: "12.0°S, 130.0°E" },
    stopovers: [
      { x: 550, y: 350, name: "鸭绿江口", role: "关键停歇地", coords: "39.8°N, 124.1°E", fact: "东亚迁飞区最重要的节点" }
    ],
  },
  {
    id: "greenshank",
    nameCn: "小青脚鹬",
    nameLatin: "Tringa guttifer",
    description: "全球极度濒危的鸻鹬类，嘴基部呈黄色。",
    wikiUrl: "https://zh.wikipedia.org/wiki/小青脚鹬",
    distance: "8,500 km",
    duration: "65 days",
    habitat: "沿海滩涂",
    story: "我是小青脚鹬，是全球极度濒危的珍稀物种。我在萨哈林岛的森林中筑巢，在江苏条子泥的滩涂上换羽。我的每一步奔跑，都是在与灭绝赛跑。我是湿地的灵魂，在马来半岛的暖风中，我期待着下一个春天的归来。",
    journeyFacts: [
      "全球种群数量不足1000只",
      "独特的捕食动作：在浅水中奔跑",
      "迁徙路线与大滨鹬高度重合"
    ],
    milestones: ["起点：萨哈林岛", "停歇：江苏条子泥", "终点：马来半岛"],
    path: "M450 50 C500 150, 550 250, 600 350 C650 450, 700 550, 750 650",
    origin: { x: 450, y: 50, label: "萨哈林岛", coords: "50.0°N, 143.0°E" },
    arrival: { x: 750, y: 550, label: "马来半岛", coords: "4.0°N, 102.0°E" },
    stopovers: [
      { x: 600, y: 350, name: "条子泥", role: "核心补给站", coords: "32.8°N, 120.9°E", fact: "此处有丰富的底栖生物" }
    ],
  },
  {
    id: "spoon_billed_sandpiper",
    nameCn: "勺嘴鹬",
    nameLatin: "Calidris pygmaea",
    description: "拥有独特的勺状嘴部，是湿地保护的旗舰物种。",
    wikiUrl: "https://zh.wikipedia.org/wiki/勺嘴鹬",
    distance: "8,000 km",
    duration: "60 days",
    habitat: "河口沙洲",
    story: "我是勺嘴鹬，虽然我只有麻雀般大小，但我拥有自然的奇迹——勺状的嘴。我跨越八千公里的风浪，从楚科奇半岛飞向缅甸。在雷州半岛的红树林里，我曾寻得片刻安宁。我是湿地的灵魂，在微小的身躯里，跳动着不屈的心。",
    journeyFacts: [
      "体型极小，仅如麻雀般大",
      "全球仅存约200对繁殖对",
      "迁徙途中在江苏沿海换羽"
    ],
    milestones: ["起点：楚科奇半岛", "停歇：雷州半岛", "终点：缅甸莫塔马湾"],
    path: "M500 50 C550 150, 600 250, 650 350 C700 450, 750 550, 800 650",
    origin: { x: 500, y: 50, label: "楚科奇", coords: "66.0°N, 175.0°W" },
    arrival: { x: 800, y: 550, label: "莫塔马湾", coords: "17.0°N, 97.0°E" },
    stopovers: [
      { x: 650, y: 350, name: "雷州半岛", role: "南方驿站", coords: "21.0°N, 110.0°E", fact: "红树林提供安全庇护" }
    ],
  },
  {
    id: "saunders_gull",
    nameCn: "黑嘴鸥",
    nameLatin: "Saundersilarus saundersi",
    description: "在红海滩筑巢的珍稀鸥类。",
    wikiUrl: "https://zh.wikipedia.org/wiki/黑嘴鸥",
    distance: "1,200 km",
    duration: "15 days",
    habitat: "碱蓬盐沼",
    story: "我是黑嘴鸥。我在红色的碱蓬草中筑巢。我是辽河三角洲的骄傲，也是盐沼生态的守护者。我的迁徙距离虽然不长，但每一步都紧贴着脆弱的海岸线。在闽江口的暖阳里，我褪去黑色的头羽，静静地度过寒冬。",
    journeyFacts: [
      "依赖特定的碱蓬草生长区",
      "迁徙距离相对较短",
      "冬季头部的黑羽会消失"
    ],
    milestones: ["起点：辽河三角洲", "停歇：盐城滩涂", "终点：闽江口"],
    path: "M550 100 C600 150, 650 200, 700 250 C750 300, 800 350, 850 400",
    origin: { x: 550, y: 100, label: "辽河", coords: "41.0°N, 121.5°E" },
    arrival: { x: 850, y: 400, label: "闽江口", coords: "26.0°N, 119.5°E" },
    stopovers: [
      { x: 700, y: 250, name: "盐城", role: "越冬地", coords: "33.5°N, 120.5°E", fact: "世界上最大的黑嘴鸥繁殖地之一" }
    ],
  },
  {
    id: "black_faced_bunting",
    nameCn: "灰头鹀",
    nameLatin: "Emberiza spodocephala",
    description: "常见的林缘鸣禽，迁徙时常成大群。",
    wikiUrl: "https://zh.wikipedia.org/wiki/灰头鹀",
    distance: "2,500 km",
    duration: "40 days",
    habitat: "灌丛 / 农田",
    story: "我是灰头鹀，是林缘的歌者。我在夜色中悄悄迁徙，对栖息地的要求并不苛刻，只要有一片灌丛，我就能唱响婉转的歌声。我在西伯利亚的丛林中出发，在华东平原的公园里短暂停留，最终在华南的暖风中，寻得归宿。",
    journeyFacts: [
      "迁徙时常在夜间飞行",
      "对栖息地适应性较强",
      "鸣声婉转动听"
    ],
    milestones: ["起点：西伯利亚东部", "停歇：华东平原", "终点：华南地区"],
    path: "M600 50 C650 150, 700 250, 750 350 C800 450, 850 500, 900 550",
    origin: { x: 600, y: 50, label: "西伯利亚", coords: "55.0°N, 130.0°E" },
    arrival: { x: 900, y: 550, label: "华南", coords: "23.0°N, 113.0°E" },
    stopovers: [
      { x: 750, y: 350, name: "华东", role: "中转站", coords: "31.0°N, 120.0°E", fact: "在公园和农田中觅食" }
    ],
  },
  {
    id: "yellow_breasted_bunting",
    nameCn: "黄胸鹀",
    nameLatin: "Emberiza aureola",
    description: "曾是分布极广的鸟类，现已成为极危物种。",
    wikiUrl: "https://zh.wikipedia.org/wiki/黄胸鹀",
    distance: "4,000 km",
    duration: "50 days",
    habitat: "芦苇丛 / 农田",
    story: "我是黄胸鹀。我曾是天空中最庞大的集群，现在却是极危的孤影。我被称为'禾花雀'，却因为人类的贪婪而走向崩溃。我跨越欧亚大陆的路线依然清晰，但在东南亚的农田里，我是否还能等到那片熟悉的芦苇丛？",
    journeyFacts: [
      "俗称'禾花雀'",
      "因过度捕猎导致种群崩溃",
      "迁徙路线横跨欧亚大陆"
    ],
    milestones: ["起点：俄罗斯远东", "停歇：华北平原", "终点：东南亚农田"],
    path: "M650 50 C700 150, 750 250, 800 350 C850 450, 900 500, 950 550",
    origin: { x: 650, y: 50, label: "远东", coords: "50.0°N, 135.0°E" },
    arrival: { x: 950, y: 550, label: "东南亚", coords: "15.0°N, 105.0°E" },
    stopovers: [
      { x: 800, y: 350, name: "华北", role: "传统停歇区", coords: "38.0°N, 116.0°E", fact: "曾经在此有巨大的集群" }
    ],
  },
  {
    id: "pacific_swift",
    nameCn: "白腰雨燕",
    nameLatin: "Apus pacificus",
    description: "天空中的永动机，几乎一生都在飞行。",
    wikiUrl: "https://zh.wikipedia.org/wiki/白腰雨燕",
    distance: "10,000 km",
    duration: "90 days",
    habitat: "高空 / 悬崖",
    story: "我是白腰雨燕，是天空中的永动机。我几乎一生都在飞行，在飞行中睡觉，在飞行中交配。我是速度的化身，在东南亚的海域上空穿梭。我跨越赤道的壮举，是对重力的终极挑战，最终在澳大利亚的悬崖边，寻得片刻停歇。",
    journeyFacts: [
      "能在飞行中睡觉和交配",
      "飞行速度极快，可达170km/h",
      "迁徙路线跨越赤道"
    ],
    milestones: ["起点：东北地区", "停歇：东南亚海域", "终点：澳大利亚"],
    path: "M700 100 C750 200, 800 350, 850 450 C900 550, 950 650, 980 750",
    origin: { x: 700, y: 100, label: "东北", coords: "45.0°N, 125.0°E" },
    arrival: { x: 980, y: 550, label: "澳大利亚", coords: "25.0°S, 140.0°E" },
    stopovers: [
      { x: 850, y: 450, name: "东南亚", role: "跨海前哨", coords: "5.0°N, 110.0°E", fact: "在岛屿间穿梭飞行" }
    ],
  },
  {
    id: "grey_heron",
    nameCn: "苍鹭",
    nameLatin: "Ardea cinerea",
    description: "大型涉禽，常静立于水边等待猎物。",
    wikiUrl: "https://zh.wikipedia.org/wiki/苍鹭",
    distance: "2,000 km",
    duration: "30 days",
    habitat: "河流 / 湖泊",
    story: "我是苍鹭。我静立如石，是水边的哲学家。我缩起颈部，在黄河的浅滩上等待时机。我的迁徙路线虽然分散，但始终不离水源。在华南沿海的暖阳里，我静静地守望着每一片湿地，见证着岁月的流转。",
    journeyFacts: [
      "飞行时颈部缩成S型",
      "具有极强的耐心",
      "迁徙路线相对分散"
    ],
    milestones: ["起点：内蒙古湖泊", "停歇：黄河中下游", "终点：华南沿海"],
    path: "M750 150 C800 250, 850 350, 900 450 C920 500, 940 550, 960 600",
    origin: { x: 750, y: 150, label: "内蒙古", coords: "45.0°N, 115.0°E" },
    arrival: { x: 960, y: 550, label: "华南沿海", coords: "22.0°N, 114.0°E" },
    stopovers: [
      { x: 900, y: 450, name: "黄河", role: "休息站", coords: "35.0°N, 115.0°E", fact: "在浅滩处觅食休息" }
    ],
  },
  {
    id: "mandarin_duck",
    nameCn: "鸳鸯",
    nameLatin: "Aix galericulata",
    description: "中国传统文化中爱情的象征，雄鸟羽色极其华丽。",
    wikiUrl: "https://zh.wikipedia.org/wiki/鸳鸯",
    distance: "1,500 km",
    duration: "25 days",
    habitat: "山间溪流 / 湖泊",
    story: "我是鸳鸯，是中国传统文化中爱情的图腾。我那华丽的羽色，是森林中最夺目的光彩。我在长白山的树洞中孕育生命，在华东的湿地中补充能量。我对森林的眷恋，让我的迁徙之路充满了诗意与温情。",
    journeyFacts: [
      "在树洞中筑巢",
      "迁徙时成小群活动",
      "对森林覆盖率有一定要求"
    ],
    milestones: ["起点：长白山森林", "停歇：华东湿地", "终点：华南山区"],
    path: "M800 100 C850 200, 900 350, 950 450 C960 500, 970 550, 980 600",
    origin: { x: 800, y: 100, label: "长白山", coords: "42.0°N, 128.0°E" },
    arrival: { x: 980, y: 550, label: "华南山区", coords: "25.0°N, 115.0°E" },
    stopovers: [
      { x: 950, y: 450, name: "华东湿地", role: "中转站", coords: "30.0°N, 120.0°E", fact: "在淡水湖泊中补给" }
    ],
  }
];

export const FLYWAYS = [
  {
    id: "eaaf",
    name: "East Asian-Australasian Flyway",
    path: "M700 0 Q800 200 750 400 T850 560",
    color: "#4FC3F7"
  },
  {
    id: "caf",
    name: "Central Asian Flyway",
    path: "M400 0 Q450 250 400 560",
    color: "#94C15B"
  },
  {
    id: "waf",
    name: "West Asian-East African Flyway",
    path: "M150 0 Q200 300 150 560",
    color: "#F27D26"
  }
];
