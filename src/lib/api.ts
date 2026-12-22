import {
  assertSameOriginMutation,
  previewWriteBlocked,
  requireAdminRequest,
  type AdminSession,
} from "@/lib/auth/session";

export async function requireAdminApi(request: Request): Promise<AdminSession | Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    const csrf = assertSameOriginMutation(request);
    if (csrf) return csrf;
    if (await previewWriteBlocked(request)) {
      return Response.json(
        { error: "미리보기에서는 내용을 바꿀 수 없습니다." },
        { status: 403, headers: { "cache-control": "private, no-store" } },
      );
    }
  }
  return requireAdminRequest(request);
}

export function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = (await request.json()) as unknown;
    if (!body || typeof body !== "object" || Array.isArray(body)) return null;
    return body as Record<string, unknown>;
  } catch {
    return null;
  }
}
