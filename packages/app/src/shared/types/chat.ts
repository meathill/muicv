export type ChatRole = 'system' | 'user' | 'assistant' | 'tool';

export type QuestionPlacement = {
  /** 调用时已收到的正文长度，用于在正文中插入问答。 */
  textOffset: number;
  /** 同一次模型响应中的并行提问共用一张卡片。 */
  modelTurn: number;
};

export type ToolCallRecord = {
  id: string;
  name: string;
  input: unknown;
  questionPlacement?: QuestionPlacement;
  output?: unknown;
  error?: string;
};

/**
 * 单条消息的本地反馈缓存。两个字段都显式接受 undefined：
 * 因为开了 exactOptionalPropertyTypes，rollback 时要能传 `{ rating: undefined }` 清空。
 */
export type ChatMessageFeedback = {
  /** 当前评分；切换 praise ↔ dislike 时直接覆盖；undefined = 未评分。 */
  rating?: 'praise' | 'dislike' | undefined;
  /** 是否至少一次 ≥50 字的有效评论拿过奖励（避免 UI 反复"恭喜"）。 */
  rewardedComment?: boolean | undefined;
};

export type ChatMessage = {
  id: string;
  role: ChatRole;
  /** 文本内容（assistant 回复 / 用户输入 / tool result 摘要）。 */
  content: string;
  /**
   * thinking-mode 模型（mimo / DeepSeek 系）的推理过程文本，
   * 仅 role === 'assistant' 时有意义；运行中流式拼接，UI 用来显示"思考中"区块。
   * **不**持久化到 conversation 文件（runtime flushConversation 不写入）——
   * 只活在 in-memory store，切对话或重启后消失。
   */
  reasoning?: string;
  /** 如果是 assistant 调了 tool，记录工具名和输入。 */
  toolCalls?: ToolCallRecord[];
  /** assistant 完成时附带的 artifact 卡片（用户写的文件 / 读的关键资料）。 */
  artifacts?: ArtifactRef[];
  /** 用户消息附带的上传附件（落到 inbox/，agent 用 read_file 读）。 */
  attachments?: AttachmentRef[];
  /**
   * 用户对这条 assistant 消息的反馈状态缓存。云端 D1 是 source of truth，
   * 这里只为 UI 做按钮选中态恢复（重启 / 切对话回来仍能看到自己点过 👍/👎）。
   * 仅 role === 'assistant' 时有意义。
   */
  feedback?: ChatMessageFeedback;
  createdAt: number;
};

/**
 * `feedback:rate` IPC 返回值。失败时 `ok: false`，message 中文可直接给 toast。
 * 成功时返回 server 反馈（已折算成显示 token）。
 */
export type FeedbackRateOutcome =
  | {
      ok: true;
      data: {
        feedbackId: string;
        rating: 'praise' | 'dislike';
        /** 这次新增的显示 token；切换或重放为 0。 */
        awarded: number;
        alreadyRewarded: boolean;
        /** 入账后的最新余额（显示 token）。 */
        balance: number;
      };
    }
  | {
      ok: false;
      error: 'no-api-key' | 'network-error' | 'invalid-key' | 'bad-request' | 'server-error';
      message: string;
    };

export type FeedbackCommentOutcome =
  | {
      ok: true;
      data: {
        feedbackId: string;
        charCount: number;
        /** 这次新增的显示 token；<minChars 时为 0。 */
        awarded: number;
        balance: number;
        minChars: number;
        maxChars: number;
      };
    }
  | {
      ok: false;
      error: 'no-api-key' | 'network-error' | 'invalid-key' | 'bad-request' | 'server-error';
      message: string;
    };

/**
 * TTS 朗读（POST /audio/tts，上游 Xiaomi MiMo-V2.5-TTS）。按输入字符数扣 token。
 * 成功回 wav base64，renderer 用 data URL 直接喂 <audio> 播放。
 */
export type TtsSpeakOutcome = { ok: true; audioBase64: string } | { ok: false; message: string };

/** 附件支持的文件种类。新增类型时同步更新 main/attachments.ts 的白名单。 */
export type AttachmentKind = 'pdf' | 'docx' | 'markdown' | 'text' | 'image' | 'audio';

/**
 * 附件引用 —— 由 main 进程在 'attachments:save' 中写盘后返给 renderer。
 *
 * `path` 是相对工作目录的路径（如 `inbox/20260506-143022-resume.pdf`），
 * 跟 agent 工具调用看到的路径同一坐标系，可以直接拼到 user message footer
 * 里给 agent。`textPath`：PDF / DOCX 解析出来的 .txt sidecar，agent 用现有
 * `read_file` 读它就拿到纯文本，不用单独 parse 工具。
 */
export type AttachmentRef = {
  path: string;
  name: string;
  kind: AttachmentKind;
  mimeType: string;
  size: number;
  textPath?: string;
  /** 云端公开 URL。上传失败或未登录时为空，本地 path 仍然可用。 */
  url?: string;
  /** R2 object key，用于排查 / 后续清理；用户侧通常只展示 url。 */
  r2Key?: string;
  /** mediaUpload 审计行 id。旧记录或审计写入失败时可能为空。 */
  mediaId?: number;
};

export type AttachmentSaveFailureReason =
  | 'too-large'
  | 'unsupported'
  | 'parse-failed'
  | 'parse-empty'
  | 'workspace-missing'
  | 'profile-mismatch'
  | 'io-error';

export type AttachmentSaveResult =
  | { ok: true; ref: AttachmentRef }
  | { ok: false; reason: AttachmentSaveFailureReason; message: string };

/** 上传 IPC 单文件 payload —— renderer 把 File 拆成 ArrayBuffer 传过去。 */
export type AttachmentUploadInput = {
  name: string;
  mimeType: string;
  bytes: ArrayBuffer;
};

/**
 * 对话类型：每种类型对应一个主线 skill。新建对话时选类型，
 * agent 拿到 focusType 后在 system prompt 里加一句"本次主线是 X"，
 * 让 agent 优先按对应 skill 的章节工作。所有 skill 仍然全量加载，
 * 类型只决定侧重，不锁工具。
 */
export type ConversationType =
  | 'core' // 记录职业生涯（素材整理）—— muicv-core
  | 'generate' // 针对岗位生成简历 —— muicv-generate
  | 'critique' // 简历评审 —— muicv-critique
  | 'jobs' // JD 抓取与匹配 —— muicv-jobs
  | 'job-match' // 岗位库匹配（自动扫库出榜单）—— muicv-job-match
  | 'interview' // 模拟面试 —— muicv-interview
  | 'coaching'; // 就业辅导 —— muicv-coaching

export const CONVERSATION_TYPE_META: Record<
  ConversationType,
  { label: string; emoji: string; tagline: string; placeholder: string }
> = {
  core: {
    label: '记录职业生涯',
    emoji: '📝',
    tagline: '记录工作经历、项目、技能、亮点',
    placeholder: '比如：「我 2023 年在 ACME 做高级前端，做了 X 项目，业务量提升 30%」',
  },
  generate: {
    label: '针对岗位生成简历',
    emoji: '📄',
    tagline: '基于素材库，生成适合特定 JD 的简历版本',
    placeholder: '比如：「针对 Google L5 的岗位生成一份简历」',
  },
  critique: {
    label: '简历评审',
    emoji: '🔍',
    tagline: 'STAR 结构、量化、关键词、长度全方位检查',
    placeholder: '比如：「评审我最近生成的 google-l5 简历」',
  },
  jobs: {
    label: 'JD 抓取与匹配',
    emoji: '🎯',
    tagline: '从招聘链接抓 JD，分析与你素材的匹配度',
    placeholder: '比如：粘一个招聘链接，或者「分析一下 openai-swe 这个岗位」',
  },
  'job-match': {
    label: '岗位库匹配',
    emoji: '🧲',
    tagline: '拿素材库自动扫岗位库，筛出匹配岗位与差距',
    placeholder: '比如：「只看远程」「换个方向再扫一轮」「把第 2 个抓下来分析」',
  },
  interview: {
    label: '模拟面试',
    emoji: '🎤',
    tagline: '行为题 / 技术题角色扮演 + 反馈',
    placeholder: '比如：「针对 google-l5 模拟一轮 behavioral 面试」',
  },
  coaching: {
    label: '就业辅导',
    emoji: '🧭',
    tagline: '职业方向、薪资协商、跳槽时机等',
    placeholder: '比如：「我现在该不该跳槽？」',
  },
};

/** 工件类型 —— renderer 拿到 artifact chunk 后按 kind 选 icon / 文案。 */
export type ArtifactKind =
  | 'profile'
  | 'experience'
  | 'project'
  | 'jd-target'
  | 'resume-version'
  | 'resume-preview'
  | 'critique-report'
  | 'cover-letter'
  | 'other';

/** 一次工件引用 —— 路径 + 类型 + 标题（标题给卡片显示用，path 是绝对路径或相对于 workspace 的路径）。 */
export type ArtifactRef = {
  kind: ArtifactKind;
  /** 绝对路径，方便右栏直接 fs.read。 */
  path: string;
  /** 显示用文件名（basename）。 */
  title: string;
  /**
   * 这次 artifact 是 agent 读出来的参考资料（read_file）还是写出来的产物
   * （write_file / edit_file / render_resume_pdf / fetch_jd）。
   * read 类是过程信息（折叠到工具调用组里），write 类是产物（显眼卡片
   * + 自动打开右栏预览）。
   */
  source: 'read' | 'write';
};

/** 一份对话的元数据 + 消息历史。持久化到 <profile.dir>/.claude/muicv/conversations/<id>.json。 */
export type Conversation = {
  id: string;
  profileId: string;
  type: ConversationType;
  /** 用户改 / 默认按类型 + 创建日期生成。 */
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
};

/** 列表用的轻量 summary（不含 messages，省 IO）。 */
export type ConversationSummary = Omit<Conversation, 'messages'> & {
  messageCount: number;
};

/**
 * main → renderer 通过 'agent:chunk' IPC 转发的事件类型。
 * 包了 OpenAI Agents SDK 的 RunStreamEvent，做扁平化让 renderer 直接消费。
 */
export type AgentChunk =
  /** assistant 文字流增量（model 边输出边给）。 */
  | { type: 'text-delta'; delta: string }
  /**
   * thinking-mode 模型 (mimo / DeepSeek 系) 的推理过程增量。
   * 不进 ChatMessage 持久化——只用于"思考中"区块的实时展示，
   * 在 message-completed / finish 时被丢弃。
   */
  | { type: 'reasoning-delta'; delta: string }
  /** 一段完整 message_output_item 已确认（用于纠错 / 完整文本）。 */
  | { type: 'message-completed'; text: string }
  /** 工具调用开始：name + 输入参数（JSON 字符串） */
  | {
      type: 'tool-called';
      toolCallId: string;
      toolName: string;
      argsJson: string;
      questionPlacement?: QuestionPlacement;
    }
  /** 工具调用结束：output 字符串（截断 to ~2KB） */
  | { type: 'tool-output'; toolCallId: string; output: string }
  /** 整个 run 结束（reason: 'completed' / 'error' / 'aborted'） */
  | { type: 'finish'; reason: string }
  /** 出错（network / api / parse）。 */
  | { type: 'error'; message: string }
  /**
   * Agent 调 read/write_file 落到约定路径时（versions/* / targets/* / applications/*），
   * runtime 主动推一个 artifact chunk，renderer 在消息流里渲染卡片，
   * 点卡片或后续 agent 再访问该路径都会切右栏到这个文件。
   * source: read（过程参考）/ write（最终产物，会自动开右栏）。
   */
  | { type: 'artifact'; kind: ArtifactKind; path: string; title: string; source: 'read' | 'write' };

export type QuestionAnswerPayload = {
  answer: string | string[];
  customText?: string | undefined;
};
