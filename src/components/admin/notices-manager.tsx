"use client";

import { useState } from "react";
import { adminFetch } from "@/components/admin/admin-fetch";
import type { Notice } from "@/lib/types";

const EMPTY = { title: "", content: "", isPinned: false, publishedAt: "" };

export function NoticesManager({ initialNotices }: { initialNotices: Notice[] }) {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function reload() {
    setNotices((await adminFetch("/api/admin/notices")) as Notice[]);
  }

  async function save() {
    const payload = {
      ...form,
      publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : new Date().toISOString(),
    };
    if (editingId) {
      await adminFetch(`/api/admin/notices/${editingId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await adminFetch("/api/admin/notices", {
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
        <h2 className="font-bold text-xl text-navy">{editingId ? "공지 수정" : "공지 등록"}</h2>
        <input className="field" placeholder="제목" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="field min-h-36" placeholder="내용" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isPinned} onChange={(e) => setForm({ ...form, isPinned: e.target.checked })} />
          중요 공지로 상단 고정
        </label>
        <input className="field" type="datetime-local" value={form.publishedAt} onChange={(e) => setForm({ ...form, publishedAt: e.target.value })} />
        <button className="btn-primary" type="submit">{editingId ? "수정 저장" : "등록"}</button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>
      <div className="space-y-3">
        {notices.map((notice) => (
          <article key={notice.id} className="card p-4">
            <div className="flex items-center gap-2">
              {notice.isPinned ? <span className="badge-pin">중요</span> : null}
              <h3 className="font-semibold text-navy">{notice.title}</h3>
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(notice.id);
                setForm({
                  title: notice.title,
                  content: notice.content,
                  isPinned: notice.isPinned,
                  publishedAt: notice.publishedAt.slice(0, 16),
                });
              }}>수정</button>
              <button type="button" className="btn-secondary" onClick={() => {
                void adminFetch(`/api/admin/notices/${notice.id}`, { method: "DELETE" }).then(reload);
              }}>삭제</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
