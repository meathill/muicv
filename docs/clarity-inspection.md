# Clarity 行为巡检（muicv.com）

项目 ID：`zh6inwutfm`。巡检方法论见 ZCode skill `clarity-behavior-audit`，本文档只记录本项目的执行记录与基线。

## 巡检流程（每次照做）

1. 查部署：`git log --oneline -8`，确认最后一次代码提交时间（11-30 上线模板扩容 `2860caf` + #29 修复 `9866bf6`；12-26 Android 英文模板关键词微调与 #26 关闭；部署以 CI 完成时间为准）
2. 看板：`date=Last 7 days`（趋势）+ `date=Yesterday`（完整日读数）
3. 三个过滤列表速览：`rageClickCount=1`、`QuickbackClickPresent=1`、`ScriptErrorText=scriptErrorEventCount`
4. 会话样本（100 条）看入口/渠道/时长分布，只对「新形态」样本开回放
5. 输出：可行动项（带会话 ID + 时间线/热图证据）/ 噪声判定 / 待观察
6. 本文件追加一行基线

## 基线表

| 日期 | 窗口 | 会话 | bots | 页/会话 | 滚动 | 死点击 | rage | 备注 |
|---|---|---|---|---|---|---|---|---|
| 11-22 | 3d | 30 | 3 | 1.07 | 24.2% | 3.3%(1) | 0 | 上线日；首个 Bing 深读会话 14:28 |
| 11-23 | 3d | 43 | 6 | 1.05 | 22.9% | 2.3%(1) | 0 | indiefront 来源（自家站） |
| 11-26 | 3d | 76 | 17 | 1.14 | 45.3% | 3.95%(3) | 0 | 首个完整转化：GitHub 注册→下载→connect |
| 11-30 | 3d | 80→101 | 29 | 3.11 | 65.0% | 37.5%(30) | 3.75% | 流量井喷（电鸭+自测混合）；apply_click 首现 |
| 12-02 | 3d | 127 | 35 | 3.08 | 65.6% | 37.0%(47) | — | 电鸭升至 #2 渠道；#29 提示 3 次曝光 |
| 12-04 | 3d | 75 | 37 | 1.97 | 63.6% | 18.67%(14) | — | 桌面端 connect 流真实用户；死点击回落 |
| 12-14 | 7d | 69 | 53 | 2.64 | 59.4% | 26.09%(18) | 0 | #29 验收通过关闭；apply_click 3（Dec 8）；chatgpt 推荐有交互；muirouter.com 交叉引流；/jobs 搜索真实使用 |
| 12-21 | 7d | 98 | 60 | 1.59 | 50.8% | 14.29%(14) | 0 | Yesterday(10 会话) 全零；14.29% 落在 15-25% 基线以下；apply_click 窗口内 0（Dec 8 后 13 天）；页面量与电鸭回流回落；模板扩容 16×2 已上线且 sitemap 齐全；chatgpt 引荐新模板（qa-engineer / fresh-graduate）；/jobs 被模板页引荐多会话；admin 自测 UID 1e4n3hc 登记 |
| 12-26 | 7d | 92 | 55 | 1.65 | 57.85% | 8.70%(8) | 0 | Quick backs 8.70%(8)、JS 错误 0；template_detail_view 18（较上周 7 显著增长），signup_click 3、download_click 2、apply_click 0；30d 累计 471 会话、template_detail_view 46 / apply_click 5 / preview_edit_hint 5；新模板产生真实自然/AI 流量（qa-engineer chatgpt 05:51、growth-operator 03:22、/en/templates/android-developer Google）；#26 验收通过关闭 |

> 注：11-30 起的流量高峰含社区传播（电鸭）+ 可能的自测会话，窗口口径在各轮之间不完全一致，跨行对比只看趋势方向。

## 自测 / 内部 UID 清单（判读时排除）

- `1e4n3hc`（Japan/Chrome/PC）：12-19~21 连续访问 `/sign-in?next=/admin` → `/admin/users` → `/admin/users/<id>`，属 owner/admin 自测，非用户行为
- `1v9ehpn`（United States/Chrome/PC）：12-19~21 连续 6 个 `/jobs` 会话（5-7 分钟、0-1 点击、referrer 均为 /templates）——疑似重度个人使用，先观察不剔除

## 待观察清单

- **apply_click 趋势**：Dec 8 出现 3 sessions（修复后首现，含 hint→apply 完整漏斗）；12-14~21 与 12-19~26 窗口新增均为 0（30d 累计 5）——继续观察，若持续归零再评估 CTA 可见性
- **/jobs 使用**：12-19 有香港用户 `1x2xpo0` 远程岗位搜索 33:50/14 点击/8 页（`workplace=remote&country=CN`）；US 用户 1v9ehpn 连续 6 会话挂 /jobs 5-7 分钟——岗位功能有真实需求
- **chatgpt.com 推荐**：本周指向新模板页（12-21 `qa-engineer` 移动端 `1pr0z30` 2:24/1 点击、`fresh-graduate` `hayhhf` 1 点击；12-22 新增 US 用户 `11lb5cy` 深读 `qa-engineer` 05:51）——扩容内容已被 AI 索引
- **muirouter.com 交叉引流**：本窗口无新样本（12-13 有过一次 `/dashboard/muirouter`）
- **定价页**：本周 `/pricing` 3 views（回落）；深读无点击的观察暂缓，无伴随转化数据
- **移动端**：中国 MiuiBrowser 用户 `3njikx` 在 dashboard/pricing 流程 2:11/13 点击/8 页——移动端产品内交互存在；模板/首页移动端仍以短会话为主

## 已关闭的判定

- **#26 模板库扩充 + Clarity 转化埋点**（2026-12-26 关闭）：页面/收录与浏览增量验收通过（34 页全 200、sitemap 32 条齐全、`template_detail_view` 近 7d 增至 18 / 30d 累计 46）；`apply_click` 已破零（30d 累计 5）但近期低位，作为后续转化优化项继续在待观察清单追踪。
- **#29 模板预览引导**（2026-12-14 关闭）：验收以 `apply_click`/`preview_edit_hint` 漏斗为准。口径修正：Clarity 把「点击静态简历文本」一律记为 dead click，即使 toast 已弹出，因此死点击率不适用于该修复的效果判断。
- **Quick backs ~19%**（12-14）：13 条会话退出页全部在站内，SPA 切换噪声，不处理。
- **死点击 15-25% 基线**：装饰元素/文本选中/外链 target=_blank 贡献为主，属噪声区间。
