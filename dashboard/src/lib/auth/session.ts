/**
 * Single-user auth shared by the proxy, server actions and API routes.
 * Uses Web Crypto only, so it runs in any runtime.
 */

export const SESSION_COOKIE = "hub_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

export type AuthMode = "open" | "password" | "misconfigured";

export function getAuthMode(): AuthMode {
  if (process.env.HUB_PASSWORD) return "password";
  return process.env.NODE_ENV === "production" ? "misconfigured" : "open";
}

function secret(): string {
  return process.env.HUB_SECRET ?? process.env.HUB_PASSWORD ?? "";
}

async function sign(value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Buffer.from(signature).toString("base64url");
}

export async function createSessionToken(): Promise<string> {
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  return `${expires}.${await sign(String(expires))}`;
}

export async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, await sign(expires));
}

export function isValidPassword(input: string): boolean {
  const expected = process.env.HUB_PASSWORD;
  return Boolean(expected) && safeEqual(input, expected as string);
}

export function isValidApiToken(header: string | null): boolean {
  const expected = process.env.HUB_API_TOKEN;
  if (!expected || !header?.startsWith("Bearer ")) return false;
  return safeEqual(header.slice("Bearer ".length), expected);
}

/** Constant-time comparison, so response timing does not leak the secret. */
function safeEqual(a: string, b: string): boolean {
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  let diff = left.length ^ right.length;
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    diff |= (left[i] ?? 0) ^ (right[i] ?? 0);
  }
  return diff === 0;
}
