# Yellow Rain 设计档案

Vite + TypeScript + Vue 3 + Vue Router 的本地网页项目。10 篇主题手记，覆盖概设、意象、美术、能力生态、蝴蝶镇、冰块镇、信件镇、酒吧、叙事程序框架和生产流程；附 14 条设计讨论的可读取文本。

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

`main` 保存源代码，`gh-pages` 保存静态构建产物，Pages 发布来源设为 `gh-pages` 根目录。已上线网址：<https://pannic17.github.io/GD-YellowRain/>。2026-12-07 已验证首页、版权页、聊天档案和线上搜索。

在项目目录执行：

```powershell
.\publish-pages.ps1
```

脚本先构建，再通过独立临时检出更新 `gh-pages`。首次运行可以创建该分支；后续使用普通提交推送，不强推、不切换源码工作区。源码变更另行提交到 `main`。GitHub Pages 是否上线需查看部署状态和实际网址，脚本推送成功本身不代表部署成功。手动校验工作流保存在 `.github/workflows/validate.yml`。

本项目没有匹配的 AI-GitSync 配置；当前按用户指定的独立远端直接管理，可在需要时另行纳入沙箱同步。

## 内容维护

- `src/content.ts`：10 篇主题手记、设计状态及来源关联。
- `public/archive.json`：2026-12-07 通过聊天接口读取的 14 条讨论，52 个轮次、97 条文本消息。
- `src/pages/Archive.vue`：全文搜索、主题/角色筛选、排序、展开轮次、JSON 导出。
- `src/pages/Chapter.vue`：主题阅读及能力资源概念演示。
- `src/components/WorldArt.vue`：网页原生矢量意象插画，不是游戏实机或原聊天参考图。

## 收录范围与缺项

此次检查了活动及归档聊天列表，定位到 Yellow Rain 项目的 14 条设计讨论。接口对多个会话只返回最近若干轮次，且没有提供更早轮次的游标。因此 `archive.json` 是**可读取文本档案，不是完整聊天导出**。一条网状叙事的长回复在 20,000 字符处截断；图片、生成参考图和文件附件正文未返回。每条记录均有原 ChatGPT 链接，网页显式提示范围。相关聊天必须由有权限的账户打开。后续获得完整导出时，应补入同一数据结构并更新收录说明及计数。

原文中的商城链接、UE API、文学引句和版本结论保留历史语境，未重新事实核校。主题手记区分用户明确需求、助手提案、历史版本和待定事项。网页未读取与本项目无关的聊天正文。

## 内容边界

Bloom 采用较新的软排斥节点设定，不是绝对安全区。Alpha、Snap、Thread、Echo、Manifest 与原概设 Metaphor 能力分别说明。早期与后期 Snap 的零资源口径、Grey Wing 与 Grey Veil 的关系保持待定。资源演示为网页示意参数，不代表已定案数值或实现状态。

检索和导出均在浏览器本地执行；无服务器、无账户、无分析服务、无外部字体或图片请求。Markdown 使用 DOMPurify 清理后呈现。
