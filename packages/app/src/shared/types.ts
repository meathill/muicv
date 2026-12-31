/**
 * main 和 renderer 共用的类型入口。preload 把同形 API 暴露给 window.muicv。
 * 按领域拆分为 types/* 子模块，并在此汇总重导出，保持既有 import 路径兼容。
 */

import type { JdPipelineState, JobKind, JobSearchRequest } from '@muicv/shared';

import type {
  AudioAttachOutcome,
  AudioFailedRecording,
  AudioRecordingPayload,
  AudioRecordingRequest,
  AudioRecordOutcome,
  AudioTranscodedPayload,
  AudioTranscodeRequest,
  SttPreference,
  WhisperEngineStatus,
  WhisperInstallOutcome,
  WhisperModelName,
  WhisperProgressEvent,
} from './types/audio-whisper.ts';
import type {
  AttachmentRef,
  AttachmentSaveResult,
  AttachmentUploadInput,
  ChatMessage,
  ChatMessageFeedback,
  Conversation,
  ConversationSummary,
  ConversationType,
  FeedbackCommentOutcome,
  FeedbackRateOutcome,
  QuestionAnswerPayload,
  TtsSpeakOutcome,
} from './types/chat.ts';
import type {
  AppConfig,
  AppConfigPatch,
  DefaultTemplateChangedPayload,
  MuirouterLinkResult,
  Profile,
  SessionCheckResult,
  SkillsCatalogResult,
  UpdaterStatus,
} from './types/config-session.ts';
import type {
  CreatePreviewInput,
  CreatePreviewResult,
  JobDetailResult,
  JobImportResult,
  JobSearchResult,
  MediaDeleteAllResult,
  PhotoHistoryResult,
  PhotoUploadInput,
  PhotoUploadResult,
} from './types/preview-jobs.ts';

export * from './types/audio-whisper.ts';
export * from './types/chat.ts';
export * from './types/config-session.ts';
export * from './types/preview-jobs.ts';

/** preload 注入到 window.muicv 的 API 形状。 */
export type RendererApi = {
  config: {
    get(): Promise<AppConfig>;
    set(patch: AppConfigPatch): Promise<AppConfig>;
  };
  profile: {
    /** 创建一份新的 profile。如果不传 dir 会让用户挑（dialog）；传了就用那个目录。 */
    create(opts: { name: string; dir?: string }): Promise<{ ok: boolean; profile?: Profile; message?: string }>;
    /** 让 main 进程在 ~/Documents/Mui简历/<name> 下自动建一个目录并创建 profile。 */
    createInDocuments(name: string): Promise<{ ok: boolean; profile?: Profile; message?: string }>;
    /** 让用户选目录后，把它挂成一份 profile。dialog 取消则返回 ok:false。 */
    pickFolder(name: string): Promise<{ ok: boolean; profile?: Profile; message?: string }>;
    /** 切换激活 profile。 */
    switchTo(id: string): Promise<AppConfig>;
    /** 重命名（只改 metadata，不动磁盘）。 */
    rename(id: string, name: string): Promise<AppConfig>;
    /** 从 app 里移除（不删盘上文件）；如果是激活的，会切到列表里下一个。 */
    remove(id: string): Promise<AppConfig>;
    /** 在文件管理器里打开某个 profile 的目录。 */
    openInFinder(id: string): Promise<void>;
    /** 登录后调一次：如果还没任何 profile，就在 ~/Documents/Mui简历/默认/ 自动建一份。 */
    ensureDefault(): Promise<AppConfig>;
    /**
     * 设置某个 profile 的默认简历模板。null = 清除，AI 重新走预览流程；
     * 非 null = AI 渲染 PDF 时直接用该模板。模板 ID 由调用方校验。
     */
    setDefaultTemplate(profileId: string, template: string | null): Promise<AppConfig>;
    /**
     * 网页预览页通过 `muicv://set-default-template?template=X` 深链改了默认模板时，
     * main 进程推这个事件。renderer 应该重拉 config.get() 同步状态 + 弹 toast 提示。
     */
    onDefaultTemplateChanged(handler: (payload: DefaultTemplateChangedPayload) => void): () => void;
  };
  session: {
    /** 用当前 muicvApiKey 调 GET /me 验证，结果区分网络错 vs key 无效 */
    check(): Promise<SessionCheckResult>;
    /** 用一个候选 mui_ key 试登录（不写 store；成功后调 login 才存） */
    verify(candidateKey: string): Promise<SessionCheckResult>;
    /** 验证通过后存 mui_ key + 返回 session */
    login(candidateKey: string): Promise<SessionCheckResult>;
    /** 清 mui_ key + 任何缓存的 session */
    logout(): Promise<void>;
    /**
     * OAuth-style 自动登录：main 进程生成随机 state，记到内存里，
     * 打开浏览器 https://muicv.com/connect?state=...&redirect=muicv://callback。
     * 用户在网页授权后会通过 muicv:// scheme 唤起 app，main 验证 state 后
     * 自动 loginWithKey + 推送 session:autoLogin 事件给 renderer。
     */
    beginConnect(): Promise<{ ok: boolean; message?: string }>;
    /** 订阅自动登录结果（成功 / 失败）。返回 unsubscribe。 */
    onAutoLogin(handler: (result: SessionCheckResult) => void): () => void;
    /**
     * OAuth-style muirouter 关联：main 生成 app_state，打开浏览器到
     * /api/muirouter/oauth/start?from=app&app_state=...。muicv 服务端透传到 muirouter，
     * 授权完成后服务端 302 到 muicv://muirouter-linked，main 校验后推
     * `muirouter:linked` 事件。renderer 收到后应重拉 /api/me 获取最新状态。
     */
    beginLinkMuirouter(): Promise<{ ok: boolean; message?: string }>;
    /** 订阅 muirouter 关联结果（成功 / state 失配 / 服务端失败）。返回 unsubscribe。 */
    onMuirouterLinked(handler: (result: MuirouterLinkResult) => void): () => void;
  };
  shell: {
    openExternal(url: string): Promise<void>;
    openWorkspace(): Promise<void>;
  };
  app: {
    /** Electron app.getVersion()，用于在设置页 footer 显示版本号方便排查问题。 */
    getVersion(): Promise<string>;
  };
  agent: {
    /**
     * 发起一次 chat（流式）。
     *
     * conv: 关联的 conversation —— runtime 用 conv.type 选 focus skill，
     * 用 conv.id + profileId 在 finish 后 flush 整份对话到磁盘。
     * messages 是当前对话的全部历史 + 刚 push 的 user msg。
     *
     * 返回 channelId，渲染层订阅 'muicv:agent:chunk:<id>' 拿增量。
     */
    chat(opts: {
      profileId: string;
      convId: string;
      type: ConversationType;
      messages: ChatMessage[];
    }): Promise<{ channelId: string }>;
    /** 中断当前 chat。 */
    abort(channelId: string): Promise<void>;
    /** 提交向用户提问的回答。 */
    answerQuestion(toolCallId: string, answer: QuestionAnswerPayload): Promise<boolean>;
  };
  conversation: {
    /** 列出当前 profile 下所有对话（不含 messages，按 updatedAt 倒序）。 */
    list(profileId: string): Promise<ConversationSummary[]>;
    /** 加载一份对话（含 messages）。 */
    get(profileId: string, convId: string): Promise<Conversation | null>;
    /** 新建。type 决定默认 title 和 system prompt focus。 */
    create(opts: { profileId: string; type: ConversationType; title?: string }): Promise<Conversation>;
    /** 从某条 AI 发言分叉新对话，保留该节点之前的所有历史。 */
    fork(profileId: string, convId: string, messageId: string, title?: string): Promise<Conversation>;
    /** 回滚到某条用户发言，截断后续消息，返回该条消息文本供重新编辑。 */
    rollback(
      profileId: string,
      convId: string,
      messageId: string,
    ): Promise<{ conversation: Conversation; rolledBackContent: string; attachments?: AttachmentRef[] | undefined }>;
    rename(profileId: string, convId: string, title: string): Promise<void>;
    remove(profileId: string, convId: string): Promise<void>;
    /**
     * 给某条消息的 feedback 缓存做浅 patch 并写盘。云端 D1 是 source of truth，
     * 这份本地缓存只为 UI 按钮选中态恢复。找不到 conv / message 时静默返回 false。
     */
    setMessageFeedback(
      profileId: string,
      convId: string,
      messageId: string,
      patch: Partial<ChatMessageFeedback>,
    ): Promise<boolean>;
  };
  fs: {
    /** 读一个文件（utf8）。给右栏文件预览 / 编辑器用。失败返回 null。 */
    read(path: string): Promise<string | null>;
    /** 列目录（仅当前 workspace 内）。返回 null = 路径越界 / 读不到。 */
    listDir(path: string): Promise<Array<{ name: string; path: string; isDirectory: boolean }> | null>;
    /** 在文件管理器里打开。 */
    showInFolder(path: string): Promise<void>;
    /**
     * 读图像文件并返回 `data:<mime>;base64,...`。仅支持 PNG / JPG / WEBP / GIF，
     * 其它扩展返 null。给附件预览 dialog 在 `<img src>` 里直接展示。
     */
    readAsDataUrl(path: string): Promise<string | null>;
    /**
     * 写文件（utf8）。仅允许 workspace 内的 .md / .markdown，且不在 .claude/ 子树。
     * 1MB 上限。原子写（tmp + rename），失败不留半成品。
     */
    write(path: string, content: string): Promise<{ ok: true } | { ok: false; error: string }>;
  };
  attachments: {
    /**
     * 把 chat box 里上传 / 拖入的文件落到 `<workspace>/inbox/`，PDF / DOCX 同时
     * 在 main 进程提取文本写到同名 `.txt` sidecar，agent 直接 `read_file` 读 sidecar。
     */
    save(profileId: string, file: AttachmentUploadInput): Promise<AttachmentSaveResult>;
  };
  preview: {
    /**
     * 上传证件照到 R2（i.muicv.com）。失败统一返回 `{ ok: false, status, message }`。
     * 文件类型限 jpeg/png/webp，≤ 2MB，客户端先压到 600×800 内更经济。
     */
    uploadPhoto(input: PhotoUploadInput): Promise<PhotoUploadResult>;
    /** 当前账号最近上传过的照片，按时间倒序。 */
    listPhotos(limit?: number): Promise<PhotoHistoryResult>;
    /**
     * 把一份 TemplateResumeData + 模板名提交到 muicv 后端，得到一个可分享的 https URL。
     * 第一次有人在预览页点「下载 PDF」时由 owner 扣 PDF_RENDER_COST 解锁公开下载。
     */
    create(input: CreatePreviewInput): Promise<CreatePreviewResult>;
  };
  media: {
    /** 删除当前账号所有云端媒体文件（通用附件 + 旧证件照），不删除本地 inbox/。 */
    deleteAll(): Promise<MediaDeleteAllResult>;
  };
  skills: {
    /** 公开 skill 目录：内置 skill、第三方官方来源、未来可安装扩展。 */
    catalog(): Promise<SkillsCatalogResult>;
  };
  chatInput: {
    /**
     * 由 renderer 在 chat textarea / 消息气泡区域 onContextMenu 里调，主进程弹
     * 一个 role-based 的原生编辑菜单。role 自动跟焦点状态联动，不用 renderer
     * 维护可点性。
     *
     * - `editable: true`（默认）→ 编辑菜单（撤销/重做/剪切/复制/粘贴/删除/全选）
     * - `editable: false` → 只读菜单（只有复制 / 全选），用于消息气泡等场合
     *
     * 其它任何位置都不接此调用，维持默认行为。
     */
    showContextMenu(opts?: { editable?: boolean }): void;
  };
  feedback: {
    /**
     * 给一条 AI 消息打分（赞 / 踩）。同一条消息只奖励一次（首次发 1000 显示 token），
     * 切换 praise↔dislike 仅更新状态，不重复发奖。
     */
    rate(args: {
      messageId: string;
      conversationId: string;
      rating: 'praise' | 'dislike';
    }): Promise<FeedbackRateOutcome>;
    /**
     * 给一条 AI 消息留文字反馈。不限次数；text 长度 ≥ minChars 才发奖（50,000 显示 token）。
     */
    comment(args: { messageId: string; conversationId: string; text: string }): Promise<FeedbackCommentOutcome>;
  };
  jobs: {
    /** 订阅岗位导入流水线状态。返回 unsubscribe。 */
    onPipeline(handler: (payload: JdPipelineState & { title?: string; company?: string }) => void): () => void;
    search(req: JobSearchRequest): Promise<JobSearchResult>;
    detail(kind: JobKind, id: string): Promise<JobDetailResult>;
    /** 导入到当前档案 targets/，并触发 match → generate */
    import(kind: JobKind, id: string): Promise<JobImportResult>;
  };
  speech: {
    /**
     * 把文本合成为语音并返回 wav（main 进程持 key 调 muicv /audio/tts）。
     * 超 TTS_MAX_TEXT_CHARS 由 main 端截断。
     */
    speak(text: string): Promise<TtsSpeakOutcome>;
  };
  audio: {
    /** 监听 main 端 agent tool 发起的录音请求。返回 unsubscribe。 */
    onRecordingRequest(handler: (req: AudioRecordingRequest) => void): () => void;
    /** 录音完成回传。 */
    complete(requestId: string, payload: AudioRecordingPayload): Promise<void>;
    /** 录音取消（用户取消 / 设备错误 / 权限拒绝）。 */
    cancel(requestId: string, reason: string): Promise<void>;
    /** chatbox 麦克风按钮：renderer 主动触发一次录音 → 转写。 */
    recordAndTranscribe(opts: { durationLimitSec?: number }): Promise<AudioRecordOutcome>;
    /**
     * mimo-v2.6-flash 全模态分支：录一段 → 直接落 inbox/ 当 audio 附件（不做 Whisper STT）。
     * 成功时返回的 AttachmentRef.kind === 'audio'，调用方应推入 pendingAttachments，
     * 让发送时走 input_audio content block。
     */
    recordAndAttach(opts: { profileId: string; durationLimitSec?: number }): Promise<AudioAttachOutcome>;
    /**
     * 用上一次失败保留的 wav 重新走转写（issue #6 手动重试）。
     * 不再录音，直接复用 `lastAudio`。失败仍返回 lastAudio，可继续尝试。
     */
    retranscribe(audio: AudioFailedRecording): Promise<AudioRecordOutcome>;
    /** 监听 main 端 transcribe_audio_file 工具发起的转码请求。返回 unsubscribe。 */
    onTranscodeRequest(handler: (req: AudioTranscodeRequest) => void | Promise<void>): () => void;
    /** 转码完成回传 wav。 */
    transcodeComplete(requestId: string, payload: AudioTranscodedPayload): Promise<void>;
    /** 转码失败回传错误信息。 */
    transcodeError(requestId: string, message: string): Promise<void>;
  };
  updater: {
    /** 拉取主进程持有的最新一次状态（renderer 后挂载也能拿到当前状态）。 */
    getStatus(): Promise<UpdaterStatus>;
    /** 用户手动点「检查更新」。错误会被转成 error phase 状态返回，不抛。 */
    checkNow(): Promise<UpdaterStatus>;
    /** 仅在 phase === 'ready' 时调用：app 退出 + 安装新版本 + 重启。 */
    quitAndInstall(): Promise<void>;
    /** 订阅状态变更（每次 autoUpdater 事件都会推一次）。返回 unsubscribe。 */
    onStatus(handler: (status: UpdaterStatus) => void): () => void;
  };
  whisperEngine: {
    status(): Promise<WhisperEngineStatus>;
    setPreference(pref: SttPreference): Promise<WhisperEngineStatus>;
    setDefaultModel(name: WhisperModelName): Promise<WhisperEngineStatus>;
    installEngine(engineVersion: string): Promise<WhisperInstallOutcome>;
    installModel(name: WhisperModelName): Promise<WhisperInstallOutcome>;
    uninstallEngine(): Promise<WhisperEngineStatus>;
    uninstallModel(name: WhisperModelName): Promise<WhisperEngineStatus>;
    uninstallAll(): Promise<WhisperEngineStatus>;
    /** 订阅安装进度。返回 unsubscribe。 */
    onProgress(handler: (e: WhisperProgressEvent) => void): () => void;
  };
};
