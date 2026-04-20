export interface SiteMeta {
  title: string;
  description: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  lead: string[];
}

export interface IntroSection {
  heading: string;
  paragraphs: string[];
}

export interface Character {
  name: string;
  tags: string[];
  interpretation: string;
  line: string;
  visualHint: string;
}

export interface ThemeItem {
  title: string;
  lines: string[];
  imageHint: string;
}

export interface SceneItem {
  title: string;
  description: string;
  cue: string;
}

export interface QuoteItem {
  author: string;
  text: string;
}

export interface OutroSection {
  closingLine: string;
  epilogue: string;
}

export const siteMeta: SiteMeta = {
  title: '沉默的荣耀｜人物信念主题展',
  description:
    '数字微展式单页专题：不复述剧情，而是回应人物群像中的沉默、选择、代价、信念与荣耀。',
};

export const hero: HeroSection = {
  title: '《沉默的荣耀》',
  subtitle: '他们不高喊，却一直站着。',
  lead: [
    '《沉默的荣耀》打动我的，从来不只是剧情。',
    '而是那些有分量的人。',
    '所谓荣耀，未必来自掌声。更多时候，它藏在沉默里。',
  ],
};

export const intro: IntroSection = {
  heading: '策展前言｜不是复述，而是回应',
  paragraphs: [
    '这不是一份角色名录，也不是剧情回看。真正难的，从来不是记住谁做了什么，而是看见他们为何仍要前行。',
    '他们不是没有迟疑，只是把迟疑留给自己，把选择留给时代。',
    '有些重量并不喧哗。它在门后、灯下、档案之间，在每一次不被看见的承担里。',
  ],
};

export const characters: Character[] = [
  {
    name: '林怀',
    tags: ['克制', '判断', '承压'],
    interpretation: '他把情绪压到最低，只为让判断保持清醒。',
    line: '沉默不是退让，是把代价先记在自己名下。',
    visualHint: '走廊尽头的背影',
  },
  {
    name: '程岚',
    tags: ['信任', '联络', '韧性'],
    interpretation: '她相信连接比立场更难，也更必要。',
    line: '真正的勇敢，往往只是一遍遍把话说完整。',
    visualHint: '电话线与微弱台灯',
  },
  {
    name: '沈砚',
    tags: ['边界', '牺牲', '沉着'],
    interpretation: '他知道每一步都可能越界，所以每一步都更慢。',
    line: '他不是无畏，只是把恐惧放在任务之后。',
    visualHint: '雨夜车窗与档案袋',
  },
  {
    name: '周璟',
    tags: ['理想', '现实', '守口'],
    interpretation: '她在理想和现实间反复校准，从不求姿态。',
    line: '所谓坚定，不是声音更大，而是立场更稳。',
    visualHint: '会议桌上的空位',
  },
  {
    name: '顾临川',
    tags: ['担当', '秩序', '隐忍'],
    interpretation: '他维护的不是规则本身，而是规则背后的秩序感。',
    line: '有些责任，不会被看见，也不该被炫耀。',
    visualHint: '门缝中的冷光',
  },
  {
    name: '闻野',
    tags: ['热望', '修正', '成长'],
    interpretation: '他曾急于证明自己，后来学会先承担后表达。',
    line: '所谓成长，往往是先学会把“我”放小。',
    visualHint: '黎明前的街角',
  },
];

export const themes: ThemeItem[] = [
  {
    title: '沉默',
    lines: ['他们不是没有话，只是知道哪一句该留在心里。', '沉默并不等于空白，它是把判断留给行动。'],
    imageHint: '暗室中的单灯',
  },
  {
    title: '选择',
    lines: ['选择从来不是二选一，而是知道失去什么仍要继续。', '真正难的，不是看见路，而是走向代价。'],
    imageHint: '岔路口与逆光背影',
  },
  {
    title: '代价',
    lines: ['有些代价不会写进报告，只会留在人的目光里。', '他们不是不痛，只是不让痛影响方向。'],
    imageHint: '折角的旧档案',
  },
  {
    title: '信念',
    lines: ['信念并不神圣化，它只是反复确认“为什么”。', '所谓坚持，往往是每天都重新决定一次。'],
    imageHint: '桌面上的手写便签',
  },
  {
    title: '大义',
    lines: ['大义不是口号，而是把个人得失放到更后。', '他们不是天生无私，只是知道什么更重要。'],
    imageHint: '长廊与关闭的门',
  },
  {
    title: '荣耀',
    lines: ['荣耀并不总在聚光灯里。', '更多时候，它来自无人注视时仍然站立。', '有些胜利，只有当事人自己知道。'],
    imageHint: '天光将亮未亮',
  },
];

export const scenes: SceneItem[] = [
  {
    title: '远赴',
    description: '离开熟悉之地，不是为了传奇，而是为了把必须完成的事完成。',
    cue: '空站台 / 行李箱 / 夜色',
  },
  {
    title: '潜行',
    description: '真正危险的时刻，往往看起来最安静。',
    cue: '低照度走廊 / 关门声',
  },
  {
    title: '联络',
    description: '一次对话，可能比一次冲突更决定结局。',
    cue: '电台噪点 / 纸条 / 密语',
  },
  {
    title: '暗潮',
    description: '局势转向之前，总有一段无人察觉的压抑。',
    cue: '会议桌 / 长时间停顿',
  },
  {
    title: '告别',
    description: '告别不是终点，它是把未说出口的话交给时间。',
    cue: '背影 / 雨幕 / 熄灯',
  },
  {
    title: '守口',
    description: '有些真相不是不能说，而是必须有人承担不说。',
    cue: '封存文件 / 锁 / 编号',
  },
];

export const quotes: QuoteItem[] = [
  {
    author: '观展者 A',
    text: '以前我看“坚定”，总以为是锋利。现在我明白，坚定也可以是安静。',
  },
  {
    author: '观展者 B',
    text: '他们并不总赢，但他们每次都在决定“要成为什么样的人”。',
  },
  {
    author: '观展者 C',
    text: '最打动我的不是冲突，而是那些没人鼓掌的时刻。',
  },
  {
    author: '观展者 D',
    text: '所谓群像，不是每个人都耀眼，而是每个人都承担了一部分黑暗。',
  },
  {
    author: '观展者 E',
    text: '这部剧让我相信：沉默并不软弱，沉默也可以有方向。',
  },
  {
    author: '观展者 F',
    text: '真正的荣耀，不是被看见，而是没有退场。',
  },
];

export const outro: OutroSection = {
  closingLine: '展览到这里结束。沉默并没有结束。',
  epilogue: '愿我们在各自的位置上，也能在无人注视时，做出更难但更对的选择。',
};
