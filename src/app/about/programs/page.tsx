import type { Metadata } from "next";
import Link from "next/link";
import { AboutHero } from "@/components/about-hero";
import { fieldHref } from "@/lib/mentoring-fields";
import { FIELD_COPY, MENTOR_FIELDS } from "@/lib/types";

export const metadata: Metadata = { title: "주요 프로그램" };

export default function AboutProgramsPage() {
  return (
    <div className="ch-home about-page">
      <AboutHero title="주요 프로그램" current="/about/programs" />

      <section id="content" className="ch-book about-programs">
        <div className="container-cbc">
          <h2 className="ch-en">Programs</h2>
          <p className="ch-ko">멘토링, 특강, 공식 도서, 동문 네트워크</p>
          <div className="about-program-grid">
            {MENTOR_FIELDS.map((field) => (
              <Link key={field} href={fieldHref(field)} className="about-program-card">
                <span>Mentoring</span>
                <strong>{field}</strong>
                <p>{FIELD_COPY[field].cardSummary}</p>
                <em>
                  분야 보기 <span aria-hidden="true">→</span>
                </em>
              </Link>
            ))}
          </div>
          <div className="about-pillar-grid">
            <article className="about-program-card">
              <span>Lectures</span>
              <strong>매 학기 3회 이상 특강</strong>
              <p>동문 전문가가 AI, 이커머스, 금융, 무역 등 현장 주제로 특강을 진행합니다. 2024, 2025, 2026년에는 매 학기 10명에서 30명 내외 재학생을 대상으로 멘토링을 운영했습니다.</p>
            </article>
            <article className="about-program-card">
              <span>Official Book</span>
              <strong>통(通)하는 중국 비즈니스</strong>
              <p>중국 비즈니스 개론과 실전 중국어를 함께 다루는 센터 공식 도서입니다.</p>
              <Link href="/about/book" className="about-card-link">
                센터 도서 보기 <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article className="about-program-card">
              <span>Career Guides</span>
              <strong>취업 가이드북</strong>
              <p>
                <Link href="/mentoring/finance">2027 EDITION 금융권 취업 가이드북</Link>
                과 <Link href="/mentoring/trade">해외영업 취업 가이드</Link>를 열람할 수 있습니다. 산업&전략, 공기업, 제조 가이드북은 업데이트 예정입니다.
              </p>
            </article>
            <article className="about-program-card">
              <span>Alumni Network</span>
              <strong>동문 네트워크</strong>
              <p>무역, 금융, 제조, 공공 등 선배들이 진출한 주요 기업 네트워크를 홈페이지에서 확인할 수 있습니다.</p>
              <Link href="/" className="about-card-link">
                기업 네트워크 보기 <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
