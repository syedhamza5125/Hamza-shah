// Flatten any JSON error body into a single readable string for the UI.
// Replaces the old `Object.values(data).flat().join(' ')` which produced
// "false [object Object]" when the body had non-string values.

export function describeApiError(payload: unknown, fallback: string): string {
  if (typeof payload === 'string') return payload || fallback;
  if (!payload || typeof payload !== 'object') return fallback;

  if (Array.isArray(payload)) {
    const strs = payload.filter((v): v is string => typeof v === 'string' && v.length > 0);
    return strs.length ? strs.join(' ') : fallback;
  }

  const p = payload as Record<string, unknown>;
  const direct = pickString(p, 'error') || pickString(p, 'detail') || pickString(p, 'message');
  if (direct) return direct;

  // DRF-style field errors: {field: ["msg", ...]} or {field: "msg"}.
  const parts: string[] = [];
  for (const [key, value] of Object.entries(p)) {
    if (key === 'upstream' || key === 'upstreamKeys' || key === 'login_required') continue;
    if (typeof value === 'string' && value) parts.push(value);
    else if (Array.isArray(value)) {
      for (const item of value) if (typeof item === 'string' && item) parts.push(item);
    }
  }
  return parts.length ? parts.join(' ') : fallback;
}

function pickString(obj: Record<string, unknown>, key: string): string | undefined {
  const v = obj[key];
  return typeof v === 'string' && v.length > 0 ? v : undefined;
}