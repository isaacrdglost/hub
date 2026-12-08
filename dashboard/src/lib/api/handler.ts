import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { isAuthorizedRequest } from "@/lib/auth/guards";
import { NotFoundError } from "@/lib/board/mutations";
import { firstIssue } from "@/lib/board/validation";

type Handler<C> = (request: Request, context: C) => Promise<unknown>;

/** Wraps an API route with token auth and consistent JSON errors. */
export function apiRoute<C>(handler: Handler<C>) {
  return async (request: Request, context: C): Promise<Response> => {
    if (!(await isAuthorizedRequest(request))) {
      return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
    }
    try {
      const data = await handler(request, context);
      return NextResponse.json(data ?? { ok: true });
    } catch (error) {
      if (error instanceof ZodError) return NextResponse.json({ error: firstIssue(error) }, { status: 400 });
      if (error instanceof NotFoundError) return NextResponse.json({ error: error.message }, { status: 404 });
      if (error instanceof SyntaxError) return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
      console.error(error);
      return NextResponse.json({ error: "Erro interno." }, { status: 500 });
    }
  };
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  const body: unknown = await request.json();
  if (typeof body !== "object" || body === null || Array.isArray(body)) throw new SyntaxError();
  return body as Record<string, unknown>;
}
