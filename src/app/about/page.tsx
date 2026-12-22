import type { Metadata } from "next";
import Link from "next/link";
import { AboutHero } from "@/components/about-hero";
import { RoleTriangle } from "@/components/role-triangle";
import { PARTNERSHIP_EMAIL } from "@/lib/partnership";

export const metadata: Metadata = { title: "센터 소개" };

export default function AboutPage() {
  return (
    <div className="ch-home about-page">
      <AboutHero title="About CBC" current="/about" />

      <section id="overview" className="about-intro">
        <div className="container-cbc">
          <h2>차이나비즈니스센터 소개</h2>
          <p className="about-intro-en">HUFS China Business Center</p>
          <span className="about-intro-rule" aria-hidden="true" />
          <p className="about-intro-copy">
            차이나비즈니스센터는 한국외국어대학교 중국학대학 중국언어문화학부와 중국외교통상학부가 함께하는 취업 지원 센터입니다.
            학부 재학생을 대상으로 중국 비즈니스와 중국 관련 전문 분야의 취업을 지원하며, 현직 선배 멘토링과 실무 특강으로 준비를 돕습니다.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <div className="container-cbc">
          <h2>미션과 비전</h2>
        </div>
        <div className="about-mission-banner">
          <img src="/images/hufs/hufs-emblem-white.png" alt="" />
          <p className="about-mission-kicker">HUFS China Business Center</p>
          <p className="about-mission-line">현장에서 쓰이는 준비로, 재학생의 다음 걸음을 잇습니다</p>
        </div>
        <div className="container-cbc about-mission-copy">
          <p className="about-mission-label">미션</p>
          <p className="about-mission-statement">
            재학생이 <mark>중국 비즈니스 현장</mark>에서 쓰이는 실무를 이해하고, 현직 선배와 함께 <mark>자신의 진로</mark>를 구체적으로 준비하도록 돕습니다.
          </p>
          <p className="about-mission-label">비전</p>
          <p className="about-mission-statement">
            센터·멘토·멘티가 이어지는 <mark>소수정예 준비</mark>로, 학부의 취업 지원이 <mark>한 흐름</mark>으로 이어지게 합니다.
          </p>
        </div>
      </section>

      <section className="about-growth">
        <div className="container-cbc">
          <h2>지속가능한 성장 구조</h2>
          <p className="about-growth-lead">
            센터는 <em>기획과 매칭</em>을 맡고, 멘토와 멘티는 <em>소수정예 멘토링</em>으로 실전 준비를 이어갑니다.
            무역, 산업&전략, 금융, 공기업, 제조의 <em>5대 직무</em>를 특강과 가이드북으로 연결합니다.
          </p>
          <RoleTriangle showHeading={false} />
          <div className="about-model-grid">
            <article>
              <h3>소수정예 멘토링 모델</h3>
              <p className="about-model-accent">현직 선배와 함께하는 실무 점검</p>
              <p>무역, 산업&전략, 금융, 공기업, 제조 분야에서 현직 동문 멘토와 관심 직무의 실무를 점검합니다. 활동 보고서로 준비 과정을 남기고, 재학생이 자신의 진로를 구체적으로 살펴볼 수 있게 돕습니다.</p>
            </article>
            <article>
              <h3>5대 직무 연계 모델</h3>
              <p className="about-model-accent">현직 특강과 직무별 취업 가이드북</p>
              <p>현직 동문 특강으로 현장의 흐름을 듣고, 직무별 취업 가이드북으로 준비 자료를 확인합니다. 멘토링에서 나눈 질문을 특강과 자료로 다시 이어 볼 수 있게 구성합니다.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-partnership">
        <div className="container-cbc">
          <aside className="faq-guide about-partnership-card">
            <div>
              <p className="faq-guide-eyebrow">PARTNERSHIP & INQUIRY</p>
              <p className="faq-guide-title break-keep">
                센터와 협업·제휴를
                <br />
                논의하고 싶으신가요?
              </p>
              <p className="faq-guide-copy break-keep">기업 특강, 현직자 멘토링, 산학 협력 및 대외 제휴 관련 협의 문의를 받고 있습니다.</p>
            </div>
            <div className="about-partnership-side">
              <div className="faq-guide-mail">
                <p className="faq-guide-mail-label">공식 협의 메일</p>
                {PARTNERSHIP_EMAIL ? (
                  <a href={`mailto:${PARTNERSHIP_EMAIL}`} className="faq-guide-mail-value">
                    {PARTNERSHIP_EMAIL}
                  </a>
                ) : (
                  <p className="faq-guide-mail-pending">공식 협의 메일 주소 등록 예정</p>
                )}
              </div>
              <Link href="/notices" className="faq-guide-link">
                공지사항 바로가기 <span aria-hidden="true">→</span>
              </Link>
            </div>
            <span className="faq-guide-orb" aria-hidden="true" />
          </aside>
        </div>
      </section>
    </div>
  );
}
