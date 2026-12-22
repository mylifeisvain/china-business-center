import type { Metadata } from "next";
import { AboutHero } from "@/components/about-hero";
import { BookShowcase } from "@/components/book-showcase";
import { listBooks } from "@/lib/repositories/books";

export const metadata: Metadata = { title: "센터 도서" };

export default async function AboutBookPage() {
  const books = await listBooks();
  const book = books[0];
  const stores = book
    ? [
        { label: "교보문고", href: book.kyoboUrl },
        { label: "예스24", href: book.yes24Url },
        { label: "알라딘", href: book.aladinUrl },
      ].filter((item) => item.href)
    : [];

  return (
    <div className="ch-home about-page">
      <AboutHero title="센터 도서" current="/about/book" />

      <section className="ch-book about-book">
        <div className="container-cbc ch-book-inner">
          <div className="ch-book-copy">
            <h2 className="ch-en">Official Book</h2>
            <p className="ch-ko">실무로 통하는 중국 비즈니스의 정석</p>
            <p className="ch-book-desc">
              {book?.description ??
                "통(通)하는 중국 비즈니스는 중국 비즈니스 개론과 실전 중국어를 함께 다루는 센터 공식 도서입니다."}
            </p>
            {stores.length > 0 ? (
              <div className="ch-book-stores">
                {stores.map((store) => (
                  <a key={store.label} href={store.href ?? "#"} target="_blank" rel="noopener noreferrer">
                    {store.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <div className="ch-book-stage">
            <BookShowcase books={books} stageOnly />
          </div>
        </div>
      </section>
    </div>
  );
}
