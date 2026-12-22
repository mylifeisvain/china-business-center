import { sql } from "@/lib/db";
import { newId } from "@/lib/ids";
import { ensureReady } from "@/lib/seed";
import type { Notice } from "@/lib/types";
import { likePattern } from "@/lib/validate";

type NoticeRow = {
  id: string;
  title: string;
  content: string;
  is_pinned: boolean;
  view_count: number;
  published_at: string | Date;
};

function mapNotice(row: NoticeRow): Notice {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    isPinned: Boolean(row.is_pinned),
    viewCount: Number(row.view_count),
    publishedAt:
      row.published_at instanceof Date ? row.published_at.toISOString() : String(row.published_at),
  };
}

export async function listNotices(query = ""): Promise<Notice[]> {
  await ensureReady();
  if (query) {
    const rows = await sql<NoticeRow>(
      `select * from notices
       where title ilike $1 escape '\\' or content ilike $1 escape '\\'
       order by is_pinned desc, published_at desc`,
      [likePattern(query)],
    );
    return rows.map(mapNotice);
  }
  const rows = await sql<NoticeRow>(
    "select * from notices order by is_pinned desc, published_at desc",
  );
  return rows.map(mapNotice);
}

export async function listLatestNotices(limit = 5): Promise<Notice[]> {
  await ensureReady();
  const rows = await sql<NoticeRow>(
    "select * from notices order by is_pinned desc, published_at desc limit $1",
    [limit],
  );
  return rows.map(mapNotice);
}

export async function getNotice(id: string): Promise<Notice | null> {
  await ensureReady();
  const rows = await sql<NoticeRow>("select * from notices where id = $1", [id]);
  return rows[0] ? mapNotice(rows[0]) : null;
}

export async function incrementNoticeViews(id: string): Promise<void> {
  await ensureReady();
  await sql("update notices set view_count = view_count + 1 where id = $1", [id]);
}

export type NoticeInput = {
  title: string;
  content: string;
  isPinned: boolean;
  publishedAt: string;
};

export async function createNotice(input: NoticeInput): Promise<Notice> {
  await ensureReady();
  const id = newId();
  await sql(
    `insert into notices (id, title, content, is_pinned, published_at)
     values ($1,$2,$3,$4,$5)`,
    [id, input.title, input.content, input.isPinned, input.publishedAt],
  );
  const notice = await getNotice(id);
  if (!notice) throw new Error("공지사항을 저장하지 못했습니다.");
  return notice;
}

export async function updateNotice(id: string, input: NoticeInput): Promise<Notice | null> {
  await ensureReady();
  if (!(await getNotice(id))) return null;
  await sql(
    `update notices set title = $2, content = $3, is_pinned = $4, published_at = $5, updated_at = now()
     where id = $1`,
    [id, input.title, input.content, input.isPinned, input.publishedAt],
  );
  return getNotice(id);
}

export async function deleteNotice(id: string): Promise<boolean> {
  await ensureReady();
  if (!(await getNotice(id))) return false;
  await sql("delete from notices where id = $1", [id]);
  return true;
}
