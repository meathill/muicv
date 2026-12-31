import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Hono } from 'hono';

import app from '../src/app.ts';
import { toErrorMessage } from '../src/lib/error-message.ts';
import { readJsonBody } from '../src/lib/json-body.ts';

const ctx = { waitUntil() {}, passThroughOnException() {} } as unknown as ExecutionContext;

function withMockFetch(handler: (url: string) => Response): () => void {
  const original = globalThis.fetch;
  globalThis.fetch = async (input: string | URL | Request) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    return handler(url);
  };
  return function restore() {
    globalThis.fetch = original;
  };
}

function makeEnv(cmsUrl?: string): Record<string, unknown> {
  return {
    ...(cmsUrl ? { MUICV_CMS_URL: cmsUrl } : {}),
  };
}

describe('API 公开内容路由（/skills、/posts、/changelog）', () => {
  it('GET /skills/:slug 不存在时返回 404 skill-not-found', async () => {
    const restore = withMockFetch(() => Response.json({ docs: [] }));
    try {
      const res = await app.request('/skills/non-existent', undefined, makeEnv(), ctx);
      assert.equal(res.status, 404);
      assert.deepEqual(await res.json(), { error: 'skill-not-found' });
    } finally {
      restore();
    }
  });

  it('GET /posts 非法 section 返回 400 invalid-section', async () => {
    const res = await app.request('/posts?section=unknown', undefined, makeEnv(), ctx);
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: 'invalid-section' });
  });

  it('GET /posts 按 locale 生成对应 URL 前缀，非法 locale 回落 zh-CN 无前缀', async () => {
    const urls: string[] = [];
    const restore = withMockFetch((url) => {
      urls.push(url);
      const parsed = new URL(url);
      const queriedLocale = parsed.searchParams.get('where[locale][equals]') ?? 'zh-CN';
      return Response.json({
        docs: [
          {
            slug: 'hello-world',
            locale: queriedLocale,
            section: 'product',
            status: 'published',
            title: 'Hello',
            summary: 'Summary',
            bodyMarkdown: '## Body',
            author: 'Mui简历',
            seoTitle: 'Hello',
            seoDescription: 'Summary description',
            tags: [{ value: 'release' }],
            publishedAt: '2026-10-01',
            updatedAt: '2026-10-02T00:00:00.000Z',
          },
        ],
      });
    });

    try {
      const jaRes = await app.request('/posts?locale=ja', undefined, makeEnv('https://cms.test'), ctx);
      assert.equal(jaRes.status, 200);
      const jaBody = (await jaRes.json()) as { posts: Array<{ url: string; locale: string }> };
      assert.equal(jaBody.posts[0]?.locale, 'ja');
      assert.equal(jaBody.posts[0]?.url, 'https://muicv.com/ja/posts/product/hello-world');
      assert.ok(urls[0]?.startsWith('https://cms.test/api/posts'));

      const fallbackRes = await app.request('/posts?locale=bad', undefined, makeEnv(), ctx);
      assert.equal(fallbackRes.status, 200);
      const fallbackBody = (await fallbackRes.json()) as { posts: Array<{ url: string; locale: string }> };
      assert.equal(fallbackBody.posts[0]?.locale, 'zh-CN');
      assert.equal(fallbackBody.posts[0]?.url, 'https://muicv.com/posts/product/hello-world');
    } finally {
      restore();
    }
  });

  it('GET /posts/:section/:slug 校验 section、处理 404 并拼接多语言详情 URL', async () => {
    const badSection = await app.request('/posts/invalid/foo', undefined, makeEnv(), ctx);
    assert.equal(badSection.status, 400);
    assert.deepEqual(await badSection.json(), { error: 'invalid-section' });

    const restoreMissing = withMockFetch(() => Response.json({ docs: [] }));
    try {
      const notFound = await app.request('/posts/guide/missing', undefined, makeEnv(), ctx);
      assert.equal(notFound.status, 404);
      assert.deepEqual(await notFound.json(), { error: 'post-not-found' });
    } finally {
      restoreMissing();
    }

    const restoreFound = withMockFetch(() =>
      Response.json({
        docs: [
          {
            slug: 'resume-guide',
            locale: 'en',
            section: 'guide',
            status: 'published',
            title: 'Resume Guide',
            summary: 'How to write a resume',
            bodyMarkdown: '## Intro',
            author: 'MuiCV',
            seoTitle: 'Resume Guide',
            seoDescription: 'How to write a resume',
            publishedAt: '2026-10-01',
          },
        ],
      }),
    );
    try {
      const ok = await app.request('/posts/guide/resume-guide?locale=en', undefined, makeEnv(), ctx);
      assert.equal(ok.status, 200);
      const body = (await ok.json()) as { slug: string; url: string };
      assert.equal(body.slug, 'resume-guide');
      assert.equal(body.url, 'https://muicv.com/en/posts/guide/resume-guide');
    } finally {
      restoreFound();
    }
  });

  it('GET /changelog 返回已发布更新日志列表', async () => {
    const restore = withMockFetch(() =>
      Response.json({
        docs: [
          {
            slug: 'v0-8-0',
            status: 'published',
            title: 'v0.8.0 发布',
            version: '0.8.0',
            summary: '多标签预览与模板扩充',
            bodyMarkdown: '## 亮点',
            publishedAt: '2026-11-10',
          },
        ],
      }),
    );
    try {
      const res = await app.request('/changelog', undefined, makeEnv(), ctx);
      assert.equal(res.status, 200);
      const body = (await res.json()) as { items: Array<{ slug: string; version: string }> };
      assert.equal(body.items.length, 1);
      assert.equal(body.items[0]?.version, '0.8.0');
    } finally {
      restore();
    }
  });
});

describe('API 基础工具（readJsonBody 与 toErrorMessage）', () => {
  it('toErrorMessage 统一提取 Error.message 并对非 Error 值退化为字符串', () => {
    assert.equal(toErrorMessage(new Error('boom')), 'boom');
    assert.equal(toErrorMessage('plain-error'), 'plain-error');
    assert.equal(toErrorMessage(500), '500');
    assert.equal(toErrorMessage(null), 'null');
  });

  it('readJsonBody 校验 Content-Type 与合法 JSON 并统一返回 400 错误文案', async () => {
    const mini = new Hono();
    mini.post('/echo', async (c) => {
      const parsed = await readJsonBody<{ ok: boolean }>(c);
      if (!parsed.ok) return parsed.response;
      return c.json(parsed.body);
    });

    const wrongType = await mini.request('/echo', {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: '{"ok":true}',
    });
    assert.equal(wrongType.status, 400);
    assert.match(((await wrongType.json()) as { error: string }).error, /application\/json/);

    const badJson = await mini.request('/echo', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: '{invalid',
    });
    assert.equal(badJson.status, 400);
    assert.match(((await badJson.json()) as { error: string }).error, /合法 JSON/);

    const valid = await mini.request('/echo', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: '{"ok":true}',
    });
    assert.equal(valid.status, 200);
    assert.deepEqual(await valid.json(), { ok: true });
  });
});
