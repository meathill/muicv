import {
  DEFAULT_LLM_MODEL,
  type ReasoningEffort,
  type SkillAppAvailability,
  type SkillDistributionMode,
  type SkillPublisherType,
} from '@muicv/shared';

/**
 * 一份"简历"的元数据。每份 profile 对应硬盘上的一个独立资料夹，
 * 里面 .claude/muicv/ 是真实素材库。同一账号支持多份 profile，
 * 解决"夫妻共用账号"、"求职 / 跳槽两套素材"等场景。
 */
export type Profile = {
  id: string;
  /** 用户给的名字，例如 "默认"、"求职 2026"、"老婆的"。 */
  name: string;
  /** 资料夹绝对路径。 */
  dir: string;
  /** 创建时间（unix ms）。 */
  createdAt: number;
  /**
   * 默认简历模板。null = 未设置，AI 导出/换模板时走网页预览让用户挑；
   * 非 null（如 't4-tech'）= AI 跳过预览直接渲染 PDF。
   *
   * 用户在对话里说"以后都用 X 模板"或在网页预览页点"设为默认"时写入。
   * 旧版 Profile JSON 没有该字段，读出来当 null。
   */
  defaultTemplate: string | null;
};

export type AppConfig = {
  /** 当前用户已创建的所有 profile。空数组 = 还没初始化（首次登录会自动建一份默认）。 */
  profiles: Profile[];
  /** 当前激活的 profile id；null = 还没激活任何 profile。 */
  activeProfileId: string | null;
  /**
   * 当前激活 profile 的资料夹绝对路径（由 main 进程根据 activeProfileId 推导出来）。
   * 给 agent runtime / 老代码用的派生字段，本身不可写。
   */
  workspaceDir: string | null;
  /** muicv 账号 API key（mui_...）。桌面端唯一身份凭证。 */
  muicvApiKey: string | null;
  /** muicv API base URL（高级配置）。 */
  muicvApiBase: string;
  /** 默认模型 id。 */
  defaultModel: string;
  /**
   * reasoning effort 力度（low/medium/high/xhigh，默认 xhigh）。
   * 仅对 modelSupportsReasoningEffort() 为 true 的模型生效（当前 GPT-6 家族），
   * responses 端注入 `reasoning: { effort }`、chat_completions 端 `reasoning_effort`。
   */
  llmReasoningEffort: ReasoningEffort;
  /**
   * 用户自带 LLM endpoint（OpenAI 兼容）。例如：
   *   - https://api.openai.com/v1
   *   - https://api.muirouter.com/v1
   *   - 自部署 llama.cpp / ollama 等
   * 留空 = 走 muicv 平台代理（默认）。
   */
  customLlmBase: string | null;
  /** 自带 LLM endpoint 的 API key。和 customLlmBase 配套使用。 */
  customLlmKey: string | null;
  /** 本设备是否已完成首次引导。只存在本地，不上传服务器。 */
  onboardingCompleted: boolean;
};

export type AppConfigPatch = Partial<
  Pick<
    AppConfig,
    | 'muicvApiBase'
    | 'defaultModel'
    | 'llmReasoningEffort'
    | 'muicvApiKey'
    | 'customLlmBase'
    | 'customLlmKey'
    | 'onboardingCompleted'
  >
>;

export const DEFAULT_CONFIG: AppConfig = {
  profiles: [],
  activeProfileId: null,
  workspaceDir: null,
  muicvApiKey: null,
  muicvApiBase: 'https://api.muicv.com',
  defaultModel: DEFAULT_LLM_MODEL,
  llmReasoningEffort: 'xhigh',
  customLlmBase: null,
  customLlmKey: null,
  onboardingCompleted: false,
};

/** /api/me 返回的 muirouter 字段。来自 D1 muirouterLink 表，dashboard / app 共享同一份。 */
export type MuirouterInfo = {
  email: string | null;
  defaultModel: string;
  currency: string | null;
  balanceCents: number | null;
  /** balance 快照更新时间，Unix ms。 */
  balanceUpdatedAt: number | null;
};

/**
 * 登录后从 muicv API GET /me 拿到的信息。null 表示未登录 / key 失效。
 */
export type SessionInfo = {
  id: string;
  email: string;
  name: string;
  image: string | null;
  /**
   * 订阅档位。server 根据 subscription.stripePriceId + status 推导。
   * 老 server 可能没补这个字段；client 兜底当 'free'。
   */
  plan?: 'free' | 'pro' | 'max';
  /** 当前 token 余额（显示 token；server 已 microToDisplay 过）。可能是小数。 */
  balance: number;
  /** 是否在 dashboard 绑过 muirouter；muicv 余额耗尽且 hasBYOK=false 时 LLM 调不通 */
  hasBYOK: boolean;
  /** muirouter 绑定的快照——dashboard 改了模型 / 余额变化都在这里反映。null 表示未绑定。 */
  muirouter: MuirouterInfo | null;
};

export type SessionCheckResult =
  | { status: 'ok'; session: SessionInfo }
  | { status: 'no-key' }
  | { status: 'invalid-key'; message: string }
  | { status: 'network-error'; message: string };

/**
 * `muirouter:linked` 事件 payload —— main 进程把 deep-link 校验结果推给 renderer。
 *
 * 'ok'：服务端已写入 muirouterLink，renderer 应当重拉 /api/me 同步状态。
 * 'state-mismatch'：深链 app_state 跟内存 pending 不匹配（过期 / CSRF 失败）。
 * 'failed'：服务端汇报失败（用户拒绝授权 / token 端点错），reason 是错误码。
 */
export type MuirouterLinkResult =
  | { status: 'ok' }
  | { status: 'state-mismatch' }
  | { status: 'failed'; reason: string };

export type AppSkillCatalogItem = {
  slug: string;
  title: string;
  publisher: string;
  publisherType: SkillPublisherType;
  sourceUrl: string | null;
  sourceLabel: string | null;
  sourceNote: string | null;
  distributionMode: SkillDistributionMode;
  appAvailability: SkillAppAvailability;
  summary: string;
  useCases: string[];
  tags: string[];
  updatedAt: string;
  detailUrl: string;
  disclaimer: string | null;
};

export type SkillsCatalogResult =
  | {
      ok: true;
      manifestVersion: number;
      generatedAt: string;
      skills: AppSkillCatalogItem[];
    }
  | {
      ok: false;
      message: string;
    };

/**
 * 自动更新状态机（基于 electron-updater 事件）。
 * - idle：空闲（启动初值 / 检查完发现已是最新 / dev 模式）。
 * - checking：正在请求 latest-*.yml manifest。
 * - downloading：找到新版本，正在拉 zip / nsis / AppImage。
 * - ready：已下载完，等用户点重启安装。
 * - error：网络 / 签名校验等错误。
 */
export type UpdaterPhase = 'idle' | 'checking' | 'downloading' | 'ready' | 'error';

export type UpdaterStatus = {
  phase: UpdaterPhase;
  /** 目标新版本号（downloading / ready 时有）。 */
  version?: string;
  /** 下载进度 0–100。 */
  percent?: number;
  transferredBytes?: number;
  totalBytes?: number;
  /** error phase 的错误描述。 */
  message?: string;
  /** idle 时——上一次检查到的最新版本（可能等于当前已安装版本）。 */
  latestVersion?: string;
  /** 上一次完成检查的时间，Unix ms。 */
  lastCheckedAt?: number;
  /** 未打包（dev）模式下整体跳过更新；renderer 看到 true 直接不渲染卡片。 */
  skipped?: boolean;
};

/**
 * `muicv://set-default-template?template=X` 处理结果。
 * 成功时带 profileId/Name + 写入的 template；失败时给原因，让 renderer 提示用户。
 */
export type DefaultTemplateChangedPayload =
  | { ok: true; profileId: string; profileName: string; template: string }
  | { ok: false; reason: 'invalid-template' | 'no-active-profile' };
