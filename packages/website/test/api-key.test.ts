import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { generateApiKey, hashApiKey, looksLikeApiKey, previewApiKey } from '../lib/api-key.ts';

describe('website API Key 工具', () => {
  it('generateApiKey 生成 mui_ 前缀加 32 位字母数字且互不重复', () => {
    const k1 = generateApiKey();
    const k2 = generateApiKey();
    assert.notEqual(k1, k2);
    assert.equal(k1.length, 36);
    assert.equal(looksLikeApiKey(k1), true);
    assert.equal(looksLikeApiKey(k2), true);
  });

  it('looksLikeApiKey 严格校验前缀、32 位长度与 base62 字符集', () => {
    assert.equal(looksLikeApiKey(`mui_${'A1z9'.repeat(8)}`), true);
    for (const bad of [
      '',
      'sk_12345678901234567890123456789012',
      `mui_${'a'.repeat(31)}`,
      `mui_${'a'.repeat(33)}`,
      `mui_${'a'.repeat(31)}-`,
      `mui_${'a'.repeat(31)}_`,
      null,
      undefined,
      12345,
    ]) {
      assert.equal(looksLikeApiKey(bad), false, String(bad));
    }
  });

  it('previewApiKey 保留前缀与首尾各 4 位字符，对异常短串降级掩码', () => {
    assert.equal(previewApiKey('mui_1234abcdefgh5678ijklmnop9012qrst'), 'mui_1234…qrst');
    assert.equal(previewApiKey('mui_short'), '••••');
    assert.equal(previewApiKey('other_1234567890123456'), '••••');
  });

  it('hashApiKey 输出确定性的 64 位小写十六进制 SHA-256 摘要', async () => {
    const h1 = await hashApiKey('mui_test');
    const h2 = await hashApiKey('mui_test');
    assert.equal(h1, h2);
    assert.match(h1, /^[0-9a-f]{64}$/);
  });
});
