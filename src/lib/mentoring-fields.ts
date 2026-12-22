import { COMPANY_LOGOS, type CompanyLogo } from "@/lib/companies";
import { MENTOR_FIELDS } from "@/lib/types";

export type FieldName = (typeof MENTOR_FIELDS)[number];

export type FieldSlug = "trade" | "industry-strategy" | "finance" | "public" | "manufacturing";

export type SubTrack = {
  title: string;
  description: string;
  tags: [string, string, string];
};

export type FieldPage = {
  slug: FieldSlug;
  field: FieldName;
  track: string;
  title: string;
  overview: [string, string];
  mentorChip: string;
  tracks: [SubTrack, SubTrack, SubTrack, SubTrack];
  logoSlugs: string[];
  extraLogoLabel?: string;
  audience: [string, string, string, string];
  competencies: [string, string, string, string];
};

export const FIELD_SLUGS: Record<FieldName, FieldSlug> = {
  무역: "trade",
  "산업&전략": "industry-strategy",
  금융: "finance",
  공기업: "public",
  제조: "manufacturing",
};

export const MENTORING_STEPS = [
  {
    step: "01",
    title: "직무 탐색 & 목표 설정",
    description: "세부 직무를 이해하고 본인 강점과 목표 기업군을 설정합니다.",
  },
  {
    step: "02",
    title: "소수정예 현직 동문 멘토링",
    description: "현업 실무 이야기, 커리어 로드맵, 맞춤 Q&A를 진행합니다.",
  },
  {
    step: "03",
    title: "서류·면접 실전 피드백",
    description: "자기소개서 첨삭, 직무 역량 스토리텔링, 모의 면접을 진행합니다.",
  },
  {
    step: "04",
    title: "특강·네트워킹 연계",
    description: "매 학기 현직자 특강과 동문·선후배 커뮤니티로 이어집니다.",
  },
] as const;

export const FIELD_PAGES: Record<FieldSlug, FieldPage> = {
  trade: {
    slug: "trade",
    field: "무역",
    track: "TRACK 01 · TRADE",
    title: "무역 분야 멘토링",
    overview: [
      "유통·소비재, 전기차·모빌리티, 식음료, 종합상사까지",
      "중국 무역과 해외영업 실무를 현직 동문과 함께 준비합니다.",
    ],
    mentorChip: "현직 동문 멘토 6명",
    tracks: [
      {
        title: "유통·소비재 글로벌 무역",
        description: "한·중 소비재 수출입, 바이어 발굴, 채널 유통 전략을 실무 기준으로 살펴봅니다.",
        tags: ["수출입", "바이어 발굴", "채널 유통"],
      },
      {
        title: "전기차·모빌리티 해외영업",
        description: "친환경차, 배터리, 부품의 글로벌 소싱과 수출 영업 흐름을 이해합니다.",
        tags: ["해외영업", "배터리", "글로벌 소싱"],
      },
      {
        title: "식음료(F&B)·식품 해외사업",
        description: "K-푸드의 중국·글로벌 시장 진출, 현지 유통과 브랜드 영업을 다룹니다.",
        tags: ["K-푸드", "현지 유통", "브랜드 영업"],
      },
      {
        title: "종합상사·중국 현지 법인 비즈니스",
        description: "트레이딩, 계약·통관·거래 리스크 관리, 중국어 실무 협상을 준비합니다.",
        tags: ["트레이딩", "통관", "실무 협상"],
      },
    ],
    logoSlugs: ["samsung", "gs-global", "kwangdong", "lotte", "orion", "hanwha"],
    audience: [
      "중국 무역과 해외영업 직무를 구체적으로 알고 싶은 학생",
      "유통, 전기차, 식음료 가운데 관심 트랙을 정하고 싶은 학생",
      "바이어 발굴과 수출입 실무가 궁금한 학생",
      "계약·통관 리스크와 중국어 실무 협상을 함께 준비하려는 학생",
    ],
    competencies: ["거래 구조 이해", "바이어·채널 커뮤니케이션", "계약·통관 리스크 점검", "중국어 실무 협상"],
  },
  "industry-strategy": {
    slug: "industry-strategy",
    field: "산업&전략",
    track: "TRACK 02 · INDUSTRY & STRATEGY",
    title: "산업&전략 분야 멘토링",
    overview: [
      "이커머스, 데이터 마케팅, 기업 전략, 교육·관광·미디어까지",
      "산업을 읽고 전략을 세우는 직무를 현직 동문과 함께 살펴봅니다.",
    ],
    mentorChip: "현직 동문 멘토 9명",
    tracks: [
      {
        title: "글로벌 이커머스·플랫폼",
        description: "중국·크로스보더 커머스 MD, 플랫폼 운영과 성장 전략을 실무 관점에서 안내합니다.",
        tags: ["크로스보더", "플랫폼 MD", "성장 전략"],
      },
      {
        title: "데이터 마케팅·리테일 전략",
        description: "소비자 데이터 분석, 글로벌 브랜드 마케팅, 채널 전략을 연결해 봅니다.",
        tags: ["데이터 분석", "브랜드 마케팅", "채널 전략"],
      },
      {
        title: "회계·법률·부동산·기업 전략",
        description: "중국 현지 법인 경영과 회계·법무·부동산 개발, 전략 기획을 다룹니다.",
        tags: ["현지 법인", "전략 기획", "회계·법무"],
      },
      {
        title: "교육·관광·미디어 산업",
        description: "에듀테크, 인바운드 관광, 미디어·콘텐츠 기획과 커뮤니케이션을 살펴봅니다.",
        tags: ["에듀테크", "관광", "콘텐츠"],
      },
    ],
    logoSlugs: ["nhn", "pinduoduo", "oliveyoung", "lotte", "sk", "kto", "hansol", "ytn"],
    audience: [
      "관심 산업을 고르고 직무 언어로 설명하고 싶은 학생",
      "이커머스나 리테일 전략 직무를 준비하는 학생",
      "현지 법인 경영, 회계, 전략 기획이 궁금한 학생",
      "교육·관광·미디어처럼 중국 비즈니스와 맞닿은 산업을 보려는 학생",
    ],
    competencies: ["산업 구조 읽기", "데이터 기반 판단", "채널·성장 전략", "직무 스토리텔링"],
  },
  finance: {
    slug: "finance",
    field: "금융",
    track: "TRACK 03 · FINANCE",
    title: "금융 분야 멘토링",
    overview: [
      "은행, 자산운용, 금융 브랜드 전략, 크로스보더 파이낸스까지",
      "금융 현장의 취업 경로를 현직 동문과 함께 정리합니다.",
    ],
    mentorChip: "현직 동문 멘토 4명",
    tracks: [
      {
        title: "시중은행·외국계 글로벌 은행",
        description: "기업금융, 외환·무역금융, 글로벌 IB와 해외 지점 업무를 안내합니다.",
        tags: ["기업금융", "무역금융", "해외 지점"],
      },
      {
        title: "대체투자·자산운용",
        description: "부동산·인프라 대체투자, 펀드 운용, 투자 심사 과정을 살펴봅니다.",
        tags: ["대체투자", "펀드 운용", "투자 심사"],
      },
      {
        title: "금융 브랜드전략·ESG·CSR",
        description: "금융권 브랜드 기획, 지속가능경영, 대외 전략 직무를 이해합니다.",
        tags: ["브랜드 전략", "ESG", "대외 전략"],
      },
      {
        title: "중국 현지 금융·크로스보더 파이낸스",
        description: "한·중 금융 시장 분석과 현지 법인, 기업 자금 조달을 다룹니다.",
        tags: ["시장 분석", "현지 법인", "자금 조달"],
      },
    ],
    logoSlugs: ["woori", "hana", "mastern", "hsbc", "lotte"],
    audience: [
      "은행과 자산운용 가운데 목표 직무를 정하려는 학생",
      "무역금융이나 해외 지점 업무가 궁금한 학생",
      "투자 심사와 펀드 운용 흐름을 알고 싶은 학생",
      "중국 금융 시장과 크로스보더 자금 조달을 준비하는 학생",
    ],
    competencies: ["금융 상품 이해", "시장·기업 분석", "리스크 커뮤니케이션", "직무 면접 대응"],
  },
  public: {
    slug: "public",
    field: "공기업",
    track: "TRACK 04 · PUBLIC SECTOR",
    title: "공기업 분야 멘토링",
    overview: [
      "경제·통상 정책, 공공기관 글로벌 사업, NCS 준비까지",
      "공공 현장으로 이어지는 진로를 현직 동문과 함께 점검합니다.",
    ],
    mentorChip: "현직 동문 멘토",
    tracks: [
      {
        title: "정부 부처·경제·통상 정책",
        description: "중소·벤처 기업의 해외진출 지원과 통상 정책 기획을 살펴봅니다.",
        tags: ["통상 정책", "해외진출", "정책 기획"],
      },
      {
        title: "공공기관 글로벌 사업",
        description: "한·중 교류, 관광, 무역 진흥 공공 프로젝트의 운영 방식을 안내합니다.",
        tags: ["공공 프로젝트", "교류 사업", "무역 진흥"],
      },
      {
        title: "공공기관 취업·NCS 전략",
        description: "직무기술서 분석과 서류·필기·면접의 실전 대비를 함께 정리합니다.",
        tags: ["NCS", "직무기술서", "면접 대비"],
      },
      {
        title: "중국학 전공 공공 커리어",
        description: "어학·지역학 강점을 국제협력과 대외 업무로 연결하는 방법을 다룹니다.",
        tags: ["국제협력", "대외 업무", "지역학"],
      },
    ],
    logoSlugs: ["mss", "kto"],
    audience: [
      "공공기관 진로를 구체적으로 확인하고 싶은 학생",
      "NCS와 직무기술서 준비를 실전 기준으로 점검하려는 학생",
      "통상·해외진출 지원 업무가 궁금한 학생",
      "중국학 전공을 국제협력 직무로 연결하려는 학생",
    ],
    competencies: ["직무기술서 해석", "정책·사업 이해", "공공 커뮤니케이션", "서류·면접 구조화"],
  },
  manufacturing: {
    slug: "manufacturing",
    field: "제조",
    track: "TRACK 05 · MANUFACTURING",
    title: "제조 분야 멘토링",
    overview: [
      "생산 운영, 현지 법인 인사, 공급망, 사업 관리까지",
      "제조 현장의 직무를 현직 동문과 함께 이해합니다.",
    ],
    mentorChip: "현직 동문 멘토",
    tracks: [
      {
        title: "글로벌 제조·생산 운영",
        description: "공장 운영, 품질·공정 관리, 글로벌 생산 거점 실무를 살펴봅니다.",
        tags: ["생산 운영", "품질 관리", "공정 관리"],
      },
      {
        title: "중국 현지 법인 인사(HR)·조직관리",
        description: "현지 채용, 노무·조직문화, 글로벌 HR 전략을 실무 기준으로 안내합니다.",
        tags: ["현지 채용", "노무", "조직관리"],
      },
      {
        title: "공급망(SCM)·글로벌 소싱",
        description: "원자재 조달, 협력사 관리, 물류 최적화의 흐름을 이해합니다.",
        tags: ["SCM", "글로벌 소싱", "협력사 관리"],
      },
      {
        title: "제조업 경영·사업 관리",
        description: "원가·손익 분석, 사업 기획, B2B 영업 지원 직무를 다룹니다.",
        tags: ["원가 분석", "사업 기획", "B2B 영업"],
      },
    ],
    logoSlugs: ["eland"],
    extraLogoLabel: "국내외 제조 기업",
    audience: [
      "제조 현장의 직무 구분을 먼저 알고 싶은 학생",
      "생산·품질·공정 관리 커리어를 준비하는 학생",
      "중국 현지 법인 인사나 공급망 업무가 궁금한 학생",
      "원가와 사업 관리까지 제조업 경영을 보려는 학생",
    ],
    competencies: ["현장 프로세스 이해", "품질·공급망 감각", "조직·노무 커뮤니케이션", "원가·사업 분석"],
  },
};

export function fieldHref(field: FieldName) {
  return `/mentoring/${FIELD_SLUGS[field]}`;
}

export function getFieldPage(slug: string): FieldPage | null {
  if (slug in FIELD_PAGES) return FIELD_PAGES[slug as FieldSlug];
  return null;
}

export function logosForField(page: FieldPage): CompanyLogo[] {
  return page.logoSlugs
    .map((slug) => COMPANY_LOGOS.find((logo) => logo.slug === slug))
    .filter((logo): logo is CompanyLogo => Boolean(logo));
}
