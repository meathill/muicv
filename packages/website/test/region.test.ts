import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CURRENCY_COOKIE, getRequestCurrency, isMainlandChina } from '../lib/region.ts';

describe('region 币种偏好与大陆地理位置判定', () => {
  it('getRequestCurrency 仅在 cookie 显式设为 cny/usd 时生效，缺省或非法值一律返回 usd', () => {
    assert.equal(
      getRequestCurrency(new Request('https://muicv.com/pricing', { headers: { 'cf-ipcountry': 'CN' } })),
      'usd',
    );
    assert.equal(
      getRequestCurrency(
        new Request('https://muicv.com/pricing', {
          headers: { cookie: `foo=1; ${CURRENCY_COOKIE}=cny; bar=2` },
        }),
      ),
      'cny',
    );
    assert.equal(
      getRequestCurrency(
        new Request('https://muicv.com/pricing', {
          headers: { cookie: `${CURRENCY_COOKIE}=usd` },
        }),
      ),
      'usd',
    );
    assert.equal(
      getRequestCurrency(
        new Request('https://muicv.com/pricing', {
          headers: { cookie: `${CURRENCY_COOKIE}=eur` },
        }),
      ),
      'usd',
    );
  });

  it('isMainlandChina 只依据 cf-ipcountry 是否为 CN（忽略大小写），与币种 cookie 解耦', () => {
    assert.equal(
      isMainlandChina(new Request('https://muicv.com/download', { headers: { 'cf-ipcountry': 'CN' } })),
      true,
    );
    assert.equal(
      isMainlandChina(new Request('https://muicv.com/download', { headers: { 'cf-ipcountry': 'cn' } })),
      true,
    );
    assert.equal(
      isMainlandChina(
        new Request('https://muicv.com/download', {
          headers: { 'cf-ipcountry': 'US', cookie: `${CURRENCY_COOKIE}=cny` },
        }),
      ),
      false,
    );
    assert.equal(isMainlandChina(new Request('https://muicv.com/download')), false);
  });
});
