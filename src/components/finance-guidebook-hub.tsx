"use client";

import { useState } from "react";
import {
  ACADEMY_WEEKS,
  CHINESE_FINANCE_ROLES,
  FINANCE_CHECKLIST,
  FINANCE_GLOSSARY,
  FINANCE_GUIDEBOOK,
  FUTURE_FINANCE,
  INTERVIEW_QUESTIONS,
  TRADITIONAL_FINANCE,
} from "@/lib/finance-guidebook";

const TABS = [
  { id: "map", label: "금융산업 지도 & 미래 금융" },
  { id: "roles", label: "중국어 전공자 유망 직무 & 용어" },
  { id: "academy", label: "8주 아카데미 & 실전 면접" },
  { id: "checklist", label: "15항목 자가진단 체크리스트" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function indexClass(index: number) {
  return index < 4 ? "index-numeral" : undefined;
}

export function FinanceGuidebookHub() {
  const [tab, setTab] = useState<TabId>("map");
  const [openQuestion, setOpenQuestion] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(() => FINANCE_CHECKLIST.map(() => false));
  const done = checked.filter(Boolean).length;

  return (
    <section className="guide-hub" aria-labelledby="finance-guidebook-title">
      <div className="guide-banner">
        <p className="guide-eyebrow">{FINANCE_GUIDEBOOK.eyebrow}</p>
        <h2 id="finance-guidebook-title">{FINANCE_GUIDEBOOK.title}</h2>
        <blockquote className="break-keep">“{FINANCE_GUIDEBOOK.quote}”</blockquote>
        <div className="guide-badges">
          {FINANCE_GUIDEBOOK.badges.map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </div>

      <div className="guide-explorer">
        <div className="guide-tabs" role="tablist" aria-label="금융권 취업 가이드북">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`guide-tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls={`guide-panel-${item.id}`}
              className={tab === item.id ? "guide-tab is-active" : "guide-tab"}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "map" ? (
          <div className="guide-panel" role="tabpanel" id="guide-panel-map" aria-labelledby="guide-tab-map">
            <h3>전통·핵심 금융산업 8대 영역</h3>
            <div className="guide-industry-grid">
              {TRADITIONAL_FINANCE.map((item, index) => (
                <article key={item.title} className="guide-industry-card">
                  <p className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</p>
                  <h4>{item.title}</h4>
                  <span className="break-keep">{item.business}</span>
                  <strong className="break-keep">{item.roles}</strong>
                </article>
              ))}
            </div>
            <h3>플랫폼·미래 금융 8대 탐색 분야</h3>
            <div className="guide-future-grid">
              {FUTURE_FINANCE.map((item) => (
                <article key={item.title} className="guide-future-card">
                  <h4>{item.title}</h4>
                  <p className="break-keep">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "roles" ? (
          <div className="guide-panel" role="tabpanel" id="guide-panel-roles" aria-labelledby="guide-tab-roles">
            <h3>중국어 전공자 9대 유망 직무</h3>
            <div className="guide-role-list">
              {CHINESE_FINANCE_ROLES.map((role, index) => (
                <article key={role.title} className="guide-role-card">
                  <div className="guide-role-head">
                    <p className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</p>
                    <h4>{role.title}</h4>
                    <span>난이도 {role.difficulty}</span>
                  </div>
                  <p className="break-keep">{role.focus}</p>
                  <strong className="break-keep">실행 팁 · {role.tip}</strong>
                </article>
              ))}
            </div>
            <h3>필수 중문 금융 전문용어</h3>
            <div className="guide-glossary">
              {FINANCE_GLOSSARY.map((item) => (
                <span key={item.zh}>
                  <b>{item.zh}</b>
                  {item.ko}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "academy" ? (
          <div className="guide-panel" role="tabpanel" id="guide-panel-academy" aria-labelledby="guide-tab-academy">
            <h3>8주 동문 멘토링 아카데미 커리큘럼</h3>
            <p className="guide-note">운영 초안 · 20~30명 · 주 1회 2시간</p>
            <ol className="guide-weeks">
              {ACADEMY_WEEKS.map((item) => (
                <li key={item.week}>
                  <span>{item.week}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.host}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3>실전 면접 핵심 질문 6선</h3>
            <div className="guide-accordion">
              {INTERVIEW_QUESTIONS.map((item, index) => {
                const open = openQuestion === index;
                return (
                  <article key={item.question} className={open ? "guide-qa is-open" : "guide-qa"}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenQuestion(open ? -1 : index)}
                    >
                      <span className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</span>
                      {item.question}
                    </button>
                    {open ? <p className="break-keep">{item.answer}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}

        {tab === "checklist" ? (
          <div className="guide-panel" role="tabpanel" id="guide-panel-checklist" aria-labelledby="guide-tab-checklist">
            <div className="guide-progress-head">
              <h3>15항목 자가진단 체크리스트</h3>
              <button type="button" className="guide-reset" onClick={() => setChecked(FINANCE_CHECKLIST.map(() => false))}>
                초기화
              </button>
            </div>
            <div className="guide-progress" aria-live="polite">
              <div className="guide-progress-track">
                <div className="guide-progress-fill" style={{ width: `${(done / FINANCE_CHECKLIST.length) * 100}%` }} />
              </div>
              <p>
                {done} / {FINANCE_CHECKLIST.length} 완료
              </p>
            </div>
            <ul className="guide-checklist">
              {FINANCE_CHECKLIST.map((item, index) => (
                <li key={item}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checked[index]}
                      onChange={() =>
                        setChecked((current) => current.map((value, itemIndex) => (itemIndex === index ? !value : value)))
                      }
                    />
                    <span className="break-keep">
                      {index + 1}. {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <p className="guide-disclaimer break-keep">{FINANCE_GUIDEBOOK.disclaimer}</p>
    </section>
  );
}
