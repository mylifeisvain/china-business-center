export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    const [year, month, day] = value.slice(0, 10).split("-");
    if (year && month && day) return `${year}년 ${Number(month)}월 ${Number(day)}일`;
    return value;
  }
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatBytes(size: number | null): string {
  if (!size || size < 0) return "-";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function coverSrc(book: { coverFileId: string | null; coverUrl: string | null }): string {
  if (book.coverFileId) return `/api/files/${book.coverFileId}?inline=1`;
  if (book.coverUrl) return book.coverUrl;
  return "/covers/fallback.svg";
}
