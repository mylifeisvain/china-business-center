import Link from "next/link";
import { getAdminStats } from "@/lib/repositories/stats";

export default async function AdminHomePage() {
  const stats = await getAdminStats();
  const cards = [
    { href: "/admin/books", label: "도서", value: stats.books },
    { href: "/admin/members", label: "구성원", value: stats.members },
    { href: "/admin/notices", label: "공지사항", value: stats.notices },
    { href: "/admin/resources", label: "자료실", value: stats.resources },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Link key={card.href} href={card.href} className="card p-5">
          <p className="text-sm text-muted">{card.label}</p>
          <p className="mt-2 font-bold text-3xl text-navy">{card.value}</p>
        </Link>
      ))}
    </div>
  );
}
