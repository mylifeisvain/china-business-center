import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { deleteBook, getBook, updateBook } from "@/lib/repositories/books";
import { deleteFileIfOrphan } from "@/lib/repositories/files";
import { asString, optionalUrl } from "@/lib/validate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const existing = await getBook(id);
  if (!existing) return jsonError("도서를 찾을 수 없습니다.", 404);
  const body = await readJson(request);
  if (!body) return jsonError("요청 본문이 올바르지 않습니다.");
  const title = asString(body.title, 200);
  const author = asString(body.author, 120);
  const publishedOn = asString(body.publishedOn, 20);
  const description = asString(body.description, 4000);
  if (!title || !author || !publishedOn || !description) {
    return jsonError("제목, 저자, 출간일, 소개를 입력해 주세요.");
  }
  const coverFileId = asString(body.coverFileId, 80) || existing.coverFileId;
  const book = await updateBook(id, {
    title,
    author,
    publishedOn,
    description,
    coverUrl: optionalUrl(body.coverUrl) ?? existing.coverUrl,
    coverFileId,
    spineColor: asString(body.spineColor, 20) || existing.spineColor,
    kyoboUrl: optionalUrl(body.kyoboUrl),
    yes24Url: optionalUrl(body.yes24Url),
    aladinUrl: optionalUrl(body.aladinUrl),
    sortOrder: Number(body.sortOrder ?? existing.sortOrder) || 0,
  });
  if (existing.coverFileId && existing.coverFileId !== coverFileId) {
    await deleteFileIfOrphan(existing.coverFileId);
  }
  return Response.json(book);
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const { id } = await context.params;
  const deleted = await deleteBook(id);
  if (!deleted) return jsonError("도서를 찾을 수 없습니다.", 404);
  await deleteFileIfOrphan(deleted.coverFileId);
  return Response.json({ ok: true });
}
