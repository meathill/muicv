# TESTING

## 环境要求

- Node.js >= 24
- pnpm（见根目录 `package.json` 的 `packageManager`）
- Cloudflare 账号（Workers Paid Plan + Browser Rendering 已启用，跑 `packages/api` dev / e2e 需要）

## 安装依赖

在仓库根目录执行：

```bash
pnpm install
```

## 运行测试

测试统一使用 Node 内置 test runner（`node --test`，TS 直接跑），六个包各自维护自己的 `test/*.test.ts`。全仓一并执行：

```bash
pnpm -r test
```

各包覆盖范围：

| 包 | 覆盖范围 |
|---|---|
| `packages/shared` | 计费与模型别名（pricing）、API Key 格式与 SHA-256、金额格式化、云同步校验、HSM / muirouter OAuth、CMS 客户端、JD 规范化、岗位地域解析与 RRF/FTS 检索构件、16 套简历样例与双语模板 schema |
| `packages/api` | Hono `app.request()` 路由契约、CORS 白名单、API Key 鉴权、钱包原子扣账、LLM 用量提取、STT/TTS、证件照与媒体上传、在线预览、社区 JD、岗位混合检索、定时采集（ATS + 垂直岗位板）、扩展异步提交队列 |
| `packages/app` | 纯逻辑 helper（上下文滑动窗口、多模态与音频消息组装、reasoning_content 拦截、交互提问 `ask_question`、流式事件与附件解析、文件安全编辑、右栏分栏与多标签预览状态、岗位搜索状态与自动匹配指令、Whisper 安装错误格式化）；**不**测 React 组件和 Electron IPC |
| `packages/cms` | Payload collections 字段/权限校验、Drizzle 日期字段容错、MCP 四类内容输入校验与转换、Payload REST client、`PAYLOAD_SECRET` 运行时解析、多站点文章导入工具 |
| `packages/extension` | `/connect` 授权回跳解析、网页 JD 抽取与 HTML→Markdown、排队持久化轮询、提交历史链接与多语言视图渲染；**不**测真实招聘站网络请求 |
| `packages/website` | 纯逻辑 helper（营销页/博客 metadata 与 9 语言 hreflang 对称性、文章译文 alternates 过滤、永久重定向契约、ISR 缓存分层与岗位 D1 直读容错、模板排版计划与 A4 缩放、Clarity 事件分类、`/connect` 回跳白名单、API Key 工具、币种/地域判定、简历 Markdown 解析、muirouter MCP 余额解析）；**不**测 React 组件 |

只跑某个包：

```bash
pnpm --filter @muicv/shared test
pnpm --filter @muicv/api test
pnpm --filter @muicv/app test
pnpm --filter @muicv/cms test
pnpm --filter @muicv/extension test
pnpm --filter @muicv/website test
```

代码规范检查与类型检查：

```bash
pnpm run lint
pnpm run typecheck
# 或按包单独跑类型检查：
pnpm --filter @muicv/api typecheck
pnpm --filter @muicv/app typecheck
pnpm --filter @muicv/extension typecheck
```

## 测试方针

覆盖核心工具 / API 路由 / 纯 helper；**有意不测** React 组件、Electron IPC、wrangler /
miniflare 集成——投入比回报大，留给手测和 dogfood。决策依据见
[DEV_NOTE.md > 测试](./DEV_NOTE.md#测试)。

## 启动开发服务器

Web 主体（landing + 未来 dashboard）：

```bash
# 纯 Next.js dev（最快）
pnpm dev

# OpenNext / Wrangler 本地预览（贴近生产 Worker 环境）
pnpm dev:cf
```

API（PDF 渲染 + JD 抓取 + waitlist）：

```bash
# Browser Rendering 跑在 Cloudflare 浏览器集群，本地 workerd 没有它，必须 --remote
pnpm --filter @muicv/api dev
```

详见 [DEPLOYMENT.md](./DEPLOYMENT.md#packagesapipdf-渲染-api) 的本地开发节。

## 本地构建验证（禁止本地手动 deploy）

生产部署统一由 `git push` 触发远端 CI/CD 自动构建部署（严禁在本地运行 `deploy` 命令）。本地只做构建与 bundle 干跑校验：

```bash
# website / cms：Next.js 生产构建校验
pnpm --filter @muicv/website build
pnpm --filter @muicv/cms build

# api：wrangler dry-run 检查 Worker bundle（不部署）
pnpm --filter @muicv/api build

# app / extension：桌面端与浏览器扩展构建校验
pnpm --filter @muicv/app build
pnpm --filter @muicv/extension build
```

## 说明

- 端到端测试待补齐
- `packages/api` 本地 dev 必须 `wrangler dev --remote`（Browser Rendering 不支持纯本地）
- `puppeteer.goto` 必须能访问公网 URL，本地 localhost 够不到；dev 期间走的是已部署到 muicv.com 的 prod packages/website（改 website 必须先 deploy 才能在 puppeteer 里看到效果）
