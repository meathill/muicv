/**
 * 平台 LLM 模型注册表、历史别名映射与模型能力元数据。
 * website / api / app 三端共用（经 pricing.ts 与 index.ts 统一导出）。
 */

/**
 * 平台 LLM 上游标识。**查表分流**的唯一依据，routes/llm.ts 据此选 base + secret。
 *   - openai：GPT-6 家族直连 api.openai.com（premium 升级档）
 *   - opencode-go：OpenCode Go 包月订阅（https://opencode.ai/zen/go），默认全模态 +
 *     包月主力全部走它，成本锁死在订阅费内。量大了切 zen 按量付费。
 */
export type LlmUpstream = 'openai' | 'opencode-go';

/**
 * LLM 计费表。每个 model 一项：
 *   - upstream：走哪个上游（LLM_UPSTREAMS）
 *   - inputRate：1 上游 prompt token 折合多少显示 token
 *   - cachedInputRate：1 上游 prompt cache 命中 token 折合多少显示 token（≤ inputRate）
 *   - outputRate：1 上游 completion token 折合多少显示 token
 *
 * 数值以「1 显示 token = $1e-5」为锚点反算。
 *
 * cached_tokens 由上游 usage 提供，注意 OpenAI 约定下它**已计入**
 * prompt_tokens，扣账时要减出新鲜部分单独算价。
 * 数据来源（review 时核对）：
 *   - gpt-6-luna：developers.openai.com 官方刊例 $0.10 / $0.01 cached / $0.50 per 1M（2026-09-22 发布校准）
 *   - gpt-6-sol：同上 $2 / $0.2 / $10（永久价，非促销；GPT-6 家族无 Terra）
 *   - mimo-v2.6-flash / deepseek-v4.1-flash：OpenCode Go 包月供给，边际成本≈配额摊销；
 *     价格对齐各厂商公开 API 价位段取整，包月期内偏毛利（quota 内近乎零成本）
 *
 * 平台路径（余额 > 0）只接受表里的 model；表外 model 在 routes/llm.ts 拦截 400。
 * muirouter fallback 路径不受本表约束（model 列表由 muirouter 端管理）。
 */
// 声明顺序 = ModelCard / 设置页的可视顺序：默认文本模型在前，
// 其次是包月主力，最后是 GPT-6 升级梯队。
export const LLM_PRICING: Record<
  string,
  { upstream: LlmUpstream; inputRate: number; cachedInputRate: number; outputRate: number }
> = {
  // OpenCode Go 包月，MiMo v2.6 Flash 全模态（图文音视频直通）、工具调用强——日常对话默认
  'mimo-v2.6-flash': { upstream: 'opencode-go', inputRate: 0.008, cachedInputRate: 0.008, outputRate: 0.2 },
  // OpenCode Go 包月，DeepSeek V4.1 Flash 快而便宜、原生多模态——包月主力保留
  'deepseek-v4.1-flash': { upstream: 'opencode-go', inputRate: 0.02, cachedInputRate: 0.002, outputRate: 0.08 },
  // 上游 $0.10 / cached $0.01 / output $0.50 per 1M —— 高频海量性价比档，默认 xhigh
  'gpt-6-luna': { upstream: 'openai', inputRate: 0.01, cachedInputRate: 0.001, outputRate: 0.05 },
  // 上游 $2 / $0.2 / $10 per 1M —— 复杂编码 / agent 主力档
  'gpt-6-sol': { upstream: 'openai', inputRate: 0.2, cachedInputRate: 0.02, outputRate: 1.0 },
};

/** markup：所有 model 统一 1.1×。等于「上游成本 + 10% 加价」。 */
export const LLM_RATIO = 1.1;

/**
 * 历史/别名模型兼容映射。当客户端或老配置请求别名模型时，自动重定向到兼容的目标模型。
 * 例如：
 *   - deepseek-v4-flash 下架后兼容重定向到 deepseek-v4.1-flash
 *   - deepseek-v4-flash-vision-exp 是已移除的视觉实验变体，旧客户端带图时仍会发它，
 *     也重定向到 4.1（多模态）避免 400
 *   - mimo-v2.5 / mimo-v2.5-pro 下架后兼容重定向到 mimo-v2.6-flash（同系全模态升级）
 *   - gpt-5.6-luna 升级重定向到 gpt-6-luna；gpt-5.6-sol / gpt-5.6-terra / gpt-5.4 / gpt-5.5
 *     统一重定向到 gpt-6-sol（GPT-6 家族无 Terra，terra 就近并入 sol）
 */
export const LLM_MODEL_ALIASES: Record<string, string> = {
  'deepseek-v4-flash': 'deepseek-v4.1-flash',
  'deepseek-v4-flash-vision-exp': 'deepseek-v4.1-flash',
  'mimo-v2.5-pro': 'mimo-v2.6-flash',
  'mimo-v2.5': 'mimo-v2.6-flash',
  'gpt-5.6-luna': 'gpt-6-luna',
  'gpt-5.6-sol': 'gpt-6-sol',
  'gpt-5.6-terra': 'gpt-6-sol',
  'gpt-5.4': 'gpt-6-sol',
  'gpt-5.5': 'gpt-6-sol',
};

/** 解析别名。若有兼容别名则返回目标模型名，否则返回原始字符串。 */
export function resolveModelAlias(model: string | null | undefined): string | null | undefined {
  if (typeof model === 'string' && Object.hasOwn(LLM_MODEL_ALIASES, model)) {
    return LLM_MODEL_ALIASES[model];
  }
  return model;
}

export function isSupportedLlmModel(model: string): boolean {
  return Object.hasOwn(LLM_PRICING, model);
}

/** 平台路径支持的 model id 列表，给 400 响应/前端选择 UI 用。 */
export const SUPPORTED_LLM_MODELS = Object.keys(LLM_PRICING);

/** 全平台默认模型 id。新装 / 老 store 里没设过时回退到这个；UI 也按 isDefault 标识。 */
export const DEFAULT_LLM_MODEL = 'mimo-v2.6-flash';

/**
 * 校验 / 回退用户保存的 model id。优先解析兼容别名，未知静默回退到默认，不弹窗。
 * 桌面 app settings 读盘后、发起 LLM 请求前都该过一遍这个函数，避免老用户被旧 id 卡住。
 */
export function normalizeModel(model: string | null | undefined): string {
  const resolved = resolveModelAlias(model);
  if (!resolved || !Object.hasOwn(LLM_PRICING, resolved)) return DEFAULT_LLM_MODEL;
  return resolved;
}

/**
 * reasoning effort 可调档位。Agent.modelSettings.providerData 按端点形状注入：
 * responses → `reasoning: { effort }`；chat_completions → `reasoning_effort`。
 */
export const REASONING_EFFORTS = ['low', 'medium', 'high', 'xhigh'] as const;
export type ReasoningEffort = (typeof REASONING_EFFORTS)[number];

/**
 * UI 展示元数据：人类可读名 / 上游 vendor / 输入输出价（保留原币种以便用户判断）/ 简短亮点。
 * 桌面 app 设置页的 ModelCard 用，避免在组件里硬编码字符串。
 */
export const LLM_DISPLAY_META: Record<
  string,
  {
    label: string;
    vendor: LlmUpstream;
    inputPrice: string;
    outputPrice: string;
    hint: string;
    /** true 表示这是全平台默认，UI 加 "默认" chip，并在 store 里没值时落到它。 */
    isDefault?: boolean;
    /**
     * 该模型是否接受 reasoning.effort 参数（设置页据此出「推理力度」选择器）。
     * 当前只有 OpenAI GPT-6 家族；DeepSeek / mimo 由服务端固定策略，不暴露调节。
     */
    supportsReasoningEffort?: boolean;
    /**
     * 当前 muicv 平台路径下该 model id 是否能接受图像 input。
     * 模型本身能力 ≠ 平台路由能力——GPT-6 系走 OpenAI 原生 vision；
     * DeepSeek V4.1 Flash 与 MiMo v2.6 Flash 均原生多模态，直接吃图。
     */
    supportsVision: boolean;
    /**
     * 是否兼容 muicv 的 multi-turn 工具调用（agent 流程）。
     * thinking-mode 推理模型要求把上一轮 assistant 的 reasoning_content 字段回传，
     * main 进程有透传层（reasoning-capture.ts）处理，当前全表 true。
     */
    supportsToolCalls: boolean;
    /**
     * 是否原生支持音频 input（Xiaomi MiMo OpenAI 兼容规范的 `input_audio` content part，
     * 文档：https://platform.xiaomimimo.com/static/docs/usage-guide/multimodal-understanding/audio-understanding.md）。
     * 为 true 时桌面 app 录音不再先做 Whisper STT，wav 以裸 base64 形式塞进
     * Agents SDK 的 `audio` content block，再由 SDK 转成上游 `input_audio`，
     * 让模型自己听音频——做模拟语音面试时省 STT 一次往返。
     * 目前只有 mimo-v2.6-flash（全模态版）勾上；未知 / false 维持现状走 STT 老路径。
     */
    supportsAudioInput?: boolean;
  }
> = {
  'mimo-v2.6-flash': {
    label: 'MiMo v2.6 Flash',
    vendor: 'opencode-go',
    inputPrice: '$0.08 / 1M',
    outputPrice: '$2.00 / 1M',
    hint: '默认 · 全模态 · 支持语音视觉 · agent 工具调用首选',
    isDefault: true,
    supportsVision: true,
    supportsToolCalls: true,
    supportsAudioInput: true,
  },
  'deepseek-v4.1-flash': {
    label: 'DeepSeek V4.1 Flash',
    vendor: 'opencode-go',
    inputPrice: '$0.20 / 1M',
    outputPrice: '$0.80 / 1M',
    hint: '包月主力 · 多模态 · 快而便宜',
    supportsVision: true,
    supportsToolCalls: true,
  },
  'gpt-6-luna': {
    label: 'GPT-6 Luna',
    vendor: 'openai',
    inputPrice: '$0.10 / 1M',
    outputPrice: '$0.50 / 1M',
    hint: '高频海量性价比档 · 默认 xhigh 力度 · 可调思考深度',
    supportsReasoningEffort: true,
    supportsVision: true,
    supportsToolCalls: true,
  },
  'gpt-6-sol': {
    label: 'GPT-6 Sol',
    vendor: 'openai',
    inputPrice: '$2.00 / 1M',
    outputPrice: '$10.00 / 1M',
    hint: '复杂编码 / agent 主力档 · 可调思考深度',
    supportsReasoningEffort: true,
    supportsVision: true,
    supportsToolCalls: true,
  },
};

/** 模型是否能跟着 muicv 走完整 agent 流程（多轮工具调用）。未知 id 默认 true。 */
export function modelSupportsToolCalls(modelId: string): boolean {
  return LLM_DISPLAY_META[modelId]?.supportsToolCalls ?? true;
}

/** 平台路径下当前 model id 是否能接受图像 input。未知 id 默认按"不支持"算，避免再炸 404。 */
export function modelSupportsVision(modelId: string): boolean {
  return LLM_DISPLAY_META[modelId]?.supportsVision ?? false;
}

/**
 * 当前 model 是否原生吃音频 input（跳过 STT 直传 input_audio）。
 * 未知 id 默认 false——稳妥地走 STT 老路径，避免误把音频喂给纯文本模型炸 400。
 */
export function modelSupportsAudioInput(modelId: string): boolean {
  return LLM_DISPLAY_META[modelId]?.supportsAudioInput ?? false;
}

/**
 * 当前 model 是否接受 reasoning effort 调节。未知 id 默认 false——
 * 不知道上游认不认这个参数时就不注入，保守不炸 400。
 */
export function modelSupportsReasoningEffort(modelId: string): boolean {
  return LLM_DISPLAY_META[modelId]?.supportsReasoningEffort ?? false;
}

/** 把非法 / 旧版本档位值收敛到合法集合（读盘兜底用）。 */
export function normalizeReasoningEffort(value: unknown): ReasoningEffort {
  return (REASONING_EFFORTS as readonly unknown[]).includes(value) ? (value as ReasoningEffort) : 'xhigh';
}
