import { buildOpportunityParams, type Opportunity, parseOpportunity, type SqlDatabase } from '@muicv/shared';

const DEFAULT_CMS_BASE_URL = 'https://cms.muicv.com';
const POSITIVE_INT_ID_RE = /^[1-9]\d*$/;
const MISSING_OPPORTUNITIES_TABLE_RE = /no such table:\s*(?:main\.)?opportunities\b/i;

const OPPORTUNITY_BY_ID_SQL = `SELECT
  o.id,
  o.title,
  o.company,
  o.location,
  o.workplace,
  o.allowed_countries,
  o.allowed_regions,
  o.utc_offset_min,
  o.utc_offset_max,
  o.office_locations,
  o.category,
  o.employment_type,
  o.summary,
  o.description_markdown,
  o.apply_url,
  o.source,
  o.source_id,
  o.dedupe_key,
  o.fingerprint,
  o.posted_at,
  o.status,
  o.updated_at,
  (
    SELECT json_group_array(value)
    FROM (
      SELECT t.value AS value
      FROM opportunities_tags AS t
      WHERE t._parent_id = o.id
      ORDER BY t._order ASC
    )
  ) AS tags_json
FROM opportunities AS o
WHERE o.id = ? AND o.status IN ('published', 'expired')
LIMIT 1`;

type OpportunityD1Row = {
  id: number;
  title: string;
  company: string;
  location: string | null;
  workplace: string;
  allowed_countries: string | null;
  allowed_regions: string | null;
  utc_offset_min: number | string | null;
  utc_offset_max: number | string | null;
  office_locations: string | null;
  category: string;
  employment_type: string | null;
  summary: string | null;
  description_markdown: string | null;
  apply_url: string;
  source: string;
  source_id: string;
  dedupe_key: string;
  fingerprint: string;
  posted_at: string;
  status: string;
  updated_at: string | null;
  tags_json: string | null;
};

export type LoadOpportunityOptions = {
  db?: SqlDatabase | null;
  cmsBaseUrl?: string;
  fetchImpl?: typeof fetch;
  revalidate?: number;
};

function parseJsonColumn(raw: unknown): unknown {
  if (typeof raw !== 'string') return raw;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return null;
  }
}

function parseNumericColumn(raw: number | string | null): number | null {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
  if (typeof raw === 'string' && raw.trim()) {
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function normalizeDateColumn(raw: string | null): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return raw;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? raw : parsed.toISOString();
}

export function mapD1RowToOpportunity(row: OpportunityD1Row): Opportunity | null {
  return parseOpportunity({
    id: row.id,
    title: row.title,
    company: row.company,
    location: row.location,
    workplace: row.workplace,
    allowedCountries: parseJsonColumn(row.allowed_countries),
    allowedRegions: parseJsonColumn(row.allowed_regions),
    utcOffsetMin: parseNumericColumn(row.utc_offset_min),
    utcOffsetMax: parseNumericColumn(row.utc_offset_max),
    officeLocations: parseJsonColumn(row.office_locations),
    category: row.category,
    employmentType: row.employment_type,
    summary: row.summary,
    descriptionMarkdown: row.description_markdown,
    applyUrl: row.apply_url,
    source: row.source,
    sourceId: row.source_id,
    dedupeKey: row.dedupe_key,
    fingerprint: row.fingerprint,
    postedAt: normalizeDateColumn(row.posted_at),
    status: row.status,
    tags: parseJsonColumn(row.tags_json),
    updatedAt: normalizeDateColumn(row.updated_at),
  });
}

async function fetchOpportunityFromCmsStrict(
  id: string,
  options: { cmsBaseUrl?: string; fetchImpl?: typeof fetch; revalidate?: number },
): Promise<Opportunity | null> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const baseUrl = (options.cmsBaseUrl ?? DEFAULT_CMS_BASE_URL).replace(/\/+$/, '');
  const params = buildOpportunityParams({ ids: [id], pageSize: 1, includeExpired: true });
  const init: RequestInit & { next?: { revalidate: number } } = {
    headers: { accept: 'application/json' },
    cache: options.revalidate !== undefined ? 'force-cache' : 'no-store',
  };
  if (options.revalidate !== undefined) {
    init.next = { revalidate: options.revalidate };
  }

  // 上游 5xx / 429 或网络异常必须直抛，让 Next.js 走不缓存的 500 路径，避免将瞬时故障误缓存成 ISR 404。
  const response = await fetchImpl(`${baseUrl}/api/opportunities?${params.toString()}`, init);
  if (response.status === 404 || response.status === 400) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`CMS opportunities lookup failed for id=${id} with HTTP ${response.status}`);
  }
  const body = (await response.json()) as { docs?: unknown[] };
  const firstDoc = Array.isArray(body.docs) ? body.docs[0] : undefined;
  return firstDoc ? parseOpportunity(firstDoc) : null;
}

export async function loadWebsiteOpportunityById(
  id: string,
  options: LoadOpportunityOptions = {},
): Promise<Opportunity | null> {
  if (!POSITIVE_INT_ID_RE.test(id)) {
    return null;
  }

  if (options.db) {
    try {
      const numericId = Number(id);
      const { results } = await options.db.prepare(OPPORTUNITY_BY_ID_SQL).bind(numericId).all<OpportunityD1Row>();
      const row = results[0];
      return row ? mapD1RowToOpportunity(row) : null;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      // 本地开发 D1 未跑 CMS 迁移时缺 opportunities 表，回退到远端/配置 CMS；生产 D1 真实 I/O 错误直接上抛防误缓存 404。
      if (!MISSING_OPPORTUNITIES_TABLE_RE.test(message)) {
        throw err;
      }
    }
  }

  return fetchOpportunityFromCmsStrict(id, options);
}
