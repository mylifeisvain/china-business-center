import { sql } from "@/lib/db";
import { newId } from "@/lib/ids";
import { ensureReady } from "@/lib/seed";
import type { Member, RoleGroup } from "@/lib/types";

type MemberRow = {
  id: string;
  name: string;
  role_group: RoleGroup;
  title: string;
  bio: string;
  fields: string;
  category: string | null;
  career: string | null;
  email: string | null;
  phone: string | null;
  sort_order: number;
};

function mapMember(row: MemberRow): Member {
  return {
    id: row.id,
    name: row.name,
    roleGroup: row.role_group,
    title: row.title,
    bio: row.bio,
    fields: row.fields,
    category: row.category,
    career: row.career,
    email: null,
    phone: null,
    sortOrder: Number(row.sort_order),
  };
}

export async function listMembers(): Promise<Member[]> {
  await ensureReady();
  const rows = await sql<MemberRow>(
    `select * from members
     order by case role_group when 'staff' then 0 else 1 end, sort_order asc, name asc`,
  );
  return rows.map(mapMember);
}

export async function getMember(id: string): Promise<Member | null> {
  await ensureReady();
  const rows = await sql<MemberRow>("select * from members where id = $1", [id]);
  return rows[0] ? mapMember(rows[0]) : null;
}

export type MemberInput = {
  name: string;
  roleGroup: RoleGroup;
  title: string;
  bio: string;
  fields: string;
  category: string | null;
  career: string | null;
  email: string | null;
  phone: string | null;
  sortOrder: number;
};

export async function createMember(input: MemberInput): Promise<Member> {
  await ensureReady();
  const id = newId();
  await sql(
    `insert into members (id, name, role_group, title, bio, fields, category, career, email, phone, sort_order)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      id,
      input.name,
      input.roleGroup,
      input.title,
      input.bio,
      input.fields,
      input.category,
      input.career,
      null,
      null,
      input.sortOrder,
    ],
  );
  const member = await getMember(id);
  if (!member) throw new Error("구성원을 저장하지 못했습니다.");
  return member;
}

export async function updateMember(id: string, input: MemberInput): Promise<Member | null> {
  await ensureReady();
  if (!(await getMember(id))) return null;
  await sql(
    `update members set
      name = $2, role_group = $3, title = $4, bio = $5, fields = $6,
      category = $7, career = $8, email = $9, phone = $10, sort_order = $11, updated_at = now()
     where id = $1`,
    [
      id,
      input.name,
      input.roleGroup,
      input.title,
      input.bio,
      input.fields,
      input.category,
      input.career,
      null,
      null,
      input.sortOrder,
    ],
  );
  return getMember(id);
}

export async function deleteMember(id: string): Promise<boolean> {
  await ensureReady();
  const existing = await getMember(id);
  if (!existing) return false;
  await sql("delete from members where id = $1", [id]);
  return true;
}
