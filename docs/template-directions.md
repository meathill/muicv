# 简历模板方向地图

最后更新：2026-11-30。对应 issue #26：每个方向先做 1 款，按 Clarity 点击与搜索数据再补第 2-3 款；禁止为凑数写 thin content。

## 现有与候选

| 方向 (category) | 中文关键词 | English keywords | 现有 | 下一批候选（2-3 款） |
|---|---|---|---|---|
| dev 开发 | 前端/后端/全栈简历模板、Java 简历、Go 简历 | software engineer, backend, frontend, full stack resume | 前端、后端架构、全栈 | Java 后端、Python 后端、前端性能 |
| mobile 移动端 | Android 简历、iOS 简历、Flutter 简历 | android developer, ios developer resume | Android、iOS | Flutter/跨端、移动端架构 |
| qa 测试 | 测试工程师简历、自动化测试简历、测试开发 | qa resume, sdet resume, automation testing | 测试工程师（自动化/测试开发） | 性能测试、功能测试、测试管理 |
| security 安全 | 网络安全简历、渗透测试简历、等保 | cybersecurity, penetration tester resume | 网络安全（渗透/合规） | 安全运营 SOC、安全合规、应急响应 |
| embedded 嵌入式 | 嵌入式简历、单片机简历、硬件工程师 | embedded software engineer, firmware resume | 嵌入式软件 | 驱动开发、汽车电子、硬件工程师 |
| ai AI / 算法 | 算法工程师简历、大模型简历、NLP 简历 | machine learning, ai engineer, nlp resume | 大模型与 AI 算法 | NLP、CV、推荐算法 |
| data 数据 | 数据分析师简历、数据科学简历、BI 简历 | data analyst, data scientist, bi analyst resume | 数据科学、数据分析 | 数据工程、BI、增长分析 |
| product 产品 | 产品经理简历、B 端产品、AI 产品经理 | product manager, technical pm resume | 技术产品经理 | B 端/SaaS、AI 产品、产品运营 |
| design 设计 | UI 设计师简历、UX 简历、交互设计 | ui designer, ux designer resume | UI/UX 体验设计 | 平面/品牌、交互、设计系统 |
| devops 运维 | 运维简历、SRE 简历、云原生 | devops, sre, kubernetes resume | DevOps/SRE | 云原生/K8s、DBA、平台工程 |
| ops 运营 | 运营简历、用户增长、新媒体运营 | growth marketing, operations resume | 用户增长运营 | 新媒体运营、产品运营、电商运营 |
| entry 应届生 | 应届生简历、校招简历、实习简历 | entry level, new graduate, student resume | 计算机应届（Java 后端） | 非技术应届、留学生/海归、实习 |

## 命名与内容规则

- slug 用岗位英文 kebab-case；中文 title 采用「岗位 + 简历模板 + 方向」组合，直接覆盖搜索词。
- 每款样例必须：中英双语完整、≥3 条亮点、≥10 个 ATS 关键词、每段经历至少 1 条量化 bullet、人设不重复。
- 内容形状要刻意不同：应届无全职经历、安全用 awards 装证书、运营用 skills.groups + contact.links、项目多的岗位多放项目。
- 新增方向先加 `TemplateCategory` 与 `TEMPLATE_CATEGORIES`，再写样例；分类未知值会自动回退 all。
- 样式选择：同一方向优先复用已有布局，只有视觉/关键词确有差异时才新增样式（新增样式需同时进 plan spec、registry、TEMPLATE_META、样式标签表）。
