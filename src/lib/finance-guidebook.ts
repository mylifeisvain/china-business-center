export const FINANCE_GUIDEBOOK = {
  eyebrow: "2027 EDITION · OFFICIAL CAREER GUIDEBOOK",
  title: "2027 금융권 취업 가이드북",
  quote:
    "은행만이 금융은 아니다 — 중국어를 잘하는 금융인이 아니라, 금융을 이해하고 중국어까지 활용하는 글로벌 금융 전문가를 목표로.",
  badges: [
    "전통·디지털·글로벌·미래 금융",
    "112개 취업 탐색 대상",
    "8주 아카데미 커리큘럼",
    "15항목 자가진단 체크리스트",
    "2026.12.09 기준",
  ],
  disclaimer:
    "이 자료는 취업 탐색용이며 특정 기관의 2027년 채용 확정, 채용인원 또는 중국어 우대를 보장하지 않습니다. 채용 법인·근무지·신입 여부·비자 조건은 각 공식 공고에서 확인하세요.",
} as const;

export const TRADITIONAL_FINANCE = [
  { title: "은행·정책금융", business: "예금·대출·수출입·보증", roles: "기업금융, 외환, 여신심사" },
  { title: "증권·IB", business: "투자 중개, IPO, M&A, 채권 발행", roles: "리서치, IB 지원, WM" },
  { title: "운용·PE·VC", business: "펀드, 기업투자, 벤처투자", roles: "운용지원, 투자심사, 펀드회계" },
  { title: "보험·재보험", business: "위험 인수, 보험금 지급, 자산운용", roles: "기업보험, 언더라이팅, 상품" },
  { title: "카드·캐피털", business: "결제, 할부, 리스, 대출", roles: "제휴, 심사, 데이터" },
  { title: "공공·인프라", business: "감독, 보증, 결제, 시장 운영", roles: "NCS, 정책, 금융 IT" },
  { title: "핀테크·플랫폼", business: "모바일 금융, 간편결제, 중개", roles: "서비스 운영, 사업개발, 분석" },
  { title: "일반기업·컨설팅", business: "자금관리, 기업가치 평가, 무역", roles: "재무, 해외법인, M&A 자문" },
] as const;

export const FUTURE_FINANCE = [
  { title: "AI 금융", detail: "신용평가·이상거래 탐지·업무 자동화" },
  { title: "국제결제·송금", detail: "국경 간 결제·해외 정산" },
  { title: "공급망 금융", detail: "매출채권·팩토링·구매금융" },
  { title: "토큰증권·디지털자산", detail: "자산 토큰화·수탁·거래 인프라" },
  { title: "임베디드 금융", detail: "쇼핑·여행·자동차 결제·보험 결합" },
  { title: "레그테크", detail: "KYC·AML·금융사기 방지" },
  { title: "기후금융", detail: "녹색채권·EV·배터리·태양광 분석" },
  { title: "인슈어테크", detail: "디지털 보험·자동 심사" },
] as const;

export const CHINESE_FINANCE_ROLES = [
  {
    title: "국제결제·송금",
    difficulty: "중",
    focus: "중국 가맹점·해외정산·제휴",
    tip: "결제 흐름도, 수수료 비교",
  },
  {
    title: "외환·무역금융",
    difficulty: "중상",
    focus: "수출입 서류·환헤지·보증",
    tip: "L/C 사례, 외환전문역",
  },
  {
    title: "글로벌 사업개발",
    difficulty: "중상",
    focus: "중국·동남아 파트너 발굴",
    tip: "시장 진입 제안서",
  },
  {
    title: "기업금융",
    difficulty: "중상",
    focus: "기업여신, 해외법인 자금",
    tip: "신용분석 메모",
  },
  {
    title: "중국 리서치",
    difficulty: "상",
    focus: "중국 기업·산업 분석",
    tip: "중문 원문 기반 보고서",
  },
  {
    title: "자산운용·IB",
    difficulty: "상~매우 높음",
    focus: "해외투자, 가치평가, M&A",
    tip: "DCF·비교기업 분석",
  },
  {
    title: "AML·KYC",
    difficulty: "중상",
    focus: "고객확인·거래 위험 조사",
    tip: "가상 경보 검토 사례",
  },
  {
    title: "해외법인 재무",
    difficulty: "중",
    focus: "현금·환율·예산 관리",
    tip: "현금흐름표·자금계획",
  },
  {
    title: "금융 데이터",
    difficulty: "상",
    focus: "서비스 지표와 위험 분석",
    tip: "SQL·시각화 프로젝트",
  },
] as const;

export const FINANCE_GLOSSARY = [
  { zh: "企业金融", ko: "기업금융" },
  { zh: "财务报表", ko: "재무제표" },
  { zh: "现金流", ko: "현금흐름" },
  { zh: "企业估值", ko: "가치평가" },
  { zh: "应收账款", ko: "매출채권" },
  { zh: "跨境支付", ko: "국제결제" },
  { zh: "风险管理", ko: "위험관리" },
  { zh: "反洗钱", ko: "자금세탁방지" },
  { zh: "供应链金融", ko: "공급망 금융" },
  { zh: "金融科技", ko: "핀테크" },
  { zh: "投资银行", ko: "투자은행" },
  { zh: "资产管理", ko: "자산운용" },
  { zh: "企业并购", ko: "인수합병" },
  { zh: "信用评级", ko: "신용평가" },
  { zh: "汇率风险", ko: "환율위험" },
] as const;

export const ACADEMY_WEEKS = [
  { week: "1주", title: "산업 구조와 진로 선택", host: "금융권 은퇴·현직 동문" },
  { week: "2주", title: "기업금융·외환·무역", host: "은행 동문" },
  { week: "3주", title: "증권·운용·IB", host: "증권·운용 동문" },
  { week: "4주", title: "보험·카드·캐피털", host: "금융기관 동문" },
  { week: "5주", title: "플랫폼 금융·핀테크", host: "서비스·사업개발 실무자" },
  { week: "6주", title: "중국·홍콩 금융시장", host: "해외 근무 동문" },
  { week: "7주", title: "AI 금융·데이터", host: "금융 IT 실무자" },
  { week: "8주", title: "발표·모의면접", host: "동문 인사·실무진" },
] as const;

export const INTERVIEW_QUESTIONS = [
  {
    question: "금리 상승의 영향은?",
    answer: "은행 마진·조달·연체, 증권 채권가격·거래량을 구분해 설명합니다.",
  },
  {
    question: "알리페이와 토스의 차이는?",
    answer: "서비스 범위, 고객, 수익구조, 제도, 해외사업을 비교합니다.",
  },
  {
    question: "중국 기업 여신 심사는?",
    answer: "재무제표, 현금흐름, 부채, 담보, 산업·규제를 검토합니다.",
  },
  {
    question: "AI 금융의 기회와 위험은?",
    answer: "효율·검증·보안·개인정보·금융소비자 보호의 균형을 설명합니다.",
  },
  {
    question: "신규 한중 사업을 제안하라.",
    answer: "고객 수요, 시장, 경쟁, 수익, 위험, 실행 단계를 제시합니다.",
  },
  {
    question: "금융인의 윤리는?",
    answer: "정확성, 신뢰, 정보보호, 이해상충, 내부통제를 설명합니다.",
  },
] as const;

export const FINANCE_CHECKLIST = [
  "금융산업의 주요 업종과 직무를 이해했다.",
  "희망 직무를 2~3개 정했다.",
  "지원 대상 30~40개 기관의 채용 경로를 저장했다.",
  "경제학과 회계학 기초를 공부했다.",
  "재무제표를 읽고 분석할 수 있다.",
  "직무에 맞는 자격증 1~2개를 준비한다.",
  "중국어 금융 전문용어를 공부한다.",
  "영문 금융보고서를 읽을 수 있다.",
  "Excel·AI로 자료를 분석하고 원문을 검증한다.",
  "기업·산업 분석보고서 3편을 작성했다.",
  "금융권 인턴십에 지원했다.",
  "현직 금융권 선배와 상담했다.",
  "공동채용 박람회 참여를 계획했다.",
  "기업별 자기소개서·면접을 준비했다.",
  "전통 금융 밖의 핀테크·미래 금융도 검토했다.",
] as const;
