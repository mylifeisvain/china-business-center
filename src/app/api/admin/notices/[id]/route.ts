import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { deleteNotice, getNotice, updateNotice } from "@/lib/repositories/notices";
import { asString } from "@/lib/validate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const existing = await getNotice(id);
  if (!existing) return jsonError("공지사항을 찾을 수 없습니다.", 404);
  const body = await readJson(request);
  if (!body) return jsonError("요청 본문이 올바르지 않습니다.");
  const title = asString(body.title, 200);
  const content = asString(body.content, 8000);
  if (!title || !content) return jsonError("제목과 내용을 입력해 주세요.");
  const notice = await updateNotice(id, {
    title,
    content,
    isPinned: Boolean(body.isPinned),
    publishedAt: asString(body.publishedAt, 40) || existing.publishedAt,
  });
  return Response.json(notice);
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const ok = await deleteNotice(id);
  if (!ok) return jsonError("공지사항을 찾을 수 없습니다.", 404);
  return Response.json({ ok: true });
}
