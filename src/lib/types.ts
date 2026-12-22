export type RoleGroup = "staff" | "mentor";

export type Book = {
  id: string;
  title: string;
  author: string;
  publishedOn: string;
  description: string;
  coverUrl: string | null;
  coverFileId: string | null;
  spineColor: string;
  kyoboUrl: string | null;
  yes24Url: string | null;
  aladinUrl: string | null;
  sortOrder: number;
};

export type Member = {
  id: string;
  name: string;
  roleGroup: RoleGroup;
  title: string;
  bio: string;
  fields: string;
  category: string | null;
  career: string | null;
  email: string | null;
  phone: string | null;
  sortOrder: number;
};

export type Notice = {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  viewCount: number;
  publishedAt: string;
};

export type Resource = {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  fileId: string | null;
  fileName: string | null;
  mimeType: string | null;
  byteSize: number | null;
  viewCount: number;
  publishedAt: string;
};

export type StoredFileMeta = {
  id: string;
  filename: string;
  mimeType: string;
  byteSize: number;
};

export const MENTOR_FIELDS = ["무역", "산업&전략", "금융", "공기업", "제조"] as const;

export const RESOURCE_CATEGORIES = MENTOR_FIELDS;

export const ROLE_GROUP_LABEL: Record<RoleGroup, string> = {
  staff: "운영진",
  mentor: "현직 멘토",
};

export const FIELD_COPY: Record<
  (typeof MENTOR_FIELDS)[number],
  { summary: string; cardSummary: string }
> = {
  무역: {
    summary: "유통·전기차·식음료·식품 등 중국 무역과 해외영업 실무를 중심으로 커리어를 준비합니다.",
    cardSummary: "중국 무역과 해외영업 실무 커리어를 준비합니다.",
  },
  "산업&전략": {
    summary: "이커머스, 데이터 마케팅, 교육, 법률, 회계, AI와 여행·미디어까지 산업 전략 직무를 안내합니다.",
    cardSummary: "이커머스와 AI 등 산업 전략 직무를 안내합니다.",
  },
  금융: {
    summary: "은행, 자산운용, ESG·브랜드 전략 등 금융 현장의 취업 경로를 안내합니다.",
    cardSummary: "은행과 자산운용 등 금융 취업 경로를 안내합니다.",
  },
  공기업: {
    summary: "공공기관과 정책 현장으로 이어지는 진로와 준비 방향을 안내합니다.",
    cardSummary: "공공기관과 정책 현장의 진로를 안내합니다.",
  },
  제조: {
    summary: "중국 생산·인사와 국내 제조 현장을 이해하는 제조 직무 멘토링입니다.",
    cardSummary: "생산과 인사, 제조 현장 직무를 안내합니다.",
  },
};
