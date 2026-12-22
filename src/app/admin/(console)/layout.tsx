import Link from "next/link";
import { Suspense } from "react";
import { getAdminSession } from "@/lib/auth/session";

const LINKS = [
  { href: "/admin", label: "대시보드" },
  { href: "/admin/books", label: "도서" },
  { href: "/admin/members", label: "구성원" },
  { href: "/admin/notices", label: "공지사항" },
  { href: "/admin/resources", label: "자료실" },
];

async function AdminShell({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) {
    return (
      <div className="container-cbc py-16">
        <h1 className="font-bold text-3xl text-navy">관리자 화면</h1>
        <p className="mt-3 leading-8 text-muted">관리자 화면은 로그인한 소유자만 사용할 수 있습니다.</p>
        <Link href="/" className="btn-primary mt-6">
          홈으로
        </Link>
      </div>
    );
  }

  return (
    <div className="container-cbc py-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-navy">ADMIN</p>
          <h1 className="font-bold text-3xl text-navy">관리자 콘솔</h1>
          <p className="mt-1 text-sm text-muted">{session.username}</p>
        </div>
        <Link href="/" className="btn-secondary">
          사이트로
        </Link>
      </div>
      <nav className="mb-6 flex flex-wrap gap-2">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy">
            {link.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}

export default function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="container-cbc py-16 text-sm text-muted">관리자 화면을 불러오는 중...</div>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
