const TASKS = [
  {
    title: "중국 시장 분석",
    body: "최신 글로벌 이커머스 트렌드와 중국 현지 소비자 동향을 다각도로 분석하여 실전 시장 인사이트를 도출합니다.",
    icon: "market",
  },
  {
    title: "소수정예 멘토링",
    body: "산업별 현직 중국 비즈니스 전문가와 소수정예 멘토링으로 실무 중심의 코칭과 피드백을 제공합니다.",
    icon: "mentor",
  },
  {
    title: "실전 프로젝트",
    body: "팀별 비즈니스 아이디어를 가상 검증하고 현지화 진출 전략 보고서를 수립하는 실전 과제를 수행합니다.",
    icon: "project",
  },
] as const;

const ROADMAP = [
  { month: "9월", phase: "Kick-off", body: "OT 및 멘토-멘티 매칭, 팀 구성 완료" },
  { month: "10월", phase: "Research", body: "현장 전문가 특강 및 주제별 시장 조사 진행" },
  { month: "11월", phase: "Mid-Review", body: "중간 점검 피드백 및 BM 모형 보완 전략 논의" },
  { month: "12월", phase: "Final", body: "최종 성과 발표회 및 우수 팀 시상식 개최" },
] as const;

function TaskIcon({ name }: { name: (typeof TASKS)[number]["icon"] }) {
  if (name === "market") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M4 18V9.5M10 18V6M16 18v-5M20 18H3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M4 8.2 9.2 5l4.3 3.2L20 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "mentor") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <circle cx="9" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.5 18c.6-2.6 2.5-4 4.5-4s3.9 1.4 4.5 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M14 14.4c1.5.3 2.8 1.4 3.4 3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="section-kicker">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold">{title}</h2>
      <div className="section-rule max-w-xs" />
    </div>
  );
}

export function OrientationSections() {
  return (
    <>
      <section className="mt-12">
        <SectionHeading kicker="ORIENTATION" title="3대 핵심 추진 과제" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TASKS.map((task) => (
            <article key={task.title} className="rounded-2xl border border-line bg-white p-6">
              <div className="task-icon">
                <TaskIcon name={task.icon} />
              </div>
              <h3 className="mt-4 text-xl font-bold">{task.title}</h3>
              <p className="mt-3 break-keep text-sm leading-7 text-muted">{task.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading kicker="SEMESTER ROADMAP" title="학기 운영 로드맵" />
        <ol className="roadmap mt-10">
          {ROADMAP.map((step) => (
            <li key={step.month} className="roadmap-item">
              <span className="roadmap-node" aria-hidden="true" />
              <p className="text-sm font-semibold text-crimson">{step.month}</p>
              <h3 className="mt-1 text-lg font-bold">{step.phase}</h3>
              <p className="mt-2 break-keep text-sm leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
