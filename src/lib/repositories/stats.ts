import { sql } from "@/lib/db";
import { ensureReady } from "@/lib/seed";

export async function getAdminStats() {
  await ensureReady();
  const rows = await sql<{
    books: string;
    members: string;
    notices: string;
    resources: string;
  }>(
    `select
      (select count(*) from books)::text as books,
      (select count(*) from members)::text as members,
      (select count(*) from notices)::text as notices,
      (select count(*) from resources)::text as resources`,
  );
  const row = rows[0];
  return {
    books: Number(row?.books ?? 0),
    members: Number(row?.members ?? 0),
    notices: Number(row?.notices ?? 0),
    resources: Number(row?.resources ?? 0),
  };
}
