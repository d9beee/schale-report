// Discord sign-in/out (disc1, opened to everyone in disc2).
// Better Auth on Pages Functions + D1; roster sync lives in /api/roster.
import { authConfigured, makeAuth } from "../../_lib/auth.js";

export async function onRequest(context) {
  const { request, env } = context;
  if (!authConfigured(env)) {
    // Preview deployments intentionally have no D1 binding or secrets.
    return Response.json({ error: "auth_not_configured" }, { status: 503 });
  }
  const auth = await makeAuth(env);
  return auth.handler(request);
}
