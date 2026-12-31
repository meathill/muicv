import { sha256Hex } from './jd.ts';

/**
 * 简历素材云同步常量 + 校验 + hash 工具。website / api 两端共用。
 *
 * 同步语义：用户在 muicv-sync skill 里把整个本地工作目录里的素材文件作为一份完整快照
 * push 到云端。两条路径并存：
 *   - 明文路径（POST /resume/sync）：服务端按文件存 JSON，dashboard 上能看到文件列表
 *     + 历史 diff。**仅接受 .md 文件**——图片走加密路径。
 *   - 加密路径（POST /resume/sync/blob）：客户端 zip + 密码加密整包上传，服务端只看密文
 *     blob + 一段不带敏感内容的 summary，dashboard 上只能下载 .zip 自己解密。
 *
 * 服务端只做基础校验（路径合法 / 大小上限 / 文件数上限）；忽略 `.git/` 等隐藏目录的责任
 * 在 skill 端，因为 skill 才知道工作目录的实际形态。
 */

/** 明文路径单次 push 的总字节上限。带照片场景下 50 MB 通常够用；再大就走加密路径或清理。 */
export const RESUME_SYNC_MAX_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

/** 明文路径单次 push 的文件数上限。 */
export const RESUME_SYNC_MAX_FILE_COUNT = 1000;

/** 加密路径单次上传的 blob 上限。明文 50 MB + 加密 / 元数据余量。 */
export const RESUME_SYNC_BLOB_MAX_SIZE_BYTES = 60 * 1024 * 1024; // 60 MB

/** 加密路径 summary 字段最大字符数（UTF-16 长度，跟 .length 一致）。 */
export const RESUME_SYNC_BLOB_SUMMARY_MAX_LEN = 500;

/** 历史快照保留份数。每次 push 前活动版搬到 history，超出此数按 archivedAt 升序删旧。 */
export const RESUME_SYNC_HISTORY_KEEP = 5;

export type ResumeSyncPayload = {
  files: Record<string, string>;
};

export type ResumeSyncValidation = { ok: true; sizeBytes: number; fileCount: number } | { ok: false; error: string };

export function validateResumeSyncPayload(payload: unknown): ResumeSyncValidation {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, error: 'invalid payload: expected object with files map' };
  }
  const obj = payload as { files?: unknown };
  if (!obj.files || typeof obj.files !== 'object' || Array.isArray(obj.files)) {
    return { ok: false, error: 'invalid payload: files must be an object' };
  }
  const entries = Object.entries(obj.files as Record<string, unknown>);
  if (entries.length === 0) {
    return { ok: false, error: 'no files to sync' };
  }
  if (entries.length > RESUME_SYNC_MAX_FILE_COUNT) {
    return { ok: false, error: `too many files (max ${RESUME_SYNC_MAX_FILE_COUNT})` };
  }

  const encoder = new TextEncoder();
  let sizeBytes = 0;
  for (const [path, content] of entries) {
    if (typeof content !== 'string') {
      return { ok: false, error: `file "${path}": content must be string` };
    }
    const pathError = validateRelativeMarkdownPath(path);
    if (pathError) return { ok: false, error: pathError };
    sizeBytes += encoder.encode(content).length;
    if (sizeBytes > RESUME_SYNC_MAX_SIZE_BYTES) {
      return { ok: false, error: `total size exceeds ${RESUME_SYNC_MAX_SIZE_BYTES} bytes` };
    }
  }
  return { ok: true, sizeBytes, fileCount: entries.length };
}

function validateRelativeMarkdownPath(path: string): string | null {
  if (!path) return 'empty path not allowed';
  if (path.length > 200) return `path too long: ${path.slice(0, 50)}…`;
  if (path.startsWith('/')) return `path must be relative: ${path}`;
  if (path.includes('..')) return `path must not contain "..": ${path}`;
  if (path.includes('\0')) return `path contains null byte: ${path}`;
  if (!path.endsWith('.md'))
    return `only .md files are supported on the plaintext path; use the encrypted blob path for images: ${path}`;
  return null;
}

/**
 * 内容稳定哈希——按 path 字典序拼起来 SHA-256。两端 push 同样内容应得到相同 hash，
 * dashboard 上能用它判断是否「跟本地一致」。
 */
export async function hashResumeFiles(files: Record<string, string>): Promise<string> {
  const keys = Object.keys(files).sort();
  const parts: string[] = [];
  for (const k of keys) {
    parts.push(`${k} ${files[k]} `);
  }
  return sha256Hex(parts.join(''));
}

/**
 * 校验 blob summary 字段（用户随 push 上传的快照描述，dashboard 上展示给用户自己看）。
 * 不做语义检查——服务端只看长度和不可见控制字符。
 */
export function validateBlobSummary(summary: unknown): { ok: true; summary: string } | { ok: false; error: string } {
  if (typeof summary !== 'string') {
    return { ok: false, error: 'summary must be a string' };
  }
  if (summary.length > RESUME_SYNC_BLOB_SUMMARY_MAX_LEN) {
    return { ok: false, error: `summary too long (max ${RESUME_SYNC_BLOB_SUMMARY_MAX_LEN} chars)` };
  }
  // 控制字符（含换行 / tab）阻挡：summary 是单行展示文本，且防止日志 / ANSI escape 注入
  // biome-ignore lint/suspicious/noControlCharactersInRegex: intentional control-char filter
  if (/[\x00-\x1F\x7F]/.test(summary)) {
    return { ok: false, error: 'summary contains control characters' };
  }
  return { ok: true, summary };
}
