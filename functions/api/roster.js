// disc2: roster sync. One snapshot per user (the same v1 JSON the Roster
// screen exports to a file), versioned so two devices cannot silently
// overwrite each other. User id comes from the Better Auth session only.
import { authConfigured, sessionUser } from "../_lib/auth.js";

const MAX_BYTES = 256 * 1024;
// pkgF: a roster snapshot must never sit in a shared browser/proxy cache (audit 19 T6)
const json = (body, init = {}) => Response.json(body, {
  ...init,
  headers: { ...(init.headers || {}), "Cache-Control": "no-store" },
});
const MAX_STUDENTS = 400;

let tableReady = false;
async function ensureTable(env) {
  if (tableReady) return;
  // IF NOT EXISTS is race-safe for concurrent first requests.
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS roster (" +
    "user_id TEXT PRIMARY KEY, version INTEGER NOT NULL, " +
    "data TEXT NOT NULL, updated_at INTEGER NOT NULL)"
  ).run();
  tableReady = true;
}

function validSnapshot(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return false;
  if (d.app !== "schale-report" || d.v !== 1) return false;
  const s = d.students;
  if (!s || typeof s !== "object" || Array.isArray(s)) return false;
  const names = Object.keys(s);
  if (!names.length || names.length > MAX_STUDENTS) return false;
  const num = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
  for (const n of names) {
    if (!n || n.length > 80) return false;
    const r = s[n];
    if (!r || typeof r !== "object" || Array.isArray(r)) return false;
    if (!(r.o === 0 || r.o === 1)) return false;
    if (!num(r.s, 1, 5) || !num(r.u, 0, 4) || !num(r.l, 1, 90)) return false;
    if (!Array.isArray(r.k) || r.k.length !== 4) return false;
    if (!num(r.k[0], 1, 5) || !num(r.k[1], 1, 10) ||
        !num(r.k[2], 1, 10) || !num(r.k[3], 1, 10)) return false;
    if (r.g !== undefined &&
        (!Array.isArray(r.g) || r.g.length !== 3 ||
         !r.g.every((v) => num(v, 0, 10)))) return false;
  }
  return true;
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!authConfigured(env)) {
    // Preview deployments intentionally have no D1 binding or secrets.
    return json({ error: "auth_not_configured" }, { status: 503 });
  }
  const user = await sessionUser(env, request);
  if (!user) return json({ error: "unauthorized" }, { status: 401 });
  await ensureTable(env);

  if (request.method === "GET") {
    const row = await env.DB.prepare(
      "SELECT version, data, updated_at FROM roster WHERE user_id = ?"
    ).bind(user.id).first();
    if (!row) return json({ version: 0, data: null, updatedAt: null });
    return json({
      version: row.version,
      data: JSON.parse(row.data),
      updatedAt: row.updated_at,
    });
  }

  if (request.method === "PUT") {
    // Writes keep the same Origin check sign-out has (prototype filter).
    const origin = request.headers.get("origin");
    if (!origin || origin !== new URL(env.BETTER_AUTH_URL).origin) {
      return json({ error: "bad_origin" }, { status: 403 });
    }
    const text = await request.text();
    if (text.length > MAX_BYTES) {
      return json({ error: "too_large" }, { status: 413 });
    }
    let body;
    try { body = JSON.parse(text); } catch {
      return json({ error: "bad_json" }, { status: 400 });
    }
    const base = body && body.baseVersion;
    if (!Number.isInteger(base) || base < 0 || !validSnapshot(body.data)) {
      return json({ error: "bad_snapshot" }, { status: 400 });
    }
    const now = Date.now();
    const data = JSON.stringify(body.data);
    let res;
    if (base === 0) {
      res = await env.DB.prepare(
        "INSERT INTO roster (user_id, version, data, updated_at) VALUES (?, 1, ?, ?) " +
        "ON CONFLICT(user_id) DO NOTHING"
      ).bind(user.id, data, now).run();
    } else {
      res = await env.DB.prepare(
        "UPDATE roster SET version = version + 1, data = ?, updated_at = ? " +
        "WHERE user_id = ? AND version = ?"
      ).bind(data, now, user.id, base).run();
    }
    if (!res.meta || res.meta.changes !== 1) {
      const row = await env.DB.prepare(
        "SELECT version, data, updated_at FROM roster WHERE user_id = ?"
      ).bind(user.id).first();
      return json({
        error: "version_conflict",
        version: row ? row.version : 0,
        data: row ? JSON.parse(row.data) : null,
        updatedAt: row ? row.updated_at : null,
      }, { status: 409 });
    }
    return json({ version: base + 1, updatedAt: now });
  }

  return json({ error: "method_not_allowed" }, { status: 405 });
}
