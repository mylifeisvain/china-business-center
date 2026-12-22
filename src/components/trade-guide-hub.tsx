"use client";

import { useState } from "react";
import {
  TRADE_COMPANY_TYPES,
  TRADE_COMPETENCIES,
  TRADE_COVER_LETTER,
  TRADE_GUIDE,
  TRADE_INTERVIEW,
  TRADE_PROCESS,
  TRADE_ROADMAP,
} from "@/lib/trade-guide";

const TABS = [
  { id: "practice", label: "해외영업 실무 & 필요 역량" },
  { id: "apply", label: "지원 기업 유형 & 자소서 전략" },
  { id: "interview", label: "면접 예상 질문 8선" },
  { id: "roadmap", label: "학년별 준비 로드맵" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function indexClass(index: number) {
  return index < 4 ? "index-numeral" : undefined;
}

export function TradeGuideHub() {
  const [tab, setTab] = useState<TabId>("practice");

  return (
    <section className="guide-hub" aria-labelledby="trade-guide-title">
      <div className="guide-banner">
        <p className="guide-eyebrow">{TRADE_GUIDE.eyebrow}</p>
        <h2 id="trade-guide-title">{TRADE_GUIDE.title}</h2>
        <blockquote className="break-keep">“{TRADE_GUIDE.quote}”</blockquote>
        <div className="guide-badges">
          {TRADE_GUIDE.badges.map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </div>

      <div className="guide-explorer">
        <div className="guide-tabs" role="tablist" aria-label="해외영업 취업 가이드">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`trade-tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls={`trade-panel-${item.id}`}
              className={tab === item.id ? "guide-tab is-active" : "guide-tab"}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "practice" ? (
          <div className="guide-panel" role="tabpanel" id="trade-panel-practice" aria-labelledby="trade-tab-practice">
            <h3>해외영업 5단계 프로세스</h3>
            <ol className="trade-process">
              {TRADE_PROCESS.map((step, index) => (
                <li key={step.title}>
                  <span className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step.title}</strong>
                  <p className="break-keep">{step.detail}</p>
                </li>
              ))}
            </ol>
            <h3>6대 핵심 필요 역량</h3>
            <div className="trade-competency">
              <div className="trade-competency-head">
                <span>역량</span>
                <span>왜 필요한가</span>
                <span>준비 방법</span>
              </div>
              {TRADE_COMPETENCIES.map((item) => (
                <article key={item.skill}>
                  <strong>{item.skill}</strong>
                  <p className="break-keep">{item.why}</p>
                  <p className="break-keep">{item.how}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "apply" ? (
          <div className="guide-panel" role="tabpanel" id="trade-panel-apply" aria-labelledby="trade-tab-apply">
            <h3>지원할 6가지 기업 유형</h3>
            <div className="trade-company-grid">
              {TRADE_COMPANY_TYPES.map((item, index) => (
                <article key={item.type}>
                  <p className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</p>
                  <h4>{item.type}</h4>
                  <span className="break-keep">{item.feature}</span>
                  <strong className="break-keep">{item.advantage}</strong>
                </article>
              ))}
            </div>
            <p className="trade-note break-keep">{TRADE_GUIDE.hiringNote}</p>
            <h3>자기소개서 4대 방향</h3>
            <div className="trade-letter-grid">
              {TRADE_COVER_LETTER.map((item, index) => (
                <article key={item.title}>
                  <p className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</p>
                  <h4>{item.title}</h4>
                  <span className="break-keep">{item.detail}</span>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "interview" ? (
          <div className="guide-panel" role="tabpanel" id="trade-panel-interview" aria-labelledby="trade-tab-interview">
            <h3>면접 예상 질문 8선</h3>
            <div className="trade-interview">
              {TRADE_INTERVIEW.map((item, index) => (
                <article key={item.question}>
                  <div>
                    <span className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</span>
                    <em>{item.tag}</em>
                  </div>
                  <p className="break-keep">{item.question}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "roadmap" ? (
          <div className="guide-panel" role="tabpanel" id="trade-panel-roadmap" aria-labelledby="trade-tab-roadmap">
            <h3>학년별 준비 로드맵</h3>
            <ol className="trade-roadmap">
              {TRADE_ROADMAP.map((item, index) => (
                <li key={item.stage}>
                  <span>
                    STEP <span className={indexClass(index)}>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <strong>{item.stage}</strong>
                  <ul>
                    {item.items.map((line) => (
                      <li key={line} className="break-keep">
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}
