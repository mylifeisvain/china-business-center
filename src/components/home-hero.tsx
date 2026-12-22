import Link from "next/link";

export function HomeHero() {
  return (
    <section className="home-visual-hero relative isolate flex min-h-[540px] w-full items-center justify-center overflow-hidden md:min-h-[620px]">
      <img
        src="/images/hero-banner.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/60 via-[#0A1628]/52 to-[#0A1628]/72"
        aria-hidden="true"
      />
      <div className="relative z-10 flex max-w-3xl flex-col items-center justify-center px-6 text-center mx-auto">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/images/hufs/hufs-emblem-white.png"
            alt="한국외국어대학교 엠블럼"
            className="h-11 w-11 md:h-12 md:w-12"
          />
          <p className="text-[0.72rem] font-medium tracking-[0.18em] text-white/80 sm:text-xs">
            HUFS CHINA BUSINESS CENTER
          </p>
        </div>
        <h1 className="mt-5 text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-5xl md:text-[54px]">
          차이나 비즈니스 취업센터
        </h1>
        <p className="mt-4 text-base font-normal text-white/80 sm:text-lg md:text-xl">
          현직 선배 멘토링과 실무 특강으로 중국 비즈니스 커리어를 설계합니다.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/mentoring"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0D1B3E]"
          >
            멘토링 둘러보기
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
          >
            센터 소개
          </Link>
        </div>
      </div>
    </section>
  );
}
