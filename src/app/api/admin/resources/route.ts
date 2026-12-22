import { jsonError, requireAdminApi } from "@/lib/api";
import { createResource, listResources } from "@/lib/repositories/resources";
import { RESOURCE_CATEGORIES } from "@/lib/types";
import { fileFromForm } from "@/lib/upload";
import { asString } from "@/lib/validate";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  return Response.json(await listResources());
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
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
    const resource = await createResource({
      title,
      category,
      summary,
      content,
      fileId: uploaded?.id ?? null,
      publishedAt: asString(form.get("publishedAt"), 40) || new Date().toISOString(),
    });
    return Response.json(resource, { status: 201 });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "자료를 저장하지 못했습니다.");
  }
}
