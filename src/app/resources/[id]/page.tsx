import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { previewWriteBlocked } from "@/lib/auth/session";
import { formatBytes, formatDate } from "@/lib/format";
import { getResource, incrementResourceViews } from "@/lib/repositories/resources";

export const metadata: Metadata = { title: "자료실" };

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resource = await getResource(id);
  if (!resource) notFound();
  if (!(await previewWriteBlocked())) await incrementResourceViews(id);
  const current = await getResource(id);

  return (
    <div className="container-cbc py-12">
      <Link href="/resources" className="text-sm text-navy">
        목록으로
      </Link>
      <article className="card mt-4 p-6 md:p-8">
        <p className="text-sm font-semibold text-navy">{resource.category}</p>
        <h1 className="mt-2 font-bold text-3xl text-navy">{resource.title}</h1>
        <p className="mt-3 text-sm text-muted">
          {formatDate(resource.publishedAt)} · 조회 {current?.viewCount ?? resource.viewCount}
        </p>
        <p className="mt-6 leading-8">{resource.summary}</p>
        <div className="prose-cbc mt-6">{resource.content}</div>
        {resource.fileId ? (
          <div className="mt-8 rounded-xl border border-line bg-paper p-4">
            <p className="text-sm font-semibold text-navy">첨부파일</p>
            <p className="mt-1 text-sm text-muted">
              {resource.fileName} · {formatBytes(resource.byteSize)}
            </p>
            <a className="btn-primary mt-4" href={`/api/files/${resource.fileId}`}>
              파일 다운로드
            </a>
          </div>
        ) : (
          <p className="mt-8 text-sm text-muted">첨부파일이 없습니다.</p>
        )}
      </article>
    </div>
  );
}
