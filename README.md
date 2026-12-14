# 个人网站 · naoziyichou.xin

陈阳 · 探索记录。纯静态单页站点，无构建步骤、无后端、无第三方脚本，托管在 GitHub Pages。

## 目录

```
index.html                整站内容（中文 / English 双语，手写 HTML）
site/assets/style.css     纸张质感样式（配色取自《Following the Scent》美术方向）
site/assets/site.js       语言切换、旧地址映射、章节高亮
site/assets/img/          页面与项目截图（首屏实机画面、四件个人项目、星火燎原官方图）
site/assets/video/        风轮之旅 84 秒展示片
artworks/following-the-scent/  完整项目页（index_zh.html / index.html）与素材、下载文件
artworks/wheel-of-the-wind/   《风轮之旅》完整详情页（index_zh.html 中文 / index.html English；单文件内嵌图片与视频）
artworks/landscape-in-hand/  可在线体验的《掌中山水》作品（自带 p5.js / MediaPipe 依赖）
CNAME                     自定义域名 naoziyichou.xin
.nojekyll                 关闭 Jekyll 处理
```

## 改内容

全部文案都在 `index.html` 里，按章节排列：

| 章节 | 锚点 | 内容 |
| --- | --- | --- |
| 首页 | `#home` | 一句话定位、当前状态、实机画面配图 |
| 作品 | `#work` | 主作品 Following the Scent、风轮之旅、刺桐旧梦、《8号诊所》，实习参与的星火燎原；末尾 `#small-pieces` 是「小东西」货架 |
| 方法 | `#method` | 限制 → 工具 → 过程 → 结果 → 反思；AI 与我的分工 |
| 关于 | `#about` | 个人简介、关键词、事实卡 |
| 联系 | `#contact` | 邮箱、GitHub、站点 |

**双语怎么改**：每一段都是 `<span class="zh">…</span><span class="en" lang="en">…</span>` 配对，改中文只动 `.zh`，改英文只动 `.en`，两边都要保留。

**新增作品**：复制一个 `<article class="project">` 整块，改 `id`、序号、标题、图片与文案；主作品序号 01–04，实习项目是 05。新增后同步首页状态、关于页「作品」数字和本文件的章节表。

**《8号诊所》的图**：三张实机截图来自 Unity 工程 `Captures/`（`rule_board_refined_front.png` 裁掉四周空墙，`PPT_Anomalies/A01_Normal.png` 与 `A01_Anomaly.png` 是固定机位的正常/异常对照），转成 1000×562 的 webp 存在 `site/assets/img/bhd-*.webp`。工程里的 `audit_*.png` 是内部审查图，不往站上放。413 MB 的 Windows 包不挂在站点上，卡片里写明「需要可以单给」。

**《8号诊所》的录像**：源文件是 `final\Clinic No.8 课堂展示\Clinic No.8 课堂展示.mp4`（1920×1080、HEVC、1 分 52 秒的窗口录屏）。上站版 `site/assets/video/clinic-no-8-walkthrough.mp4` 用 ffmpeg 裁掉窗口标题栏和任务栏（`crop=1896:972:12:48`），缩到 1280 宽、H.264 约 900kbps，约 13 MB；`<video>` 用 `preload="metadata"` 加封面图 `bhd-walkthrough-poster.webp`（取自开场主菜单），不点播放基本不占流量。重新转码时注意这台机器上没有 libx264，要用 `h264_nvenc`（剪映自带的那份 ffmpeg 里只有硬件编码器）。

**《刺桐旧梦》的图**：主图与六张缩略图都是 Unity v2 工程 `E:\卧槽泉州\刺桐旧梦v2` 在 Play 模式下的实机截图（1920×1080，原始文件在 `E:\作品集\_shots\citong\`），缩成 1600×900 的 webp 存在 `site/assets/img/citong-*.webp`。重截时用工程里的 `Assets/Editor/SiteShots.cs`（`Unity.exe -projectPath <工程> -executeMethod SiteShots.Run`，环境变量 `SITESHOTS_OUT` 指定输出目录）。旧的九层街景合成图、黄昏光色对照图和四张 AI 概念试稿都已删除，需要时从 git 历史里取。

**小东西**：不够格占一张主卡片的练习放作品区末尾的 `.mini-shelf`（锚点 `#small-pieces`，两列小卡片，一张 120×80 缩略图加两行字）。现在里面只有《掌中山水》；要再加，复制一个 `<li>` 整块即可，两张卡会自动并排。

**《风轮之旅》详情页**：中文 `artworks/wheel-of-the-wind/index_zh.html`（已按英文版校订），英文 `artworks/wheel-of-the-wind/index.html`（Copyedited 版）。两份都是单文件、图片与视频内嵌；改哪一版就改对应文件，不要互相覆盖。

**样式表缓存**：`index.html` 里样式表和 `site.js` 都带版本号（当前 `?v=20261213c`）。改过这两个文件后，把版本号换成新值再提交——GitHub Pages 对每个文件都设十分钟缓存，不改版本号的话，访客在这十分钟里可能拿到「新 HTML + 旧样式」，页面会散架。

## 本地预览

直接双击 `index.html` 即可（`file://` 下也能用）；起静态服务也可以：

```powershell
npx serve .
```

`?lang=en` 可以直接打开英文版并分享链接。

## 部署

- GitHub 仓库 Settings → Pages：Source = `Deploy from a branch`，分支 `main`，目录 `/ (root)`
- Custom domain 填 `naoziyichou.xin`，勾选 `Enforce HTTPS`
- 提交推送后等 1~2 分钟自动更新

## 口径

- 所有个人作品都写成「可演示原型」，不写「最终成品」。
- 概念板、参考截图与实机画面分开标注。
- 《星火燎原》是团队项目，只写实习期间参与的部分（剧情场面调度、任务触发点、道具与镜头设计），整体设计归团队；官方宣传图来自 [Steam 商店页](https://store.steampowered.com/app/3864890/)，仅用于说明参与项目。
- 没有试玩数据的地方不写结论。
