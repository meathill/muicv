import type { AttachmentSaveResult } from './chat.ts';

/**
 * 录音 IPC 数据契约（issue #1 M2）。
 * main 端 agent tool 触发录音 → renderer RecordPanel 接收 → 录完回传。
 */
export type AudioRecordingRequest = {
  requestId: string;
  durationLimitSec: number;
};

export type AudioRecordingPayload = {
  /** webm/opus blob 转 base64（不含 data: 前缀）。 */
  audioBase64: string;
  mimeType: string;
  durationMs: number;
  /** 静音段时间戳（毫秒），由 renderer 实时算出，后端不绕一圈再算。 */
  pauses: Array<[number, number]>;
};

export type AudioTranscribeResult = {
  transcript: string;
  durationMs: number;
  language: string;
  fillerCount: number;
  pauseCount: number;
  /** 实际走的 provider；UI 据此区分提示（如本地兜底成功 → 轻量提示「已用本地模型」）。 */
  provider: 'cloud' | 'local' | 'local-fallback';
};

/**
 * 录音失败时把已经录好的 16k mono WAV 一起带回 renderer，
 * 让 UI 提供「重试转写 / 下载录音 / 安装本地模型」三条后路（issue #6）。
 */
export type AudioFailedRecording = {
  /** 16k mono WAV bytes。Electron structured clone 原生支持 Uint8Array，零拷贝。 */
  wav: Uint8Array;
  mimeType: string;
  durationMs: number;
  pauses: Array<[number, number]>;
};

export type AudioRecordOutcome =
  | { ok: true; result: AudioTranscribeResult }
  | { ok: false; reason: 'mic-denied' | 'cancel'; message: string }
  | {
      ok: false;
      reason: 'error';
      message: string;
      /** 录音 OK 但转写失败时存在；mic-denied / cancel 没录到音频，没这个字段。 */
      lastAudio?: AudioFailedRecording;
      /** 本地引擎是否已装好默认模型。renderer 据此决定是否提示「安装本地模型再试」。 */
      localReady?: boolean;
    };

/**
 * mimo-v2.6-flash 全模态分支：录音直接落盘当 audio 附件，跳过 STT 的回执。
 * 成功 = 拿到 AttachmentRef（kind='audio'），renderer push 到 pendingAttachments。
 * 失败比 AudioRecordOutcome 多 'recording-error'，区别于"录音 OK 但转写失败"。
 */
export type AudioAttachOutcome =
  | AttachmentSaveResult
  | { ok: false; reason: 'mic-denied' | 'cancel' | 'recording-error'; message: string };

/**
 * 文件转码 IPC（issue #1 M4）：main 端 transcribe_audio_file 工具读完文件
 * 把字节交给 renderer，renderer 用 OfflineAudioContext 转 16k mono WAV 回传。
 */
export type AudioTranscodeRequest = {
  requestId: string;
  /** 原音频 bytes 的 base64（不含 data: 前缀）。 */
  audioBase64: string;
  /** 原 mime（按文件扩展名推断；让 OfflineAudioContext.decodeAudioData 用）。 */
  mimeType: string;
};

export type AudioTranscodedPayload = {
  /** 转完的 16k mono PCM WAV bytes 的 base64。 */
  wavBase64: string;
  /** 解码后的实际音频时长。 */
  durationMs: number;
};

/**
 * 本地 whisper.cpp 引擎插件状态（issue #1 M3）。
 * 引擎 + 模型按需下载，存 <userData>/whisper-engine/，跟主 app 解耦升版。
 */
export type WhisperModelName = 'base' | 'small';

export type SttPreference = 'cloud' | 'local-preferred' | 'always-ask';

export type WhisperEngineStatus = {
  engine: { installed: boolean; version: string | null; binPath: string | null };
  models: Array<{ name: WhisperModelName; installed: boolean; bytes: number; path: string | null }>;
  preference: SttPreference;
  defaultModel: WhisperModelName;
};

export type WhisperProgressEvent = {
  kind: 'engine' | 'model';
  target: string;
  event: {
    phase: 'download' | 'extract' | 'verify' | 'done';
    fraction: number;
    receivedBytes?: number;
    totalBytes?: number;
  };
};

export type WhisperInstallOutcome = { ok: true; status: WhisperEngineStatus } | { ok: false; message: string };
