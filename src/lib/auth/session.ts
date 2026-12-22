import { headers } from "next/headers";
import { getIdentity, type Identity } from "../../../cursor/identity";

export type AdminSession = {
  userId: string;
  username: string;
};

/** Grok Build user id of the person who owns this app. */
const APP_OWNER_USER_ID = 309771416;

function localPreview(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") === "" && (process.env.VERCEL?.trim() ?? "") === "";
}

function adminFromIdentity(identity: Identity): AdminSession | null {
  if (!identity.verified || identity.kind !== "person") return null;
  // This computer's preview uses the simulated viewer. A published app never takes this branch.
  if (localPreview()) {
    return { userId: String(identity.userId), username: identity.name || "관리자" };
  }
  if (identity.userId !== APP_OWNER_USER_ID) return null;
  return { userId: String(identity.userId), username: identity.name || "관리자" };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  return adminFromIdentity(await getIdentity(await headers()));
}

export async function requireAdminRequest(request: Request): Promise<AdminSession | Response> {
  const session = adminFromIdentity(await getIdentity(request));
  if (!session) {
    return Response.json(
      { error: "관리자 화면은 로그인한 소유자만 사용할 수 있습니다." },
      { status: 403, headers: { "cache-control": "private, no-store" } },
    );
  }
  return session;
}

export async function previewWriteBlocked(request?: Request): Promise<boolean> {
  const identity = await getIdentity(request ?? (await headers()));
  return identity.verified && identity.stage === "preview";
}

export function assertSameOriginMutation(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return null;
  if (site) {
    return Response.json({ error: "허용되지 않은 요청입니다." }, { status: 403 });
  }
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") {
    return Response.json({ error: "허용되지 않은 요청입니다." }, { status: 403 });
  }
  return null;
}
