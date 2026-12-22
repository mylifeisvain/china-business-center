export type CompanyLogo = {
  slug: string;
  name: string;
  src: string;
  height: number;
  maxWidth: number;
};

/** Official logo files only. Heights are tuned so each mark has a similar optical size. */
export const COMPANY_LOGOS: CompanyLogo[] = [
  { slug: "samsung", name: "삼성", src: "/logos/samsung.svg", height: 24, maxWidth: 168 },
  { slug: "gs-global", name: "GS글로벌", src: "/logos/gs-global.svg", height: 38, maxWidth: 88 },
  { slug: "kwangdong", name: "광동제약", src: "/logos/kwangdong.png", height: 36, maxWidth: 152 },
  { slug: "lotte", name: "롯데", src: "/logos/lotte.svg", height: 33, maxWidth: 116 },
  { slug: "orion", name: "오리온", src: "/logos/orion.svg", height: 28, maxWidth: 140 },
  { slug: "hansol", name: "한솔제지", src: "/logos/hansol.svg", height: 26, maxWidth: 140 },
  { slug: "kto", name: "한국관광공사", src: "/logos/kto.svg", height: 46, maxWidth: 148 },
  { slug: "nhn", name: "NHN", src: "/logos/nhn.svg", height: 31, maxWidth: 136 },
  { slug: "pinduoduo", name: "핀둬둬", src: "/logos/pinduoduo.png", height: 34, maxWidth: 140 },
  { slug: "oliveyoung", name: "CJ올리브영", src: "/logos/oliveyoung.svg", height: 27, maxWidth: 168 },
  { slug: "woori", name: "우리은행", src: "/logos/woori.svg", height: 25, maxWidth: 168 },
  { slug: "hana", name: "하나은행", src: "/logos/hana.svg", height: 32, maxWidth: 124 },
  { slug: "mastern", name: "마스턴투자운용", src: "/logos/mastern.png", height: 30, maxWidth: 128 },
  { slug: "mss", name: "중소벤처기업부", src: "/logos/mss.svg", height: 35, maxWidth: 168 },
  { slug: "hanwha", name: "한화", src: "/logos/hanwha.svg", height: 42, maxWidth: 74 },
  { slug: "sk", name: "SK", src: "/logos/sk.svg", height: 42, maxWidth: 62 },
  { slug: "ytn", name: "YTN", src: "/logos/ytn.svg", height: 24, maxWidth: 136 },
  { slug: "hsbc", name: "HSBC", src: "/logos/hsbc.svg", height: 31, maxWidth: 124 },
  { slug: "eland", name: "이랜드", src: "/logos/eland.svg", height: 31, maxWidth: 128 },
];
