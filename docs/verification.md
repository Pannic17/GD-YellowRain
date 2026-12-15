# Verification — 2026-12-07

- Final directory: `D:\VR-DEV\Sites\YellowRain`.
- `npm run build`: strict `vue-tsc --noEmit` and Vite production build passed in the final directory.
- The home page, archive, conversation detail, abilities and ice-town routes were opened in the browser.
- Full-text search for `磁场` returned the ice-town conversation. Opening it preserved the query and showed matching turns.
- A conversation turn expanded into the original user message and sanitized assistant Markdown.
- Resource demo: Snap, Manifest, Thread, Echo produced the expected final population of 5 from the initial 32 with the displayed illustrative parameters.
- A 390 × 844 viewport showed the responsive layout. The mobile menu opened, navigated to the ice-town route and closed. No horizontal overflow was observed.
- Browser console inspection returned no error or warning entries during the checked interactions.
- The collapsed mobile navigation is hidden from focus/accessibility navigation.
- Raw archive: 14 conversations, 52 readable turns, 97 text messages. One reply reaches the 20,000-character limit. Unavailable earlier turns and images are explicitly disclosed in the website and README.
- The local development server listens on `127.0.0.1:5173`.

## Git and GitHub Pages publication

- Repository: `https://github.com/Pannic17/GD-YellowRain`.
- Source commit: `858c4ba` on `main`; publishing commit: `90385a0` on `gh-pages`.
- The project license matches AllPower's bilingual proprietary license with only `ALL POWER` replaced by `YELLOW RAIN`.
- The production build includes the full project license and runtime third-party license notices.
- Pages uses the `gh-pages` branch root and serves `https://pannic17.github.io/GD-YellowRain/`.
- The live homepage returned HTTP 200. The license route rendered the complete notice; the archive loaded all 14 available conversations, and searching for `Bloom` returned five matching discussions.
- The browser console returned no errors or warnings in the checked live interactions.


## 2026-12-07 完整文档扩充验证

- 输出文档 7 份，相关讨论全文 14 篇；共 59 轮、111 条消息，约 28.2 万字符。
- 两份 Word 逐段逐单元格核对：242 个非空正文段落、557 个非空表格单元格、30 张表均完整保留；原始下载文件字节一致。见 `source-documents/provenance.json`。
- 全部 21 篇正文与发布副本一致；完整文集包含全部正文；所有归档消息存在于对应讨论全文中。曾受接口限制的长回复已补齐，当前截断标记为零。
- 浏览器实测核心系统文档 33 个标题、20 张表，文末第 23 章完整。总稿 36 个标题、10 张表及结语完整。
- 全文检索 `Command Override`，筛选“输出文档”，正确返回核心交互系统；单篇 `Thread` 高亮 55 处；目录可定位正文。
- 390 × 844 移动端检查总稿长文；正常换行、菜单收起、表格局部滚动。测试后已恢复默认视口。
- 蝴蝶镇专题直接展开 10 篇相关正文、39 张表，DOM 文本超过 10 万字符，无加载错误。
- 严格 TypeScript 检查和生产构建通过。后续文档链接解析修正后再次执行最终构建。

本次验证替代前文中“只有 52 轮”和“附件正文未返回”的旧收录状态；历史测试记录保留。

## 2026-12-07 生成图稿补充验证

- 从原聊天图片查看器实际下载 11 张原始 PNG，保留 1448 × 1086 尺寸；文件总量 30,490,029 字节。构建逐文件验证 PNG 签名、宽高、长度及 SHA-256，确认无重复文件。
- 图稿库显示 11 张，筛选“后续修订”得到两张：河流两岸布局与六边形符号。旧城镇布局、纹章初版、现代图形中间版均标记为历史方案。
- 放大符号原图后，右方向键正确切换到下一张；Esc 关闭后，焦点返回原图卡按钮。
- 在 390 × 844 手机视口检查图片预览，图像完整显示，关闭、切换与下载入口可用；测试后恢复默认视口。
- 婚礼视觉文档关联 5 张图，婚礼聊天档案关联 4 张图。图组按需展开，完整正文保留。
- 浏览器日志未发现 error；仅有开发服务器连接调试信息。
- 严格类型检查与 Vite 生产构建通过；完整设计文集追加原图链接和版本说明。

## 2026-12-07 布局与符号仅保留最后一版

- 按用户要求移除初版城市布局、纹章初版和现代图形中间版三张图片；当前图稿库共 8 张，布局和符号分别只保留河流两岸修订图、六边形 Maya 符号图。
- 同步更新文档与聊天关联图组、下载清单、完整文集图稿索引和页面计数；其他建筑及灰蛾婚纱参考继续保留。
- 原图检查通过：8 张 PNG、23,165,963 字节；新增公开图片目录与有效清单一致性检查，防止旧图残留发布。
- 浏览器确认图稿库为 8 张且无三张旧稿入口；严格类型检查、生产构建和差异检查通过。

<a id="web-11-16"></a>

## 2026-12-15 · 网站第一阶段 WEB-11 至 WEB-16

本地 Vite 生产构建和 Chrome 无头浏览器检查通过。此次未部署到 Pages。此前测试快照保留，当前计数以 [content-report.json](../src/content-report.json) 为准。

| 工作项 | 检查内容 | 实测结果 |
| --- | --- | --- |
| WEB-11 | “粘土风格”“单一关卡”检索、专题、下载 | 9 个标题，685 个字符。下载 Markdown 与原件一致，路线图下载与项目根目录原文一致 |
| WEB-12 | 检索 La Mariposa，打开归档概设 | 23 个标题，3,882 个字符。共 18 处删除线，包含花房、钟楼、葡萄园、邮局四个标题。原件及旧稿均可访问 |
| WEB-13 | 检索 Snap保护阈值 和 B_snap，核对目录、正文、Word 表格 | 34 个标题，10,308 个字符。目录可定位第 1–23 节。20 张表共 343 个单元格。按顺序比对 Word，忽略空白和 Markdown 标记，差异仅见第 5 节 Echo 空间残留，已在项目稿说明 |
| WEB-14 | 检索“X轮完成后”，核对 ZIP 与合稿 | 70 个标题，15,497 个字符。8 张表共 148 个单元格。庄园“重复”行保留 3 个空单元格，尾声 2 处删除线。两张内嵌图均解码成功，原始 ZIP 共 5,312,927 字节，下载校验一致 |
| WEB-15 | 文档库及专题全文 | 11 份输出文档、14 篇讨论全文，共 312,672 个字符。生产、美术、能力、蝴蝶镇专题分别展开 10、10、7、14 篇全文。四篇均可回看对照稿，本地稿不生成虚假的原聊天链接 |
| WEB-16 | 原件、发布副本、文集与浏览器 | 25 篇全文及全部原稿下载核对通过。图文合稿在文集中仅替换两个附件链接。历史消息仍为 59 轮、111 条。有效图稿 8 张 |

- `npm run build` 通过，包含内容生成、图稿哈希校验、许可生成、严格类型检查及生产构建。
- `python scripts/verify-document-sources.py` 通过。核对 `docs/` 原件、ZIP 内部清单和附件哈希、源正文、索引、`public/` 与 `dist/` 副本、完整文集、两份 Word 及路线图下载。
- 1366 × 880 下从列表检索进入正文，核对关键词高亮、目录、表格与下载哈希。切换到 390 × 844 核对四页均无整页横向溢出，点击对照稿进入旧版。浏览器未报告页面异常或 HTTP 错误响应。
- 核验只覆盖本次归档与展示。未核验账户全量导出、线上部署或游戏实机。

<a id="web-21-25"></a>

## 2026-12-15 · 网站第二阶段 WEB-21 至 WEB-25

使用本地 Vite 生产预览和无头 Chrome。检查范围为网页的阅读与交互，未验证实机玩法或远端部署。

| 工作项 | 本地验证 |
| --- | --- |
| WEB-21 | 从首页广场参考图旁的入口进入生产专题和完整文档库。统计读取内容报告与专题列表，保留字符统计包含重复引用的说明 |
| WEB-22 | 按根目录原文生成 7 个章节和 24 个唯一任务编号。下拉逐项定位，覆盖列表和表格。原文当前没有完成标记，实机完成数显示为 0。网站清单不参与游戏计数 |
| WEB-23 | 验证五段故事的正文和对照稿，跨版本返回后恢复原滚动位置。玫瑰园保留候选标记，图稿标明参考用途 |
| WEB-24 | 庭院从 8 只经两次 Snap 降到 5、3，治疗与保护状态独立。拱门从 1 只经 Echo 降至 0，Manifest 转向庭院并抽空。空库存仍能 Snap，Thread 恢复两端。另测建点前密度阻挡、Alpha、Bloom、重置 |
| WEB-25 | 具体段落链接覆盖婚礼结局、Grey Veil、庄园终战、六边形符号修订、原型参数以及冰与环境磁场。修订提示位于原文之外 |

- 桌面视口 1366 × 880，窄屏 390 × 844。核对首页、生产、路线图、蝴蝶镇、能力、婚礼视觉稿。生产任务表在窄屏按行展开。
- 生产构建执行严格类型检查、8 张原始图稿校验及许可生成。完整性脚本核对 25 篇正文、原始下载和文集。第二阶段未改动历史消息和设计原稿。

<a id="web-31-34"></a>

## 2026-12-15 · 网站第三阶段 WEB-31 至 WEB-34

使用本地生产预览与 Chrome，桌面 1366 × 880，窄屏 390 × 844，启用减少动态效果。以下只记录本地测试。未提交、部署或复查远端服务。

| 工作项 | 用例与结果 |
| --- | --- |
| WEB-31 | 文档按“蝴蝶”、输出文档、蝴蝶镇过滤，档案按“蝴蝶”、玩法与关卡、最近更新过滤。从详情返回，两处列表均恢复原查询、筛选和滚动位置。另检查英文大小写、空结果、无效文档、旧版概设地址和旧式章节链接 |
| WEB-31 | 核心稿末节、蝴蝶镇最后一篇讨论、专题内匹配和指定聊天轮次均可刷新直达。专题完整展开 14 篇，Grey Wing 命中 8 篇共 79 处。聊天 JSON 导出保留 14 条讨论 |
| WEB-32 | [图稿核对](IMAGE_SOURCES.md)通过。8 张原始 PNG 在浏览器全部解码，下载哈希与来源一致。筛选后续修订得到 2 张，再搜 Maya 得到 1 张。原图、源清单、下载清单、文集和合稿附件均已复核 |
| WEB-33 | 键盘打开和关闭菜单，进入图集、切换图片并按 Esc 返回触发按钮。目录用 Enter 定位。窄屏核心稿能力表的 576 像素内容在 346 像素宽度内局部滚动。文档、专题、路线图、图集及档案页面无整页横向溢出 |
| WEB-34 | 保留概设 18 处删除线和合稿两张含中文路径的插图。修复旧讨论中指向本地 Word 的原始下载链接。模拟无效相对路径、非法转义与不安全标记，保留可读文字并移除不可用链接和不安全内容 |
| WEB-34 | 在测试浏览器临时阻断正文、检索中的单篇、聊天档案、图卡、内嵌插图、入口和路由脚本。逐项恢复后验证重试或重新载入。局部失败时仍有已检索到的结果，原文件未改动 |

执行 `npm run build` 后运行 `python scripts/verify-document-sources.py`，25 篇正文及原件、文集核对通过。可在提供 Playwright 模块与 Chrome 的环境运行 `node scripts/verify-reading.cjs` 复查核心阅读路径。该脚本覆盖列表返回、目录、专题匹配、轮次、键盘图集、窄屏和常见失败重试。静态入口中断、无效标记、下载内容等另行检查。

<a id="web-41-43"></a>

## 2026-12-15 · 自动发布与许可

- WEB-41 通过。生产构建和原件校验覆盖 25 篇正文、8 张原始图稿、完整文集、原始下载和许可。对照本机 AllPower 根目录许可，替换项目名后全文一致。
- WEB-42 通过。本地 Chrome 以 1366 × 880 访问生产预览，依次从首页进入生产专题、路线图和阶段目标，检索 `Command Override` 后核对高亮及原始 Word 的下载字节，再从图稿预览返回关联正文。版权页正文与项目许可一致，许可和第三方声明均可下载。
- WEB-43 首次自定义云端构建因账户账单限制未能启动，随后恢复 `gh-pages` 根目录发布并保留 HTTPS。源码 [628f968](https://github.com/Pannic17/GD-YellowRain/commit/628f9684295be18d282e4f378351fc4058db5acd) 对应发布提交 [b60518c](https://github.com/Pannic17/GD-YellowRain/commit/b60518c7a097196502e20776ba66c39618508711)，[原生 Pages 部署](https://github.com/Pannic17/GD-YellowRain/actions/runs/49460578922)成功。线上 `revision.txt` 与源码 SHA 一致。
- 在公开子路径重复 WEB-42 的 Chrome 检查，原始 Word 下载、图片、正文、版权页、4,246 字节许可和 17,031 字节第三方许可均通过。以上是该次发布的快照。
- 后续采用仓库专用 `post-commit` 钩子。每次发布按 `revision.txt` 对照本机提交和 GitHub 原生部署记录，避免验收文档自行触发无限次发布。

## 2026-12-15 · 第四阶段复验与第三方许可编码

在 Chrome 无头模式下启用减少动态效果，分别检查 1366 × 880 和 390 × 844 两个视口。窄屏为浏览器模拟，未覆盖实体手机或其他浏览器。

- WEB-41 重新构建并校验 25 篇文档、8 张 PNG、文集与原件。项目许可与根目录 `LICENSE` 逐字节一致。
- WEB-42 从首页进入制作专题、路线图和阶段目标，下载 Markdown 原件。检索 `Command Override`，打开高亮位置并下载原始 Word。图稿放大后用 Esc 关闭，焦点回到原图卡，再进入关联正文。两种视口均通过，页面无整页横向溢出。
- WEB-42 本地预览未声明纯文本字符集，中文环境的 Chrome 把第三方许可按 GBK 解码，导致 © 显示为“漏”。原线上版本 `ed51277` 返回 UTF-8，未复现乱码。修复后，第三方声明带有 3 字节 UTF-8 标记，合计 17,034 字节。两种视口均已核对版权页、项目许可下载、第三方许可的浏览器显示与响应字节。许可条款未改动。
- WEB-43 可通过[发布验收脚本](../scripts/verify-release.cjs)复查部署。构建后执行 `node scripts/verify-release.cjs` 检查临时预览，Pages 部署完成后执行 `node scripts/verify-release.cjs --live` 验证公开子路径和线上版本。仍须单独核对远端分支与原生部署结果。
