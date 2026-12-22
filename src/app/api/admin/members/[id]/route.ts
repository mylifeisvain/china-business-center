import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { deleteMember, getMember, updateMember } from "@/lib/repositories/members";
import type { RoleGroup } from "@/lib/types";
import { asString } from "@/lib/validate";

function asRole(value: unknown): RoleGroup | null {
  return value === "staff" || value === "mentor" ? value : null;
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  if (!(await getMember(id))) return jsonError("구성원을 찾을 수 없습니다.", 404);
  const body = await readJson(request);
  if (!body) return jsonError("요청 본문이 올바르지 않습니다.");
  const name = asString(body.name, 80);
  const roleGroup = asRole(body.roleGroup);
  const title = asString(body.title, 120);
  const bio = asString(body.bio, 2000);
  const fields = asString(body.fields, 300);
  if (!name || !roleGroup || !title || !bio || !fields) {
    return jsonError("이름, 구분, 직책, 소개, 담당 분야를 입력해 주세요.");
  }
  const member = await updateMember(id, {
    name,
    roleGroup,
    title,
    bio,
    fields,
    category: asString(body.category, 40) || null,
    career: asString(body.career, 300) || null,
    email: null,
    phone: null,
    sortOrder: Number(body.sortOrder ?? 0) || 0,
  });
  return Response.json(member);
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const ok = await deleteMember(id);
  if (!ok) return jsonError("구성원을 찾을 수 없습니다.", 404);
  return Response.json({ ok: true });
}
