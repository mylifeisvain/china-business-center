import { getFile } from "@/lib/repositories/files";
import { sanitizeFilename } from "@/lib/validate";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!/^[A-Za-z0-9._-]+$/.test(id)) {
    return Response.json({ error: "잘못된 파일입니다." }, { status: 400 });
  }
  const file = await getFile(id);
  if (!file) return Response.json({ error: "파일을 찾을 수 없습니다." }, { status: 404 });

  const inline = new URL(request.url).searchParams.get("inline") === "1";
  const filename = sanitizeFilename(file.filename);
  return new Response(new Uint8Array(file.content), {
    headers: {
      "content-type": file.mimeType || "application/octet-stream",
      "content-length": String(file.byteSize),
      "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "cache-control": "private, max-age=60",
    },
  });
}
