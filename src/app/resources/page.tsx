import type { Metadata } from "next";
import Link from "next/link";
import { formatBytes, formatDate } from "@/lib/format";
import { CAREER_GUIDEBOOKS } from "@/lib/guidebooks";
import { listResources } from "@/lib/repositories/resources";
import { RESOURCE_CATEGORIES } from "@/lib/types";

export const metadata: Metadata = { title: "자료실" };

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim();
  const category = (params.category ?? "").trim();
  const resources = await listResources(query, category);

  return (
    <div className="container-cbc py-12">
      <p className="text-sm font-semibold tracking-[0.18em] text-navy">ARCHIVE</p>
      <h1 className="mt-2 font-bold text-4xl text-navy">자료실</h1>
      <section className="resource-guides" aria-labelledby="resource-guides-title">
        <h2 id="resource-guides-title">취업 가이드북</h2>
        <p>금융과 무역 가이드북은 바로 열람할 수 있고, 나머지 세 분야는 업데이트 예정입니다.</p>
        <div className="resource-guide-grid">
          {CAREER_GUIDEBOOKS.map((guide) => (
            <Link
              key={guide.title}
              href={guide.href}
              className={guide.status === "upcoming" ? "resource-guide-card is-upcoming" : "resource-guide-card"}
            >
              <span>{guide.field}</span>
              <strong>{guide.title}</strong>
              <em>{guide.status === "upcoming" ? "업데이트 예정" : "PDF 열람 가능"}</em>
            </Link>
          ))}
        </div>
      </section>
      <form className="mt-6 grid gap-3 md:grid-cols-[1fr_180px_auto]" action="/resources">
        <input className="field min-w-0" type="search" name="q" defaultValue={query} placeholder="자료 검색" />
        <select className="field" name="category" defaultValue={category}>
          <option value="">전체 분류</option>
          {RESOURCE_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button className="btn-primary" type="submit">
          검색
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/resources" className={`rounded-full px-3 py-1 text-sm ${!category ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}>
          전체
        </Link>
        {RESOURCE_CATEGORIES.map((item) => (
          <Link
            key={item}
            href={`/resources?category=${encodeURIComponent(item)}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
            className={`rounded-full px-3 py-1 text-sm ${category === item ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}
          >
            {item}
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-4">
        {resources.map((resource) => (
          <article key={resource.id} className="card p-5">
            <p className="text-xs font-semibold text-navy">{resource.category}</p>
            <h2 className="mt-1 text-xl font-semibold text-navy">
              <Link href={`/resources/${resource.id}`}>{resource.title}</Link>
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">{resource.summary}</p>
            <p className="mt-3 text-xs text-muted">
              {formatDate(resource.publishedAt)} · 조회 {resource.viewCount}
              {resource.fileName ? ` · ${resource.fileName} (${formatBytes(resource.byteSize)})` : ""}
            </p>
          </article>
        ))}
        {resources.length === 0 ? <p className="text-sm text-muted">검색 결과가 없습니다.</p> : null}
      </div>
    </div>
  );
}
