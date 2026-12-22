"use client";

import { useMemo, useRef, useState } from "react";
import { coverSrc, formatDate } from "@/lib/format";
import type { Book } from "@/lib/types";

type Props = { books: Book[]; stageOnly?: boolean };

export function BookShowcase({ books, stageOnly = false }: Props) {
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState({ x: -12, y: -28 });
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const dragged = useRef(false);
  const book = books[index];

  const stores = useMemo(() => {
    if (!book) return [];
    return [
      { label: "교보문고", href: book.kyoboUrl },
      { label: "예스24", href: book.yes24Url },
      { label: "알라딘", href: book.aladinUrl },
    ].filter((item) => item.href);
  }, [book]);

  if (!book) {
    return <p className="text-muted">등록된 도서가 없습니다.</p>;
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragged.current = false;
    drag.current = { x: event.clientX, y: event.clientY, rx: rotation.x, ry: rotation.y };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (drag.current) {
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragged.current = true;
      setRotation({
        x: Math.max(-40, Math.min(30, drag.current.rx - dy * 0.35)),
        y: drag.current.ry + dx * 0.45,
      });
      return;
    }
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: -12 - py * 10, y: -28 + px * 18 });
  }

  function onPointerUp() {
    drag.current = null;
  }

  function selectBook(next: number) {
    setIndex(next);
    setRotation({ x: -12, y: -28 });
  }

  const stage = (
      <div className="flex flex-col items-center">
        <div
          className="book-scene"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => {
            if (!drag.current && !dragged.current) setRotation({ x: -12, y: -28 });
          }}
        >
          <div
            className="book-3d"
            style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
          >
            <div className="book-face book-front">
              <img src={coverSrc(book)} alt={`${book.title} 앞표지`} draggable={false} />
            </div>
            <div className="book-face book-back">
              <div className="book-back-cover flex h-full flex-col justify-between bg-navy p-5">
                <p className="text-xs tracking-[0.2em] text-white/80">CBC</p>
                <div>
                  <p className="text-lg font-semibold leading-7">{book.title}</p>
                  <p className="mt-3 text-sm text-white/70">{book.author}</p>
                </div>
                <p className="text-xs text-white/50">차이나 비즈니스 취업센터</p>
              </div>
            </div>
            <div className="book-face book-spine" style={{ background: book.spineColor }}>
              {book.title}
            </div>
            <div className="book-face book-pages" />
            <div className="book-face book-top" />
            <div className="book-face book-bottom" />
          </div>
        </div>
        {books.length > 1 ? (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {books.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectBook(itemIndex)}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  itemIndex === index ? "bg-navy text-white" : "border border-line bg-white text-navy"
                }`}
              >
                {itemIndex + 1}권
              </button>
            ))}
          </div>
        ) : null}
      </div>
  );

  if (stageOnly) return stage;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {stage}
      <div>
        <p className="text-sm font-semibold tracking-[0.18em] text-navy">PUBLICATIONS</p>
        <h2 className="mt-2 break-keep text-3xl font-bold text-navy">{book.title}</h2>
        <p className="mt-3 text-muted">
          {book.author} · {formatDate(book.publishedOn)}
        </p>
        <p className="mt-5 leading-8 text-ink/90">{book.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["관계 关系", "협상 谈判", "산업 产业", "미래전략 未来", "리스크 관리 风险"].map((keyword) => (
            <span key={keyword} className="rounded-full bg-[#f4f6fb] px-3 py-1 text-sm text-navy">
              {keyword}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {stores.map((store) => (
            <a
              key={store.label}
              href={store.href ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              {store.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
