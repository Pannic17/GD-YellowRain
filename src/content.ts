import archiveIndex from './archive-index.json';

export interface Message { id: string; role: string; text: string; truncated?: boolean }
export interface Turn { id: string; date: number | null; messages: Message[] }
export interface Conversation { id: string; title: string; url: string; createdAt: number; updatedAt: number; coverage: string; turns: Turn[] }
export const conversations = archiveIndex;
export const turnCount = conversations.reduce((sum, item) => sum + item.turnCount, 0);
export const messageCount = conversations.reduce((sum, item) => sum + item.messageCount, 0);
export const dateLabel = (timestamp: number | null) => timestamp === null ? '页面补录 · 原始时间未取得' : new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(timestamp * 1000);
export interface Section { title: string; text: string; label?: string }
export interface Chapter { slug: string; number: string; category: string; title: string; en: string; intro: string; quote: string; sources: string[] }
export const chapters: Chapter[] = [
  { slug: 'world', number: '01', category: '概念与世界', title: '把未竟之事，变成世界。', en: 'THE WORLD & ITS MEMORY', intro: '一段从冰块出发、向黄旗远航的原创魔幻现实主义旅程。玩家是旅人、见证者与修复者。', quote: 'Everything is Memory. Everything is a Metaphor.', sources: ['项目概设', 'Brainstorm'] },
  { slug: 'motifs', number: '02', category: '概念与世界', title: '万物都有第二层含义。', en: 'A LANGUAGE OF THINGS', intro: '意象必须进入叙事、空间与玩家行为。它们是世界的语法。', quote: '修复一座镇子，也是在找回一种理解世界的方式。', sources: ['项目概设', '信件的意象解析'] },
  { slug: 'art', number: '03', category: '概念与世界', title: '阳光下，也会发生奇迹。', en: 'ART DIRECTION / PAN-LATIN', intro: '传统拉美小镇的生活底色，结合现代的视觉表达。奇迹被日常平静地接纳。', quote: '日常低至中饱和；在仪式与魔幻事件中释放色彩。', sources: ['魔幻现实主义美术风格', '魔幻现实主义美术风格 - 颜色', 'Pan-Latin色彩解析', '游戏设计参考分析'] },
  { slug: 'abilities', number: '04', category: '玩法与关卡', title: '改变状态，而非执行轮转。', en: 'ABILITIES & LIVING SYSTEMS', intro: '较新的正交设计讨论，把蝴蝶资源、空间风险与信息选择组织成动态生态。', quote: '观察 → 理解 → 选择干预 → 改变生态 → 承担结果。', sources: ['游戏设计正交设计解析', '项目概设'] },
  { slug: 'butterfly', number: '05', category: '玩法与关卡', title: '让被遗忘的爱情，重新流动。', en: 'YELLOW BUTTERFLY TOWN', intro: '首个 Vertical Slice 的主题：爱情被遗忘以后，会变成执念。', quote: '关系仍有功能，却失去了温度。', sources: ['项目概设', '蝴蝶镇最终Boss设计'] },
  { slug: 'ice', number: '06', category: '玩法与关卡', title: '让世界慢下来，重新拼好它。', en: 'ICE TOWN / TIME TO WONDER', intro: '重解谜、轻战斗。冰是核心，磁场是环境中的空间规则。', quote: '冰争取时间，磁场改变空间。', sources: ['冰块镇设计思路'] },
  { slug: 'letters', number: '07', category: '玩法与关卡', title: '给一段关系，写上地址。', en: 'THE TOWN OF UNSENT LETTERS', intro: '信封没有丢失文字，却忘记了它应该抵达谁。', quote: '书写地址 → 贴上邮票 → 完成投递。', sources: ['信件的意象解析'] },
  { slug: 'bar', number: '08', category: '玩法与关卡', title: '一场长谈，也能成为谜题。', en: 'THE CONVERSATION AS A PUZZLE', intro: '独立保留的关卡探索：如何用对话、记忆与空间组织解谜。', quote: '听见的话，不一定已经被理解。', sources: ['酒吧长谈解谜设计'] },
  { slug: 'narrative', number: '09', category: '开发与生产', title: '世界有事实，玩家有认知。', en: 'MEMORY GRAPH & WORLD STATE', intro: '将网状叙事拆成事实、规则与世界表现，保留可追踪、可调试的边界。', quote: 'Graph 只计算条件；开门、演出和生成由外部系统响应。', sources: ['UE5.8 蝴蝶镇 Vertical Slice', '分支 · UE5.8 蝴蝶镇 Vertical Slice'] },
  { slug: 'production', number: '10', category: '开发与生产', title: '先完成一段，值得被玩完的旅程。', en: 'VERTICAL SLICE / PRODUCTION', intro: '小团队的重点是完整游玩体验、叙事逻辑和统一美术风格。', quote: '可玩的闭环，是最先需要成立的作品。', sources: ['Vertical Slice 生产流程', '游戏设计参考分析'] },
];

export const sourcesFor = (chapter: Chapter) => conversations.filter(item => chapter.sources.includes(item.title));

export const chapterNames: Record<string, string> = {
  world: '世界与旅程', motifs: '意象图谱', art: '美术与参考', abilities: '能力与生态',
  butterfly: '蝴蝶镇与显现', ice: '冰块镇', letters: '信件镇', bar: '酒吧长谈',
  narrative: '叙事与程序框架', production: '生产与验收'
};
