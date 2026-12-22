import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FIELD_SLUGS } from "@/lib/mentoring-fields";
import { FIELD_COPY, MENTOR_FIELDS } from "@/lib/types";

export const metadata: Metadata = { title: "멘토링" };

const SUMMARY = [
  {
    step: "01",
    title: "소수정예 밀착 멘토링",
    body: "현직 동문 멘토와 소수정예로 실무와 진로를 점검합니다.",
  },
  {
    step: "02",
    title: "5개 핵심 직무 트랙",
    body: "무역, 산업&전략, 금융, 공기업, 제조 가운데 관심 분야를 선택합니다.",
  },
  {
    step: "03",
    title: "활동 보고서·우수 장학금",
    body: "활동 보고서를 성실하고 우수하게 작성하거나 우수 멘토링으로 선정되면 장학금을 받을 수 있습니다. 기준과 일정은 공지사항에서 안내합니다.",
  },
] as const;

const PROCESS = [
  { step: "01", title: "신청 및 직무 선택" },
  { step: "02", title: "소수정예 팀 매칭" },
  { step: "03", title: "현직 선배 멘토링" },
  { step: "04", title: "활동 보고서·우수 장학금" },
] as const;

const GUIDEBOOKS = new Set(["금융", "무역"]);

export default async function MentoringPage({
  searchParams,
}: {
  searchParams: Promise<{ field?: string }>;
}) {
  const { field = "" } = await searchParams;
  if (MENTOR_FIELDS.includes(field as (typeof MENTOR_FIELDS)[number])) {
    redirect(`/mentoring/${FIELD_SLUGS[field as (typeof MENTOR_FIELDS)[number]]}`);
  }

  return (
    <div className="mentor-page">
      <section className="mentor-hero">
        <div className="mentor-shell">
          <p className="mentor-kicker">MENTORING</p>
          <h1>
            현직 선배와 함께하는
            <br />
            실전 멘토링
          </h1>
          <p className="mentor-hero-sub">소수정예 멘토링</p>
          <div className="mentor-summary">
            {SUMMARY.map((item) => (
              <article key={item.step}>
                <p className="mentor-rule">
                  <span className="index-numeral">{item.step}</span>
                  <span>{item.title}</span>
                </p>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mentor-section">
        <div className="mentor-shell">
          <p className="mentor-kicker">TRACKS</p>
          <h2>5개 핵심 직무 트랙</h2>
          <p className="mentor-lead">관심 분야의 세부 트랙과 멘토링 안내를 확인할 수 있습니다.</p>
          <div className="mentor-track-card">
            {MENTOR_FIELDS.map((field) => (
              <Link key={field} href={`/mentoring/${FIELD_SLUGS[field]}`} className="mentor-track-row">
                <div>
                  <strong>{field}</strong>
                  <p>{FIELD_COPY[field].summary}</p>
                </div>
                <span>{GUIDEBOOKS.has(field) ? "PDF 가이드북" : "가이드북 업데이트 예정"}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mentor-section">
        <div className="mentor-shell">
          <p className="mentor-kicker">PROCESS</p>
          <h2>이런 과정으로 멘토링이 진행됩니다</h2>
          <ol className="mentor-process">
            {PROCESS.map((item) => (
              <li key={item.step}>
                <span className="mentor-circle">
                  <em className="index-numeral">{item.step}</em>
                  <strong>{item.title}</strong>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mentor-section mentor-section-last">
        <div className="mentor-shell">
          <aside className="mentor-notice">
            <p>모집 소식은 중국언어문화학부·중국외교통상학부 홈페이지와 공지사항에서 확인할 수 있습니다.</p>
            <Link href="/notices">
              공지사항 보기 <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
