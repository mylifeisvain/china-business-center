import type { MENTOR_FIELDS } from "@/lib/types";

type FieldName = (typeof MENTOR_FIELDS)[number];

export function FieldArtwork({ field }: { field: FieldName }) {
  const id = field.replace(/[^a-zA-Z0-9가-힣]/g, "");

  return (
    <svg className="field-art" viewBox="0 0 220 168" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-orb`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F4F5F7" />
          <stop offset="38%" stopColor="#C4B5A5" />
          <stop offset="100%" stopColor="#0D1B3E" />
        </radialGradient>
        <radialGradient id={`${id}-ice`} cx="32%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#E5C99B" />
          <stop offset="100%" stopColor="#A31C2E" />
        </radialGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E5C99B" />
          <stop offset="100%" stopColor="#7F1524" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4F5F7" />
          <stop offset="45%" stopColor="#C4B5A5" />
          <stop offset="100%" stopColor="#0D1B3E" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {field === "무역" ? <TradeArt id={id} /> : null}
      {field === "산업&전략" ? <StrategyArt id={id} /> : null}
      {field === "금융" ? <FinanceArt id={id} /> : null}
      {field === "공기업" ? <PublicArt id={id} /> : null}
      {field === "제조" ? <MakerArt id={id} /> : null}
    </svg>
  );
}

function TradeArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="104" cy="86" r="52" fill="#A31C2E" opacity="0.22" filter={`url(#${id}-glow)`} />
      <circle cx="104" cy="86" r="46" fill={`url(#${id}-orb)`} />
      <ellipse cx="104" cy="86" rx="46" ry="18" fill="none" stroke="rgba(244,245,247,0.78)" strokeWidth="1.2" />
      <ellipse cx="104" cy="86" rx="28" ry="46" fill="none" stroke="rgba(244,245,247,0.55)" strokeWidth="1.2" />
      <path d="M58 86h92" stroke="rgba(255,255,255,0.55)" strokeWidth="1.1" />
      <path d="M104 40v92" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
      <path d="M62 62c28-28 78-18 104 8" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" filter={`url(#${id}-glow)`} />
      <path d="M158 62l10 2-6 8" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(148 108)">
        <rect x="0" y="8" width="28" height="18" rx="2" fill={`url(#${id}-ice)`} />
        <rect x="8" y="0" width="28" height="18" rx="2" fill={`url(#${id}-bar)`} />
        <path d="M8 9h28" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
      </g>
    </g>
  );
}

function StrategyArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="110" cy="86" r="58" fill="#A31C2E" opacity="0.16" filter={`url(#${id}-glow)`} />
      <path d="M46 52h18M46 84h18M46 116h18M156 52h18M156 84h18M156 116h18" stroke="rgba(229,201,155,0.7)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M64 52h10M64 84h10M64 116h10M146 52h10M146 84h10M146 116h10" stroke="rgba(244,245,247,0.45)" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="74" y="40" width="72" height="88" rx="10" fill={`url(#${id}-metal)`} />
      <rect x="84" y="50" width="52" height="68" rx="6" fill="#0D1B3E" />
      <circle cx="96" cy="64" r="3.4" fill="#E5C99B" />
      <circle cx="124" cy="64" r="3.4" fill="#F4F5F7" />
      <circle cx="96" cy="108" r="3.4" fill="#F4F5F7" />
      <circle cx="124" cy="108" r="3.4" fill="#E5C99B" />
      <path d="M96 64h28M96 64v44M124 64v44M96 108h28" fill="none" stroke="rgba(248,250,252,0.55)" strokeWidth="1.2" />
      <text
        x="110"
        y="92"
        textAnchor="middle"
        fill="#F8FAFC"
        fontSize="20"
        fontWeight="700"
        fontFamily="Pretendard Variable, Pretendard, sans-serif"
        letterSpacing="-0.06em"
      >
        AI
      </text>
    </g>
  );
}

function FinanceArt({ id }: { id: string }) {
  return (
    <g>
      <path d="M36 132h148" stroke="rgba(229,201,155,0.4)" strokeWidth="1.2" />
      <path
        d="M40 112c22-6 34-24 52-38 16-13 30-18 48-22 16-4 30 0 42 8"
        fill="none"
        stroke="#E5C99B"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter={`url(#${id}-glow)`}
      />
      <Candle x={52} wickTop={86} bodyTop={96} bodyH={26} up />
      <Candle x={84} wickTop={70} bodyTop={80} bodyH={30} up />
      <Candle x={116} wickTop={78} bodyTop={88} bodyH={22} up={false} />
      <Candle x={148} wickTop={48} bodyTop={58} bodyH={34} up />
      <Candle x={180} wickTop={40} bodyTop={50} bodyH={28} up />
    </g>
  );
}

function Candle({
  x,
  wickTop,
  bodyTop,
  bodyH,
  up,
}: {
  x: number;
  wickTop: number;
  bodyTop: number;
  bodyH: number;
  up: boolean;
}) {
  return (
    <g>
      <path d={`M${x} ${wickTop}v${bodyH + 16}`} stroke={up ? "#E7E5E4" : "#E5C99B"} strokeWidth="1.4" />
      <rect x={x - 7} y={bodyTop} width="14" height={bodyH} rx="2" fill={up ? "#C4B5A5" : "#0D1B3E"} />
    </g>
  );
}

function PublicArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="110" cy="88" r="56" fill="#A31C2E" opacity="0.14" filter={`url(#${id}-glow)`} />
      <path d="M48 70 110 38l62 32" fill="none" stroke="#E5C99B" strokeWidth="2" strokeLinejoin="round" />
      <path d="M58 70h104" stroke="rgba(244,245,247,0.8)" strokeWidth="2.2" strokeLinecap="round" />
      {[68, 90, 112, 134].map((x) => (
        <g key={x}>
          <rect x={x} y="74" width="14" height="52" rx="1.5" fill={`url(#${id}-metal)`} />
          <rect x={x + 3} y="78" width="3" height="44" rx="1" fill="rgba(255,255,255,0.18)" />
        </g>
      ))}
      <rect x="54" y="126" width="112" height="7" rx="1.5" fill="#E5C99B" />
      <rect x="46" y="133" width="128" height="5" rx="1.5" fill="rgba(244,245,247,0.55)" />
    </g>
  );
}

function MakerArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="110" cy="86" r="56" fill="#C4B5A5" opacity="0.14" filter={`url(#${id}-glow)`} />
      <Gear cx={86} cy={90} r={34} teeth={10} fill={`url(#${id}-metal)`} />
      <Gear cx={138} cy={74} r={26} teeth={8} fill={`url(#${id}-ice)`} />
      <circle cx="86" cy="90" r="10" fill="#0B1B33" />
      <circle cx="138" cy="74" r="8" fill="#0B1B33" />
      <path d="M36 132h148" stroke="rgba(229,201,155,0.45)" strokeWidth="1.2" />
      <path d="M48 132v-10h18v10M86 132v-16h22v16M128 132v-8h16v8" fill="none" stroke="rgba(229,201,155,0.7)" strokeWidth="1.3" />
    </g>
  );
}

function Gear({
  cx,
  cy,
  r,
  teeth,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  fill: string;
}) {
  const points: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = a0 + Math.PI / teeth / 2;
    const a2 = a0 + Math.PI / teeth;
    const a3 = a0 + (Math.PI / teeth) * 1.5;
    const outer = r + 8;
    points.push(
      `${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r}`,
      `${cx + Math.cos(a1) * outer},${cy + Math.sin(a1) * outer}`,
      `${cx + Math.cos(a2) * outer},${cy + Math.sin(a2) * outer}`,
      `${cx + Math.cos(a3) * r},${cy + Math.sin(a3) * r}`,
    );
  }
  return <polygon points={points.join(" ")} fill={fill} />;
}
