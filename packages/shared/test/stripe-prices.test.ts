import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SUBSCRIPTION_PLANS, TOPUP_PACKS } from '../src/pricing.ts';
import {
  LEGACY_CNY_SUBSCRIPTION_PRICES,
  planFromPriceId,
  planKeyToPriceId,
  priceIdToCycleTokens,
  priceIdToPlanInterval,
  priceIdToTopupTokens,
  STRIPE_SUBSCRIPTION_PRICES,
  STRIPE_TOPUP_PRICES,
  SUBSCRIPTION_PRICE_META,
  TOPUP_PRICE_META,
  topupPackToPriceId,
} from '../src/stripe-prices.ts';

describe('stripe-prices 注册表与反查契约', () => {
  it('所有可售与历史遗留 Stripe priceId 全局唯一且格式合法', () => {
    const ids: string[] = [
      STRIPE_SUBSCRIPTION_PRICES.pro.monthly,
      STRIPE_SUBSCRIPTION_PRICES.pro.yearly,
      STRIPE_SUBSCRIPTION_PRICES.max.monthly,
      STRIPE_SUBSCRIPTION_PRICES.max.yearly,
      LEGACY_CNY_SUBSCRIPTION_PRICES.pro?.monthly ?? '',
      LEGACY_CNY_SUBSCRIPTION_PRICES.pro?.yearly ?? '',
      LEGACY_CNY_SUBSCRIPTION_PRICES.max?.monthly ?? '',
      LEGACY_CNY_SUBSCRIPTION_PRICES.max?.yearly ?? '',
      STRIPE_TOPUP_PRICES.small.usd,
      STRIPE_TOPUP_PRICES.small.cny,
      STRIPE_TOPUP_PRICES.medium.usd,
      STRIPE_TOPUP_PRICES.medium.cny,
      STRIPE_TOPUP_PRICES.large.usd,
      STRIPE_TOPUP_PRICES.large.cny,
    ];
    for (const id of ids) {
      assert.match(id, /^price_[A-Za-z0-9]+$/);
    }
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(SUBSCRIPTION_PRICE_META.size, 8);
    assert.equal(TOPUP_PRICE_META.size, 6);
  });

  it('USD 订阅正向与反向映射互逆，并能准确换算单周期 token', () => {
    for (const plan of ['pro', 'max'] as const) {
      for (const interval of ['monthly', 'yearly'] as const) {
        const priceId = planKeyToPriceId(plan, interval);
        assert.equal(planFromPriceId(priceId), plan);
        assert.deepEqual(priceIdToPlanInterval(priceId), { plan, interval });
        assert.equal(priceIdToCycleTokens(priceId), SUBSCRIPTION_PLANS[plan][interval].tokens);
      }
    }
  });

  it('历史 CNY 订阅 priceId 虽不在可售表，仍能反查档位与续费 token，避免存量订户静默丢账', () => {
    for (const plan of ['pro', 'max'] as const) {
      for (const interval of ['monthly', 'yearly'] as const) {
        const legacyId = LEGACY_CNY_SUBSCRIPTION_PRICES[plan]?.[interval];
        assert.ok(legacyId);
        assert.equal(SUBSCRIPTION_PRICE_META.get(legacyId)?.currency, 'cny');
        assert.equal(planFromPriceId(legacyId), plan);
        assert.deepEqual(priceIdToPlanInterval(legacyId), { plan, interval });
        assert.equal(priceIdToCycleTokens(legacyId), SUBSCRIPTION_PLANS[plan][interval].tokens);
      }
    }
  });

  it('补充包 USD 与 CNY 同档返回相同 token 数，且订阅与补充包表互不串台', () => {
    for (const pack of ['small', 'medium', 'large'] as const) {
      const usdId = topupPackToPriceId(pack, 'usd');
      const cnyId = topupPackToPriceId(pack, 'cny');
      assert.equal(priceIdToTopupTokens(usdId), TOPUP_PACKS[pack].tokens);
      assert.equal(priceIdToTopupTokens(cnyId), TOPUP_PACKS[pack].tokens);
      assert.equal(planFromPriceId(usdId), null);
      assert.equal(priceIdToCycleTokens(usdId), null);
    }
    const subId = planKeyToPriceId('pro', 'monthly');
    assert.equal(priceIdToTopupTokens(subId), null);
  });

  it('未知 priceId 一律返回 null', () => {
    assert.equal(planFromPriceId('price_unknown'), null);
    assert.equal(priceIdToPlanInterval('price_unknown'), null);
    assert.equal(priceIdToCycleTokens('price_unknown'), null);
    assert.equal(priceIdToTopupTokens('price_unknown'), null);
  });
});
