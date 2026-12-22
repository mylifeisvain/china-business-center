import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-cbc py-20 text-center">
      <h1 className="font-bold text-3xl text-navy">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-muted">요청하신 자료가 없거나 주소가 변경되었습니다.</p>
      <Link href="/" className="btn-primary mt-6">
        홈으로
      </Link>
    </div>
  );
}
