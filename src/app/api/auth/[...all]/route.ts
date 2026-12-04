import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth/server";

const unavailable = () =>
  Response.json({ code: "AUTH_NOT_CONFIGURED", message: "Authentication is not configured." }, { status: 503 });

/** Better Auth endpoints: sign-in/up, Google OAuth callback, sessions, email verification, password reset. */
export async function GET(req: Request) {
  const auth = getAuth();
  return auth ? toNextJsHandler(auth).GET(req) : unavailable();
}

export async function POST(req: Request) {
  const auth = getAuth();
  return auth ? toNextJsHandler(auth).POST(req) : unavailable();
}
