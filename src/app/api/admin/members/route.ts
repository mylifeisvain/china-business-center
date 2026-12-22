import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { createMember, listMembers } from "@/lib/repositories/members";
import type { RoleGroup } from "@/lib/types";
import { asString } from "@/lib/validate";

function asRole(value: unknown): RoleGroup | null {
  return value === "staff" || value === "mentor" ? value : null;
}

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  return Response.json(await listMembers());
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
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
  const member = await createMember({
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
  return Response.json(member, { status: 201 });
}
