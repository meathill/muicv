import type {
  AppConfig,
  AppConfigPatch,
  ArtifactRef,
  AttachmentRef,
  ChatMessage,
  ChatMessageFeedback,
  Conversation,
  ConversationSummary,
  ConversationType,
  Profile,
  SessionInfo,
  ToolCallRecord,
  UpdaterStatus,
} from '../../shared/types.ts';
import type { PreviewTabs } from './preview-tabs.ts';

export type View = 'login' | 'onboarding' | 'chat' | 'settings' | 'jobs';

export type OnboardingStart = 'resume' | 'experience' | 'blank';

export type AppStore = {
  view: View;
  setView: (v: View) => void;

  /** 启动期，等 loadConfig + checkSession + ensureDefaultProfile 跑完前 true */
  bootstrapping: boolean;

  config: AppConfig;
  loadConfig: () => Promise<void>;
  patchConfig: (patch: AppConfigPatch) => Promise<void>;

  /** 当前激活的 profile（派生）。 */
  activeProfile: Profile | null;
  createProfileInDocuments: (name: string) => Promise<{ ok: boolean; message?: string | undefined }>;
  createProfilePickFolder: (name: string) => Promise<{ ok: boolean; message?: string | undefined }>;
  switchProfile: (id: string) => Promise<void>;
  renameProfile: (id: string, name: string) => Promise<void>;
  removeProfile: (id: string) => Promise<void>;
  openProfileInFinder: (id: string) => Promise<void>;

  /** 已登录的 session，未登录 / 未验证 = null */
  session: SessionInfo | null;
  setSession: (s: SessionInfo | null) => void;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;

  // -------------------- Conversations --------------------

  /** 当前 profile 下的对话列表（轻量 summary，不含 messages）。 */
  conversations: ConversationSummary[];
  /** 当前激活的 conversation（含 messages）。 */
  activeConversation: Conversation | null;
  /** 加载当前 profile 的对话列表（左栏渲染用）。 */
  loadConversations: () => Promise<void>;
  /** 切到某个 conversation：拉它的完整内容。 */
  switchConversation: (convId: string) => Promise<void>;
  /** 新建对话；自动切到这个新对话。autoText 传入时在该对话空态下自动发出（岗位库匹配用）。 */
  createConversation: (type: ConversationType, title?: string, autoText?: string) => Promise<Conversation>;
  /** 从某条 AI 发言处分叉新会话，自动切到新会话。 */
  forkConversation: (messageId: string, title?: string) => Promise<Conversation>;
  /** 回滚到某条用户发言，截断后续记录，返回被回滚的内容与附件。 */
  rollbackConversation: (messageId: string) => Promise<{
    rolledBackContent: string;
    attachments?: AttachmentRef[] | undefined;
  }>;
  renameConversation: (convId: string, title: string) => Promise<void>;
  removeConversation: (convId: string) => Promise<void>;

  // 对话流操作（作用于 activeConversation.messages）
  pushMessage: (m: ChatMessage) => void;
  appendAssistantText: (id: string, delta: string) => void;
  appendReasoningText: (id: string, delta: string) => void;
  attachToolCall: (id: string, call: ToolCallRecord) => void;
  updateToolOutput: (id: string, toolCallId: string, output: string) => void;
  attachArtifact: (id: string, artifact: ArtifactRef) => void;
  /** 清空当前 activeConversation 的消息（不删 conversation 本身）。 */
  resetMessages: () => void;
  /**
   * 给某条消息的 feedback 缓存做浅 patch（内存 + 异步写盘）。
   * 写盘失败不抛——云端 D1 是 source of truth，本地只是 UI 按钮选中态。
   */
  patchMessageFeedback: (messageId: string, patch: Partial<ChatMessageFeedback>) => void;
  /**
   * 直接覆盖 session.balance（显示 token）。点完赞 / 踩 / 意见建议后用 server 返回的最新余额刷一下，
   * Settings 的 PlanCard 自动反映。
   */
  applyBalance: (balance: number) => void;

  /** 首次引导写入 chatbox 的一次性草稿。 */
  onboardingDraft: string | null;
  completeOnboarding: (start: OnboardingStart) => Promise<void>;
  skipOnboarding: () => Promise<void>;
  clearOnboardingDraft: () => void;

  /** 「岗位库匹配」创建即自动执行：待发出的首轮合成 user 消息（挂目标对话 id）。 */
  autoSend: { convId: string; text: string } | null;
  clearAutoSend: () => void;

  /** 当前 streaming 的 channelId，none 表示空闲。 */
  activeChannel: string | null;
  activeAssistantId: string | null;
  setActiveChannel: (channelId: string | null, assistantId?: string) => void;

  // -------------------- 三栏 UI 状态 --------------------

  leftCollapsed: boolean;
  rightCollapsed: boolean;
  /** 文件树根路径，null 表示未打开过文件树。 */
  rightPanelTreeRoot: string | null;
  /** 右栏展示视图：'preview' 工件多标签预览，'tree' 工作目录文件树。 */
  rightPanelView: 'preview' | 'tree';
  /** 是否打开临时抽屉全屏预览（用于沉浸大屏临时预览，默认不开启）。 */
  previewDrawerOpen: boolean;
  previewTabs: PreviewTabs;
  /** 右栏宽度（像素），可拖拽调整，localStorage 持久化。 */
  rightPanelWidth: number;
  toggleLeft: () => void;
  toggleRight: () => void;
  setRightPanelView: (v: 'preview' | 'tree') => void;
  /** 打开文件树（path 缺省时用当前 profile 的 workspaceDir）。 */
  openFileTree: (path?: string) => void;
  /** 打开文件工件预览，保持在右栏分栏中打开（不弹全屏遮罩抽屉）。 */
  openRightPanel: (path: string) => void;
  closePreviewTab: (path: string) => void;
  /** 打开临时抽屉全屏预览（用于沉浸大屏临时预览）。 */
  openDrawerPreview: (path?: string) => void;
  /** 关闭临时抽屉全屏预览。 */
  closeDrawerPreview: () => void;
  /** 收起临时抽屉预览。 */
  hidePreview: () => void;
  /** 展开右栏工件预览。 */
  showPreview: () => void;
  /** 关闭右侧分栏。 */
  closeRightPanel: () => void;
  /** 拖拽 resize handle 时调用，自动 clamp + 写 localStorage。 */
  setRightPanelWidth: (w: number) => void;

  // -------------------- Editor view (issue #3) --------------------

  /** 当前打开的简历素材文件绝对路径；null = 还没选文件。 */
  editorOpenPath: string | null;
  /** 编辑器当前内容（CodeMirror 双向同步）。 */
  editorBuffer: string;
  /** 上次 load / save 后的快照，用来算 dirty。 */
  editorOriginal: string;
  /** 正在保存中（disable 按钮 + 状态文案）。 */
  editorSaving: boolean;
  /** 上次成功保存的时间戳，null = 没保存过。 */
  editorLastSavedAt: number | null;
  /** 最近一次错误（保存 / 加载失败的中文提示），null = 无。 */
  editorError: string | null;

  /** 打开一个文件到编辑器。会清掉之前的 buffer / dirty / 错误。 */
  openEditorFile: (path: string) => Promise<void>;
  /** CodeMirror onChange 写回 buffer。 */
  setEditorBuffer: (text: string) => void;
  /** 显式保存当前 buffer。返回 ok 让调用方决定 UI 反馈。 */
  saveEditor: () => Promise<{ ok: boolean }>;
  /** 关掉当前文件，清状态（不带 dirty 检查，调用方应先确认）。 */
  closeEditorFile: () => void;

  // -------------------- Auto updater --------------------

  /** electron-updater 推过来的最新状态。dev 模式下 skipped=true，UI 不渲染。 */
  updaterStatus: UpdaterStatus;
  setUpdaterStatus: (status: UpdaterStatus) => void;
};
