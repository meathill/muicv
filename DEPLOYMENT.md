# DEPLOYMENT

最后更新：2026-12-31

Mui简历的**运行时代码**（service deploy 的部分）只有这几个独立部署单元：

| 单元 | 技术栈 | 用途 | 状态 |
|---|---|---|---|
| [`packages/api`](./packages/api) | Cloudflare Worker + Browser Rendering + D1 + KV + R2 + Vectorize + Queues | PDF 渲染、JD 抓取、岗位混合检索与定时采集、LLM/语音代理、云同步 | ✅ 生产运行中 |
| [`packages/website`](./packages/website) | Next.js 16 + OpenNext + Cloudflare Worker | Web 主站：9 语言营销页 + 岗位频道 + 用户后台 + 在线预览与 PDF 模板 SSR | ✅ 生产运行中 |
| [`packages/cms`](./packages/cms) | Payload CMS + Next.js 16 + OpenNext + D1 + R2 | 内容后台：求职博文、多站点文章、Skill 目录、更新日志、采集岗位 | ✅ 生产运行中 |

Skill 本身（`skills/*/`）**不是**运行时产物——不需要部署，用户通过 `npx skills add meathill/muicv` 直接从公共仓库拉。

`packages/app` 是 electron 桌面端，**不**走 Cloudflare service deploy；它通过
GitHub Releases 分发 .dmg / .zip 给用户下载。详见下文「桌面 app 发布」一节。

---

## 前置准备

- **Cloudflare 账号**（Workers Paid Plan，`$5/月起`；**Browser Rendering 仅付费可用**）
- **Browser Rendering 已开通**：Cloudflare Dashboard → Workers & Pages → Browser Rendering，
  确认账号已启用。免费档每天 10 分钟可能不够生产
- **wrangler CLI**：已在 `devDependencies` 里（`wrangler@4.54+`），走 `pnpm` 调即可
- Cloudflare 账号 ID：已硬编码在各 `wrangler.jsonc` 里（`account_id: fdc63eeea83ae8f5234357308b9a638b`）。换账号时记得同步改
- **域名**：生产用 `muicv.com` 作为产品根域：
  - `muicv.com` / `www.muicv.com` — landing + dashboard + 简历渲染 SSR（`packages/website`）
  - `api.muicv.com` — API（`packages/api`）

  开发阶段不分 staging，直接迭代 prod。改完 deploy 再回归。

---

## packages/api（PDF 渲染 API）

### 架构

```
skill → POST https://<api-host>/<path>
         ↓
       Hono Worker (src/app.ts)
         ├─ POST /render      ↓
         │     1. 写一次性 token 到 MUICV_KV (5min TTL)
         │     2. puppeteer.launch(env.BROWSER)  // Cloudflare Browser Rendering
         │     3. page.goto(${RENDER_BASE_URL}/r/render/${token})
         │           └─ packages/website 的 SSR 路由读 KV → React 模板渲染 HTML
         │     4. await document.fonts.ready
         │     5. page.pdf({ format: 'A4' })
         │     6. 删 KV、关 browser
         │     ↓ 返回 PDF bytes
         │
         ├─ POST /jobs/fetch  ↓
         │     1. puppeteer.goto(jdUrl)
         │     2. addScriptTag 注入 Readability + turndown 源码
         │     3. page.evaluate：Readability.parse → turndown.turndown
         │     ↓ 返回 markdown + meta JSON
         │
         ├─ POST /waitlist    → D1 (waitlist 表)
         ├─ GET  /me          → D1 (user 表)
         └─ ALL  /llm/v1/*    → muirouter 反代
```

历史：曾经是 `Worker → DurableObject(BrowserContainer) → Cloudflare Container (Node + Chromium + Puppeteer)`。2026-04 切到 Browser Rendering，砍掉 Dockerfile + Container + DO，详见 [DEV_NOTE.md](./DEV_NOTE.md#cloudflare-browser-renderingpackagesapi)。

中文字体不再来自 container 系统包，改为 packages/website 的简历模板用 React `<link>` 加载 Google Fonts 的 Noto Sans SC（`puppeteer.goto` 后等 `document.fonts.ready`）。

### 本地开发

**前置**：

- packages/website 已部署到 muicv.com（puppeteer.goto 必须能访问公网 URL；localhost 够不到）
- `MUICV_KV` namespace 已建好，两边 wrangler.jsonc 的 `kv_namespaces[0].id` 完全一致

```bash
pnpm install

# Browser Rendering 跑在 Cloudflare 浏览器集群，本地 workerd 没有它，必须 --remote
pnpm --filter @muicv/api dev   # 等同于 wrangler dev --remote
```

测试：

```bash
curl -X POST http://localhost:8787/render \
  -H "Content-Type: application/json" \
  -d '{"markdown":"# 张三\n\n资深前端工程师 · 北京\n\n## Summary\n\n一段测试简历。"}' \
  --output /tmp/test.pdf
open /tmp/test.pdf

curl -X POST http://localhost:8787/jobs/fetch \
  -H "Content-Type: application/json" \
  -d '{"url":"https://jobs.ashbyhq.com/anthropic"}' | jq .
```

调试 SSR 渲染（不依赖 puppeteer）：手动 `wrangler kv key put resume:test '{"markdown":"# Hi","template":"default"}' --binding MUICV_KV`，然后浏览器打开 `https://muicv.com/r/render/test` 看效果。

### 部署到 Cloudflare

**首次部署前准备**：

```bash
# 1. 建 KV namespace（prod 一个就够）
pnpm --filter @muicv/api exec wrangler kv namespace create MUICV_KV
# 把返回的 id 同时填到：
#   - packages/api/wrangler.jsonc 的 kv_namespaces[0].id
#   - packages/website/wrangler.jsonc 的 kv_namespaces[0].id（必须**完全一致**）

# 2. 建 D1 数据库（如果还没建过）
pnpm --filter @muicv/api exec wrangler d1 create muicv-api
# 把返回的 database_id 填到 packages/api/wrangler.jsonc 的 d1_databases[0].database_id

# 3. 把本地 migration 推到生产 D1
pnpm --filter @muicv/api db:migrate
```

本地 dev 环境同步 schema：

```bash
pnpm --filter @muicv/api db:migrate:local
```

其他常用命令：

| 脚本 | 作用 |
|---|---|
| `db:migrate` | apply 所有未应用的 migration 到生产 D1 |
| `db:migrate:local` | 同上，但作用于本地 wrangler dev 的 D1 |
| `db:migrate:list` | 列出生产 D1 已应用的 migration |
| `db:console -- "SELECT * FROM waitlist"` | 在生产 D1 执行任意 SQL（注意 `--` 后是参数） |
| `db:console:local -- "..."` | 同上，本地 D1 |

**日常发版规范（严禁本地手动 deploy）**：

所有 Cloudflare Worker（`muicv-web`、`muicv-cms`、`muicv-api`）均已接入 Git 自动构建部署——推送到 `master` 后 1~2 分钟自动完成构建上线。**禁止在本地手动运行 `opennextjs-cloudflare deploy` 或 `wrangler deploy`**，以免与远端自动构建并发冲突。

涉及跨端契约或首次初始化时的上线顺序：
1. 若有 D1 迁移（website / api `migrations/*.sql` 或 cms `pnpm --filter @muicv/cms migrate`），先确认迁移兼容并按序应用；
2. 推送 `master` 触发自动构建部署（`api` 的 `/render` 依赖公网 `muicv.com/r/render/[token]` 模板路由）；
3. 线上冒烟验证（需携带合法 `mui_` API key）：

```bash
curl -X POST https://api.muicv.com/render \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MUICV_API_KEY}" \
  -d '{"markdown":"# 张三\n\n上海 · 高级前端\n\n## Summary\n\n一段测试。"}' \
  --output /tmp/test.pdf
```

**绑定域名**：

`packages/api/wrangler.jsonc` 已有 `routes: [{ "pattern": "api.muicv.com/*", "zone_name": "muicv.com" }]`，前提是 Cloudflare DNS 里 `api` 已建 proxied 记录。

`packages/website/wrangler.jsonc` 的生产 routes 仍是注释状态，启用前确认 muicv.com / www.muicv.com 的 DNS。

**速率限制**（MVP 建议）：

在 Cloudflare Dashboard → 该 Worker → WAF / Rate Limiting 配：

- `/render`：每 IP 每分钟 ≤ 3 次
- `/jobs/fetch`：每 IP 每分钟 ≤ 10 次
- `/waitlist`：每 IP 每分钟 ≤ 3 次（防刷）

代码层没做这些，靠 Cloudflare 层更便宜、规则可随时调。

### 环境变量

| 名称 | 类型 | 来源 | 说明 |
|---|---|---|---|
| `RENDER_BASE_URL` | var | wrangler.jsonc | packages/website 的公网 base（`https://muicv.com`） |
| `BETTER_AUTH_SECRET` | secret | `wrangler secret put` | 与 packages/website 同值 |
| `OPENAI_API_KEY` | secret | `wrangler secret put` | 平台 OpenAI key（model 为 `gpt-*` 时使用） |
| `OPENCODE_GO_API_KEY` | secret | `wrangler secret put` | 平台 OpenCode Go key（model 为 `mimo-*` / `deepseek-*` 时使用），上游 `https://opencode.ai/zen/go/v1` |
| `MIMO_API_KEY` | secret | `wrangler secret put` | 已退役（Xiaomi completion 直连下线）。小米侧只剩 TTS（`packages/api/src/lib/tts.ts` 的 `mimo-v2.5-tts`），如 TTS 仍用则保留，否则可删 |

> 平台路径（余额 > 0）只接受 `LLM_PRICING` 表内 model：`mimo-v2.6-flash`（默认） / `deepseek-v4.1-flash` / `gpt-6-luna` / `gpt-6-sol`，
> 表外（如老的 `gpt-4o-mini`）会拿到 400 `unsupported_model`；已下架旧 id（`mimo-v2.5` / `gpt-5.6-*` / `gpt-5.4` / `gpt-5.5`）经 alias 自动映射。详见 `packages/shared/src/pricing.ts`。

### 添加新简历模板

模板是 packages/website 的 React 组件 + shared 的元数据：

1. `packages/shared/src/domain/template-resume.ts`：`TEMPLATE_IDS` 加新 id
2. `packages/shared/src/domain/template-meta.ts`：补 `TEMPLATE_META` 与 `TEMPLATE_STYLE_LABELS`
3. `packages/website/app/(zh)/r/render/[token]/templates/kit/plan.ts`：补 `STYLE_SPECS`
4. 新建组件 + 独立 CSS Module（走 `TemplatePage`，按 `plan.order` 渲染）
5. `templates/registry.ts` 的 `jsonTemplates` 注册（TypeScript 强制穷尽）
6. 如需公开 SEO 页：在 `packages/shared/src/domain/sample-templates/` 加样例
7. 同步 `skills/muicv-render` 矩阵与 `docs/template-directions.md`

---

## packages/website（Web app 本体）

Worker name `muicv-web`。承载：

- `app/(zh)/(marketing)` / `app/(en)/en` / `app/(locales)/[locale]` — 9 语言营销页、博客、模板库与 `/jobs` 岗位频道
- `app/(zh)/(auth)` / `app/(en)/en/(auth)` — Better Auth 邮箱密码与 GitHub OAuth 登录注册
- `app/(zh)/(dashboard)` / `app/(en)/en/(dashboard)` — 用户后台（余额与订阅、API Key、muirouter 关联、在线预览、云同步、岗位提交记录）
- `app/(zh)/preview/[token]` & `app/(zh)/r/render/[token]` — 在线简历预览与 Puppeteer PDF SSR 渲染路由
- `app/api/*` — Better Auth、Stripe webhook/checkout/topup、桌面端与扩展 `/connect` 授权等内部接口

### 现有绑定（声明在 `wrangler.jsonc`）

- D1：`MUICV_DB`，database `muicv`（和 `packages/api` 共用同一个 D1）
- KV：`MUICV_KV`
- R2：`MUICV_RESUME_BLOB` / `MUICV_PHOTOS`（简历快照 + 证件照，共用 `muicv` bucket）；
  OpenNext ISR 持久层绑 `NEXT_INC_CACHE_R2_BUCKET=site-cache`（2026-10 恢复）
- Workers Cache：`wrangler.jsonc` 顶层 `[cache] enabled=true`（2026-10 开，Paid plan）
- Self service binding：`WORKER_SELF_REFERENCE`
- Vars：`BETTER_AUTH_URL`（生产 `https://muicv.com`，本地 `.dev.vars` 改）

### Secrets（必须 put）

```bash
# 生成 32+ 字节 secret
SECRET=$(openssl rand -base64 32)

# 1) website 用它给 Better Auth 签 session + AES-GCM 加密 muirouter key
echo -n "$SECRET" | pnpm --filter @muicv/website exec wrangler secret put BETTER_AUTH_SECRET

# 2) api 用同一个值解密 muirouter key（/llm/* 反向代理时要用）
echo -n "$SECRET" | pnpm --filter @muicv/api exec wrangler secret put BETTER_AUTH_SECRET
```

**两个 worker 的 secret 必须是同一个值**，否则 api 解不开 website 加密的 muirouter key，桌面 app 调 /llm/* 会拿到 `decrypt-failed` 错。

本地 dev 需要在 `packages/website/.dev.vars`（gitignored）加：

```
BETTER_AUTH_SECRET=<同上的随机串>
BETTER_AUTH_URL=http://localhost:3070

# GitHub OAuth（可选，下文）
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

### GitHub OAuth（可选）

注册页和登录页会**自动检测** secret 是否配齐——配齐了显示"用 GitHub 登录"按钮，没配就只显示邮箱密码。

**步骤**：

1. 在 https://github.com/settings/developers → New OAuth App 创建：
   - Application name: `Mui简历`
   - Homepage URL: `https://muicv.com`
   - Authorization callback URL: `https://muicv.com/api/auth/callback/github`
2. 拿到 **Client ID** 和 **Client secret**
3. 把 Client ID 填到 `packages/website/wrangler.jsonc` 的 `vars.GITHUB_CLIENT_ID`（公开，可入 git）
4. Client secret 用 secret 命令存：
   ```bash
   pnpm --filter @muicv/website exec wrangler secret put GITHUB_CLIENT_SECRET
   ```
5. `pnpm --filter @muicv/website deploy`

**本地 dev** 需要单独建一个 GitHub OAuth App（callback URL `http://localhost:3070/api/auth/callback/github`），把 client id / secret 填到 `.dev.vars`。

### 数据库 migration

`packages/website` 的 migrations 是 Better Auth schema（`0002_better_auth.sql`）。
和 `packages/api/migrations/0001_waitlist.sql` 共用同一个 D1（database name `muicv`），
编号已分开：api = 0001，website = 0002 起。

```bash
# 部署前推 schema 到生产 D1
pnpm --filter @muicv/website exec wrangler d1 migrations apply muicv --remote

# 本地 dev D1
pnpm --filter @muicv/website exec wrangler d1 migrations apply muicv --local
```

> **0011_scale_tokens_to_micro.sql**（2026-05）：把 tokenBalance 和 tokenLedger 的数值列
> ×10_000，进入 μtoken 内部单位（1 显示 token = 10_000 μ）。配合新的按 model 分价计费表。
> **代码上线和 migration 必须同次部署**——旧代码看到 ×1e4 的数值会显示错乱、扣费翻倍。
> CI 走 `wrangler d1 migrations apply`，无回滚路径，先 `--local` apply 后核对一行 `SELECT
> userId, balance FROM tokenBalance LIMIT 1` 再发生产。

### 本地开发

```bash
# 纯 Next.js dev（最快，但不走 Worker 环境）
pnpm --filter @muicv/website dev

# OpenNext / Wrangler 本地预览（最贴近生产）
pnpm --filter @muicv/website dev:cf
```

### 部署

`muicv-web` 已绑定 Cloudflare Workers Builds Git 集成，**推送到 `master` 即自动构建并部署**。严禁在本地手动运行 `pnpm --filter @muicv/website deploy`。本地仅运行 `pnpm --filter @muicv/website build` 验证构建。

### Stripe（M4：付费 token 钱包）

我们用一个统一的 token 钱包（`tokenBalance` 表）+ Stripe 月卡订阅 + 一次性补充包付款。
所有 Stripe 通信代码只放 `packages/website`（webhook / checkout / portal）。
api worker 只读 token 余额、写流水，零 stripe 依赖。

#### 一次性建好 Stripe 后台

1. 注册 [Stripe](https://dashboard.stripe.com)（个人或企业，先用 **test mode**）
2. **Products → 创建 product / price**（金额与币种在 Stripe 侧维护，代码只记 price ID）：
   - 订阅（**只卖 USD**——本账户不支持 CNY recurring）：Pro / Max × 月付 / 年付，共 4 个 USD recurring price
   - 一次性补充包：small / medium / large，各建 **USD + CNY 两套 one-time price**（人民币只用于补充包，走微信 / 支付宝 / 卡）
   - token 量不发在 Stripe 上，只发「金额 + 币种 + interval」；token 数在
     `packages/shared/src/pricing.ts` 的 `SUBSCRIPTION_PLANS` / `TOPUP_PACKS` 维护
3. 记下这些 `price_xxx` 内部 ID，填到 **`packages/website/lib/stripe-prices.ts`**
   （`STRIPE_SUBSCRIPTION_PRICES` / `STRIPE_TOPUP_PRICES`）——
   **不放 `wrangler.jsonc` vars**，原因见该文件注释（结构化数据用 TS 表更好维护）
4. **Customer Portal → Settings**：开启 cancel subscription / switch plan / update payment method / view invoices
5. **Developers → API keys**：拿 `sk_test_...`
6. **Developers → Webhooks → Add endpoint** `https://muicv.com/api/stripe/webhook`，选事件：
   - `checkout.session.completed`
   - `customer.subscription.created` / `updated` / `deleted`
   - `invoice.paid` / `invoice.payment_failed`
   - 创建后 **Reveal signing secret** 拿 `whsec_test_...`

> 2026-09 起人民币不能订阅：Stripe 本账户拒绝 Alipay 进 subscription mode，WeChat Pay 全平台
> 不支持 recurring。此外**国内银联信用卡通常也无法完成美元订阅扣款**（跨境美元定期扣款授权
> 失败率高，学员实测反馈）——所以对国内用户的正确引导是买一次性补充包（¥ 通道可用微信 /
> 支付宝 / 国际卡），而不是「切美元订阅」。历史遗留的 4 个 CNY recurring price 与
> 「CN 月包/年包」一次性 SKU 已从代码移除；若 Stripe 侧仍有这些 price，建议归档（代码不再引用）。

#### wrangler 配置（生产）

```bash
# Stripe secret key（test 阶段用 sk_test_，跑稳后切 sk_live_）
echo -n "sk_test_xxxxxxxxxxxxxxxx" | pnpm --filter @muicv/website exec wrangler secret put STRIPE_SECRET_KEY

# Stripe webhook secret（每次切 mode 都要重新拿 + 重发）
echo -n "whsec_test_xxxxxxxxxxxxx" | pnpm --filter @muicv/website exec wrangler secret put STRIPE_WEBHOOK_SECRET
```

把上面记下的 price ID 填到 `packages/website/lib/stripe-prices.ts` 的
`STRIPE_SUBSCRIPTION_PRICES` / `STRIPE_TOPUP_PRICES`（这些是公开标识符，可以入 git；
切 live mode 时换成 live price ID）。**注意不要写进 `wrangler.jsonc`**。

#### 本地 dev

```ini
# packages/website/.dev.vars
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_test_local_...   # 由 stripe CLI listen 给出，见下
```

```bash
# 一个 terminal：跑 wrangler dev
pnpm --filter @muicv/website dev:cf

# 另一个 terminal：转发 Stripe webhook 到本地
stripe login
stripe listen --forward-to http://localhost:8788/api/stripe/webhook
# 输出会有 "Ready! ... whsec_xxx" —— 把这个 whsec 写到 .dev.vars 的 STRIPE_WEBHOOK_SECRET
```

#### 切到 live mode（test 跑稳后）

1. Stripe Dashboard 右上切到 live mode
2. 重建 product / price（test 和 live 数据完全隔离）
3. 改 `packages/website/lib/stripe-prices.ts` 的常量表为 live price IDs
4. live mode 重新 Add webhook endpoint，拿新 `whsec_live_...`
5. `wrangler secret put STRIPE_SECRET_KEY` 替换为 `sk_live_...`
6. `wrangler secret put STRIPE_WEBHOOK_SECRET` 替换为 `whsec_live_...`
7. commit + push 触发自动部署（**不要手动 deploy**，见 DEV_NOTE「部署走 Git 集成」）
8. 用真实银行卡走一遍最小金额验证（建议先创个小额补充包做 smoke test）

**绝不要一上来就用 sk_live**：live mode 不能删 customer，初期数据脏一次就再也清不干净。

#### 端到端手测脚本（test mode）

跑过这套再切 live：

1. 注册新用户 → `/api/me` 返回 `balance: 10000`，dashboard 流水有一条 `signup_bonus`
2. 调用 `/render` 一次 → 余额 9800，流水 +1 (`pdf_render`, -200)
3. SQL `UPDATE tokenBalance SET balance = 100 WHERE userId = ?` → 调用 `/render` → 402 `insufficient_balance`
4. 跳 Pro 月付 checkout，用 4242 4242 4242 4242 测试卡 → webhook `customer.subscription.created` + `invoice.paid`
   → user.balance 多 500K，流水一条 `subscription`，subscription 表 status='active'
5. dashboard 点"管理订阅" → Customer Portal → Cancel subscription → webhook `customer.subscription.updated` → subscription 表 cancelAtPeriodEnd=true
6. 跳 medium 补充包 checkout → 付款 → webhook `checkout.session.completed (mode=payment)` → balance +480K，流水一条 `topup`
7. `stripe trigger invoice.payment_failed` → status 进 past_due（余额不动）
8. 同一个 webhook event 在 dashboard 重发一次 → 第二次返回 200 deduped，流水不重复入条

- 对接 muirouter.com（类 openrouter 的 LLM 代理 + 付费余额）
- Dashboard UI（用量、API Key、订阅状态）
- 未来上 Stripe 做订阅或直接充值 muirouter 额度

---

## packages/cms（Payload 内容后台）

Worker name `muicv-cms`。承载：

- `/admin`：Payload admin，用来管理 posts / skillExtensions / changelog / media
- `/api/*`：Payload REST / GraphQL API
- D1：`MUICV_CMS_DB` binding 指向现有 database `muicv`
- R2：`MUICV_CMS_MEDIA` binding 指向现有 bucket `muicv`
- OpenNext cache：CMS 不启用 ISR，不绑定 `site-cache`

首次部署前不新建 D1 / R2，只需要确认 `packages/cms/wrangler.jsonc` 里的 id / bucket name
与 `packages/website`、`packages/api` 保持一致。然后配置 Payload secret：

```bash
pnpm --filter @muicv/cms exec wrangler secret put PAYLOAD_SECRET
```

然后创建/应用 CMS 增量迁移，并通过 `git push` 触发 Cloudflare Workers Builds 自动部署（**不要在本地手动跑 `deploy`**）：

```bash
pnpm --filter @muicv/cms migrate:create <migration-name> --skip-empty
pnpm --filter @muicv/cms migrate:status
pnpm --filter @muicv/cms migrate
# 迁移文件入库后 git commit && git push 触发远端自动构建部署
```

`migrate` 会读取 `packages/cms/migrations` 和生产 D1 的 `payload_migrations` 表，只执行未应用的 migration。

website / api / app 已通过 `@muicv/shared` 的 CMS helpers（`fetchCms*`）直读 Payload，
CMS 不可用时返回空内容，不再有 seed registry 兜底；公开路由和 app IPC 无需随内容源变化。

### 本地 MCP 写作入口

`packages/cms` 还提供一个本地 stdio MCP server，给 Codex / Claude Desktop / Cursor
这类 AI Agent 写文章用。它**不是新的 Worker**，不会新增部署单元；Agent 在本机启动
`pnpm --filter @muicv/cms mcp`，再通过现有的 `https://cms.muicv.com/api/*` 写入 Payload。

MCP tools：

| Tool | 作用 |
|---|---|
| `create_post` / `upsert_post` / `get_post` | 管理 `posts` 集合（按 `locale + slug` 查重，默认 `section="jobs"`） |
| `create_skill` / `upsert_skill` / `get_skill` | 管理 `skillExtensions` 集合（对应公开路径 `/skills/<slug>`） |
| `create_changelog` / `upsert_changelog` / `get_changelog` | 管理 `changelog` 集合（支持 Markdown → 结构化 blocks 转换） |
| `create_article` / `upsert_article` / `get_article` | 管理多站点 `articles` 集合（按 `site + locale + slug` 复合查重） |

所有写入默认都是 `status: "draft"`；只有调用方明确传 `status: "published"` 才会发布。
文章的 `section` 默认是 `jobs`，对应公开路径 `/posts/jobs/<slug>`；skill 对应公开路径
`/skills/<slug>`。

推荐在 Payload Admin 的 Users 里给专用用户生成 API Key，然后传给 MCP。Payload API Key
的请求头格式是 `Authorization: users API-Key <key>`，MCP client 会根据
`MUICV_CMS_API_KEY` 自动拼好这个 header。

Agent 配置示例：

```json
{
  "mcpServers": {
    "muicv-cms": {
      "command": "pnpm",
      "args": ["--filter", "@muicv/cms", "mcp"],
      "cwd": "/Users/meathill/Documents/GitHub/muicv",
      "env": {
        "MUICV_CMS_URL": "https://cms.muicv.com",
        "MUICV_CMS_API_KEY": "<Payload Users 里生成的 API Key>"
      }
    }
  }
}
```

也可以用 `MUICV_CMS_TOKEN` 传短期 Bearer token，或用 `MUICV_CMS_EMAIL` /
`MUICV_CMS_PASSWORD` 登录后换 token；这两种只作为兜底。不要把这些值写进仓库文件，
放在本机 MCP client 的私有配置或系统密码管理器里。

---

## packages/app（桌面端 electron app）

不部署到任何服务，通过 GitHub Releases 给用户下载 `.dmg` / `.zip`。

### 本地开发 / 自测（dogfood + 找 bug）

> 这一节是给 meathill 自己测、找问题给 Claude 让他修用的。**所有 dev
> 时间都在自己机器上跑，不影响生产。**

#### 1. 前置一次性准备

```bash
# 仓库根
pnpm install
```

第一次会下载 electron 二进制（~500 MB），会比较慢；以后 install 走缓存就快了。

需要的钥匙（事先准备好）：

| 配置项 | 哪里拿 | 说明 |
|---|---|---|
| **muicv API key** | [muicv.com/dashboard](https://muicv.com/dashboard) 登录 → "API Keys" → 生成 `mui_...` | 桌面 app **唯一登录凭证**（必需） |
| **muirouter API key** | [muirouter.com](https://muirouter.com) sign up → 复制 `sk-gw-...`，**贴到 muicv dashboard "muirouter 余额" 绑定**（不是粘到桌面端） | BYOK 必需，让 LLM 走你自己的余额 |
| **工作目录** | 在本地任选一个目录，例如 `~/muicv-test/`（先建好或让 app 引导你选） | 所有产物落这里 |

> 桌面端**只**需要 mui_ key + 工作目录。LLM 调用 / 余额 / 档位 / BYOK 都由 muicv 后端按你账号状态决定，前端不直连 muirouter。

#### 2. 启动 dev 模式

```bash
pnpm --filter @muicv/app dev
```

- electron-vite 起 Vite dev server + 启动 electron 窗口
- HMR：改 renderer (React) 立即生效；改 main / preload 会重启窗口
- 默认右侧打开 DevTools（Console / Network / React tree 都能看）

打开后流程（三段式）：

1. **Login**（第一屏）— 大按钮"打开 muicv.com 登录" → 浏览器打开 dashboard → 你登录 / 注册 → 复制 mui_ key → 回 app 粘进框 → "登录"
2. **Onboarding**（登录后）— ① 选工作目录；② 提示去 dashboard 绑 muirouter（v1 必须，否则 LLM 调不通）。绑好回 app 点"我绑好了，刷新"
3. **Chat** — 跟 Mui 说话；在顶部右上角 "设置" 随时切档位 / BYOK / 工作目录 / 退出登录

随时切换：
- **升级订阅档位**：Settings → "订阅档位" 卡 → 点链接去 dashboard（M4 起开放 Pro/Max）
- **绑定 / 解绑 muirouter (BYOK)**：Settings → "muirouter (BYOK)" 卡 → dashboard 操作 → 回 app 点 "我刚改了，刷新"
- **退出登录**：Settings 顶部 → 清 mui_ key 回登录页（工作目录保留）

**前提**：muicv 账号 + dashboard 绑过 muirouter（v1 BYOK 必须；M4 起 Pro/Max 可免）。否则 LLM 调用拿到 402 / no-muirouter-link。

#### 3. 跑一遍端到端流程（最简版）

按下面 4 句话依次发，用对话流验证 8 个工具是否都能动：

```
帮我准备简历
我叫张三，前端工程师，2023 年至今在 ACME 做 dashboard 重构，把 LCP 从 3.1s 降到 1.4s
抓这个 JD: https://jobs.ashbyhq.com/anthropic
针对它生成一版简历然后导出 PDF
```

期望的 agent 行为（对应 8 个工具）：

| 你说的 | agent 大概会调 |
|---|---|
| 帮我准备简历 | `list_dir` → `write_file` 创建 `.claude/muicv/profile.md` 等骨架 |
| 加经历 | `write_file` 写 `experience/acme-2023.md` |
| 抓 JD | `fetch_jd` → `targets/anthropic-...md` |
| 生成简历 | `read_file` ×N + `write_file` `versions/...md` |
| 导出 PDF | `render_resume_pdf` → `versions/...pdf` |

#### 4. 验证产物

工作目录现在应该有：

```
~/muicv-test/.claude/muicv/
├── profile.md
├── experience/acme-2023.md
├── targets/anthropic-...md
└── versions/anthropic-...md + .pdf
```

也可以点 app 顶部的 📁 路径按钮，直接在 Finder 打开看。

#### 5. 找 bug 的常见入口 + 反馈给我

- **agent 答非所问 / 不会用工具** → 打开 DevTools → Console 看 `[agent:chat] ...` 报错；问题大概率在 prompt 里某段表达不清，把"对话原文 + agent 调了什么工具 + 没调什么工具"贴给我
- **muirouter 401 / 模型不存在** → settings 里把 model id 换成 muirouter 实际支持的；告诉我哪个 model id 在哪个场景下能跑
- **`render_resume_pdf` 失败** → 看 DevTools Network 里 POST 到 api.muicv.com/render 的响应；如果没部署 packages/api，把响应贴出来
- **`fetch_jd` 拿不到内容** → 同上，把 URL 和报错贴出来
- **窗口/UI 错乱** → 截图 + 说明在哪个步骤
- **进程崩溃 / "白屏"** → 在终端看 `pnpm dev` 输出的 main 进程 stderr，把整段 log 贴过来

> 反馈格式：**截图 + 复现步骤 + 实际表现 + 预期表现**，能给我什么我就改什么。可以放在 GitHub Issue 里，也可以直接发我对话。

#### 6. 重启 / 清状态

- **清配置**（清掉粘过的 key、选过的目录）：
  ```bash
  rm -rf ~/Library/Application\ Support/@muicv/app/
  ```
  （或者直接重选 Settings 覆盖）
- **清工作目录**：删 `~/muicv-test/.claude/muicv/` 整个目录，让 agent 重新引导初始化
- **彻底重启**：关 app → 重新 `pnpm --filter @muicv/app dev`

#### 7. 想看完整 production 行为（不打 .dmg）

```bash
pnpm --filter @muicv/app build && pnpm --filter @muicv/app preview
```

这跑的是 build 后的 main / preload / renderer bundle（不带 HMR），最贴近用户拿到 .dmg 后的实际体验。

---

### 自动 release（推荐）

`.github/workflows/release.yml` 监听 `v*` tag，**matrix 三平台并行**跑：

| Runner | 产物 |
|---|---|
| `macos-latest` | `Mui简历-x.x.x-{arm64,x64}.{dmg,zip}` + `latest-mac.yml` |
| `windows-latest` | `Mui简历-x.x.x-x64.exe`（NSIS 安装包）+ `latest.yml` |
| `ubuntu-latest` | `Mui简历-x.x.x-x64.AppImage` + `latest-linux.yml` |

每台 runner 走相同步骤：

1. `pnpm install --frozen-lockfile`
2. `pnpm --filter @muicv/app package:${target}`（target = `mac` / `win` / `linux`）
3. 把对应平台产物上传到同一个 GitHub Release（`softprops/action-gh-release@v2` 默认 append assets）

`fail-fast: false`：某一平台失败不连累另两个 in-progress 的 build。

发布步骤：

```bash
# 改 packages/app/package.json 的 version
# 然后 commit，打 tag
git tag v0.1.0
git push origin v0.1.0
# GitHub Actions 跑 ~12 分钟（windows runner 通常最慢），完成后 release 页面有 4 个安装包
```

> Windows / Linux 暂只发 x64。arm64 Windows（Surface Pro X）和 arm64 Linux 用户极少，
> 看反馈再补。

### 本地手动 build

```bash
pnpm --filter @muicv/app package          # 当前主机架构（mac）
pnpm --filter @muicv/app package:mac:arm  # 强制 Apple Silicon
pnpm --filter @muicv/app package:mac:x64  # 强制 Intel
pnpm --filter @muicv/app package:win      # NSIS .exe（需要 win runner 或 wine）
pnpm --filter @muicv/app package:linux    # AppImage（需要 linux runner）
```

跨平台 build 限制：在 mac 上跑 `package:win` 需要装 wine（`brew install --cask wine-stable`）；
跑 `package:linux` 通常 mac 上能直接出 AppImage。**实际发版走 GitHub Actions**，本地这两个
脚本只是开发期 smoke test 用。

产物在 `packages/app/release/`。

### 图标生成

`pnpm --filter @muicv/app build:icons` 跨平台：

- 任何平台都生成 `build/icon.png`（1024 通用）和 `build/icon.ico`（Windows，借 `png-to-ico` 多分辨率拼）
- 只在 macOS 上跑 `iconutil` 输出 `build/icon.icns`（macOS-only 命令）
- `build/icon.icns` 已 commit 到仓库，所以非 darwin runner 直接用 cached 文件

改完 `build/icon.svg` 后在 mac 上跑一次 `build:icons`，连同新的 `.icns` / `.ico` / `.png` 一起 commit。

### 签名 / 公证

- **macOS**：已签名 + 公证 + staple。证书 `Developer ID Application`、entitlements、
  GitHub Actions secrets（`CSC_LINK` / `CSC_KEY_PASSWORD` / `APPLE_API_KEY_BASE64` /
  `APPLE_API_KEY_ID` / `APPLE_API_ISSUER`）配置详见
  [DEV_NOTE.md > packages/app macOS 签名 + 公证](./DEV_NOTE.md#packagesapp-macos-签名--公证)。
- **Windows**：仍 unsigned。首次启动撞 SmartScreen，要点 "更多信息 → 仍要运行"。
  未来上 Authenticode 证书：DigiCert / SSL.com 买 EV 证书 → GH secrets 加
  `WIN_CSC_LINK` + `WIN_CSC_KEY_PASSWORD` → `electron-builder.yml` 的 `win` 段加
  `signAndEditExecutable: true`。
- **Linux**：AppImage 不签名（本身格式不要求）。

### 用户首次安装注意

- **macOS**：已公证，正常拖入 Applications 即可，不用解 quarantine。
- **Windows**：双击 .exe → SmartScreen 蓝屏 → 点 "更多信息" → 点 "仍要运行" → 选安装路径
- **Linux**：

  ```bash
  chmod +x Mui简历-*.AppImage
  ./Mui简历-*.AppImage
  ```

---

## Skill 分发（不需要部署）

`skills/muicv-*/` 跟着仓库推 master 就是"发布"——用户通过：

```bash
npx skills add meathill/muicv -g
```

一条命令就装到 `~/.claude/skills/`（或团队项目 `./.claude/skills/`）。

见 [README.md > 安装](./README.md#安装) 章节。

---

## CI / CD（Git 自动部署）

- **Cloudflare Workers（`website` / `cms` / `api`）**：通过 Cloudflare Workers Builds 连接 GitHub `master` 分支，推送后自动构建并发布到生产环境。**严禁本地手动运行 `deploy` 命令**（手动部署会与远端构建并发竞争且缺少远端构建环境变量）。注意 D1 迁移不会随构建自动执行，新增 schema 变更时需按上文对应章节应用迁移。
- **桌面端（`packages/app`）**：推送 `v*` tag 自动触发 `.github/workflows/release.yml`，并行构建 macOS（签名 + 公证）/ Windows / Linux 安装包并上传至 GitHub Releases。
- **本地 Whisper 引擎插件**：独立走 `.github/workflows/whisper-engine.yml` 构建并发布到 `whisper-engine-v*` Release。

---

## 可能的坑

- **Browser Rendering 必须 Workers Paid Plan**：免费账号会部署失败 / 调用 401。
- **本地 dev 必须 `--remote`**：Browser Rendering 跑在 Cloudflare 浏览器集群，本地 workerd 没有它。`wrangler dev` 默认 local 模式会报错。
- **`puppeteer.goto` 目标必须公网可达**：localhost:3070 的 packages/website 够不到，dev 期间用的是已部署到 muicv.com 的 prod website。
- **Worker CPU 时限 30s**：当前 page load timeout 设为 20s 留出余量。
- **KV namespace id 必须 api/website 一致**：两边 `kv_namespaces[].id` 不一致 → website 的 `/r/render/[token]` 取不到 token，puppeteer 拿到 404 页面 → PDF 是空的。
- **Google Fonts 出向**：简历模板字体走 fonts.googleapis.com / gstatic.com。Cloudflare Browser Rendering 默认能访问，国内私有部署或自建 Workers AI Gateway 时若被墙，需切到 R2 自托管子集化字体。
- **DO 删除迁移不可回退**：`migrations` 里 v2 `deleted_classes: ["BrowserContainer"]` deploy 后 class 就没了。回退方案是 git revert 到 Container 版本 + 重新 deploy；本地保留 Container 镜像的话恢复较快。

---

## Electron OAuth-style 自动登录（Phase 8）

桌面端登录默认走 `muicv://` 自定义 URL scheme，避免用户手动复制 API key。

### 流程

1. 用户在 LoginView 点 **"用 muicv 账号登录"**
2. main 进程 `beginConnect()` 生成随机 `state`（base64url，24 字节），缓存到内存 5 分钟
3. `shell.openExternal('https://muicv.com/connect?state=...&redirect=muicv://callback&app=...')`
4. 用户在网页登录（已登录直接跳过）→ 看到授权 UI → 点"授权"
5. `POST /api/connect/approve` 验 better-auth session → 生成 `mui_` key 入 `apiKey` 表 → 返回 `redirectUrl`
6. 浏览器 `location.href = muicv://callback?state=...&key=mui_...`
7. macOS：`app.on('open-url')`；Windows/Linux：`app.requestSingleInstanceLock()` + `second-instance` argv → 都汇聚到 `handleDeepLink()`
8. main 验 `state`、调 `loginWithKey(key)`（其内部 `GET /me` 校验）→ `webContents.send('session:autoLogin', result)`
9. renderer 在 `onAutoLogin` 收到结果 → `setSession` → router 自动切到 onboarding/chat

### 安全要点

- **state**：renderer 随机生成（main 侧），仅存在 main 内存。重启失效（重启后接受任何 callback 都没意义）
- **redirect**：`/connect` 页和 `/api/connect/approve` 都校验 `redirect` 必须以 `muicv://` 开头，防 open-redirect
- **key 配额**：每用户最多 10 个 active key（和 dashboard 手动生成共享）
- **撤销**：用户在 dashboard `/dashboard` API Keys 区域可一键撤销任意 key

### 开发调试

- macOS dev 模式下，scheme 生效需要先 build 一次（`pnpm --filter @muicv/app build` + `electron-builder --mac --dir`）让 `Info.plist` 注册到 LaunchServices；纯 `pnpm --filter @muicv/app dev` 启动的 electron 不会被 OS 当成 muicv:// 的 handler
- 调试 deep-link 流：build 出 `release/mac-arm64/Mui简历.app` → `open /tmp/some.app` 一次后，浏览器里 `open "muicv://callback?state=test&key=mui_xxx"` 就会唤起
- 本地测 connect 页：把 muicvApiBase 改成 `http://localhost:8787` 后 main 会推导出 `http://localhost:3000` 作为 webBase（`packages/website` dev 默认端口）

### 常见问题

- **点了"授权"浏览器没唤起 app**：检查 macOS 系统设置 → 默认 → 自定义 URL scheme 是否正确指向 Mui简历.app；或者用 paste fallback
- **state 不匹配**：用户在浏览器停留太久（>5 分钟）/ 多次发起 connect 后用了旧链接 → 重新点登录按钮
- **app 已开但浏览器在另一台机器**：scheme 仅本机有效，跨机器场景必须 fallback paste

## 统一岗位频道 /jobs（采集 + 社区 + 自然语言搜索）

涉及 3 个部署单元：cms（新集合）、api（`/jobs/search` + scheduled 岗位采集，`src/cron`）、website（/jobs 页）。
没有独立的 cron worker：采集是 api worker 的 `scheduled` 处理器。
**按下面顺序**首次上线：

> **2026-10-20 已预置（PR feat/opportunities）**：Vectorize `muicv-jobs` 与 4 个 metadata index 已建好；
> D1 迁移 `0018_job_index.sql`（jobIndex + FTS5 + 触发器）已在远端 `muicv` 执行。下面第 1、2 步仅供重建参考。

1. **Vectorize 索引**（bge-m3 = 1024 维，cosine），并为向量侧过滤字段建 metadata index（必须在写入向量前建，否则旧向量不参与过滤）。
   国家 / 大区 / 时区不进向量 metadata（数组 / 区间 Vectorize 表达不了），在 D1 hydrate 时用 SQL 硬过滤：

   ```bash
   pnpm exec wrangler vectorize create muicv-jobs --dimensions=1024 --metric=cosine
   for p in kind workplace category; do
     pnpm exec wrangler vectorize create-metadata-index muicv-jobs --propertyName=$p --type=string
   done
   pnpm exec wrangler vectorize create-metadata-index muicv-jobs --propertyName=postedAt --type=number
   ```

2. **D1 迁移（统一检索索引）**：`cd packages/website && pnpm exec wrangler d1 migrations apply muicv --remote`
   （`0018_job_index.sql`：`jobIndex` 表 + 过滤列索引 + `(kind, refId)` 唯一键 + FTS5 trigram + 同步触发器，纯新增）。
3. **CMS 迁移**：`pnpm --filter @muicv/cms migrate`（新增 `opportunities` / `opportunities_tags` 表，
   并给 `payload_locked_documents_rels` **加一列** `opportunities_id`——含 ALTER，故未代为执行），随后部署 cms。
4. **CMS 采集账号**：在 cms 后台新建用户（如 `jobs-bot@muicv.com`），勾选「Enable API Key」生成 key。
   > 现有 access 规则是「登录即可写」，采集账号权限等同管理员；如需收紧再单独加角色。
5. **api secret**（采集与重建索引）：

   ```bash
   pnpm --filter @muicv/api exec wrangler secret put CMS_API_KEY          # 粘贴第 4 步的 key；未设置时 scheduled 安静跳过
   pnpm --filter @muicv/api exec wrangler secret put JOBS_REINDEX_TOKEN   # 任意长随机串；未设置时 reindex 一律 403
   ```

6. **采集参数**（`packages/api/wrangler.jsonc`）：`triggers.crons`（UTC）= `17 */6 * * *`（雇主 ATS + Remotive）与
   `0 0,12 * * *`（垂直岗位板：VueJobs / LaraJobs / WWR / Remote OK / Himalayas / Jobicy / Golangprojects，单次约 10 个源请求）；vars
   `JOBS_MAX_AGE_DAYS` / `JOBS_MAX_NEW_PER_RUN` / `JOBS_LOCATION_LLM`（`off` 关 LLM 兜底）/
   `JOBS_SUBREQUEST_BUDGET`（单次子请求预算，默认 900 适配 Workers Paid 的 1000；**Free 计划改成 50**，
   写入条数与 LLM 次数会按预算自动压低，见 `src/cron/budget.ts`）。
   绑定沿用 api 已有的 `AI`、`JOBS_INDEX`、`MUICV_API_DB`。手动触发一次：Cloudflare 后台 api worker →
   Settings → Triggers → Cron 的「Trigger」，或本地 `pnpm --filter @muicv/api exec wrangler dev --test-scheduled`
   后访问 `/__scheduled`。
7. **website**：service binding `MUICV_API → muicv-api`，api 先部署再部署 website。
8. **回填 jobIndex + 向量**（已有社区 JD 与已采集岗位；幂等，可重复跑）：

   ```bash
   node --env-file=.env.reindex packages/api/scripts/backfill-job-vectors.ts
   ```

本地试跑采集（真实拉数据源，不写 CMS / Vectorize）：`pnpm --filter @muicv/api jobs:collect:dry`。

## 浏览器扩展：任意页面提交岗位（`POST /jobs/submit`）

- D1 迁移 `packages/website/migrations/0019_job_submit.sql`（jobSubmission / savedJob / jobLinkCache，纯新增），已在远端 `muicv` 执行：
  `pnpm --filter @muicv/website exec wrangler d1 execute muicv --remote --file=migrations/0019_job_submit.sql`
- api 新增限流绑定 `JOBS_SUBMIT_LIMITER`（namespace 1103，每用户 6 次/分钟），随 api 部署生效；无需新 secret，复用 `AI` / `JOBS_INDEX`。
- 扩展打包：`pnpm --filter @muicv/extension release` → `packages/extension/release/muicv-extension-<ver>.zip`（+ `-firefox.zip`）；上架文案/素材/清单见 `packages/extension/store/README.md`。
  扩展直连 `https://api.muicv.com`，依赖 api 的 CORS 放行 `chrome-extension://`（本次已加），所以要先部署 api 再发扩展。

### 2026-10 · /jobs/submit 异步队列

- Cloudflare Queues（已用 API 创建）：`muicv-job-submit`（id babe7e9bd21c4e9d805cae3787f048e3）、死信 `muicv-job-submit-dlq`（id 43b82f42d6f548738c4a34a9c1cdac0b）。
- api `wrangler.jsonc`：producer 绑定 `JOB_SUBMIT_QUEUE`；同一 worker 消费主队列（batch 5，max_retries 3，DLQ）和死信队列（进入死信即全额退还预扣）。
- 部署用的 token 需要 Workers Queues 编辑权限，否则 git 自动部署会因为队列绑定失败。
- 新接口：`POST /jobs/submit`（确定性结果 200 / AI 路径 202 `{id,status:"queued"}`）、`GET /jobs/submit/:id`。
