import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { CONTENT_LOCALES, type ContentLocale, type PostSection } from '@muicv/shared';

import {
  DEFAULT_OPEN_GRAPH_IMAGE,
  DEFAULT_TWITTER_IMAGE,
  postDetailMetadata,
  postListAlternateLanguages,
  postsListMetadata,
  skillDetailMetadata,
} from '../app/(zh)/(marketing)/_page-meta.ts';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(TEST_DIR, '..');
const APP_DIR = path.join(WEBSITE_DIR, 'app');
const PUBLIC_DIR = path.join(WEBSITE_DIR, 'public');
const PRERENDER_APP_DIR = path.join(WEBSITE_DIR, '.next', 'server', 'app');

const POST_SECTIONS: readonly PostSection[] = ['jobs', 'product', 'guide'];
const NON_ZH_LOCALES: readonly ContentLocale[] = CONTENT_LOCALES.filter(
  (locale): locale is Exclude<ContentLocale, 'zh-CN'> => locale !== 'zh-CN',
);

function collectHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(fullPath));
    } else if (entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function extractTagAttr(html: string, pattern: RegExp): string | undefined {
  return html.match(pattern)?.[1];
}

test('多根布局架构守卫：无顶层 app/layout.tsx 时禁止在 app/ 顶层放置文件约定社交图片（防 localhost:3000 回退）', () => {
  const hasRootLayout = fs.existsSync(path.join(APP_DIR, 'layout.tsx'));
  assert.equal(hasRootLayout, false, '当前站点采用 (zh)/(en)/(locales) 多根布局');

  const rootEntries = fs.readdirSync(APP_DIR);
  const rootSocialFiles = rootEntries.filter(
    (name) => name.startsWith('opengraph-image') || name.startsWith('twitter-image'),
  );
  assert.deepEqual(
    rootSocialFiles,
    [],
    '顶层 app/ 存在 opengraph-image/twitter-image 会在 metadataBase=null 层固化为 http://localhost:3000',
  );

  // 默认社交图必须作为 public 静态资产存在，确保 https://muicv.com/opengraph-image.png 与 /twitter-image.png 返回 200
  const publicOgPath = path.join(PUBLIC_DIR, 'opengraph-image.png');
  const publicTwPath = path.join(PUBLIC_DIR, 'twitter-image.png');
  assert.equal(fs.existsSync(publicOgPath), true, '缺少 public/opengraph-image.png');
  assert.equal(fs.existsSync(publicTwPath), true, '缺少 public/twitter-image.png');
  assert.ok(fs.statSync(publicOgPath).size > 0);
  assert.ok(fs.statSync(publicTwPath).size > 0);

  // 中/外文文章详情页与 Skill 详情页同级必须保留动态 opengraph-image.tsx
  assert.equal(
    fs.existsSync(path.join(APP_DIR, '(zh)', '(marketing)', 'posts', '[section]', '[slug]', 'opengraph-image.tsx')),
    true,
  );
  assert.equal(
    fs.existsSync(path.join(APP_DIR, '(locales)', '[locale]', 'posts', '[section]', '[slug]', 'opengraph-image.tsx')),
    true,
  );
  assert.equal(
    fs.existsSync(path.join(APP_DIR, '(zh)', '(marketing)', 'skills', '[slug]', 'opengraph-image.tsx')),
    true,
  );
});

test('postsListMetadata：9 语言列表页与分区页补齐完整 Open Graph / Twitter 图片且 hreflang 对称互指', () => {
  const expectedIndexLanguages = postListAlternateLanguages();
  assert.equal(Object.keys(expectedIndexLanguages).length, CONTENT_LOCALES.length + 1);
  assert.equal(expectedIndexLanguages['x-default'], '/posts');

  for (const locale of CONTENT_LOCALES) {
    const prefix = locale === 'zh-CN' ? '' : `/${locale}`;
    const expectedSiteName = locale === 'zh-CN' ? 'Mui简历' : 'MuiCV';
    const expectedOgLocale = locale === 'zh-CN' ? 'zh_CN' : locale === 'en' ? 'en_US' : locale;

    const indexMeta = postsListMetadata({
      locale,
      title: `Posts ${locale}`,
      description: `Posts description ${locale}`,
    });

    assert.equal(indexMeta.alternates?.canonical, `${prefix}/posts`);
    assert.deepEqual(indexMeta.alternates?.languages, expectedIndexLanguages);
    assert.equal(indexMeta.openGraph?.url, `https://muicv.com${prefix}/posts`);
    assert.equal(indexMeta.openGraph?.siteName, expectedSiteName);
    assert.equal(indexMeta.openGraph?.locale, expectedOgLocale);
    assert.deepEqual(indexMeta.openGraph?.images, [DEFAULT_OPEN_GRAPH_IMAGE]);
    assert.deepEqual(indexMeta.twitter, {
      card: 'summary_large_image',
      title: `Posts ${locale}`,
      description: `Posts description ${locale}`,
      images: [DEFAULT_TWITTER_IMAGE],
    });
    assert.equal(JSON.stringify(indexMeta).includes('localhost'), false);

    for (const section of POST_SECTIONS) {
      const expectedSectionLanguages = postListAlternateLanguages(section);
      assert.equal(expectedSectionLanguages['x-default'], `/posts/${section}`);

      const sectionMeta = postsListMetadata({
        locale,
        section,
        title: `Section ${section} ${locale}`,
        description: `Section description ${section} ${locale}`,
      });

      assert.equal(sectionMeta.alternates?.canonical, `${prefix}/posts/${section}`);
      assert.deepEqual(sectionMeta.alternates?.languages, expectedSectionLanguages);
      assert.equal(sectionMeta.openGraph?.url, `https://muicv.com${prefix}/posts/${section}`);
      assert.equal(sectionMeta.openGraph?.siteName, expectedSiteName);
      assert.equal(sectionMeta.openGraph?.locale, expectedOgLocale);
      assert.deepEqual(sectionMeta.openGraph?.images, [DEFAULT_OPEN_GRAPH_IMAGE]);
      assert.deepEqual(sectionMeta.twitter, {
        card: 'summary_large_image',
        title: `Section ${section} ${locale}`,
        description: `Section description ${section} ${locale}`,
        images: [DEFAULT_TWITTER_IMAGE],
      });
      assert.equal(JSON.stringify(sectionMeta).includes('localhost'), false);
    }
  }
});

test('postDetailMetadata 与 skillDetailMetadata：声明专属 Twitter 卡片文案且保留动态 OG 图继承链', () => {
  const sampleLanguages = {
    'zh-CN': '/posts/product/deepseek-v4-1-flash-multimodal-upgrade',
    en: '/en/posts/product/deepseek-v4-1-flash-multimodal-upgrade',
    ja: '/ja/posts/product/deepseek-v4-1-flash-multimodal-upgrade',
  };

  for (const locale of CONTENT_LOCALES) {
    const prefix = locale === 'zh-CN' ? '' : `/${locale}`;
    const meta = postDetailMetadata({
      locale,
      post: {
        section: 'product',
        slug: 'deepseek-v4-1-flash-multimodal-upgrade',
        seoTitle: `DeepSeek Upgrade (${locale})`,
        seoDescription: `Multimodal upgrade summary (${locale})`,
        keywords: ['DeepSeek', 'MuiCV'],
        publishedAt: '2026-09-01T00:00:00.000Z',
        updatedAt: '2026-09-02T00:00:00.000Z',
      },
      languages: sampleLanguages,
    });

    const expectedPath = `${prefix}/posts/product/deepseek-v4-1-flash-multimodal-upgrade`;
    assert.equal(meta.alternates?.canonical, expectedPath);
    assert.deepEqual(meta.alternates?.languages, sampleLanguages);
    assert.equal(meta.openGraph?.url, `https://muicv.com${expectedPath}`);
    assert.equal(meta.openGraph?.siteName, locale === 'zh-CN' ? 'Mui简历' : 'MuiCV');
    assert.equal('images' in (meta.openGraph ?? {}), false, '不应硬编码静态图覆盖同级 opengraph-image.tsx');
    assert.deepEqual(meta.twitter, {
      card: 'summary_large_image',
      title: `DeepSeek Upgrade (${locale})`,
      description: `Multimodal upgrade summary (${locale})`,
    });
    assert.equal(JSON.stringify(meta).includes('localhost'), false);
  }

  const skillMeta = skillDetailMetadata({
    slug: 'tencent-campus-recruiting',
    seoTitle: '腾讯校园招聘 Skill',
    seoDescription: '官方来源索引',
    keywords: ['校招', 'Skill'],
    publishedAt: '2026-09-01T00:00:00.000Z',
    updatedAt: '2026-09-02T00:00:00.000Z',
  });
  assert.equal(skillMeta.alternates?.canonical, '/skills/tencent-campus-recruiting');
  assert.equal(skillMeta.openGraph?.url, 'https://muicv.com/skills/tencent-campus-recruiting');
  assert.equal(skillMeta.openGraph?.siteName, 'Mui简历');
  assert.equal(skillMeta.openGraph?.locale, 'zh_CN');
  assert.deepEqual(skillMeta.twitter, {
    card: 'summary_large_image',
    title: '腾讯校园招聘 Skill',
    description: '官方来源索引',
  });
});

test('预渲染 HTML 产物核验（issue #30）：全站 0 处 localhost:3000，8 个非中文 locale 的 /posts 子树图片全部指向 https://muicv.com/', (t) => {
  if (!fs.existsSync(PRERENDER_APP_DIR)) {
    t.skip('尚未执行 next build，跳过预渲染 HTML 产物断言');
    return;
  }

  const htmlFiles = collectHtmlFiles(PRERENDER_APP_DIR);
  assert.ok(htmlFiles.length > 0, '预渲染目录中应有 HTML 产物');

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(PRERENDER_APP_DIR, file);
    assert.equal(html.includes('localhost:3000'), false, `${rel} 仍包含 localhost:3000`);
  }

  for (const locale of NON_ZH_LOCALES) {
    const listRoutes = [
      `${locale}/posts.html`,
      `${locale}/posts/jobs.html`,
      `${locale}/posts/product.html`,
      `${locale}/posts/guide.html`,
    ];
    for (const rel of listRoutes) {
      const fullPath = path.join(PRERENDER_APP_DIR, rel);
      assert.equal(fs.existsSync(fullPath), true, `缺少预渲染列表/分区页 ${rel}`);
      const html = fs.readFileSync(fullPath, 'utf8');
      const expectedUrl = `https://muicv.com/${rel.replace(/\.html$/, '')}`;
      assert.equal(extractTagAttr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/), expectedUrl, rel);
      assert.equal(extractTagAttr(html, /<meta\s+property="og:url"\s+content="([^"]+)"/), expectedUrl, rel);
      assert.equal(
        extractTagAttr(html, /<meta\s+property="og:image"\s+content="([^"]+)"/),
        'https://muicv.com/opengraph-image.png',
        rel,
      );
      assert.equal(
        extractTagAttr(html, /<meta\s+name="twitter:image"\s+content="([^"]+)"/),
        'https://muicv.com/twitter-image.png',
        rel,
      );
      assert.equal(extractTagAttr(html, /<meta\s+name="twitter:card"\s+content="([^"]+)"/), 'summary_large_image', rel);
    }

    const detailRel = `${locale}/posts/product/deepseek-v4-1-flash-multimodal-upgrade.html`;
    const detailPath = path.join(PRERENDER_APP_DIR, detailRel);
    if (fs.existsSync(detailPath)) {
      const html = fs.readFileSync(detailPath, 'utf8');
      const expectedPrefix = `https://muicv.com/${locale}/posts/product/deepseek-v4-1-flash-multimodal-upgrade/opengraph-image`;
      const ogImage = extractTagAttr(html, /<meta\s+property="og:image"\s+content="([^"]+)"/);
      const twImage = extractTagAttr(html, /<meta\s+name="twitter:image"\s+content="([^"]+)"/);
      assert.ok(ogImage?.startsWith(expectedPrefix), `${detailRel} og:image 应指向动态图，实际为 ${ogImage}`);
      assert.equal(twImage, ogImage, `${detailRel} twitter:image 应复用动态文章 OG 图`);
    }
  }
});
