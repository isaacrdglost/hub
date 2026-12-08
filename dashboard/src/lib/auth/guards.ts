import "server-only";
import { cookies } from "next/headers";
import { getAuthMode, isValidApiToken, isValidSessionToken, SESSION_COOKIE } from "./session";

export class UnauthorizedError extends Error {
  constructor() {
    super("Não autorizado.");
  }
}

/** For server actions: they are reachable by direct POST, so each one checks the session. */
export async function requireUser(): Promise<void> {
  const mode = getAuthMode();
  if (mode === "open") return;
  if (mode === "misconfigured") throw new UnauthorizedError();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!(await isValidSessionToken(token))) throw new UnauthorizedError();
}

/** For API routes: accepts the CLI token or a browser session. */
export async function isAuthorizedRequest(request: Request): Promise<boolean> {
  if (isValidApiToken(request.headers.get("authorization"))) return true;
  const mode = getAuthMode();
  if (mode === "open") return true;
  if (mode === "misconfigured") return false;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return isValidSessionToken(token);
}
