import { sql } from "@/lib/db";
import { newId } from "@/lib/ids";
import { ensureReady } from "@/lib/seed";
import type { Resource } from "@/lib/types";
import { likePattern } from "@/lib/validate";

type ResourceRow = {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  file_id: string | null;
  filename: string | null;
  mime_type: string | null;
  byte_size: number | null;
  view_count: number;
  published_at: string | Date;
};

function mapResource(row: ResourceRow): Resource {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    summary: row.summary,
    content: row.content,
    fileId: row.file_id,
    fileName: row.filename,
    mimeType: row.mime_type,
    byteSize: row.byte_size == null ? null : Number(row.byte_size),
    viewCount: Number(row.view_count),
    publishedAt:
      row.published_at instanceof Date ? row.published_at.toISOString() : String(row.published_at),
  };
}

const SELECT = `select r.*, f.filename, f.mime_type, f.byte_size
  from resources r
  left join stored_files f on f.id = r.file_id`;

export async function listResources(query = "", category = ""): Promise<Resource[]> {
  await ensureReady();
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (query) {
    params.push(likePattern(query));
    clauses.push(
      `(r.title ilike $${params.length} escape '\\' or r.summary ilike $${params.length} escape '\\' or r.content ilike $${params.length} escape '\\')`,
    );
  }
  if (category) {
    params.push(category);
    clauses.push(`r.category = $${params.length}`);
  }
  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const rows = await sql<ResourceRow>(
    `${SELECT} ${where} order by r.published_at desc`,
    params,
  );
  return rows.map(mapResource);
}

export async function listLatestResources(limit = 4): Promise<Resource[]> {
  await ensureReady();
  const rows = await sql<ResourceRow>(`${SELECT} order by r.published_at desc limit $1`, [limit]);
  return rows.map(mapResource);
}

export async function getResource(id: string): Promise<Resource | null> {
  await ensureReady();
  const rows = await sql<ResourceRow>(`${SELECT} where r.id = $1`, [id]);
  return rows[0] ? mapResource(rows[0]) : null;
}

export async function incrementResourceViews(id: string): Promise<void> {
  await ensureReady();
  await sql("update resources set view_count = view_count + 1 where id = $1", [id]);
}

export type ResourceInput = {
  title: string;
  category: string;
  summary: string;
  content: string;
  fileId: string | null;
  publishedAt: string;
};

export async function createResource(input: ResourceInput): Promise<Resource> {
  await ensureReady();
  const id = newId();
  await sql(
    `insert into resources (id, title, category, summary, content, file_id, published_at)
     values ($1,$2,$3,$4,$5,$6,$7)`,
    [id, input.title, input.category, input.summary, input.content, input.fileId, input.publishedAt],
  );
  const resource = await getResource(id);
  if (!resource) throw new Error("자료를 저장하지 못했습니다.");
  return resource;
}

export async function updateResource(id: string, input: ResourceInput): Promise<Resource | null> {
  await ensureReady();
  if (!(await getResource(id))) return null;
  await sql(
    `update resources set
      title = $2, category = $3, summary = $4, content = $5, file_id = $6,
      published_at = $7, updated_at = now()
     where id = $1`,
    [id, input.title, input.category, input.summary, input.content, input.fileId, input.publishedAt],
  );
  return getResource(id);
}

export async function deleteResource(id: string): Promise<Resource | null> {
  await ensureReady();
  const existing = await getResource(id);
  if (!existing) return null;
  await sql("delete from resources where id = $1", [id]);
  return existing;
}
