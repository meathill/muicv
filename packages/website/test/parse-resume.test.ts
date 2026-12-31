import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { parseResume } from '../lib/render/parse-resume.ts';

describe('parseResume Markdown 简历解析', () => {
  it('优先使用 frontmatter.title，缺省时依次回退 target 与默认 Resume', async () => {
    const withTitle = await parseResume('---\ntitle: 张三 · 高级前端\ntarget: google-swe\n---\n\n# 张三\n\n正文内容');
    assert.equal(withTitle.title, '张三 · 高级前端');
    assert.equal(withTitle.frontmatter.target, 'google-swe');
    assert.match(withTitle.contentHtml, /<h1>张三<\/h1>/);

    const withTarget = await parseResume('---\ntarget: targets/anthropic.md\n---\n\n## Summary\n\n工程师');
    assert.equal(withTarget.title, 'Resume — targets/anthropic.md');
    assert.match(withTarget.contentHtml, /<h2>Summary<\/h2>/);

    const plain = await parseResume('# 李四\n\n- 主导重构');
    assert.equal(plain.title, 'Resume');
    assert.match(plain.contentHtml, /<li>主导重构<\/li>/);
  });

  it('遇到含 Tab 缩进的非法 YAML frontmatter 时自动剥离头部并降级渲染正文，不抛异常', async () => {
    const brokenYaml = '---\n\ttitle: illegal-tab-key\nsource_files: [unclosed\n---\n\n# 王五\n\n降级后仍能渲染。';
    const parsed = await parseResume(brokenYaml);
    assert.equal(parsed.title, 'Resume');
    assert.deepEqual(parsed.frontmatter, {});
    assert.doesNotMatch(parsed.contentHtml, /source_files/);
    assert.match(parsed.contentHtml, /<h1>王五<\/h1>/);
    assert.match(parsed.contentHtml, /降级后仍能渲染/);
  });
});
