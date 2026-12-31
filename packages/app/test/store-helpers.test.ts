import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  clampRightWidth,
  deriveActiveProfile,
  onboardingDraftFor,
  onboardingTitle,
  RIGHT_WIDTH_MAX,
  RIGHT_WIDTH_MIN,
  toSummary,
  translateWriteError,
} from '../src/renderer/lib/store-helpers.ts';
import { DEFAULT_CONFIG } from '../src/shared/types.ts';

describe('store-helpers 纯函数与边界保护', () => {
  it('clampRightWidth 将宽度限制在 [320, 900] 区间内', () => {
    assert.equal(clampRightWidth(100), RIGHT_WIDTH_MIN);
    assert.equal(clampRightWidth(480), 480);
    assert.equal(clampRightWidth(1400), RIGHT_WIDTH_MAX);
  });

  it('translateWriteError 对已知错误码输出友好中文，未知错误码保留原始码提示', () => {
    assert.equal(translateWriteError('protected-dir'), '不能编辑 .claude/ 内的文件');
    assert.equal(translateWriteError('too-large'), '文件超过 1MB 上限');
    assert.equal(translateWriteError('custom-err'), '写入失败：custom-err');
  });

  it('deriveActiveProfile 按 activeProfileId 定位档案，缺失或失配时返回 null', () => {
    assert.equal(deriveActiveProfile(DEFAULT_CONFIG), null);
    const p1 = { id: 'p1', name: '默认', dir: '/tmp/p1', createdAt: 1, defaultTemplate: null };
    assert.deepEqual(deriveActiveProfile({ ...DEFAULT_CONFIG, profiles: [p1], activeProfileId: 'p1' }), p1);
    assert.equal(deriveActiveProfile({ ...DEFAULT_CONFIG, profiles: [p1], activeProfileId: 'p2' }), null);
  });

  it('toSummary 剥离完整消息数组并准确统计 messageCount', () => {
    const summary = toSummary({
      id: 'c1',
      profileId: 'p1',
      type: 'core',
      title: '记录职业生涯',
      createdAt: 100,
      updatedAt: 200,
      messages: [
        { id: 'm1', role: 'user', content: 'hi', createdAt: 101 },
        { id: 'm2', role: 'assistant', content: 'hello', createdAt: 102 },
      ],
    });
    assert.equal('messages' in summary, false);
    assert.equal(summary.messageCount, 2);
  });

  it('onboardingTitle 与 onboardingDraftFor 覆盖全部三种首次引导起点', () => {
    for (const start of ['resume', 'experience', 'blank'] as const) {
      assert.ok(onboardingTitle(start).length > 0);
      assert.ok(onboardingDraftFor(start).length > 10);
    }
  });
});
