import archiveIndex from './archive-index.json';

export interface Message { id: string; role: string; text: string; truncated?: boolean }
export interface Turn { id: string; date: number; messages: Message[] }
export interface Conversation { id: string; title: string; url: string; createdAt: number; updatedAt: number; coverage: string; turns: Turn[] }
export const conversations = archiveIndex;
export const turnCount = conversations.reduce((sum, item) => sum + item.turnCount, 0);
export const messageCount = conversations.reduce((sum, item) => sum + item.messageCount, 0);
export const dateLabel = (timestamp: number) => new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(timestamp * 1000);
export interface Section { title: string; text: string; label?: string }
export interface Chapter { slug: string; number: string; category: string; title: string; en: string; intro: string; quote: string; sources: string[]; sections: Section[]; pending: string[] }
export const chapters: Chapter[] = [
  { slug: 'world', number: '01', category: '概念与世界', title: '把未竟之事，变成世界。', en: 'THE WORLD & ITS MEMORY', intro: '一段从冰块出发、向黄旗远航的原创魔幻现实主义旅程。玩家是旅人、见证者与修复者。', quote: 'Everything is Memory. Everything is a Metaphor.', sources: ['项目概设', 'Brainstorm'], sections: [
    { title: '文学语言成为游戏规则', text: '吸收马尔克斯作品中的意象和情感结构，构建原创世界，不直接改编既有人物与情节。Ghostwire: Tokyo 的参考价值在文化意象和环境表达；用户已明确，偏爱的并非其战斗玩法。' },
    { title: '旅途的结构', text: '世界由相对独立的镇子和一座大城市组成。旅行 → 抵达 → 理解异常 → 完成仪式 → 恢复记忆 → 带回意象 → 丰富世界 → 再次出发。收获应让雨、风、植物、音乐、通信和故事重新进入生活。' },
    { title: '开场与结尾', text: '开场是第一次参观冰块：童年、好奇和世界的奇迹。结尾是登上升起黄旗的船，驶出港口：爱情、自由、主动选择与继续航行。两端建立情感回响。', label: '已明确' },
    { title: '命名曾经走过的路', text: 'Brainstorm 中讨论过 Yellow Rain、黄色回忆录、Ice & Yellow 等标题。网站沿用当前项目名 Yellow Rain；其他候选保留在历史中，不据此推断正式命名已通过商业或法律检索。', label: '历史方案' },
  ], pending: ['完整世界的游玩顺序、城市规模与各镇篇幅仍需后续设计。'] },
  { slug: 'motifs', number: '02', category: '概念与世界', title: '万物都有第二层含义。', en: 'A LANGUAGE OF THINGS', intro: '意象必须进入叙事、空间与玩家行为。它们是世界的语法。', quote: '修复一座镇子，也是在找回一种理解世界的方式。', sources: ['项目概设', '信件的意象解析'], sections: [
    { title: '冰镇 · 冰 · 好奇', text: '冰承载第一次发现世界的奇迹；较新的冰块镇讨论将其玩法收束为暂缓、保存与争取时间。磁场负责空间吸引和排斥。' },
    { title: '雨镇 · 暴雨 · 希望', text: '持续的雨让悲伤、创伤和停滞成为生活本身。恢复希望应体现为世界状态和日常循环的变化。' },
    { title: '黄蝶镇 · 黄色蝴蝶 · 爱情', text: '黄蝶是仍被记住的爱情；灰蛾是遗忘、同化与执念。两者通过生态、战斗和演出建立可见的转化关系。' },
    { title: '邮局镇 · 信件 · 等待', text: '信件是一段跨越时间仍试图抵达的关系。地址、邮票、投递分别承担归属、行动意愿和完成连接。' },
    { title: '风镇 / 婚礼镇 / 梦镇', text: '落叶对应宽恕；重复的一天对应勇气；梦对应想象。这些是概设中的区域方向，不等于已完成详细关卡。' },
    { title: '名字镇 / 香蕉镇 / 河港', text: '家谱对应身份与代际循环；火车对应历史、资本与被掩埋的暴力；黄旗对应远方、爱情与自由。河流贯穿旅程，承载时间。' },
    { title: '文学来源的边界', text: '原对话将冰、雨、黄蝶、信件、火车、家谱与黄旗联系到《百年孤独》《没有人给他写信的上校》《霍乱时期的爱情》等作品；梦镇、循环日与具体玩法含原创延伸。来源说明保留为历史讨论，未经逐版逐章核校，不把助手推断当文学引文。' },
  ], pending: ['精确章节、译本与引句需要专门核校；当前档案保留原始讨论供追溯。'] },
  { slug: 'art', number: '03', category: '概念与世界', title: '阳光下，也会发生奇迹。', en: 'ART DIRECTION / PAN-LATIN', intro: '传统拉美小镇的生活底色，结合现代的视觉表达。奇迹被日常平静地接纳。', quote: '日常低至中饱和；在仪式与魔幻事件中释放色彩。', sources: ['魔幻现实主义美术风格', '魔幻现实主义美术风格 - 颜色', 'Pan-Latin色彩解析', '游戏设计参考分析'], sections: [
    { title: '建筑与历史层次', text: '用户偏好 San Miguel、Aracataca、Antigua Guatemala。灰泥墙、红瓦、木门、骑楼、庭院与热带植被建立生活尺度。早期镇子更传统，火车站只带少量现代主义；Art Deco 与玛雅元素以几何、比例、轴线和装饰语言进入空间。' },
    { title: '城镇布局的明确修正', text: '河流居中，城建自然地呈蝴蝶展开的趋势。Zócalo / Mayor 广场与教堂在城市的一侧，火车站、邮局和庄园在另一侧。广场和教堂必须落在合理的陆地空间，不能建在河面上。', label: '用户纠正' },
    { title: 'Pan-Latin 是提炼方向', text: '以赭石、砖红、瓶绿、旧象牙和暗金组织颜色关系，结合宗教、集市、日光、热带植被和现代化痕迹。它在本项目中是跨地区参考语言，不能把不同地区的文化语境抹平。' },
    { title: '从传统走向现代', text: '蝴蝶图腾应参与屋顶、阶梯、门洞和 Layout 的结构。随着旅程进入更现代的地方，建筑和图形语言也逐渐变化，同时保留意象的识别。' },
    { title: '电影与游戏参考的用法', text: '历史讨论提及《金鸡》《黑色俄耳甫斯》《马卡里奥》等电影，用于观察色彩、宗教空间和日常中的神话。游戏参考需要分别判断叙事、玩法与美术价值；用户明确某些作品只有叙事值得学习，不能整套照搬。截图中的完整游戏清单未通过接口返回。' },
  ], pending: ['原聊天中的生成参考图与截图未返回；本网页的矢量意象为排版插画，不代表原概念图或游戏实机。'] },
  { slug: 'abilities', number: '04', category: '玩法与关卡', title: '改变状态，而非执行轮转。', en: 'ABILITIES & LIVING SYSTEMS', intro: '较新的正交设计讨论，把蝴蝶资源、空间风险与信息选择组织成动态生态。', quote: '观察 → 理解 → 选择干预 → 改变生态 → 承担结果。', sources: ['游戏设计正交设计解析', '项目概设'], sections: [
    { title: 'Alpha / 字母攻击', text: '用户将字母攻击命名为 Alpha。负责低成本的局部干预、击退和基础攻击。不同区域可以让攻击动作承载特定隐喻，例如在信封上书写地址。', label: '后续扩展' },
    { title: 'Snap / 短暂扰动', text: '制造短时间的驱散与操作窗口。附近 Bloom 蝴蝶充足时消耗盈余、缩短冷却；达到保护阈值后停止消耗并回到基础冷却。旧版“蝴蝶飞弹”表述不能替代后来的范围扰动和资源规则。零附近蝴蝶时是否保留何种基础表现，需要统一版本口径。' },
    { title: 'Bloom / 生态节点', text: '持续存在的局部排斥节点，存储蝴蝶并提供条件回血。它不是绝对安全区：普通灰蛾仍能因 Boids 的追踪、惯性或聚合而穿越，精英和 Boss 可通过可识别技能强行突破。蝴蝶低于回血阈值后停止治疗。', label: '较新修正' },
    { title: 'Thread / 关系与生产', text: '不消耗 Bloom 蝴蝶，连接后缓慢增加资源。兼顾线性持续影响、空间关系与生态维护。连接应受 Layout 和有效条件约束，避免退化为永远自动刷满的资源电线。' },
    { title: 'Manifest / 集中投入', text: '一次性消耗有效距离内最近 Bloom 的全部蝴蝶，换取显现、破局或爆发机会。具体伤害、阶段显弱和叙事显现的组合，仍应以原型验证后统一。' },
    { title: 'Echo / 用资源换知识', text: '少量消耗 Bloom 蝴蝶，不受 Snap 的保护阈值限制；超出距离或节点为零时不能从该节点取用。调查机制需要防止资源耗尽造成叙事软锁。' },
    { title: 'Name 与 Reflection', text: '概设中的 Name 唤回身份，Reflection 揭示过去、现在与另一层现实。它们属于更大的 Metaphor 语言，不应因蝴蝶镇的局部能力组合而从世界设定中删除。' },
    { title: '避免固定解法', text: '原讨论明确担心 Alpha → Snap → Bloom → Thread → Manifest 变成固定循环。各 Encounter 应强调不同目标和少量核心规则，允许穿越、保护、驱赶、削弱和观察等不同解决方式。', label: '设计风险' },
  ], pending: ['阈值、容量、冷却、距离与恢复速率都未形成最终数值；演示采用可调整的示意参数。', 'Snap 的早期零蝴蝶限制与后期基础版本需要归并；本网页保留两版来源。'] },
  { slug: 'butterfly', number: '05', category: '玩法与关卡', title: '让被遗忘的爱情，重新流动。', en: 'YELLOW BUTTERFLY TOWN', intro: '首个 Vertical Slice 的主题：爱情被遗忘以后，会变成执念。', quote: '关系仍有功能，却失去了温度。', sources: ['项目概设', '蝴蝶镇最终Boss设计'], sections: [
    { title: '花园初遇', text: '黄蝶引路进入半枯的红玫瑰花园。两朵黄玫瑰旁，一对年轻情侣相会。灰蛾从红玫瑰中起飞，聚成巨大翅膀；黄玫瑰枯萎，黄蝶被同化。最后一只落在指尖，响指成为玩家与蝴蝶建立联系的节点。', label: '保留核心演出' },
    { title: '花房 / 恢复授粉', text: '找到仍存活的黄玫瑰，打开路径，引导并保护黄蝶授粉。完成的标志是循环可以持续孕育新的蝴蝶。' },
    { title: '钟楼 / 恢复风与钟声', text: '打开风窗、引入蝴蝶、恢复钟摆。钟声周期性地驱散灰蛾，并唤回居民的部分记忆。' },
    { title: '葡萄园 / 重走共同路径', text: '保护恋人记忆中的双人影子，让他们一同完成路线。葡萄成熟，气味重新吸引黄蝶。' },
    { title: '邮局 / 关系重新抵达', text: '用 Thread 连接信件、照片、房屋与居民，恢复通信和地址网络。这是蝴蝶镇区域仪式，与独立信件镇的章节设计分别保留。' },
    { title: '庄园 / 重建初遇', text: '在昼夜和过去、现在之间重建窗户、音乐、花朵、座位、光线与人物行动的顺序，让最初的记忆再次成立。' },
    { title: 'Grey Wing / 最终显现', text: '灰蛾聚散成翅膀、旋涡、拥抱、帷幕与阴影，没有固定人形。最终战回应全部区域成果：花房供蝶、钟楼驱蛾、葡萄园引蝶、信件改变路径、庄园显露真实结构。终局是黄蝶覆盖灰翼、灰蛾重新转化，不能用击杀代替完成。' },
    { title: '婚礼视觉 / 后续讨论', text: '题为《蝴蝶镇最终Boss设计》的聊天还包含 Grey Veil 灰蛾婚纱的后续视觉方向：白西装新郎、黑婚纱新娘，随推进逐步恢复个人选择的颜色。六符号为 Names、Bouquet、Seating、Music、Vows、Blessing。用户最新要求统一六边形、融入少量玛雅元素、简洁易认；Seating 只用一把椅子，Blessing 重新设计且不含新人。', label: '后续方向' },
  ], pending: ['Grey Wing 与后续 Grey Veil 婚礼方案的归属和替换关系需要确认，不直接合并为同一已定稿 Boss。', '2 小时以上是目标；三场主要战斗加最终战的具体清单、花园是否计入及区域顺序仍未统一。'] },
  { slug: 'ice', number: '06', category: '玩法与关卡', title: '让世界慢下来，重新拼好它。', en: 'ICE TOWN / TIME TO WONDER', intro: '重解谜、轻战斗。冰是核心，磁场是环境中的空间规则。', quote: '冰争取时间，磁场改变空间。', sources: ['冰块镇设计思路'], sections: [
    { title: '新奇事物的集市', text: '开头有人展示冰块，也有人展示磁力；它们都是日常生活中被观看的奇迹。方形磁铁与冰块可以建立形体呼应，吸引和排斥也回应好奇与拒绝靠近。' },
    { title: '把主动性留给冰', text: '用户明确不希望磁铁喧宾夺主。玩家主要改变场地中的磁场环境，通过冰减缓威胁、争取调整空间的时间，避免大量手持磁铁操作。', label: '用户明确' },
    { title: '被撕碎的街区', text: '异常磁场打散街道和建筑关系。玩家调整磁场，将街区拼回正常状态，同时用冰救下因混乱路径而走错的人。' },
    { title: '第十二声钟响', text: '钟受紊乱磁场影响而乱摆。十二声响起时，居民睡去，构成失败条件。玩家冻住钟以延迟敲响，在这段时间修复磁场；磁场正确且第十二下响起时，关卡通过。', label: '最新机制' },
    { title: '历史候选保留在档案', text: '井、洞穴、星星与直接操控引力都曾被提出，但用户之后选择磁铁并进一步收束为环境磁场。不要把较早助手推荐的冰井镇当成最新定案。' },
  ], pending: ['冻结持续时间、磁场操作方式、钟声累计与重置条件尚需原型验证。'] },
  { slug: 'letters', number: '07', category: '玩法与关卡', title: '给一段关系，写上地址。', en: 'THE TOWN OF UNSENT LETTERS', intro: '信封没有丢失文字，却忘记了它应该抵达谁。', quote: '书写地址 → 贴上邮票 → 完成投递。', sources: ['信件的意象解析'], sections: [
    { title: '从上一座镇子带来的信', text: '玩家接受托付，带着一封信来到邮局。门开着，有工作人员，却无人来寄信。尝试投递时，信封上的名字和地址消失了。' },
    { title: '每天来等待的上校', text: '唯一反复出现的人穿着上校的衣服，每天到来、等待、离开。玩家跟随他回去，开始区域教学。上校是本项目中等待意象的原创转化方向，不能据此直接搬用文学原作的人物剧情。' },
    { title: '攻击成为书写', text: '用户提出：普通攻击在信封上写地址，特殊攻击贴邮票。它们让常规行为拥有区域独特语义，将对象定位、愿意寄出与真正抵达区分开来。', label: '用户方案' },
    { title: '教学应从关系入手', text: '助手方案通过失去地址的信、照片、住处与人物线索，引导玩家理解“地址是关系定位”。具体教学步骤保留在来源对话中，尚未当成实机脚本执行。' },
  ], pending: ['投递目标的判定、攻击如何写入正确地址及教学失败反馈仍需细化。'] },
  { slug: 'bar', number: '08', category: '玩法与关卡', title: '一场长谈，也能成为谜题。', en: 'THE CONVERSATION AS A PUZZLE', intro: '独立保留的关卡探索：如何用对话、记忆与空间组织解谜。', quote: '听见的话，不一定已经被理解。', sources: ['酒吧长谈解谜设计'], sections: [
    { title: '问题的起点', text: '用户提出将“酒吧长谈”设计成偏重解谜的关卡，询问适合的意象与机制。它属于探索性问题，没有后续用户确认记录。', label: '探索提案' },
    { title: '记忆调酒 / 助手提案', text: '酒杯保存时间，Echo 读取过去，Thread 连接人物、酒杯与物品。酒单以 Yesterday、Tomorrow、Almost、Never、Again 表达时间状态；重组记忆、排列人生阶段的酒柜、补齐唱片缺失的告别歌词，让停在 11:59 的酒吧发生变化。', label: '未确认提案' },
    { title: '最后敬酒与调酒师', text: 'The Last Toast 让客人接受不同的过去、同时举杯。调酒师显现对应没有说出口的告别，最终为他调一杯 Tomorrow，让酒吧第一次关门。完整提案还讨论了常规躲避、Reflection 和 Name，不能把“偏解谜”误写成已决定完全没有战斗。', label: '未确认提案' },
  ], pending: ['核心意象、与主线的关系、解谜流程及交付范围尚未获得后续确认。'] },
  { slug: 'narrative', number: '09', category: '开发与生产', title: '世界有事实，玩家有认知。', en: 'MEMORY GRAPH & WORLD STATE', intro: '将网状叙事拆成事实、规则与世界表现，保留可追踪、可调试的边界。', quote: 'Graph 只计算条件；开门、演出和生成由外部系统响应。', sources: ['UE5.8 蝴蝶镇 Vertical Slice', '分支 · UE5.8 蝴蝶镇 Vertical Slice'], sections: [
    { title: '基础程序系统', text: '历史方案讨论角色、常规动作、Metaphor、交互、显现、Ritual、Memory、World State、任务、存档、UI 与调试。C++ 负责框架与稳定接口，蓝图组织关卡和演出，数据资产承载配置；这些是架构建议，不代表代码已实现。' },
    { title: '叙事命题图', text: '用户进一步明确 Graph 不应知道具体行为，只需要条件结果。核心模型为 Entity、Fact、Rule、Graph Runtime，形成 Fact → Rule → Fact 的依赖网络。对象通过稳定 ID 关联，图中不直接保存场景 Actor、Sequence 或 Widget。', label: '用户边界' },
    { title: 'Unknown 不等于 False', text: '历史方案建议内部采用 Unknown / False / True 区分未调查、被证伪与被确认，对外可提供 IsTrue 等查询。该三值方案是助手对用户布尔边界的实现建议，应在原型阶段验证。' },
    { title: '客观世界与玩家认知', text: 'World State 负责当前世界事实，Memory Graph 记录玩家发现和理解的关系。叙事规则监听变化，输出新成立的命题；表现层再改变 NPC、区域、灯光、Data Layer 或演出。' },
    { title: '运行时先于编辑器', text: '先用数据资产与调试工具验证事实求值、依赖更新、锁存结果、存档恢复和循环校验，再判断是否需要自研复杂图编辑器。商城插件只是历史调研方向，本页不声称其当前版本与兼容性。' },
  ], pending: ['这是 UE5.8 的历史架构讨论，尚未核验当前引擎 API、插件兼容性或实际性能。', '其中一条长回复达到接口 20,000 字符上限；后半部分需在原聊天中查看。'] },
  { slug: 'production', number: '10', category: '开发与生产', title: '先完成一段，值得被玩完的旅程。', en: 'VERTICAL SLICE / PRODUCTION', intro: '小团队的重点是完整游玩体验、叙事逻辑和统一美术风格。', quote: '可玩的闭环，是最先需要成立的作品。', sources: ['Vertical Slice 生产流程', '游戏设计参考分析'], sections: [
    { title: '前期 / 方向成立', text: '完成 Slice 必需的区域背景、人物关系、显现成因、净化前后变化、关键演出与玩法设计。不要求先写完所有台词和完整世界史。' },
    { title: '中期 / 灰盒证明', text: '搭建程序框架，验证能力与区域规则，建立关卡 Layout，预生产关键资产并控制风格。优先证明探索、理解、仪式、战斗与恢复循环可以连贯游玩。' },
    { title: '生产 / 资源按重要性投入', text: 'Props 多使用 AI；关键角色需专门设计，其他角色可用 AI 辅助。地图生成结果由美术把控。动画尽量用公共资源，手部按需制作。蝴蝶和灰蛾粒子、后处理是重要表现工作；其他特效和贴图控制投入。' },
    { title: '后期 / 整合与修正', text: '进行联调、统一美术、修复高频明显问题并调整数值。灯光、UI 与 Layout 保证可用，优化以游玩通顺为界，不把完整工业化管线作为 Slice 的前置。' },
    { title: '验收方向', text: '完整走完单一关卡；叙事逻辑成立；核心意象与美术有强识别度；状态变化能被玩家感知；不存在阻断流程或高频明显 Bug。2h+ 是内容目标，不应在未试玩计时前写成实际时长。' },
  ], pending: ['团队具体排期、负责人矩阵、资产清单与阶段验收记录未提供；网页不虚构生产进度。'] },
];

export const sourcesFor = (chapter: Chapter) => conversations.filter(item => chapter.sources.includes(item.title));
