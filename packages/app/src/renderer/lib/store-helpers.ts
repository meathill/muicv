import type { AppConfig, Conversation, ConversationSummary, Profile, SessionInfo } from '../../shared/types.ts';
import type { OnboardingStart, View } from './store-types.ts';

/** 路由：未登录 → login；已登录首次 → onboarding；之后保持用户所在视图。 */
export function routeFor(session: SessionInfo | null, current: View, onboardingCompleted: boolean): View {
  if (!session) return 'login';
  if (!onboardingCompleted) return 'onboarding';
  if (current === 'login') return 'chat';
  if (current === 'onboarding') return 'chat';
  return current;
}

/** fs:write 错误码翻译表（与 main/fs-edit.ts 的 WriteError 对齐）。 */
const WRITE_ERROR_MESSAGES: Record<string, string> = {
  'bad-input': '参数无效',
  'no-workspace': '没有激活的职业档案',
  'out-of-workspace': '路径不在工作目录内',
  'protected-dir': '不能编辑 .claude/ 内的文件',
  'unsupported-ext': '只支持 .md / .markdown 文件',
  'too-large': '文件超过 1MB 上限',
  'io-error': '写入失败，请检查文件是否被占用',
};

export function translateWriteError(code: string): string {
  return WRITE_ERROR_MESSAGES[code] ?? `写入失败：${code}`;
}

// 右栏宽度持久化：localStorage 简单存数字，带边界 clamp。
export const RIGHT_WIDTH_KEY = 'muicv:rightPanelWidth';
export const RIGHT_WIDTH_MIN = 320;
export const RIGHT_WIDTH_MAX = 900;
export const RIGHT_WIDTH_DEFAULT = 440;

export function loadRightWidth(): number {
  try {
    const raw = localStorage.getItem(RIGHT_WIDTH_KEY);
    const n = raw ? Number(raw) : Number.NaN;
    if (Number.isFinite(n) && n >= RIGHT_WIDTH_MIN && n <= RIGHT_WIDTH_MAX) return n;
  } catch {}
  return RIGHT_WIDTH_DEFAULT;
}

export function clampRightWidth(w: number): number {
  return Math.max(RIGHT_WIDTH_MIN, Math.min(RIGHT_WIDTH_MAX, w));
}

export function deriveActiveProfile(cfg: AppConfig): Profile | null {
  if (!cfg.activeProfileId) return null;
  return cfg.profiles.find((p) => p.id === cfg.activeProfileId) ?? null;
}

/** 把一份 conversation 的元数据折叠成 summary（用于更新左栏列表里的某行）。 */
export function toSummary(conv: Conversation): ConversationSummary {
  return {
    id: conv.id,
    profileId: conv.profileId,
    type: conv.type,
    title: conv.title,
    createdAt: conv.createdAt,
    updatedAt: conv.updatedAt,
    messageCount: conv.messages.length,
  };
}

export function onboardingTitle(start: OnboardingStart): string {
  if (start === 'resume') return '从现有简历整理素材';
  if (start === 'experience') return '记录第一段工作经历';
  return '从零整理职业素材';
}

export function onboardingDraftFor(start: OnboardingStart): string {
  if (start === 'resume') {
    return '我想先导入一份现有简历，请帮我解析成可复用的职业素材。';
  }
  if (start === 'experience') {
    return '我先讲一段经历，请帮我追问细节，并整理成适合写进简历的素材。';
  }
  return '我想从零整理职业素材，请一步一步问我需要补充哪些经历、项目和技能。';
}

/**
 * 「岗位库匹配」对话创建时自动发出的首轮指令（合成 user 消息，用户可见、可复述）。
 * utcOffset 由调用方从系统时钟算（-getTimezoneOffset()/60），给 search_jobs 做时区过滤；
 * 国家/地域由 agent 读素材库自行推断，不在文案里写死。
 */
export function matchAutoPromptFor(utcOffset: number): string {
  const tz = utcOffset >= 0 ? `UTC+${utcOffset}` : `UTC${utcOffset}`;
  return [
    '帮我自动匹配一轮岗位库：',
    '1. 先读我的素材库（职业档案、经历、技能、已有 targets），提炼岗位方向和核心关键词；',
    `2. 用 search_jobs 检索 Mui简历岗位库：按方向组 2~4 组查询，workplace 优先 remote，country 按素材库所在地推断（没有就不加国家过滤），我的时区是 ${tz}；`,
    '3. 对结果逐个评匹配度（素材事实 vs 岗位要求），按匹配度输出榜单：岗位、公司、地点与工作方式、匹配理由（引用素材事实）、差距（岗位要求但素材没有）、链接；',
    '4. 结尾给下一步建议：挑中的岗位说「抓第 N 个」我就 fetch_jd 落盘做深度分析，合适的话可以针对它生成简历。',
    '只用素材库已有事实，不要编造；除非素材库为空没法下手，否则直接跑完出榜单，不要中途停下来问我。',
  ].join('\n');
}
