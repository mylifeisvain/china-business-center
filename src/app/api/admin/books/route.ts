import { jsonError, readJson, requireAdminApi } from "@/lib/api";
import { createBook, listBooks } from "@/lib/repositories/books";
import { asString, optionalUrl } from "@/lib/validate";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  return Response.json(await listBooks());
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth instanceof Response) return auth;
  const body = await readJson(request);
  if (!body) return jsonError("요청 본문이 올바르지 않습니다.");
  const title = asString(body.title, 200);
  const author = asString(body.author, 120);
  const publishedOn = asString(body.publishedOn, 20);
  const description = asString(body.description, 4000);
  if (!title || !author || !publishedOn || !description) {
    return jsonError("제목, 저자, 출간일, 소개를 입력해 주세요.");
  }
  const book = await createBook({
    title,
    author,
    publishedOn,
    description,
    coverUrl: optionalUrl(body.coverUrl),
    coverFileId: asString(body.coverFileId, 80) || null,
    spineColor: asString(body.spineColor, 20) || "#0B1F3A",
    kyoboUrl: optionalUrl(body.kyoboUrl),
    yes24Url: optionalUrl(body.yes24Url),
    aladinUrl: optionalUrl(body.aladinUrl),
    sortOrder: Number(body.sortOrder ?? 0) || 0,
  });
  return Response.json(book, { status: 201 });
}
