# 个人网站 · naoziyichou.xin

陈阳 · 探索记录。纯静态单页站点，无构建步骤、无后端、无第三方脚本，托管在 GitHub Pages。

## 目录

```
index.html                整站内容（中文 / English 双语，手写 HTML）
site/assets/style.css     纸张质感样式（配色取自《Following the Scent》美术方向）
site/assets/site.js       语言切换、旧地址映射、章节高亮
site/assets/img/          页面与项目截图（首屏实机画面、掌中山水）
artworks/following-the-scent/  完整项目页（index_zh.html / index.html）与素材、下载文件
artworks/landscape-in-hand/  可在线体验的《掌中山水》作品（自带 p5.js / MediaPipe 依赖）
CNAME                     自定义域名 naoziyichou.xin
.nojekyll                 关闭 Jekyll 处理
```

## 改内容

全部文案都在 `index.html` 里，按章节排列：

| 章节 | 锚点 | 内容 |
| --- | --- | --- |
| 首页 | `#home` | 一句话定位、当前状态、实机画面配图 |
| 作品 | `#work` | Following the Scent、掌中山水，以及两件暂未公开的作品 |
| 方法 | `#method` | 限制 → 工具 → 过程 → 结果 → 反思；AI 与我的分工 |
| 关于 | `#about` | 个人简介、关键词、事实卡 |
| 联系 | `#contact` | 邮箱、GitHub、站点 |

**双语怎么改**：每一段都是 `<span class="zh">…</span><span class="en" lang="en">…</span>` 配对，改中文只动 `.zh`，改英文只动 `.en`，两边都要保留。

**临时撤下作品**：把对应的 `<article class="project">` 整块注释掉，再在「另外两件」区域补一张 `.unpub-card`——目前《风轮之旅》《刺桐旧梦》就是这样处理的（课程提交期内不公开）。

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

- 所有作品都写成「可演示原型」，不写「最终成品」。
- 概念板、参考截图与实机画面分开标注。
- 没有试玩数据的地方不写结论；课程提交期内两件作品保持未公开。
