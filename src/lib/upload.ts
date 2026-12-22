import { saveFile } from "@/lib/repositories/files";
import {
  ALLOWED_IMAGE_TYPES,
  ALLOWED_RESOURCE_TYPES,
  MAX_UPLOAD_BYTES,
  sanitizeFilename,
} from "@/lib/validate";

export async function fileFromForm(
  form: FormData,
  field: string,
  kind: "resource" | "image",
) {
  const value = form.get(field);
  if (!(value instanceof File) || value.size === 0) return null;
  if (value.size > MAX_UPLOAD_BYTES) {
    throw new Error("파일 크기는 8MB 이하여야 합니다.");
  }
  const mime = value.type || "application/octet-stream";
  const allowed = kind === "image" ? ALLOWED_IMAGE_TYPES : ALLOWED_RESOURCE_TYPES;
  if (!allowed.has(mime)) {
    throw new Error(kind === "image" ? "표지는 JPG, PNG, WEBP만 업로드할 수 있습니다." : "허용되지 않은 파일 형식입니다.");
  }
  const buffer = Buffer.from(await value.arrayBuffer());
  return saveFile({
    filename: sanitizeFilename(value.name),
    mimeType: mime,
    content: buffer,
  });
}
