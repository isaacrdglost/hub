import { NextResponse, type NextRequest } from "next/server";
import { getAuthMode, isValidSessionToken, SESSION_COOKIE } from "@/lib/auth/session";

export async function proxy(request: NextRequest) {
  const mode = getAuthMode();
  if (mode === "open") return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (mode === "password" && (await isValidSessionToken(token))) return NextResponse.next();

  const login = new URL("/login", request.url);
  const target = request.nextUrl.pathname + request.nextUrl.search;
  if (target !== "/") login.searchParams.set("next", target);
  return NextResponse.redirect(login);
}

export const config = {
  // Pages only: API routes check their own token, and static assets stay public.
  matcher: ["/((?!login|api|_next/static|_next/image|favicon.ico).*)"],
};
