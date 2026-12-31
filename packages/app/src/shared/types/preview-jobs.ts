import type { JobSearchResponse } from '@muicv/shared';

export type PhotoUploadInput = {
  name: string;
  mimeType: string;
  bytes: Uint8Array;
};

export type PreviewApiFailure = { ok: false; status: number; message: string };

export type PhotoUploadResult =
  | { ok: true; url: string; key: string; contentType: string; size: number; createdAt: number }
  | PreviewApiFailure;

export type PhotoHistoryItem = {
  id: number;
  r2Key: string;
  url: string;
  contentType: string;
  sizeBytes: number;
  originalName: string | null;
  createdAt: number;
};

export type PhotoHistoryResult = { ok: true; items: PhotoHistoryItem[] } | PreviewApiFailure;

export type MediaDeleteAllResult =
  | { ok: true; deletedMedia: number; deletedPhotos: number; deletedObjects: number }
  | PreviewApiFailure;

export type CreatePreviewInput = {
  /** TemplateResumeData JSON（双语结构化） */
  resumeJson: unknown;
  /** t1-classic … t12-executive */
  template: string;
  lang?: 'zh' | 'en';
  accent?: string;
  shareMode?: 'link' | 'public';
  ttlDays?: 1 | 7 | 30;
};

export type CreatePreviewResult =
  | {
      ok: true;
      token: string;
      url: string;
      template: string;
      lang: 'zh' | 'en';
      shareMode: 'link' | 'public';
      expiresAt: number;
    }
  | PreviewApiFailure;

/** 岗位搜索面板（main 代理 /jobs/search）。 */
export type JobSearchResult = { ok: true; data: JobSearchResponse } | { ok: false; status: number; error: string };
export type JobDetailResult = { ok: true; markdown: string } | { ok: false; error: string };
export type JobImportResult = { ok: true; targetPath: string } | { ok: false; error: string };
