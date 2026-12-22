"use client";

import { useState } from "react";
import { adminFetch } from "@/components/admin/admin-fetch";
import { coverSrc } from "@/lib/format";
import type { Book } from "@/lib/types";

const EMPTY = {
  title: "",
  author: "",
  publishedOn: "",
  description: "",
  coverUrl: "",
  coverFileId: "",
  spineColor: "#0B1F3A",
  kyoboUrl: "",
  yes24Url: "",
  aladinUrl: "",
  sortOrder: 0,
};

export function BooksManager({ initialBooks }: { initialBooks: Book[] }) {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function reload() {
    setBooks((await adminFetch("/api/admin/books")) as Book[]);
  }

  function edit(book: Book) {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      publishedOn: book.publishedOn,
      description: book.description,
      coverUrl: book.coverUrl ?? "",
      coverFileId: book.coverFileId ?? "",
      spineColor: book.spineColor,
      kyoboUrl: book.kyoboUrl ?? "",
      yes24Url: book.yes24Url ?? "",
      aladinUrl: book.aladinUrl ?? "",
      sortOrder: book.sortOrder,
    });
  }

  async function uploadCover(file: File) {
    const body = new FormData();
    body.set("kind", "image");
    body.set("file", file);
    const saved = (await adminFetch("/api/admin/uploads", { method: "POST", body })) as { id: string };
    setForm((current) => ({ ...current, coverFileId: saved.id, coverUrl: "" }));
  }

  async function save() {
    setMessage("");
    const payload = { ...form, sortOrder: Number(form.sortOrder) };
    if (editingId) {
      await adminFetch(`/api/admin/books/${editingId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await adminFetch("/api/admin/books", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setForm(EMPTY);
    setEditingId(null);
    await reload();
    setMessage("저장했습니다. 공개 페이지에 바로 반영됩니다.");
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
        <h2 className="font-bold text-xl text-navy">{editingId ? "도서 수정" : "도서 등록"}</h2>
        <input className="field" placeholder="제목" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="field" placeholder="저자" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input className="field" type="date" value={form.publishedOn} onChange={(e) => setForm({ ...form, publishedOn: e.target.value })} />
        <textarea className="field min-h-28" placeholder="소개" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="field" placeholder="표지 이미지 URL" value={form.coverUrl} onChange={(e) => setForm({ ...form, coverUrl: e.target.value })} />
        <input className="field" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void uploadCover(file).catch((error: unknown) => setMessage(error instanceof Error ? error.message : "업로드 실패"));
        }} />
        <input className="field" placeholder="책등 색상" value={form.spineColor} onChange={(e) => setForm({ ...form, spineColor: e.target.value })} />
        <input className="field" placeholder="교보문고 링크" value={form.kyoboUrl} onChange={(e) => setForm({ ...form, kyoboUrl: e.target.value })} />
        <input className="field" placeholder="예스24 링크" value={form.yes24Url} onChange={(e) => setForm({ ...form, yes24Url: e.target.value })} />
        <input className="field" placeholder="알라딘 링크" value={form.aladinUrl} onChange={(e) => setForm({ ...form, aladinUrl: e.target.value })} />
        <button className="btn-primary" type="submit">{editingId ? "수정 저장" : "등록"}</button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>
      <div className="space-y-3">
        {books.map((book) => (
          <article key={book.id} className="card flex gap-4 p-4">
            <img src={coverSrc(book)} alt="" className="h-24 w-16 rounded object-cover" />
            <div className="flex-1">
              <h3 className="font-semibold text-navy">{book.title}</h3>
              <p className="text-sm text-muted">{book.author}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn-secondary" onClick={() => edit(book)}>수정</button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    void adminFetch(`/api/admin/books/${book.id}`, { method: "DELETE" })
                      .then(reload)
                      .catch((error: unknown) => setMessage(error instanceof Error ? error.message : "삭제 실패"));
                  }}
                >
                  삭제
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
