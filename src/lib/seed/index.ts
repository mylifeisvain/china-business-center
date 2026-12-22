import { sql } from "@/lib/db";
import { SAMPLE_BOOKS, SAMPLE_MEMBERS, SAMPLE_NOTICES, SAMPLE_RESOURCES } from "@/lib/seed/data";
import { buildSamplePdf } from "@/lib/seed/pdf";

const cache = globalThis as unknown as { cbcReady?: Promise<void> };
const SEED_KEY = "seeded_v5";

export function ensureReady(): Promise<void> {
  cache.cbcReady ??= seedIfNeeded().catch((error: unknown) => {
    cache.cbcReady = undefined;
    throw error;
  });
  return cache.cbcReady;
}

async function seedIfNeeded(): Promise<void> {
  const seeded = await sql<{ value: string }>("select value from app_settings where key = $1", [SEED_KEY]).catch(
    () => [] as { value: string }[],
  );
  if (seeded[0]?.value === "1") return;

  await sql("delete from resources");
  await sql("delete from notices");
  await sql("delete from members");
  await sql("delete from books");
  await sql("delete from stored_files");

  for (const book of SAMPLE_BOOKS) {
    await sql(
      `insert into books (
        id, title, author, published_on, description, cover_url, spine_color,
        kyobo_url, yes24_url, aladin_url, sort_order
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        book.id,
        book.title,
        book.author,
        book.publishedOn,
        book.description,
        book.coverUrl,
        book.spineColor,
        book.kyoboUrl,
        book.yes24Url,
        book.aladinUrl,
        book.sortOrder,
      ],
    );
  }

  for (const member of SAMPLE_MEMBERS) {
    await sql(
      `insert into members (id, name, role_group, title, bio, fields, category, career, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        member.id,
        member.name,
        member.roleGroup,
        member.title,
        member.bio,
        member.fields,
        member.category,
        member.career,
        member.sortOrder,
      ],
    );
  }

  for (const notice of SAMPLE_NOTICES) {
    await sql(
      `insert into notices (id, title, content, is_pinned, view_count, published_at)
       values ($1,$2,$3,$4,$5,$6)`,
      [notice.id, notice.title, notice.content, notice.isPinned, notice.viewCount, notice.publishedAt],
    );
  }

  for (const resource of SAMPLE_RESOURCES) {
    const pdf = await buildSamplePdf({
      title: resource.title,
      category: resource.category,
      body: resource.pdfBody,
    });
    const fileId = `file-${resource.id}`;
    await sql(
      `insert into stored_files (id, filename, mime_type, byte_size, content)
       values ($1,$2,$3,$4,$5)`,
      [fileId, resource.filename, "application/pdf", pdf.length, pdf],
    );
    await sql(
      `insert into resources (id, title, category, summary, content, file_id, view_count, published_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        resource.id,
        resource.title,
        resource.category,
        resource.summary,
        resource.content,
        fileId,
        resource.viewCount,
        resource.publishedAt,
      ],
    );
  }

  await sql(
    `insert into app_settings (key, value) values ($1, '1')
     on conflict (key) do update set value = excluded.value`,
    [SEED_KEY],
  );
}
