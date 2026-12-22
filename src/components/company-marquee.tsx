import { COMPANY_LOGOS } from "@/lib/companies";

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="logo-marquee-group" aria-hidden={hidden || undefined}>
      {COMPANY_LOGOS.map((company) => (
        <div key={`${hidden ? "dup-" : ""}${company.slug}`} className="logo-marquee-item">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={company.src}
            alt={hidden ? "" : company.name}
            className="logo-mark"
            style={{ height: company.height, maxWidth: company.maxWidth }}
          />
        </div>
      ))}
    </div>
  );
}

export function CompanyMarquee() {
  return (
    <div className="logo-marquee" aria-label="주요 취업 기업 로고">
      <div className="logo-marquee-track">
        <LogoGroup />
        <LogoGroup hidden />
      </div>
    </div>
  );
}
