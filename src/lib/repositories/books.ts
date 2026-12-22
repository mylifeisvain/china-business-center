import { sql } from "@/lib/db";
import { newId } from "@/lib/ids";
import { ensureReady } from "@/lib/seed";
import type { Book } from "@/lib/types";

type BookRow = {
  id: string;
  title: string;
  author: string;
  published_on: string | Date;
  description: string;
  cover_url: string | null;
  cover_file_id: string | null;
  spine_color: string;
  kyobo_url: string | null;
  yes24_url: string | null;
  aladin_url: string | null;
  sort_order: number;
};

function mapBook(row: BookRow): Book {
  const published =
    row.published_on instanceof Date
      ? row.published_on.toISOString().slice(0, 10)
      : String(row.published_on).slice(0, 10);
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    publishedOn: published,
    description: row.description,
    coverUrl: row.cover_url,
    coverFileId: row.cover_file_id,
    spineColor: row.spine_color,
    kyoboUrl: row.kyobo_url,
    yes24Url: row.yes24_url,
    aladinUrl: row.aladin_url,
    sortOrder: Number(row.sort_order),
  };
}

export async function listBooks(): Promise<Book[]> {
  await ensureReady();
  const rows = await sql<BookRow>(
    "select * from books order by sort_order asc, published_on desc",
  );
  return rows.map(mapBook);
}

export async function getBook(id: string): Promise<Book | null> {
  await ensureReady();
  const rows = await sql<BookRow>("select * from books where id = $1", [id]);
  return rows[0] ? mapBook(rows[0]) : null;
}

export type BookInput = {
  title: string;
  author: string;
  publishedOn: string;
  description: string;
  coverUrl: string | null;
  coverFileId: string | null;
  spineColor: string;
  kyoboUrl: string | null;
  yes24Url: string | null;
  aladinUrl: string | null;
  sortOrder: number;
};

export async function createBook(input: BookInput): Promise<Book> {
  await ensureReady();
  const id = newId();
  await sql(
    `insert into books (
      id, title, author, published_on, description, cover_url, cover_file_id,
      spine_color, kyobo_url, yes24_url, aladin_url, sort_order
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
    [
      id,
      input.title,
      input.author,
      input.publishedOn,
      input.description,
      input.coverUrl,
      input.coverFileId,
      input.spineColor,
      input.kyoboUrl,
      input.yes24Url,
      input.aladinUrl,
      input.sortOrder,
    ],
  );
  const book = await getBook(id);
  if (!book) throw new Error("도서를 저장하지 못했습니다.");
  return book;
}

export async function updateBook(id: string, input: BookInput): Promise<Book | null> {
  await ensureReady();
  const existing = await getBook(id);
  if (!existing) return null;
  await sql(
    `update books set
      title = $2, author = $3, published_on = $4, description = $5, cover_url = $6,
      cover_file_id = $7, spine_color = $8, kyobo_url = $9, yes24_url = $10,
      aladin_url = $11, sort_order = $12, updated_at = now()
     where id = $1`,
    [
      id,
      input.title,
      input.author,
      input.publishedOn,
      input.description,
      input.coverUrl,
      input.coverFileId,
      input.spineColor,
      input.kyoboUrl,
      input.yes24Url,
      input.aladinUrl,
      input.sortOrder,
    ],
  );
  return getBook(id);
}

export async function deleteBook(id: string): Promise<Book | null> {
  await ensureReady();
  const existing = await getBook(id);
  if (!existing) return null;
  await sql("delete from books where id = $1", [id]);
  return existing;
}
