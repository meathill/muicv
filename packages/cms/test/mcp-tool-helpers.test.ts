import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CmsAuthError } from '../mcp/payload-client.ts';
import {
  jsonResult,
  toArticleResult,
  toChangelogResult,
  toPostResult,
  toSkillResult,
  withToolErrors,
} from '../mcp/tool-helpers.ts';

describe('CMS MCP tool-helpers 结果映射与错误封装', () => {
  it('toPostResult 对 zh-CN 省略语言前缀，其余语言拼接 /<locale>', () => {
    const zh = toPostResult({
      id: 1,
      slug: 'resume-tips',
      locale: 'zh-CN',
      section: 'jobs',
      status: 'published',
      title: '简历技巧',
    });
    assert.equal(zh.url, 'https://muicv.com/posts/jobs/resume-tips');
    assert.match(zh.cmsUrl, /\/admin\/collections\/posts\/1$/);

    const en = toPostResult({
      id: 2,
      slug: 'resume-tips',
      locale: 'en',
      section: 'jobs',
      status: 'draft',
      title: 'Resume Tips',
    });
    assert.equal(en.url, 'https://muicv.com/en/posts/jobs/resume-tips');
  });

  it('toSkillResult、toChangelogResult 与 toArticleResult 输出对应站点的公开链接与后台编辑链接', () => {
    const skill = toSkillResult({
      id: 3,
      slug: 'tencent-campus',
      status: 'published',
      title: '腾讯校招',
      publisher: '腾讯招聘',
    });
    assert.equal(skill.url, 'https://muicv.com/skills/tencent-campus');

    const log = toChangelogResult({
      id: 4,
      slug: 'v0-8-0',
      status: 'published',
      title: 'v0.8.0',
      version: '0.8.0',
    });
    assert.equal(log.url, 'https://muicv.com/changelog');

    const dyqr = toArticleResult({
      id: 5,
      site: 'dyqr',
      slug: 'qr-guide',
      locale: 'en',
      status: 'published',
      title: 'QR Guide',
    });
    assert.equal(dyqr.url, 'https://dyqr.net/blog/qr-guide');

    const gamebook = toArticleResult({
      id: 6,
      site: 'gamebook',
      slug: 'story-design',
      locale: 'zh-CN',
      status: 'published',
      title: '互动叙事',
    });
    assert.equal(gamebook.url, 'https://muistory.com/blog/story-design');
  });

  it('withToolErrors 将 CmsAuthError 与常规 Error 转换为 MCP isError 文本结果', async () => {
    const ok = await withToolErrors(async () => jsonResult({ ok: true }));
    assert.equal(ok.isError, undefined);
    assert.deepEqual(JSON.parse(ok.content[0]?.text ?? '{}'), { ok: true });

    const authFail = await withToolErrors(async () => {
      throw new CmsAuthError();
    });
    assert.equal(authFail.isError, true);
    assert.match(authFail.content[0]?.text ?? '', /MUICV_CMS_API_KEY/);

    const genericFail = await withToolErrors(async () => {
      throw new Error('network boom');
    });
    assert.equal(genericFail.isError, true);
    assert.equal(genericFail.content[0]?.text, 'network boom');
  });
});
