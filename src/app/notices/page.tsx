import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import { listNotices } from "@/lib/repositories/notices";

export const metadata: Metadata = { title: "공지사항" };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const notices = await listNotices(query);

  return (
    <div className="container-cbc py-12">
      <p className="text-sm font-semibold tracking-[0.18em] text-navy">NOTICE</p>
      <h1 className="mt-2 font-bold text-4xl text-navy">공지사항</h1>
      <form className="mt-6 flex flex-col gap-3 sm:flex-row" action="/notices">
        <input
          className="field min-w-0 flex-1"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="제목 또는 내용 검색"
        />
        <button className="btn-primary" type="submit">
          검색
        </button>
      </form>
      <div className="card mt-6 overflow-hidden">
        <ul className="divide-y divide-line">
          {notices.map((notice) => (
            <li key={notice.id}>
              <Link href={`/notices/${notice.id}`} className="flex flex-col gap-2 px-5 py-4 hover:bg-paper sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-2">
                  {notice.isPinned ? <span className="badge-pin">중요</span> : null}
                  <span className="font-medium text-navy">{notice.title}</span>
                </span>
                <span className="text-xs text-muted">
                  {formatDate(notice.publishedAt)} · 조회 {notice.viewCount}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {notices.length === 0 ? <p className="px-5 py-8 text-sm text-muted">검색 결과가 없습니다.</p> : null}
      </div>
    </div>
  );
}
