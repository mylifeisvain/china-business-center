export function BrandMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/cbc-badge-logo.png"
      alt=""
      width={55}
      height={36}
      className={`${className} rounded-[4px] object-contain`}
    />
  );
}
