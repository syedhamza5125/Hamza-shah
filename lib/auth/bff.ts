// Shared BFF helpers for patient auth route handlers.
// Backend returns DRF SimpleJWT-style { access, refresh } pairs; sometimes nested under `tokens`.

import type { cookies as cookiesType } from 'next/headers';

type CookieStore = Awaited<ReturnType<typeof cookiesType>>;

const ACCESS_TTL = 60 * 60 * 24 * 7;
const REFRESH_TTL = 60 * 60 * 24 * 30;

export const ACCESS_COOKIE = 'access_token';
export const REFRESH_COOKIE = 'refresh_token';

export interface TokenPair {
  access: string;
  refresh?: string;
}

// Pull tokens from any likely shape. Walks the object tree so it tolerates
// camelCase, snake_case, nested wrappers (tokens/data/auth/result/user), etc.
const ACCESS_KEYS = ['access', 'access_token', 'accesstoken', 'accessjwt', 'jwt', 'token'];
const REFRESH_KEYS = ['refresh', 'refresh_token', 'refreshtoken', 'refreshjwt'];

export function extractTokens(payload: unknown): TokenPair | null {
  if (!payload || typeof payload !== 'object') return null;
  return walk(payload as Record<string, unknown>, 0);
}

function walk(obj: Record<string, unknown>, depth: number): TokenPair | null {
  if (depth > 4) return null;
  const lower = lowerKeyed(obj);

  for (const key of ACCESS_KEYS) {
    const access = pickString(lower, key);
    if (access && looksLikeJwt(access)) {
      const refresh = REFRESH_KEYS.map((k) => pickString(lower, k)).find(Boolean);
      return { access, refresh };
    }
  }

  for (const value of Object.values(obj)) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const nested = walk(value as Record<string, unknown>, depth + 1);
      if (nested) return nested;
    }
  }
  return null;
}

function lowerKeyed(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) out[k.toLowerCase().replace(/[_-]/g, '')] = v;
  return out;
}

function pickString(obj: Record<string, unknown>, key: string): string | undefined {
  const v = obj[key];
  return typeof v === 'string' && v.length > 0 ? v : undefined;
}

// Loose JWT shape check: three dot-separated base64url segments. Avoids treating
// "token sent" / random ID strings as access tokens during deep search.
function looksLikeJwt(s: string): boolean {
  return /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(s);
}

const baseCookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

export function setAuthCookies(store: CookieStore, tokens: TokenPair) {
  store.set(ACCESS_COOKIE, tokens.access, { ...baseCookie, maxAge: ACCESS_TTL });
  if (tokens.refresh) {
    store.set(REFRESH_COOKIE, tokens.refresh, { ...baseCookie, maxAge: REFRESH_TTL });
  }
}

export function clearAuthCookies(store: CookieStore) {
  store.set(ACCESS_COOKIE, '', { ...baseCookie, maxAge: 0 });
  store.set(REFRESH_COOKIE, '', { ...baseCookie, maxAge: 0 });
}

// Build a Bearer header for a patient-protected upstream call.
export function bearerHeaders(access: string, extra: Record<string, string> = {}) {
  return {
    Authorization: `Bearer ${access}`,
    Accept: 'application/json',
    ...extra,
  };
}

// Read the access cookie or null if missing. Caller decides whether to 401.
export async function readAccessToken(): Promise<string | null> {
  const { cookies } = await import('next/headers');
  const store = await cookies();
  return store.get(ACCESS_COOKIE)?.value ?? null;
}

// Best-effort base64url JWT payload decode. JWT signature isn't verified here —
// the cookie is set by us, so anyone tampering means they already won.
export function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const seg = token.split('.')[1];
  if (!seg) return null;
  try {
    const padded = seg.replace(/-/g, '+').replace(/_/g, '/');
    const padding = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4));
    const json = Buffer.from(padded + padding, 'base64').toString('utf8');
    const parsed = JSON.parse(json);
    return typeof parsed === 'object' && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}

// Build a minimal user blob for Redux. Backend response wins; JWT claims fill gaps;
// fallbacks come last. Adjust the field whitelist after inspecting real responses.
export function deriveUserFromTokenOrBody(
  access: string,
  body: unknown,
  fallback: { email?: string } = {}
) {
  const fromBody = (body && typeof body === 'object') ? (body as Record<string, unknown>) : {};
  const userObj = (fromBody.user && typeof fromBody.user === 'object')
    ? (fromBody.user as Record<string, unknown>)
    : fromBody;
  const claims = decodeJwtPayload(access) ?? {};

  const merged: Record<string, unknown> = { ...claims, ...userObj };

  // Normalize the id. SimpleJWT puts the patient UUID in `sub` (with our
  // `subject_type=patient` claim) or `user_id`; the user body may use `id`.
  // Downstream code (payments, dashboard) reads `user.id` — guarantee it.
  if (!merged.id) {
    const candidate = merged.id ?? merged.user_id ?? merged.patient_id ?? merged.sub;
    if (typeof candidate === 'string' || typeof candidate === 'number') {
      merged.id = candidate;
    }
  }

  if (!merged.email && fallback.email) merged.email = fallback.email;
  return merged;
}