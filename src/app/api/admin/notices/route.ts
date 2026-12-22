import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { createNotice, listNotices } from "@/lib/repositories/notices";
import { asString } from "@/lib/validate";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  return Response.json(await listNotices());
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const body = await readJson(request);
  if (!body) return jsonError("요청 본문이 올바르지 않습니다.");
  const title = asString(body.title, 200);
  const content = asString(body.content, 8000);
  if (!title || !content) return jsonError("제목과 내용을 입력해 주세요.");
  const notice = await createNotice({
    title,
    content,
    isPinned: Boolean(body.isPinned),
    publishedAt: asString(body.publishedAt, 40) || new Date().toISOString(),
  });
  return Response.json(notice, { status: 201 });
}
