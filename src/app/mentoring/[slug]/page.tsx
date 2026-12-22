import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategorySwitcher } from "@/components/category-switcher";
import { FieldArtwork } from "@/components/field-artwork";
import { FinanceGuidebookHub } from "@/components/finance-guidebook-hub";
import { TradeGuideHub } from "@/components/trade-guide-hub";
import { FIELD_PAGES, MENTORING_STEPS, getFieldPage, logosForField } from "@/lib/mentoring-fields";
import { listLatestNotices } from "@/lib/repositories/notices";
import { listResources } from "@/lib/repositories/resources";

export function generateStaticParams() {
  return Object.keys(FIELD_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getFieldPage(slug);
  return { title: page ? page.title : "분야별 멘토링" };
}

export default async function MentoringFieldPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getFieldPage(slug);
  if (!page) notFound();

  const [resources, notices] = await Promise.all([listResources("", page.field), listLatestNotices(6)]);
  const logos = logosForField(page);
  const relatedNotices = notices.filter((notice) => `${notice.title} ${notice.content}`.includes(page.field)).slice(0, 2);
  const noticePreview = relatedNotices.length > 0 ? relatedNotices : notices.slice(0, 2);

  return (
    <div className="category-page">
      <div className="container-cbc-wide">
        <CategorySwitcher active={page.slug} crumb={page.field} />

        <section className="category-hero">
          <div>
            <p className="category-hero-track">{page.track}</p>
            <h1>{page.title}</h1>
            <p className="category-hero-overview break-keep">
              {page.overview[0]}
              <br />
              {page.overview[1]}
            </p>
            <div className="category-chips">
              <span>{page.mentorChip}</span>
              <span>4대 세부 트랙</span>
              <span>소수정예 멘토링</span>
            </div>
          </div>
          <div className="category-hero-art">
            <FieldArtwork field={page.field} />
          </div>
        </section>

        {page.slug === "finance" ? <FinanceGuidebookHub /> : null}
        {page.slug === "trade" ? <TradeGuideHub /> : null}

        <section className="category-section">
          <p className="category-kicker">SUB TRACKS</p>
          <h2>세부 직무 트랙</h2>
          <div className="category-track-grid">
            {page.tracks.map((track, index) => (
              <article key={track.title} className="category-track-card">
                <p className="category-track-index index-numeral">{String(index + 1).padStart(2, "0")}</p>
                <h3>{track.title}</h3>
                <p className="break-keep">{track.description}</p>
                <div className="category-tags">
                  {track.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="category-section">
          <p className="category-kicker">ALUMNI COMPANIES</p>
          <h2>현직·전직 동문 활동 기업</h2>
          <div className="category-logo-grid">
            {logos.map((logo) => (
              <div key={logo.slug} className="category-logo-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} style={{ height: logo.height, maxWidth: logo.maxWidth }} />
                <span>{logo.name}</span>
              </div>
            ))}
            {page.extraLogoLabel ? (
              <div className="category-logo-card category-logo-tag">
                <strong>{page.extraLogoLabel}</strong>
              </div>
            ) : null}
          </div>
        </section>

        <section className="category-section">
          <p className="category-kicker">ROADMAP</p>
          <h2>멘토링 진행 로드맵</h2>
          <div className="category-steps">
            {MENTORING_STEPS.map((step) => (
              <article key={step.step} className="category-step">
                <p>
                  STEP <span className="index-numeral">{step.step}</span>
                </p>
                <h3>{step.title}</h3>
                <p className="break-keep">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="category-split">
          <article className="category-split-card">
            <p className="category-kicker">FOR YOU</p>
            <h2>이런 학생에게 추천해요</h2>
            <ul>
              {page.audience.map((item) => (
                <li key={item} className="break-keep">
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="category-split-card category-split-navy">
            <p className="category-kicker">COMPETENCY</p>
            <h2>멘토링에서 기르는 핵심 역량</h2>
            <div className="category-competencies">
              {page.competencies.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        </section>

        <section className="category-section">
          <p className="category-kicker">ARCHIVE & NOTICE</p>
          <h2>관련 자료실·공지</h2>
          <div className="category-links">
            <div>
              <div className="category-links-head">
                <h3>자료실</h3>
                <Link href={`/resources?category=${encodeURIComponent(page.field)}`}>이 분야 자료 보기</Link>
              </div>
              {resources.slice(0, 3).map((resource) => (
                <Link key={resource.id} href={`/resources/${resource.id}`} className="category-link-row">
                  <span>{resource.category}</span>
                  <strong>{resource.title}</strong>
                </Link>
              ))}
            </div>
            <div>
              <div className="category-links-head">
                <h3>공지사항</h3>
                <Link href="/notices">전체 공지 보기</Link>
              </div>
              {noticePreview.map((notice) => (
                <Link key={notice.id} href={`/notices/${notice.id}`} className="category-link-row">
                  <span>{notice.isPinned ? "공지" : "소식"}</span>
                  <strong>{notice.title}</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="category-cta">
          <div>
            <p className="category-kicker">JOIN</p>
            <h2>{page.field} 분야 멘토링에 참여하고 싶으신가요?</h2>
          </div>
          <div className="category-cta-actions">
            <Link href="/notices">공지사항에서 신청·소식 보기</Link>
            <Link href="/mentoring">전체 분야 보기</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
