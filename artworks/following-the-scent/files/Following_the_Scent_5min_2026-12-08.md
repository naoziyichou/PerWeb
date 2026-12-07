# Following the Scent — 5-minute Final Presentation (1 + 3 + 1)

更新：2026-12-07 晚。适用 AIM3193 Week 14，2026-12-08。
官方形式：**1 分钟 setup + 5 分钟讲**；5 分钟内必须分成 **1 分钟 Living Studio + 3 分钟作品 + 1 分钟课程反思**。34 位讲者，名单第 20 位 Yang CHEN (Laurentia)。

- 官网：https://naoziyichou.xin/ （项目页 https://naoziyichou.xin/artworks/following-the-scent/index.html 含七个部分）
- 演示剪辑：`展示视频\demo_cut_v3_audio.mp4`（72 秒，带游戏音乐；静音备份 `demo_cut_v2.mp4`；剪辑说明见 `展示视频\剪辑脚本_demo_cut.md`）
- 旧剪辑（弃用）：`Delivery_2026-12-07\site\media\demo_90s.mp4`（90 秒，开头甩镜头）
- 完整一局：`展示视频\展示视频.mp4`（2 分 38 秒）——只用于 Q&A 或技术兜底，不放进 5 分钟
- 游戏：`Delivery_2026-12-07\Windows\Following_the_Scent.exe`（与 .pck 同目录）

## 时间表（英语约 115 词/分钟）

| 时间 | 段落 | 屏幕停在哪 | 内容 |
| --- | --- | --- | --- |
| 0:00–1:00 | Living Studio | 官网项目页 `#home` | 网站七节 + 你的工作顺序（限制→工具→过程→结果→反思） |
| 1:00–1:30 | 项目概念 | `#project` 标题与规则表 | 一寻找者三躲藏者；核心问题：只给方向会怎样 |
| 1:30–2:45 | 演示 | 播 `demo_cut_v3_audio.mp4`（72 秒） | 边播边讲规则；播完不重复，留 15 秒过渡 |
| 3:00–4:00 | 过程与证据 | `#visual-journey` → `#working-log` | 地图、选边、躲藏者逃跑修复、12/7 庭院 |
| 4:00–5:00 | 课程反思 | `#feedback` → `#about` | 学到什么（信息边界、核对 AI）、12/7 一位玩家的非正式反馈与局限、未来理由 |

## 英文逐字稿（约 534 词，控制在 4 分 30 秒–4 分 50 秒）

[Living Studio · 0:00–1:00]

My Living Studio is naoziyichou.xin. The project page follows the course sections: Home, Project, Visual Journey, Idea Presentation, Working Log, Feedback and About. I keep the same order in everything I make: limits, tools, process, result, reflection. The site records what runs today and what still does not. The automated checks sit next to the screenshots, and the failures are written down, not hidden. Today I will use the same order: one minute on the studio, three minutes on the game, one minute on what I learned.

[Concept · 1:00–1:30]

Following the Scent is a dog hide-and-seek game. There is one seeker and three hiders; you choose either side, and rule-based AI controls the other three dogs. The question is simple: can searching stay interesting when the game gives you a direction and nothing else? No distance, no identity, no trail.

[Video · 1:30–3:00 · play the 72-second cut, speak during it]

The hiders get twelve seconds to prepare. Then the seeker has two and a half minutes to catch all three. As the seeker, Space makes your dog sniff. One of eight directions lights on the compass for two seconds, then ten seconds of cooldown. The clue tells you where to look, not what you will find. As a hider, you cannot sniff; you can cloak with Q for three seconds, and both sides can sprint on limited stamina. Catching needs one point one metres and a clear line of sight. If you are caught while hiding, you watch the seeker while your team keeps playing. The AI seeker uses the same sniff rule, and AI hiders move when they see you or when you get very close. This cut is edited from real build footage; slow motion only stretches real frames.

[Process · 3:00–4:00]

Three changes show how it was made. First, the map: my own playthroughs felt too small, so it grew from thirty-eight by thirty to fifty-six by forty-four metres, with eleven hiding places. Second, the game used to start as the seeker every time; a start screen now lets you choose. Third, a review found that AI hiders stopped checking for danger after reaching a hiding place. I reproduced the failure, moved the check earlier, and added five checks. The courtyard on the seventh of December gives each shed two doorways and a hollow house, so routes and sight lines changed.

[Reflection · 4:00–5:00]

Two things I learned. First, the information boundary is the design material: writing the rules in code made "what the player knows" something I could edit and test, not just describe. Second, every AI claim had to be checked against a build or a log — the escape bug was found by review, not by the AI reporting it. What is still missing is a proper test. Forty-eight automated checks show the code behaves, not that the game is interesting. One player tried the 7 December build remotely, both sides. That was informal — chat only, no consent or recording — but it found two concrete problems: the cloak key was never found, and a caught dog looks like a standing one, so a catch is hard to confirm. So: a short briefing screen, clearer capture feedback, then three or four players in a proper test. For my final-year project, multiplayer and AI memory, compared across versions.

## 中文提示（不朗读）

- **留白**：视频播完后停 2 秒再讲话，不要立刻重复规则。
- **数字只用 48**，不要再说 32 或 29（29 是 11 月 1 日的旧数）。
- **主动说局限**：12/7 只有一位玩家的非正式反馈（聊天，无同意书、观察记录或录屏），正式 3–4 人试玩还没做——这一句必须讲。别把这一次说成“验证了好玩”。**作者自己玩不算数据**。
- **不要念网站**：网站是背景板，手指点到哪一节就讲哪一节。
- **12/7 庭院**只在“过程”段提一句，不要说“已经验证更好玩”。

## 60 秒 setup（上台先做，再开口）

1. 浏览器停在项目页 `#home`，视频 `demo_cut_v3_audio.mp4` 已点开并暂停在第 1 帧，系统音量调到 30%。
2. 资源管理器停在 `Delivery_2026-12-07\Windows\`，exe 与 pck 可见（不启动，除非被要求现场玩）。
3. 关键词卡放在手边：Studio / 概念 / 规则 / 三个改动 / 反思。
4. 投影确认：浏览器 100% 缩放，暗色截图对比度，音量先关（视频是静音剪辑）。

## Q&A 短答

| 问题 | 回答 |
| --- | --- |
| 几名玩家？ | 一名真人 + 三个规则 AI，共四只狗；不是四人联机。 |
| 12/7 的反馈说了什么？ | 一位玩家远程试玩两阵营，觉得整体完整；但没找到隐身键（Q），抓住第一只后看不出是否生效（被抓者原地禁锢）。据此计划加开局说明卡与抓捕提示。 |
| 嗅闻给了什么？ | 八方向之一、2 秒、10 秒冷却；不给距离、身份、拖尾。 |
| 好玩吗？证明了？ | 还没有。48 项自动检查、作者自玩、12/7 一位玩家的非正式反馈，都不构成研究数据；正式试玩仍未开展。 |
| 48 项检查查什么？ | 规则、躲藏选择、逃跑行为、起始位置、选边流程。 |
| 为什么不用大模型当对手？ | Week 7 是独立离线实验，30 次调用同场景选择不稳定；实时对手是 GDScript 规则 AI。 |
| 别的电脑能跑吗？ | Windows 包已导出并在本机独立验证；另一台实体机、投影和输入仍需实测。 |
| 下一步？ | 先加开局说明卡与抓捕提示，再做 3–4 人无提示试玩两阵营；FYP 做联机 + AI 记忆 + 对照。 |

## 讲前最后核对

- [ ] 官网能打开，项目页七个锚点都在。
- [ ] `demo_cut_v3_audio.mp4` 本地能播（不依赖网络），时长 72 秒，有游戏音乐声。
- [ ] exe + pck 同目录，双击能进选边界面。
- [ ] 计时排练两遍，落在 4:30–4:50。
- [ ] 不用 2:38 完整局替换 90 秒剪辑；它是 Q&A 备用。
