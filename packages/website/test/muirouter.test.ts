import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { fetchMuirouterBalance } from '../lib/muirouter.ts';

function withMockFetch(handler: (init?: RequestInit) => Response | Promise<Response>): () => void {
  const original = globalThis.fetch;
  globalThis.fetch = async (_input: string | URL | Request, init?: RequestInit) => handler(init);
  return function restore() {
    globalThis.fetch = original;
  };
}

describe('fetchMuirouterBalance MCP 协议解析与错误映射', () => {
  it('优先解析 structuredContent（分单位字段）并携带 Bearer 认证头', async () => {
    let authHeader: string | undefined;
    const restore = withMockFetch((init) => {
      const headers = new Headers(init?.headers);
      authHeader = headers.get('Authorization') ?? undefined;
      return Response.json({
        jsonrpc: '2.0',
        id: 1,
        result: {
          structuredContent: {
            currency: 'USD',
            balance_cents: 2580,
            total_topped_up_cents: 5000,
            total_spent_cents: 2420,
            updated_at: '2026-10-01T12:00:00.000Z',
          },
        },
      });
    });

    try {
      const res = await fetchMuirouterBalance('tok_123');
      assert.equal(authHeader, 'Bearer tok_123');
      assert.equal(res.status, 'ok');
      if (res.status === 'ok') {
        assert.equal(res.balance.currency, 'USD');
        assert.equal(res.balance.balanceCents, 2580);
        assert.equal(res.balance.lifetimeToppedUpCents, 5000);
        assert.equal(res.balance.lifetimeSpentCents, 2420);
        assert.equal(res.balance.updatedAt.toISOString(), '2026-10-01T12:00:00.000Z');
      }
    } finally {
      restore();
    }
  });

  it('structuredContent 缺省时回退解析 content[].text 中的元单位字符串与 SSE 流响应', async () => {
    const ssePayload = [
      'event: message',
      `data: ${JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        result: {
          content: [{ type: 'text', text: JSON.stringify({ balance: '12.34', total_spent: 1.5 }) }],
        },
      })}`,
      '',
      '',
    ].join('\n');

    const restore = withMockFetch(
      () =>
        new Response(ssePayload, {
          status: 200,
          headers: { 'content-type': 'text/event-stream' },
        }),
    );

    try {
      const res = await fetchMuirouterBalance('tok_sse');
      assert.equal(res.status, 'ok');
      if (res.status === 'ok') {
        assert.equal(res.balance.currency, 'CNY');
        assert.equal(res.balance.balanceCents, 1234);
        assert.equal(res.balance.lifetimeSpentCents, 150);
        assert.equal(res.balance.lifetimeToppedUpCents, null);
      }
    } finally {
      restore();
    }
  });

  it('准确映射 HTTP 401/403 → invalid、404 → pending、JSON-RPC -32001 → invalid 及网络错误 → error', async () => {
    const restore401 = withMockFetch(() => new Response('unauthorized', { status: 401 }));
    try {
      assert.equal((await fetchMuirouterBalance('bad')).status, 'invalid');
    } finally {
      restore401();
    }

    const restore404 = withMockFetch(() => new Response('not found', { status: 404 }));
    try {
      assert.equal((await fetchMuirouterBalance('tok')).status, 'pending');
    } finally {
      restore404();
    }

    const restoreRpcAuth = withMockFetch(() =>
      Response.json({ jsonrpc: '2.0', id: 1, error: { code: -32001, message: 'Token revoked' } }),
    );
    try {
      assert.equal((await fetchMuirouterBalance('tok')).status, 'invalid');
    } finally {
      restoreRpcAuth();
    }

    const restoreToolErr = withMockFetch(() =>
      Response.json({
        jsonrpc: '2.0',
        id: 1,
        result: { isError: true, content: [{ type: 'text', text: 'upstream timeout' }] },
      }),
    );
    try {
      const res = await fetchMuirouterBalance('tok');
      assert.equal(res.status, 'error');
      if (res.status === 'error') assert.match(res.message, /upstream timeout/);
    } finally {
      restoreToolErr();
    }

    const restoreThrow = withMockFetch(() => {
      throw new Error('ECONNRESET');
    });
    try {
      const res = await fetchMuirouterBalance('tok');
      assert.equal(res.status, 'error');
      if (res.status === 'error') assert.equal(res.message, 'ECONNRESET');
    } finally {
      restoreThrow();
    }
  });
});
