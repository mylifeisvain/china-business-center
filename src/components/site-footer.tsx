import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { fieldHref } from "@/lib/mentoring-fields";
import { MENTOR_FIELDS } from "@/lib/types";

const PAGES = [
  { href: "/about", label: "센터소개" },
  { href: "/mentoring", label: "분야별 멘토링" },
  { href: "/about/members", label: "구성원" },
  { href: "/notices", label: "공지사항" },
  { href: "/resources", label: "자료실" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-cbc site-footer-grid">
        <div>
          <BrandMark className="h-9 w-auto ring-1 ring-white/15" />
          <p className="site-footer-name">한국외국어대학교 차이나비즈니스센터</p>
        </div>
        <div>
          <p className="site-footer-heading">분야 바로가기</p>
          <ul>
            {MENTOR_FIELDS.map((field) => (
              <li key={field}>
                <Link href={fieldHref(field)}>{field}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="site-footer-heading">페이지 바로가기</p>
          <ul>
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-cbc site-footer-copywrite">© 2026 한국외국어대학교 차이나비즈니스센터. All rights reserved.</p>
    </footer>
  );
}
