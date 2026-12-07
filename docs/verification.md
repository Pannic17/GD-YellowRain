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
