import { sql } from "@/lib/db";
import { newId } from "@/lib/ids";
import { ensureReady } from "@/lib/seed";
import type { StoredFileMeta } from "@/lib/types";

type FileRow = {
  id: string;
  filename: string;
  mime_type: string;
  byte_size: number;
  content: Buffer | Uint8Array;
};

function toBuffer(content: Buffer | Uint8Array): Buffer {
  return Buffer.isBuffer(content) ? content : Buffer.from(content);
}

export async function saveFile(input: {
  filename: string;
  mimeType: string;
  content: Buffer;
}): Promise<StoredFileMeta> {
  await ensureReady();
  const id = newId();
  await sql(
    `insert into stored_files (id, filename, mime_type, byte_size, content)
     values ($1, $2, $3, $4, $5)`,
    [id, input.filename, input.mimeType, input.content.length, input.content],
  );
  return {
    id,
    filename: input.filename,
    mimeType: input.mimeType,
    byteSize: input.content.length,
  };
}

export async function getFile(id: string): Promise<(StoredFileMeta & { content: Buffer }) | null> {
  await ensureReady();
  const rows = await sql<FileRow>(
    "select id, filename, mime_type, byte_size, content from stored_files where id = $1",
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    id: row.id,
    filename: row.filename,
    mimeType: row.mime_type,
    byteSize: Number(row.byte_size),
    content: toBuffer(row.content),
  };
}

export async function deleteFileIfOrphan(id: string | null | undefined): Promise<void> {
  if (!id) return;
  await ensureReady();
  const used = await sql<{ count: string }>(
    `select (
        (select count(*) from books where cover_file_id = $1) +
        (select count(*) from resources where file_id = $1)
      )::text as count`,
    [id],
  );
  if (Number(used[0]?.count ?? 0) === 0) {
    await sql("delete from stored_files where id = $1", [id]);
  }
}
