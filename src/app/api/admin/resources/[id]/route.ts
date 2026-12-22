import { jsonError, requireAdminApi } from "@/lib/api";
import { deleteFileIfOrphan } from "@/lib/repositories/files";
import { deleteResource, getResource, updateResource } from "@/lib/repositories/resources";
import { RESOURCE_CATEGORIES } from "@/lib/types";
import { fileFromForm } from "@/lib/upload";
import { asString } from "@/lib/validate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const existing = await getResource(id);
  if (!existing) return jsonError("자료를 찾을 수 없습니다.", 404);
  const form = await request.formData();
  const title = asString(form.get("title"), 200);
  const category = asString(form.get("category"), 40);
  const summary = asString(form.get("summary"), 1000);
  const content = asString(form.get("content"), 8000);
  if (!title || !category || !summary || !content) {
    return jsonError("제목, 분류, 요약, 본문을 입력해 주세요.");
  }
  if (!RESOURCE_CATEGORIES.includes(category as (typeof RESOURCE_CATEGORIES)[number])) {
    return jsonError("분류가 올바르지 않습니다.");
  }
  try {
    const uploaded = await fileFromForm(form, "file", "resource");
    const removeFile = form.get("removeFile") === "1";
    const nextFileId = uploaded ? uploaded.id : removeFile ? null : existing.fileId;
    const resource = await updateResource(id, {
      title,
      category,
      summary,
      content,
      fileId: nextFileId,
      publishedAt: asString(form.get("publishedAt"), 40) || existing.publishedAt,
    });
    if (existing.fileId && existing.fileId !== nextFileId) {
      await deleteFileIfOrphan(existing.fileId);
    }
    return Response.json(resource);
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "자료를 수정하지 못했습니다.");
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const deleted = await deleteResource(id);
  if (!deleted) return jsonError("자료를 찾을 수 없습니다.", 404);
  await deleteFileIfOrphan(deleted.fileId);
  return Response.json({ ok: true });
}
