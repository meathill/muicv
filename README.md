Mui简历
===

> 在你熟悉的 AI agent（Claude Code / Codex / Cursor ...）里管理简历。

简历素材以 **Markdown + YAML frontmatter** 存在你自己的项目目录里，由你用 git 管理；针对不同岗位生成的简历版本也同样存本地。桌面端 App（macOS / Windows / Linux）、浏览器扩展与 Agent Skills 共享同一套素材约定；服务端只承担本地不方便做的事：PDF 渲染、JD 抓取、岗位聚合检索、模板库，以及账号 / 订阅 / 计费。

---

安装
---

用 [`skills`](https://www.npmjs.com/package/skills) CLI（Vercel Labs 出品，兼容 Claude Code / Codex / Cursor / OpenCode 等 40+ agent）：

```bash
# 全局装到 ~/.claude/skills/（交互选择具体装哪些 skill 到哪些 agent）
npx skills add meathill/muicv -g

# 只装一部分
npx skills add meathill/muicv -g -s muicv-core -s muicv-generate -a claude-code

# 管理
npx skills list
npx skills update
npx skills remove muicv-core
```

装到项目级（默认位置 `./.claude/skills/`，会入 git、团队共享）——去掉 `-g` 即可。

---

使用
---

任意目录下启动 Claude Code，然后跟 Claude 说任何和简历 / 求职相关的话，比如：

- 「帮我准备简历」
- 「我想管理一下我的工作经历」
- 「加一段在 X 公司做 Y 的经历」

完整的走一遍：见 [docs/walkthrough.md](./docs/walkthrough.md) —— 从零到投递一份针对性简历的 7 步演示。

首次在某项目内触发时，`muicv-core` 会引导在当前工作目录初始化素材库结构：

```
<workspace>/
├── profile.md          # 姓名、联系方式、自我介绍
├── experience/         # 工作经历（每段一个 md 文件）
├── projects/           # 项目（每个一个 md 文件）
├── targets/            # 目标岗位 / JD
├── versions/           # 针对某个 target 生成的简历版本（.md / .resume.json / .pdf）
├── education.md
├── skills.md
└── achievements.md
```

这些文件就是你的"数据"——Skill 不会在别处缓存，也不会替你 commit。要不要入 git 由你决定。

---

Skills
---

| Skill | 状态 | 做什么 |
|---|---|---|
| [`muicv-core`](./skills/muicv-core/SKILL.md) | ✅ 已实现 | 初始化、添加 / 更新 / 整理本地简历素材库 |
| [`muicv-generate`](./skills/muicv-generate/SKILL.md) | ✅ 已实现 | 针对目标 JD 从素材库生成定制简历版本到 `versions/` |
| [`muicv-critique`](./skills/muicv-critique/SKILL.md) | ✅ 已实现 | STAR / 量化 / 关键词对齐 / 长度 等维度结构化评审 |
| [`muicv-render`](./skills/muicv-render/SKILL.md) | ✅ 已实现 | 调 API 渲染 PDF 或创建在线预览（Cloudflare Browser Rendering + Next.js 模板） |
| [`muicv-jobs`](./skills/muicv-jobs/SKILL.md) | ✅ 已实现 | `search` 搜岗位库、`fetch` 抓 JD、`match` 匹配度分析、`apply` 生成 cover letter |
| [`muicv-job-match`](./skills/muicv-job-match/SKILL.md) | ✅ 已实现 | 拿素材库自动扫描岗位库，输出按匹配度排序的岗位榜单 |
| [`muicv-interview`](./skills/muicv-interview/SKILL.md) | ✅ 已实现 | 按 JD × 简历 × 轮次 × 级别动态出题的模拟面试（支持语音与文字双轨） |
| [`muicv-debrief`](./skills/muicv-debrief/SKILL.md) | ✅ 已实现 | 真实面试后口述回顾与逐题复盘，落盘到 `debriefs/` |
| [`muicv-audio-review`](./skills/muicv-audio-review/SKILL.md) | ✅ 已实现 | 已有录音转写与沟通/面试表现复盘，落盘到 `audio-reviews/`（桌面端专用） |
| [`muicv-coaching`](./skills/muicv-coaching/SKILL.md) | ✅ 已实现 | 职业方向、跳槽时机、Offer 对比与薪资谈判辅导 |
| [`muicv-sync`](./skills/muicv-sync/SKILL.md) | ✅ 已实现 | 本地素材库与 MuiCV 云端双向快照同步（默认支持 zip 加密） |
| [`muicv-git`](./skills/muicv-git/SKILL.md) | ✅ 已实现 | 用用户自有 GitHub / GitLab 仓库管理与多端同步素材库 |

---

仓库结构
---

```
muicv/
├── skills/                # Agent skill 源（可通过 `npx skills add` 分发，桌面端内置加载）
├── docs/                  # 规范、walkthrough 与巡检基线文档
├── packages/
│   ├── website/           # Web 主站（9 语言营销页、岗位频道、简历预览/模板渲染、用户后台），Next.js 16 on OpenNext
│   ├── api/               # Cloudflare Worker（PDF 渲染、JD 抓取、岗位混合检索与定时采集、LLM/语音代理、云同步）
│   ├── app/               # Electron 桌面端（React + OpenAI Agents SDK + 本地 Whisper 引擎插件）
│   ├── extension/         # Chrome / Edge / Firefox 浏览器扩展（一键提交网页招聘信息到岗位库）
│   ├── cms/               # Payload CMS 内容后台 + 本地 MCP 写作服务（博文 / Skill 目录 / 更新日志 / 采集岗位）
│   ├── shared/            # 跨端共享领域类型、计费常量、岗位检索构件与 CMS 客户端
│   └── ui/                # 基于 Base UI / coss ui 定制的品牌 UI 组件库
└── WIP.md                 # 当前开发计划
```

---

技术栈
---

- **Skills**：Markdown + frontmatter，符合 [Claude Skill 规范](https://code.claude.com/docs/en/skills)
- **Web (`packages/website`)**：Next.js 16 on OpenNext / Cloudflare Workers — landing + dashboard
- **CMS (`packages/cms`)**：Payload CMS on Next.js / OpenNext / Cloudflare D1 + R2，管理求职博文、skill 目录、更新日志
- **API (`packages/api`)**：Cloudflare Worker + Hono；PDF 渲染用 Cloudflare Browser Rendering（puppeteer.goto packages/website 的 SSR 模板路由）；JD 抓取走同一个 binding
- **Electron app (`packages/app`)**：electron + React + OpenAI Agents SDK，
  可下载 .dmg 直接装。LLM 走 muirouter（OpenAI 兼容）；
  调 muicv API 做 PDF 渲染 + JD 抓取
  - 下载：[muicv.com/download](https://muicv.com/download)
  - 发布：tag `v*` 自动触发 `.github/workflows/release.yml`
- **数据**：D1 + R2（按需接入）
- **类型**：TypeScript（pnpm workspace）

---

License
---

UNLICENSED（当前）。
