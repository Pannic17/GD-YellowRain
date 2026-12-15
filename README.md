# Yellow Rain 设计档案

**[访问 Yellow Rain 网站](https://pannic17.github.io/GD-YellowRain/)** · [完整文档库](https://pannic17.github.io/GD-YellowRain/#/documents) · [制作路线图](https://pannic17.github.io/GD-YellowRain/#/roadmap) · [图稿库](https://pannic17.github.io/GD-YellowRain/#/images)

Vite + TypeScript + Vue 3 + Vue Router 的设计文档网站。以完整输出文档为主线，覆盖概设、意象、美术、能力生态、蝴蝶镇、冰块镇、信件镇、酒吧、叙事程序框架和生产流程；保留 14 条设计讨论的完整已取得正文。

## 首页与阅读交互

- 首页用箭头或左右滑动切换风景。点击地名放大查看，再进入蝴蝶镇、能力演示或婚礼原文。专题按类别筛选，返回首页时保留所选类别。
- 点击顶部搜索或按 `Ctrl + K` / `⌘ + K`，可按标题与简介直达专题或文档。按 Enter 检索全部文档正文，按 Esc 关闭。
- 在专题、文档详情与制作路线图上用 `A+` 放大正文。宽屏下可用旁边的专注阅读按钮收起侧栏。
- [网页配图](public/illustrations/)中的三份 WebP 为本次生成的插画，分别用于蝴蝶镇全景、四幅专题封面和酒吧长谈。蝴蝶标识为独立 SVG。它们不属于[原聊天图稿](docs/IMAGE_SOURCES.md)，不计入原件清单与文集，也不表示已实现的游戏画面。

## 阅读与检索

2026-12-15 第三阶段支持将文档、专题目录、命中位置或聊天轮次保存在当前网址。浏览器后退和详情页的返回链接会恢复检索列表。查询与筛选保存在地址的 Hash 部分，复制链接也会带上这些内容。旧的 `?section=` 段落链接仍可使用。

- 用专题查找框检索该专题全部正文。按 Enter 或 Shift + Enter 跳转，也可用上、下按钮。未能载入的文档单独提示并可重试。
- 按 Tab 进入目录。窄屏用 Enter 展开菜单，用 Esc 收起。图片预览支持左右键，Esc 关闭后焦点回到原图卡。长表格获得焦点后可用左右键横向滚动。
- 站内检索和 JSON 导出在浏览器本地完成。文档里的有效原稿下载映射到本站，找不到的附件保留文字提示。
- 构建后可用 `python scripts/verify-document-sources.py` 校验原件、图稿索引、下载与文集。在已提供 Playwright 和 Chrome 的开发环境，另可运行 `node scripts/verify-reading.cjs`。脚本在本机临时启动 Vite 预览，结束后关闭。浏览器测试环境不参与站点构建。
- 第四阶段的[发布验收](scripts/verify-release.cjs)同样需要 Playwright 和 Chrome。在项目根目录构建后运行 `node scripts/verify-release.cjs`，核对桌面与窄屏的阅读路径、原件下载和许可显示。部署完成后运行 `node scripts/verify-release.cjs --live`，在公开站点复查并比对 `revision.txt` 和当前提交。两种模式都只读站点，不触发发布。

## 制作与设计导航

2026-12-15 第二阶段增加以下入口。网站任务进度见 [Website-Roadmap.md](Website-Roadmap.md)，游戏制作状态只取自 [ROADMAP.md](ROADMAP.md)。

| 网站直达 | 用途 |
| --- | --- |
| [生产与验收](https://pannic17.github.io/GD-YellowRain/#/design/production) | 首关候选、阶段目标和制作路线图 |
| [群体与资源原型 · VS-12](https://pannic17.github.io/GD-YellowRain/#/roadmap?task=VS-12) | 按稳定编号定位任务，按阶段查阅验收条件。制作计划独立于设计稿计数 |
| [蝴蝶镇与显现](https://pannic17.github.io/GD-YellowRain/#/design/butterfly) | 玫瑰园到尾声的五段原文、图稿与对照稿 |
| [能力与生态](https://pannic17.github.io/GD-YellowRain/#/design/abilities) | 选择庭院或拱门，演示库存变化。可查六项能力原文，重置后重新试验 |
| [冰块镇](https://pannic17.github.io/GD-YellowRain/#/design/ice) | 冰与环境磁场的职责及修订来源 |

`npm run content` 从根目录生成路线图索引和原文下载。维护任务时保留编号、日期、建议段落与状态标记。运行 `npm run build` 会一并更新。参考文件与设计稿分别处理，网站路线图和来源说明按文件下载，项目规则链接指向源码仓库。网页演示只用示意值。

## 当前收录

2026-12-15 完成[网站第一阶段](Website-Roadmap.md)。11 份输出文档和 14 篇讨论全文共 312,672 个字符，包含不同版本及讨论中的重复引用。进入 [完整文档库](https://pannic17.github.io/GD-YellowRain/#/documents) 查看前四篇项目资料，或在专题中直接阅读。原始文件与版本差异见[内容来源](docs/CONTENT_SOURCES.md)。

| 新增资料 | 在线阅读 |
| --- | --- |
| Vertical Slice 阶段与目标 | [阅读全文](https://pannic17.github.io/GD-YellowRain/#/documents/slice-goals) |
| 项目概设 · 区域修订稿 | [阅读全文](https://pannic17.github.io/GD-YellowRain/#/documents/project-concept) |
| 蝴蝶镇核心交互系统设计文档 · 项目稿 | [阅读全文](https://pannic17.github.io/GD-YellowRain/#/documents/butterfly-core) |
| 蝴蝶镇概念设计 · 图文合稿 | [阅读全文](https://pannic17.github.io/GD-YellowRain/#/documents/butterfly-concept) |

生产构建后运行 `python scripts/verify-document-sources.py`，用 Python 3 标准库核对原件、压缩包内正文和附件、发布副本、索引、文集与下载。该校验不会修改文件。

## 本机运行

需要 Node.js 22.12+。

```powershell
cd D:\VR-DEV\Sites\YellowRain
npm.cmd install
npm.cmd run dev
```

打开终端打印的本机地址（默认 http://127.0.0.1:5173）。

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

使用 Hash Router，静态托管无需设置 history fallback。`base: './'` 支持部署到子目录。`dist/` 为构建结果。

## 版权与使用限制

© 2026 Pannic17。保留所有权利。采用与 AllPower 相同的中英双语专有许可，仅替换项目名。公开可见不代表开源或允许自由复用；未经相关权利人书面授权，不得复制、再发布、翻译、改编受保护的原创内容。法定例外、GitHub 平台权限与第三方权利依 `LICENSE` 处理。

网页底部的“版权与使用限制”可查看全文。构建时生成可下载的 `LICENSE.txt` 和 `THIRD_PARTY_NOTICES.txt`，保留运行依赖的独立许可。

## Git 与 GitHub Pages

仓库：<https://github.com/Pannic17/GD-YellowRain>。

[线上站点](https://pannic17.github.io/GD-YellowRain/) 通过 GitHub Pages 的 `gh-pages` 根目录发布。已按 2026-12-15 的要求在本机 Yellow Rain 仓库安装 [post-commit 钩子](scripts/post-commit)。**每次在这份仓库的 main 分支提交，都会自动推送源码和网站到公开仓库。** 只保存文件、提交其他分支或直接在 GitHub 网页编辑源码都不会运行本机钩子。

1. [发布脚本](scripts/publish_pages.py)从本次提交导出隔离副本，不读取未提交的网页改动。使用 `npm ci` 安装锁定依赖，执行生产构建、文档与图稿校验、许可比对。
2. 脚本为 `dist/` 创建新的静态站点提交，继承现有 `gh-pages` 历史，通过一次 `git push --atomic` 同时更新源码和发布分支。不切换分支，不强推。GitHub 在接收发布分支后异步部署。
3. 检查[内置部署记录](https://github.com/Pannic17/GD-YellowRain/actions)及[线上版本](https://pannic17.github.io/GD-YellowRain/revision.txt)。线上版本应等于 `git rev-parse HEAD`。核验[版权与许可](https://pannic17.github.io/GD-YellowRain/#/license)及下载。首次发布会花时间安装依赖，提交命令须等待构建和推送结束。

**发布失败时**，Git 仍会保留本地提交。先核对钩子输出和 `git ls-remote origin refs/heads/main refs/heads/gh-pages`，解决构建、认证或分支冲突后运行 `python scripts/publish_pages.py` 或 `.\publish-pages.ps1` 重试当前提交。不要仅推送 `main`。自定义 [Actions 工作流](.github/workflows/validate.yml)只提供手动校验，发布不依赖自定义云端作业。

**新克隆**不继承本地钩子。需要 Git for Windows、Node.js 22.12+、npm、Python 3 和该仓库的 GitHub 推送权限。核实 `origin` 为项目 HTTPS 地址，检查 `git rev-parse --git-path hooks` 为 `.git/hooks`，并确认不存在同名钩子，再在仓库根目录运行下面的命令。它会拒绝覆盖现有钩子。

```powershell
[IO.File]::Copy((Resolve-Path -LiteralPath scripts\post-commit).Path, (Join-Path (Get-Location).Path '.git\hooks\post-commit'), $false)
```

如需暂停本机自动发布，在确认该文件仍是本项目钩子后，将 `.git/hooks/post-commit` 改名为 `post-commit.disabled`。恢复时改回原名。其他仓库不受影响。

本项目没有匹配的 AI-GitSync 配置；当前按用户指定的独立远端直接管理，可在需要时另行纳入沙箱同步。

## 内容维护

- `source-documents/`：11 份输出文档、14 篇讨论全文、2 份原始 Word、来源清单及核对记录。新增的三份 Markdown 和原始 ZIP 保存在 `docs/`，构建时校验来源。
- `src/content.ts`：10 个设计专题的元数据及来源关联。
- `public/archive.json`：接口与原聊天页面合并去重的 14 条讨论，59 个轮次、111 条文本消息。
- `scripts/generate-content.mjs`：生成文档发布副本、索引、哈希及完整文集。
- `src/pages/Archive.vue`：全文搜索、主题/角色筛选、排序、展开轮次、JSON 导出。
- `src/pages/Chapter.vue`：按专题直接展开完整文档和讨论。
- `src/pages/Documents.vue`：全文检索、目录、高亮、类型与主题筛选、原稿下载。
- `src/components/WorldArt.vue`：网页原生矢量意象插画，不是游戏实机或原聊天参考图。

## 收录范围与缺项

定位到 Yellow Rain 项目的 14 条设计讨论，读取接口文本后，进一步从已登录浏览器的原聊天页面补录正文与输出文档。先前达到接口上限的叙事系统长回复已补齐，当前没有剩余截断标记；两份 Word 及五份写作输出完整保存。现已补入 8 张原聊天生成图稿，保留原始 PNG 与来源记录；用户上传的参考截图尚未归档。尚未以账户全量导出核对更早历史，故不将现有档案宣称为已验证的全量导出。缺少原始时间的补录轮次单独标注，不推定日期和版本先后。

原文中的商城链接、UE API、文学引句和版本结论保留历史语境，未重新事实核校。输出文档优先阅读，后续用户修订优先于旧稿。网页未读取与本项目无关的聊天正文。

## 内容边界

Bloom 采用软排斥节点设定，Snap 始终保留基础版本，六能力细则以核心系统原稿为准。Grey Veil 是 Grey Wing 的教堂局部显现，婚礼成功完成，庄园承担最终玩法高潮。旧版复杂符号方案保留历史说明，后续采用统一六边形与 Maya 元素。文档中的原型参数和历史框架建议不代表游戏实现状态。

检索和导出均在浏览器本地执行；无服务器、无账户、无分析服务、无外部字体或图片请求。生成图稿由本站静态文件提供，图片预览支持方向键、Esc、原图下载与版本筛选。Markdown 使用 DOMPurify 清理后呈现。


## 完整设计文档

2026-12-07 按用户要求，改为输出文档优先的完整阅读站点。当时收录 7 份输出文档、14 篇讨论全文，约 28.2 万字符；10 个专题页直接展开相关正文。两份原始 Word、全部 30 张表、242 个正文段落和 557 个表格单元格均已核对。支持全文检索、目录、关键词高亮、Markdown / Word 下载和整本文集下载。

内容来源、修订规则和范围说明见 [docs/CONTENT_SOURCES.md](docs/CONTENT_SOURCES.md)。修改 `source-documents` 后运行 `npm run content`；正常构建会自动生成内容。


## 原聊天生成图稿

已收录 8 张原始 PNG，涵盖城镇布局、广场、教堂、车站、庄园、花园、灰蛾婚纱和最新版婚礼符号。图稿库为 `/#/images`；首页、文档、专题与聊天档案均有对应入口。布局和符号仅保留最后一版，不把概念图写成实机。

来源与维护规则见 [docs/IMAGE_SOURCES.md](docs/IMAGE_SOURCES.md)。`npm run images` 校验所有原图的尺寸、长度与 SHA-256；构建自动执行此检查。
