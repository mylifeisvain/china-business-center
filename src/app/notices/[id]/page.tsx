import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { previewWriteBlocked } from "@/lib/auth/session";
import { formatDate } from "@/lib/format";
import { getNotice, incrementNoticeViews } from "@/lib/repositories/notices";

export const metadata: Metadata = { title: "공지사항" };

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const notice = await getNotice(id);
  if (!notice) notFound();
  if (!(await previewWriteBlocked())) await incrementNoticeViews(id);
  const current = await getNotice(id);

  return (
    <div className="container-cbc py-12">
      <Link href="/notices" className="text-sm text-navy">
        목록으로
      </Link>
      <article className="card mt-4 p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {notice.isPinned ? <span className="badge-pin">중요</span> : null}
          <h1 className="font-bold text-3xl text-navy">{notice.title}</h1>
        </div>
        <p className="mt-3 text-sm text-muted">
          {formatDate(notice.publishedAt)} · 조회 {current?.viewCount ?? notice.viewCount}
        </p>
        <div className="prose-cbc mt-8">{notice.content}</div>
      </article>
    </div>
  );
}
