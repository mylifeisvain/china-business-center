import Link from "next/link";
import type { ReactNode } from "react";
import { CompanyMarquee } from "@/components/company-marquee";
import { FieldArtwork } from "@/components/field-artwork";
import { FieldStagger } from "@/components/field-stagger";
import { HomeHero } from "@/components/home-hero";
import { RoleTriangle } from "@/components/role-triangle";
import { CAREER_GUIDEBOOKS } from "@/lib/guidebooks";
import { fieldHref } from "@/lib/mentoring-fields";
import { MENTOR_FIELDS } from "@/lib/types";

const FAQS = [
  {
    q: "지원 대상과 모집 시기는 어떻게 되나요?",
    a: "한국외국어대학교 중국학대학 재학생을 대상으로 하며, 모집 소식은 중국언어문화학부·중국외교통상학부 홈페이지와 공지사항에서 확인할 수 있습니다.",
  },
  {
    q: "분야별 멘토링은 어떻게 진행되나요?",
    a: "무역, 산업&전략, 금융, 공기업, 제조 가운데 관심 분야를 고르면 현직 동문 멘토와 소수정예 멘토링으로 실무를 점검합니다.",
  },
  {
    q: "공지사항과 자료실은 어떻게 이용하나요?",
    a: "멘토링·특강 공지는 이 사이트의 공지사항에서 확인하고, 분야별 자료는 자료실에서 볼 수 있습니다.",
  },
  {
    q: "장학금은 어떻게 받을 수 있나요?",
    a: "멘토링 활동 보고서를 성실하고 우수하게 작성한 참여자 또는 우수 멘토링으로 선정된 경우 장학금을 받을 수 있습니다. 구체적인 선발 기준과 일정은 학기별 공지사항에서 안내됩니다.",
  },
];

const ABOUT_ROWS = [
  {
    label: "Structured",
    title: (
      <>
        학기 단위로 이어지는 <em>취업 지원</em>
      </>
    ),
    body: "멘토링 모집과 특강 일정을 학기마다 안내하고, 재학생이 준비 흐름을 따라갈 수 있게 돕습니다.",
    icon: "guide",
  },
  {
    label: "Practical",
    title: (
      <>
        현직 동문과 함께하는 <em>소수정예 멘토링</em>
      </>
    ),
    body: "무역, 산업&전략, 금융, 공기업, 제조 분야에서 현직 동문 멘토와 실무 중심으로 진로를 점검합니다.",
    icon: "mentor",
  },
  {
    label: "Career",
    title: (
      <>
        현직 선배와 함께하는 <em>실전 커리어 준비</em>
      </>
    ),
    body: "멘토링, 현직 특강, 직무별 취업 가이드북을 이어 실전 준비를 돕습니다.",
    icon: "career",
  },
] as const;

function AboutIcon({ name }: { name: (typeof ABOUT_ROWS)[number]["icon"] }) {
  if (name === "guide") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden="true">
        <rect x="18" y="28" width="36" height="8" rx="4" fill="#A31C2E" />
        <rect x="24" y="40" width="24" height="6" rx="3" fill="#0D1B3E" />
        <path d="M22 18h8M42 18h8M36 14v8" stroke="#A31C2E" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 54h40" stroke="#D6D3D1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "mentor") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="28" r="12" fill="#0D1B3E" />
        <path d="M18 56c2.4-10 9.2-15 18-15s15.6 5 18 15" fill="#A31C2E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 72" aria-hidden="true">
      <path d="M16 50h14V38h14V26h14" fill="none" stroke="#0D1B3E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="58" cy="26" r="5" fill="#A31C2E" />
    </svg>
  );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="ch-more">
      {children}
      <span className="ch-more-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="ch-home">
      <HomeHero />

      <section id="categories" className="ch-mentoring">
        <div className="container-cbc">
          <h2 className="ch-en">Mentoring</h2>
          <p className="ch-ko">업계 현직자 선배들이 설계한 5대 직무별 멘토링을 살펴보세요</p>
        </div>
        <div className="container-cbc-wide ch-mentoring-cards">
          <FieldStagger>
            {MENTOR_FIELDS.map((field, index) => (
              <div
                key={field}
                className={index % 2 === 1 ? "field-stagger-item lg:mt-24" : "field-stagger-item"}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <Link href={fieldHref(field)} className="field-card">
                  <h3>{field}</h3>
                  <FieldArtwork field={field} />
                </Link>
              </div>
            ))}
          </FieldStagger>
        </div>
      </section>

      <section className="ch-alumni">
        <div className="container-cbc ch-center">
          <h2 className="ch-en">Alumni Network</h2>
          <p className="ch-ko">선배들이 진출한 주요 기업을 살펴보세요</p>
        </div>
        <div className="ch-alumni-marquee">
          <CompanyMarquee />
        </div>
      </section>

      <section className="ch-about home-about">
        <div className="container-cbc">
          <div className="home-about-header flex flex-col items-center text-center mb-12 md:mb-14">
            <h2 className="ch-en">About</h2>
            <p className="ch-ko">중국 비즈니스 취업은 왜 차이나비즈니스센터일까요?</p>
            <MoreLink href="/about">view details</MoreLink>
          </div>
          <div className="home-about-overview">
            {ABOUT_ROWS.map((row) => (
              <article key={row.label} className="home-about-item">
                <div className="ch-about-icon">
                  <AboutIcon name={row.icon} />
                </div>
                <p className="ch-about-label">{row.label}</p>
                <h3>{row.title}</h3>
                <p className="ch-about-body">{row.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-triangle-band">
        <div className="container-cbc">
          <div className="home-triangle-header">
            <h2>센터 · 멘토 · 멘티</h2>
            <p>센터는 기획과 매칭을 맡고, 멘토와 멘티는 소수정예 멘토링으로 실전 준비를 이어갑니다.</p>
          </div>
          <RoleTriangle showHeading={false} />
        </div>
      </section>

      <section className="home-faq">
        <div className="home-faq-inner">
          <h2 className="ch-en">FAQ</h2>
          <p className="ch-ko">자주 묻는 질문</p>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ch-guides">
        <div className="container-cbc">
          <h2 className="ch-en">Guides</h2>
          <p className="ch-ko">5대 직무 가이드북을 한곳에서 확인하세요</p>
          <div className="ch-guide-grid">
            {CAREER_GUIDEBOOKS.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className={guide.status === "upcoming" ? "ch-guide-card is-upcoming" : "ch-guide-card"}
              >
                <span className="ch-guide-meta">
                  <span className="ch-guide-tag">{guide.field}</span>
                  <span className={guide.status === "upcoming" ? "ch-guide-status" : "ch-guide-status is-ready"}>
                    {guide.status === "upcoming" ? "업데이트 예정" : "PDF 열람 가능"}
                  </span>
                </span>
                <h3>{guide.title}</h3>
                <p>{guide.body}</p>
                <em>
                  바로가기 <span aria-hidden="true">→</span>
                </em>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
