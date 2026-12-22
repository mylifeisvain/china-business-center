const BOOK_QUERY = "9791197634277";

export const SAMPLE_BOOKS = [
  {
    id: "book-tong-vol1",
    title: "통(通)하는 중국 비즈니스 제1권: 중국 비즈니스 개론과 실전 중국어",
    author: "최진옥 지음 · 황재원 감수 · 백제촌",
    publishedOn: "2026-12-01",
    description:
      "중국어만 잘해서는 중국 비즈니스 현장의 문제를 풀기 어렵습니다. 이 책은 관계(关系), 협상(谈判), 산업(产业), 미래전략(未来), 리스크 관리(风险)를 축으로 중국 비즈니스 개론과 실전 중국어를 함께 다룹니다. 한국외국어대학교 중국학대학 차이나 비즈니스 취업센터의 대표 발간 도서입니다.",
    coverUrl: "/images/book-tong-vol1.png",
    spineColor: "#0f2544",
    kyoboUrl: `https://search.kyobobook.co.kr/search?keyword=${BOOK_QUERY}`,
    yes24Url: `https://www.yes24.com/Product/Search?domain=ALL&query=${BOOK_QUERY}`,
    aladinUrl: `https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=All&SearchWord=${BOOK_QUERY}`,
    sortOrder: 1,
  },
] as const;

export const SAMPLE_MEMBERS = [
  {
    id: "staff-choi",
    name: "최진옥",
    roleGroup: "staff",
    title: "센터장 · 대표",
    bio: "차이나 비즈니스 취업센터를 대표하며, 중국 무역과 유통 현장의 경험을 바탕으로 재학생 취업 멘토링을 이끌고 있습니다.",
    fields: "무역(유통)",
    category: "무역",
    career: "(전) 삼성 / (현) Nextchem",
    sortOrder: 1,
  },
  {
    id: "staff-lee",
    name: "이종영",
    roleGroup: "staff",
    title: "팀장 · 부장",
    bio: "식음료 무역 현장을 중심으로 운영과 멘토링을 함께 담당합니다.",
    fields: "무역(식음료)",
    category: "무역",
    career: "(현) 광동 / (전) 롯데",
    sortOrder: 2,
  },
  {
    id: "staff-won",
    name: "원상현",
    roleGroup: "staff",
    title: "팀장 · 대표",
    bio: "산업&전략 분야의 교육 직무를 중심으로 센터 운영과 멘토링을 담당합니다.",
    fields: "교육",
    category: "산업&전략",
    career: "(현) 공맵",
    sortOrder: 3,
  },
  {
    id: "staff-kim",
    name: "김민석",
    roleGroup: "staff",
    title: "팀장",
    bio: "금융과 브랜드 전략, ESG·CSR 영역을 중심으로 운영과 멘토링을 담당합니다.",
    fields: "금융/브랜드전략, ESG, CSR",
    category: "금융",
    career: "(현) 마스턴투자운용 / (전) 롯데",
    sortOrder: 4,
  },
  {
    id: "staff-park",
    name: "박정윤",
    roleGroup: "staff",
    title: "운영 조교",
    bio: "한국외국어대학교 중국학대학 운영 조교로서 센터 일정과 학부 연계 업무를 지원합니다.",
    fields: "센터 운영",
    category: "산업&전략",
    career: "한국외국어대학교 중국학대학",
    sortOrder: 5,
  },
] as const;

export const SAMPLE_NOTICES = [
  {
    id: "notice-mentee-2026",
    title: "멘토링 멘티 모집",
    content:
      "차이나 비즈니스 취업센터는 중국학대학 재학생을 대상으로 현직 동문 멘토링 멘티를 모집합니다.\n\n멘토링은 무역, 산업&전략, 금융, 공기업, 제조 분야의 취업 준비와 직무 이해를 돕습니다. 세부 일정과 신청 방법은 공지사항과 중국언어문화학부·중국외교통상학부 홈페이지를 확인해 주세요.",
    isPinned: true,
    publishedAt: "2026-10-11T09:00:00+09:00",
    viewCount: 0,
  },
  {
    id: "notice-center-intro",
    title: "차이나비즈니스취업센터 소개",
    content:
      "차이나 비즈니스 취업센터는 한국외국어대학교 중국학대학(중국언어문화학부 · 중국외교통상학부) 소속으로, 학부 재학생의 중국 비즈니스 및 중국 관련 전문 분야 취업을 지원합니다.\n\n활동은 동문 전문가 멘토링, 학기당 3회 이상 특강, 학생회 Job 박람 상담회 지원으로 이어집니다. 매 학기 초 재학생의 참여를 기다립니다.",
    isPinned: true,
    publishedAt: "2026-10-11T10:00:00+09:00",
    viewCount: 0,
  },
  {
    id: "notice-nov-lecture",
    title: "11월 해외영업 특강",
    content:
      "11월 해외영업 특강을 진행합니다. 중국 관련 해외영업과 무역 실무를 현직 동문 시각에서 다루는 자리입니다.\n\n일시와 신청 방법은 공지사항과 학부 공지를 통해 안내합니다.",
    isPinned: false,
    publishedAt: "2026-10-11T11:00:00+09:00",
    viewCount: 0,
  },
  {
    id: "notice-dec-lecture",
    title: "12월 전문가 동문 특강",
    content:
      "12월 전문가 동문 특강을 진행합니다. 센터는 매 학기 3회 이상 동문 전문가 특강을 운영하며, AI·이커머스·금융·무역 등 중국 비즈니스 직무를 다룹니다.\n\n자세한 일정은 공지사항에서 확인해 주세요.",
    isPinned: false,
    publishedAt: "2026-12-03T09:00:00+09:00",
    viewCount: 0,
  },
] as const;

export const SAMPLE_RESOURCES = [
  resource(
    "resource-trade",
    "무역 직무 멘토링 안내",
    "무역",
    "중국 무역·해외영업 멘토링에서 다루는 유통, 전기차, 식음료 직무를 정리했습니다.",
    "무역 분야 멘토링은 중국과의 거래 구조, 해외영업, 유통 실무를 중심으로 진행됩니다. 현직 동문 멘토와 함께 직무 이해와 취업 준비 방향을 점검할 수 있습니다.",
  ),
  resource(
    "resource-strategy",
    "산업&전략 직무 멘토링 안내",
    "산업&전략",
    "이커머스, 데이터 마케팅, 교육, 법률, 회계, AI 등 산업&전략 세부 영역을 안내합니다.",
    "산업&전략 분야는 이커머스, 데이터 마케팅, 교육, 법률, 회계, AI, 여행, 미디어처럼 중국 비즈니스와 맞닿은 여러 직무를 포함합니다. 관심 직무에 맞는 멘토링 방향을 정리했습니다.",
  ),
  resource(
    "resource-finance",
    "금융 직무 멘토링 안내",
    "금융",
    "은행과 자산운용 등 금융 분야 취업 준비에 필요한 멘토링 안내입니다.",
    "금융 분야 멘토링은 은행, 중국 금융 현장, 자산운용, 브랜드 전략과 ESG 등 현직 동문이 경험한 직무를 바탕으로 진행됩니다.",
  ),
  resource(
    "resource-public",
    "공기업 진로 멘토링 안내",
    "공기업",
    "공공기관과 정책 현장 진로를 준비하는 재학생을 위한 안내입니다.",
    "공기업 분야 멘토링은 공공기관 직무와 준비 과정을 현직 시각에서 살펴봅니다. 세부 상담은 학기별 멘토링 모집 안내에 따라 진행됩니다.",
  ),
  resource(
    "resource-manufacturing",
    "제조 직무 멘토링 안내",
    "제조",
    "중국 생산·인사와 국내 제조 현장을 이해하는 제조 직무 안내입니다.",
    "제조 분야 멘토링은 중국 법인 인사와 국내 제조 운영 경험을 바탕으로, 제조 직무의 역할과 준비 방향을 정리합니다.",
  ),
] as const;

function resource(id: string, title: string, category: string, summary: string, content: string) {
  return {
    id,
    title,
    category,
    summary,
    content,
    filename: `CBC-${id}.pdf`,
    publishedAt: "2026-10-11T09:00:00+09:00",
    viewCount: 0,
    pdfBody: `${title}\n\n${content}\n\n차이나 비즈니스 취업센터\n한국외국어대학교 중국학대학\n\n본 PDF는 자료실 열람과 내려받기 확인을 위한 안내 자료입니다.`,
  };
}
