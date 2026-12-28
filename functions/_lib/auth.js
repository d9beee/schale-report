// Shared Better Auth setup for Pages Functions (disc1 sign-in, disc2 roster sync).
// Secrets come from Cloudflare env vars; Preview has none and gets a 503.
import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";

let schemaReady = false;

export function authConfigured(env) {
  return !!(env.DB && env.BETTER_AUTH_SECRET && env.BETTER_AUTH_URL &&
    env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET);
}

export function authOptions(env) {
  return {
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: env.DB,
    trustedOrigins: [env.BETTER_AUTH_URL],
    account: { encryptOAuthTokens: true },
    // Memory storage: no D1 write per auth request (prototype filter finding).
    // Per-isolate only; sign-in loosened for shared IPs, get-session exempt so
    // page loads never eat D1 write quota.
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
// which the prototype filter proved turns 1/12 into 12/12.
// Once tables exist, one cheap sqlite_master read per isolate replaces the
// full migration introspection on every cold start.
export async function ensureSchema(env, options) {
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

export async function makeAuth(env) {
  const options = authOptions(env);
  await ensureSchema(env, options);
  return betterAuth(options);
}

// Session user for API endpoints, or null. User id always comes from the
// session, never from the client.
export async function sessionUser(env, request) {
  const auth = await makeAuth(env);
  const session = await auth.api.getSession({ headers: request.headers });
  return session && session.user ? session.user : null;
}
