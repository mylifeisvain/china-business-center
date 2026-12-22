import { requireAdminApi, jsonError } from "@/lib/api";
import { fileFromForm } from "@/lib/upload";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const form = await request.formData();
  const kind = form.get("kind") === "image" ? "image" : "resource";
  try {
    const saved = await fileFromForm(form, "file", kind);
    if (!saved) return jsonError("업로드할 파일을 선택해 주세요.");
    return Response.json(saved, { status: 201 });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "업로드에 실패했습니다.");
  }
}
