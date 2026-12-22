import Link from "next/link";

export const ABOUT_TABS = [
  { href: "/about", label: "센터 소개" },
  { href: "/about/programs", label: "주요 프로그램" },
  { href: "/about/roadmap", label: "추진 로드맵" },
  { href: "/about/members", label: "구성원" },
  { href: "/about/book", label: "센터 도서" },
] as const;

export function AboutHero({
  title,
  current,
}: {
  title: string;
  current: (typeof ABOUT_TABS)[number]["href"];
}) {
  return (
    <>
      <section className="about-hero-band">
        <h1>{title}</h1>
      </section>
      <nav className="about-tabs" aria-label="소개 메뉴">
        {ABOUT_TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={tab.href === current ? "is-active" : undefined}
            aria-current={tab.href === current ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
