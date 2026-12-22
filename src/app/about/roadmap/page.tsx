import type { Metadata } from "next";
import { AboutHero } from "@/components/about-hero";

export const metadata: Metadata = { title: "추진 로드맵" };

const TASKS = [
  {
    title: "중국 시장 분석",
    body: "최신 글로벌 이커머스 트렌드와 중국 현지 소비자 동향을 다각도로 분석하여 실전 시장 인사이트를 도출합니다.",
  },
  {
    title: "소수정예 멘토링",
    body: "산업별 현직 중국 비즈니스 전문가와 소수정예 멘토링으로 실무 중심의 코칭과 피드백을 제공합니다.",
  },
  {
    title: "실전 프로젝트",
    body: "팀별 비즈니스 아이디어를 가상 검증하고 현지화 진출 전략 보고서를 수립하는 실전 과제를 수행합니다.",
  },
] as const;

const ROADMAP = [
  { step: "01", month: "9월", phase: "Kick-off", body: "OT 및 멘토-멘티 매칭, 팀 구성 완료" },
  { step: "02", month: "10월", phase: "Research", body: "현장 전문가 특강 및 주제별 시장 조사 진행" },
  { step: "03", month: "11월", phase: "Mid-Review", body: "중간 점검 피드백 및 BM 모형 보완 전략 논의" },
  { step: "04", month: "12월", phase: "Final", body: "최종 성과 발표회 및 우수 팀 시상식 개최" },
] as const;

export default function AboutRoadmapPage() {
  return (
    <div className="ch-home about-page">
      <AboutHero title="추진 로드맵" current="/about/roadmap" />

      <section id="content" className="about-roadmap">
        <div className="container-cbc">
          <h2 className="ch-en">Roadmap</h2>
          <p className="ch-ko">추진 과제 로드맵</p>
          <div className="about-task-rows">
            {TASKS.map((task) => (
              <article key={task.title} className="about-task-row">
                <h3>{task.title}</h3>
                <p>{task.body}</p>
              </article>
            ))}
          </div>
          <ol className="about-step-grid">
            {ROADMAP.map((step) => (
              <li key={step.step}>
                <span className="index-numeral">{step.step}</span>
                <p>
                  {step.month} · {step.phase}
                </p>
                <h3>{step.phase}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
