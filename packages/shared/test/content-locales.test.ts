import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  CONTENT_LOCALES,
  contentLocalePrefix,
  DEFAULT_CONTENT_LOCALE,
  isContentLocale,
} from '../src/content-locales.ts';

describe('content-locales 语言枚举与路径前缀', () => {
  it('默认内容语言为 zh-CN，且全部 9 种语言均通过守卫校验', () => {
    assert.equal(DEFAULT_CONTENT_LOCALE, 'zh-CN');
    assert.equal(CONTENT_LOCALES.length, 9);
    for (const locale of CONTENT_LOCALES) {
      assert.equal(isContentLocale(locale), true);
    }
  });

  it('拒绝网站短码 zh、未支持地区码及非字符串输入', () => {
    for (const invalid of ['zh', 'zh-TW', 'ko', '', null, undefined, 42, {}]) {
      assert.equal(isContentLocale(invalid), false);
    }
  });

  it('contentLocalePrefix 默认语言无前缀，其余语言返回 /<locale>', () => {
    assert.equal(contentLocalePrefix('zh-CN'), '');
    assert.equal(contentLocalePrefix('en'), '/en');
    assert.equal(contentLocalePrefix('ja'), '/ja');
    assert.equal(contentLocalePrefix('pt'), '/pt');
  });
});
