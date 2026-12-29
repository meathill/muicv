import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { MIGRATED_MUISTORY_GUIDE_SLUGS, MUISTORY_BLOG_BASE_URL, WEBSITE_REDIRECTS } from '../lib/redirects.ts';
import nextConfig from '../next.config.ts';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROUTES_MANIFEST_PATH = path.resolve(TEST_DIR, '..', '.next', 'routes-manifest.json');

type ManifestRedirect = {
  source: string;
  destination: string;
  internal?: boolean;
  statusCode: number;
  regex: string;
};

test('next.config redirects() 与 WEBSITE_REDIRECTS 同源且 source 唯一无冲突', async () => {
  assert.equal(typeof nextConfig.redirects, 'function');
  const configured = await nextConfig.redirects?.();
  assert.deepEqual(configured, WEBSITE_REDIRECTS);

  const sources = WEBSITE_REDIRECTS.map((rule) => rule.source);
  assert.equal(new Set(sources).size, sources.length, 'redirect source 不可重复');
  for (const source of sources) {
    assert.equal(source.startsWith('/'), true, `source 必须以 / 开头: ${source}`);
  }
});

test('issue #31：4 个已迁移游戏书指南中英文 URL 均返回 301 并单跳指向 muistory.com/blog/<slug>', () => {
  const expectedPairs = [
    ['/posts/guide/ai-agent-gamebook-creation-guide', 'https://muistory.com/blog/ai-agent-gamebook-creation-guide'],
    ['/en/posts/guide/ai-agent-gamebook-creation-guide', 'https://muistory.com/blog/ai-agent-gamebook-creation-guide'],
    [
      '/posts/guide/how-to-create-interactive-fiction-with-markdown',
      'https://muistory.com/blog/how-to-create-interactive-fiction-with-markdown',
    ],
    [
      '/en/posts/guide/how-to-create-interactive-fiction-with-markdown',
      'https://muistory.com/blog/how-to-create-interactive-fiction-with-markdown',
    ],
  ] as const;

  for (const [source, expectedDestination] of expectedPairs) {
    const rule = WEBSITE_REDIRECTS.find((item) => item.source === source);
    assert.ok(rule, `缺少 ${source} 的重定向规则`);
    assert.equal(rule.destination, expectedDestination);
    assert.equal('statusCode' in rule && rule.statusCode, 301, `${source} 必须显式返回 HTTP 301`);
    assert.equal('permanent' in rule, false, `${source} 不应同时设置 permanent 以免状态码歧义`);
    // 目标站 /en/blog/* 为 404、/zh/blog/* 为 307，禁止指向带语言前缀的无效或二次跳转路径
    assert.equal(rule.destination.includes('/en/blog/'), false);
    assert.equal(rule.destination.includes('/zh/blog/'), false);
    assert.equal(rule.destination.startsWith(`${MUISTORY_BLOG_BASE_URL}/`), true);
  }

  assert.equal(MIGRATED_MUISTORY_GUIDE_SLUGS.length, 2);
});

test('issue #28 既有 /create 与 /en/create 重定向保持不回归，且不误覆盖其他 locale 或现存指南路由', () => {
  const zhCreate = WEBSITE_REDIRECTS.find((item) => item.source === '/create');
  const enCreate = WEBSITE_REDIRECTS.find((item) => item.source === '/en/create');
  assert.deepEqual(zhCreate, { source: '/create', destination: '/download', permanent: true });
  assert.deepEqual(enCreate, { source: '/en/create', destination: '/en/download', permanent: true });

  const untouchedPaths = [
    '/posts',
    '/posts/guide',
    '/en/posts/guide',
    '/posts/guide/how-to-optimize-resume-for-ats',
    '/en/posts/guide/how-to-optimize-resume-for-ats',
    '/ja/posts/guide/ai-agent-gamebook-creation-guide',
    '/de/posts/guide/how-to-create-interactive-fiction-with-markdown',
  ];
  for (const untouched of untouchedPaths) {
    assert.equal(
      WEBSITE_REDIRECTS.some((item) => item.source === untouched),
      false,
      `${untouched} 不应被重定向规则拦截`,
    );
  }
});

test('routes-manifest 产物核验：4 条指南重定向在构建产物中固化为 301 且正则不误伤合法路由', (t) => {
  if (!fs.existsSync(ROUTES_MANIFEST_PATH)) {
    t.skip('尚未执行 next build，跳过 routes-manifest 产物断言');
    return;
  }

  const manifest = JSON.parse(fs.readFileSync(ROUTES_MANIFEST_PATH, 'utf8')) as {
    redirects?: ManifestRedirect[];
  };
  const customRedirects = (manifest.redirects ?? []).filter((item) => !item.internal);

  // 构建产物尚未包含新规则前由后续重构建验证；构建完成后必须完整包含 6 条自定义规则
  assert.equal(customRedirects.length, WEBSITE_REDIRECTS.length, 'routes-manifest 自定义重定向数量应与配置一致');

  for (const slug of MIGRATED_MUISTORY_GUIDE_SLUGS) {
    const expectedDestination = `${MUISTORY_BLOG_BASE_URL}/${slug}`;
    for (const source of [`/posts/guide/${slug}`, `/en/posts/guide/${slug}`]) {
      const compiled = customRedirects.find((item) => item.source === source);
      assert.ok(compiled, `routes-manifest 缺少 ${source}`);
      assert.equal(compiled.statusCode, 301);
      assert.equal(compiled.destination, expectedDestination);

      const regex = new RegExp(compiled.regex);
      assert.equal(regex.test(source), true, `${source} 应命中编译正则`);
      assert.equal(regex.test(`${source}/`), true, `${source}/ 应兼容尾部斜杠匹配`);
      assert.equal(regex.test(`${source}-extra`), false, `${source}-extra 不应误命中`);
    }
  }

  const untouchedRoutes = [
    '/posts/guide',
    '/en/posts/guide',
    '/posts/guide/how-to-optimize-resume-for-ats',
    '/posts/jobs/ai-resume-tips-for-developers',
    '/ja/posts/guide/ai-agent-gamebook-creation-guide',
    '/ja/posts/guide/how-to-create-interactive-fiction-with-markdown',
  ];
  for (const route of untouchedRoutes) {
    const matched = customRedirects.find((item) => new RegExp(item.regex).test(route));
    assert.equal(matched, undefined, `${route} 被 ${matched?.source} 误拦截`);
  }
});
