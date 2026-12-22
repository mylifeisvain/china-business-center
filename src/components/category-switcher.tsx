import Link from "next/link";
import { FIELD_PAGES, type FieldSlug } from "@/lib/mentoring-fields";
import { MENTOR_FIELDS } from "@/lib/types";

export function CategorySwitcher({
  active,
  crumb,
}: {
  active?: FieldSlug;
  crumb: string;
}) {
  return (
    <div className="category-switcher">
      <p className="category-crumb">
        <Link href="/">홈</Link>
        <span aria-hidden="true"> &gt; </span>
        <Link href="/mentoring">분야별 멘토링</Link>
        {active ? (
          <>
            <span aria-hidden="true"> &gt; </span>
            <span>{crumb}</span>
          </>
        ) : null}
      </p>
      <nav className="category-tabs" aria-label="멘토링 분야">
        {MENTOR_FIELDS.map((field) => {
          const page = Object.values(FIELD_PAGES).find((item) => item.field === field);
          if (!page) return null;
          const current = page.slug === active;
          return (
            <Link
              key={page.slug}
              href={`/mentoring/${page.slug}`}
              className={current ? "category-tab is-active" : "category-tab"}
              aria-current={current ? "page" : undefined}
            >
              {field}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
