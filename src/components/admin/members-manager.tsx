"use client";

import { useState } from "react";
import { adminFetch } from "@/components/admin/admin-fetch";
import { MENTOR_FIELDS, ROLE_GROUP_LABEL, type Member, type RoleGroup } from "@/lib/types";

const EMPTY = {
  name: "",
  roleGroup: "staff" as RoleGroup,
  title: "",
  bio: "",
  fields: "",
  category: "무역",
  career: "",
  sortOrder: 0,
};

export function MembersManager({ initialMembers }: { initialMembers: Member[] }) {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function reload() {
    setMembers((await adminFetch("/api/admin/members")) as Member[]);
  }

  async function save() {
    const payload = { ...form, sortOrder: Number(form.sortOrder) };
    if (editingId) {
      await adminFetch(`/api/admin/members/${editingId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await adminFetch("/api/admin/members", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setForm(EMPTY);
    setEditingId(null);
    await reload();
    setMessage("저장했습니다.");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form
        className="card space-y-3 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          void save().catch((error: unknown) => setMessage(error instanceof Error ? error.message : "저장 실패"));
        }}
      >
        <h2 className="text-xl font-bold text-navy">{editingId ? "구성원 수정" : "구성원 등록"}</h2>
        <input className="field" placeholder="이름" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select className="field" value={form.roleGroup} onChange={(e) => setForm({ ...form, roleGroup: e.target.value as RoleGroup })}>
          <option value="staff">운영진</option>
          <option value="mentor">현직 멘토</option>
        </select>
        <input className="field" placeholder="직책" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {MENTOR_FIELDS.map((field) => (
            <option key={field} value={field}>{field}</option>
          ))}
        </select>
        <textarea className="field min-h-24" placeholder="소개" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        <input className="field" placeholder="세부 분야" value={form.fields} onChange={(e) => setForm({ ...form, fields: e.target.value })} />
        <input className="field" placeholder="경력" value={form.career} onChange={(e) => setForm({ ...form, career: e.target.value })} />
        <button className="btn-primary" type="submit">{editingId ? "수정 저장" : "등록"}</button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>
      <div className="space-y-3">
        {members.map((member) => (
          <article key={member.id} className="card p-4">
            <p className="text-xs text-navy">{ROLE_GROUP_LABEL[member.roleGroup]} · {member.category}</p>
            <h3 className="font-semibold text-navy">{member.name} · {member.title}</h3>
            <div className="mt-3 flex gap-2">
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(member.id);
                setForm({
                  name: member.name,
                  roleGroup: member.roleGroup,
                  title: member.title,
                  bio: member.bio,
                  fields: member.fields,
                  category: member.category ?? "무역",
                  career: member.career ?? "",
                  sortOrder: member.sortOrder,
                });
              }}>수정</button>
              <button type="button" className="btn-secondary" onClick={() => {
                void adminFetch(`/api/admin/members/${member.id}`, { method: "DELETE" }).then(reload);
              }}>삭제</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
