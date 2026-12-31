import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  isMuicvApiKeyFormat,
  MUICV_API_KEY_BODY_LENGTH,
  MUICV_API_KEY_PATTERN,
  MUICV_API_KEY_PREFIX,
} from '../src/api-key.ts';
import { sha256Hex } from '../src/jd.ts';

describe('shared api-key 常量与 sha256Hex', () => {
  it('MUICV_API_KEY_PATTERN 与 isMuicvApiKeyFormat 严格匹配 36 位 mui_ 字母数字串', () => {
    const valid = `${MUICV_API_KEY_PREFIX}${'aB39'.repeat(MUICV_API_KEY_BODY_LENGTH / 4)}`;
    assert.equal(MUICV_API_KEY_PATTERN.test(valid), true);
    assert.equal(isMuicvApiKeyFormat(valid), true);

    for (const invalid of ['', 'mui_short', `mui_${'a'.repeat(31)}_`, `sk_${'a'.repeat(32)}`, null, undefined, 123]) {
      assert.equal(isMuicvApiKeyFormat(invalid), false);
    }
  });

  it('sha256Hex 与标准 NIST SHA-256 向量完全一致', async () => {
    assert.equal(await sha256Hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});
