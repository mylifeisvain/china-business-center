"use client";

import { useState } from "react";
import { adminFetch } from "@/components/admin/admin-fetch";
import { RESOURCE_CATEGORIES, type Resource } from "@/lib/types";

const EMPTY = {
  title: "",
  category: "무역",
  summary: "",
  content: "",
  publishedAt: "",
};

export function ResourcesManager({ initialResources }: { initialResources: Resource[] }) {
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [removeFile, setRemoveFile] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function reload() {
    setResources((await adminFetch("/api/admin/resources")) as Resource[]);
  }

  async function save() {
    const body = new FormData();
    body.set("title", form.title);
    body.set("category", form.category);
    body.set("summary", form.summary);
    body.set("content", form.content);
    body.set("publishedAt", form.publishedAt ? new Date(form.publishedAt).toISOString() : new Date().toISOString());
    if (file) body.set("file", file);
    if (removeFile) body.set("removeFile", "1");
    if (editingId) {
      await adminFetch(`/api/admin/resources/${editingId}`, { method: "PUT", body });
    } else {
      await adminFetch("/api/admin/resources", { method: "POST", body });
    }
    setForm(EMPTY);
    setFile(null);
    setRemoveFile(false);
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
        <h2 className="font-bold text-xl text-navy">{editingId ? "자료 수정" : "자료 등록"}</h2>
        <input className="field" placeholder="제목" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {RESOURCE_CATEGORIES.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <textarea className="field min-h-20" placeholder="요약" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
        <textarea className="field min-h-32" placeholder="본문" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <input className="field" type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        {editingId ? (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={removeFile} onChange={(e) => setRemoveFile(e.target.checked)} />
            기존 첨부파일 삭제
          </label>
        ) : null}
        <button className="btn-primary" type="submit">{editingId ? "수정 저장" : "등록"}</button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>
      <div className="space-y-3">
        {resources.map((resource) => (
          <article key={resource.id} className="card p-4">
            <p className="text-xs text-navy">{resource.category}</p>
            <h3 className="font-semibold text-navy">{resource.title}</h3>
            <p className="mt-1 text-sm text-muted">{resource.fileName ?? "첨부 없음"}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(resource.id);
                setForm({
                  title: resource.title,
                  category: resource.category,
                  summary: resource.summary,
                  content: resource.content,
                  publishedAt: resource.publishedAt.slice(0, 16),
                });
                setFile(null);
                setRemoveFile(false);
              }}>수정</button>
              <button type="button" className="btn-secondary" onClick={() => {
                void adminFetch(`/api/admin/resources/${resource.id}`, { method: "DELETE" }).then(reload);
              }}>삭제</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
