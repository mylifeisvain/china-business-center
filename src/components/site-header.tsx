"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";

const ABOUT_LINKS = [
  { href: "/about", label: "센터 소개" },
  { href: "/about/programs", label: "주요 프로그램" },
  { href: "/about/roadmap", label: "추진 로드맵" },
  { href: "/about/members", label: "구성원" },
  { href: "/about/book", label: "센터 도서" },
];

const NAV = [
  { href: "/mentoring", label: "멘토링" },
  { href: "/notices", label: "공지사항" },
  { href: "/resources", label: "자료실" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutActive = pathname === "/about" || pathname.startsWith("/about/");

  function closeMenus() {
    setOpen(false);
    setAboutOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white text-[#111827]">
      <div className="container-cbc flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center"
          onClick={closeMenus}
          aria-label="차이나 비즈니스 취업센터 홈"
        >
          <BrandMark className="h-8 w-auto transition duration-200 group-hover:opacity-90" />
        </Link>
        <nav className="hidden h-16 items-stretch gap-7 lg:flex">
          <div
            className="site-nav-about"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <Link
              href="/about"
              className={`text-[15px] ${aboutActive ? "font-semibold text-[#111827]" : "font-medium text-[#333] hover:text-[#111827]"}`}
              aria-expanded={aboutOpen}
              aria-haspopup="true"
              onFocus={() => setAboutOpen(true)}
            >
              소개
            </Link>
            <div className={`site-nav-menu ${aboutOpen ? "is-open" : ""}`}>
              {ABOUT_LINKS.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenus}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center text-[15px] ${active ? "font-semibold text-[#111827]" : "font-medium text-[#333] hover:text-[#111827]"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-[#111827] hover:bg-slate-50"
          >
            관리자
          </Link>
        </div>
        <button
          type="button"
          className="rounded-full border border-slate-300 px-3.5 py-1.5 text-sm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          메뉴
        </button>
      </div>
      {open ? (
        <div className="border-t border-slate-200/70 bg-white px-4 py-3 lg:hidden">
          <div className="container-cbc flex flex-col gap-1">
            <button
              type="button"
              className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
              onClick={() => setAboutOpen((value) => !value)}
              aria-expanded={aboutOpen}
            >
              소개
              <span aria-hidden="true">{aboutOpen ? "–" : "+"}</span>
            </button>
            {aboutOpen ? (
              <div className="site-nav-mobile-panel">
                {ABOUT_LINKS.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeMenus}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="rounded-lg px-3 py-2 text-sm text-[#0B1633]" onClick={closeMenus}>
              관리자
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
