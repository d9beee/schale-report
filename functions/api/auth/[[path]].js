// disc1 (28/12/2026): Discord sign-in/out only, hidden UI (?disc1=1).
// Better Auth on Pages Functions + D1. Roster sync is disc2, not here.
// Secrets come from Cloudflare env vars; Preview has none and gets a 503.
import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";

let schemaReady = false;

function authOptions(env) {
  return {
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: env.DB,
    trustedOrigins: [env.BETTER_AUTH_URL],
    account: { encryptOAuthTokens: true },
    // Memory storage: no D1 write per auth request (filter finding Trung 3).
    // Per-isolate only, accepted for disc1; sign-in loosened for shared IPs
    // (Trung 4), get-session exempt so page loads never eat D1 write quota.
    rateLimit: {
      enabled: true,
      storage: "memory",
      customRules: {
        "/get-session": false,
        "/sign-in/social": { window: 60, max: 30 },
      },
    },
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    socialProviders: {
      discord: {
        clientId: env.DISCORD_CLIENT_ID,
        clientSecret: env.DISCORD_CLIENT_SECRET,
        disableDefaultScope: true,
        scope: ["identify"],
        // identify scope has no email; Better Auth requires one.
        mapProfileToUser: (profile) => ({
          email: profile.email ?? `${profile.id}@discord.placeholder.invalid`,
        }),
      },
    },
  };
}

// First request on an empty D1 creates the tables (Sensei runs no terminal).
// Concurrent first requests race: losers see "already exists" and retry,
// which the prototype filter proved turns 1/12 into 12/12 (Nang 1).
// Once tables exist, one cheap sqlite_master read per isolate replaces the
// full migration introspection on every cold start.
async function ensureSchema(env, options) {
  if (schemaReady) return;
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('user','session','account','verification')"
  ).first();
  if (row && row.n >= 4) { schemaReady = true; return; }
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const { runMigrations } = await getMigrations(options);
      await runMigrations();
      schemaReady = true;
      return;
    } catch (err) {
      const msg = String(err && err.message || err);
      if (!/already exists/i.test(msg) || attempt === 5) throw err;
      await new Promise((r) => setTimeout(r, 120 * (attempt + 1)));
    }
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.DB || !env.BETTER_AUTH_SECRET || !env.BETTER_AUTH_URL ||
      !env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET) {
    // Preview deployments intentionally have no D1 binding or secrets.
    return Response.json({ error: "auth_not_configured" }, { status: 503 });
  }
  const options = authOptions(env);
  await ensureSchema(env, options);
  return betterAuth(options).handler(request);
}
