const NODES = {
  center: { x: 280, y: 98, r: 62 },
  mentor: { x: 146, y: 330, r: 62 },
  mentee: { x: 414, y: 330, r: 62 },
} as const;

function cycleEdge(
  from: { x: number; y: number; r: number },
  to: { x: number; y: number; r: number },
) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const start = from.r + 8;
  const end = to.r + 12;
  return {
    x1: from.x + ux * start,
    y1: from.y + uy * start,
    x2: to.x - ux * end,
    y2: to.y - uy * end,
    ux,
    uy,
  };
}

function Chevron({ x, y, ux, uy }: { x: number; y: number; ux: number; uy: number }) {
  const size = 8;
  const px = -uy;
  const py = ux;
  const leftX = x - ux * size + px * size * 0.62;
  const leftY = y - uy * size + py * size * 0.62;
  const rightX = x - ux * size - px * size * 0.62;
  const rightY = y - uy * size - py * size * 0.62;
  return (
    <path
      d={`M${leftX.toFixed(1)} ${leftY.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} L${rightX.toFixed(1)} ${rightY.toFixed(1)}`}
      fill="none"
      stroke="#0D1B3E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const EDGES = [
  cycleEdge(NODES.center, NODES.mentor),
  cycleEdge(NODES.mentor, NODES.mentee),
  cycleEdge(NODES.mentee, NODES.center),
] as const;

export function RoleTriangle({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <figure className="role-triangle">
      {showHeading ? (
        <figcaption>
          <p className="ch-about-label">Connected</p>
          <h3>
            센터 · 멘토 · 멘티가 함께하는 <em>삼각 구조</em>
          </h3>
        </figcaption>
      ) : null}
      <div className="role-triangle-board">
        <svg className="role-triangle-svg" viewBox="0 0 560 430" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {EDGES.map((edge) => (
            <g key={`${edge.x1}-${edge.y1}`}>
              <line
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke="#0D1B3E"
                strokeWidth="1.45"
                strokeDasharray="1.6 5.2"
                strokeLinecap="round"
              />
              <Chevron x={edge.x2} y={edge.y2} ux={edge.ux} uy={edge.uy} />
            </g>
          ))}
          <circle cx={NODES.center.x} cy={NODES.center.y} r={NODES.center.r} fill="#0D1B3E" />
          <circle cx={NODES.mentor.x} cy={NODES.mentor.y} r={NODES.mentor.r} fill="#0D1B3E" />
          <circle cx={NODES.mentee.x} cy={NODES.mentee.y} r={NODES.mentee.r} fill="#0D1B3E" />
          <text x={NODES.center.x} y={NODES.center.y + 6} textAnchor="middle" className="role-triangle-node-label">
            센터
          </text>
          <text x={NODES.mentor.x} y={NODES.mentor.y - 4} textAnchor="middle" className="role-triangle-node-label">
            멘토
          </text>
          <text x={NODES.mentor.x} y={NODES.mentor.y + 16} textAnchor="middle" className="role-triangle-node-sub">
            현직 선배
          </text>
          <text x={NODES.mentee.x} y={NODES.mentee.y - 4} textAnchor="middle" className="role-triangle-node-label">
            멘티
          </text>
          <text x={NODES.mentee.x} y={NODES.mentee.y + 16} textAnchor="middle" className="role-triangle-node-sub">
            재학생
          </text>
          <text x="280" y="248" textAnchor="middle" className="role-triangle-core">
            연결과 성장
          </text>
        </svg>
        <p className="role-triangle-note is-top">차이나비즈니스센터</p>
        <p className="role-triangle-note is-left">기획 · 매칭</p>
        <p className="role-triangle-note is-right">특강 · 가이드북</p>
        <p className="role-triangle-note is-base">소수정예 멘토링</p>
        <p className="role-triangle-note is-mentor-side">실무 경험 공유</p>
        <p className="role-triangle-note is-mentee-side">직무 탐색</p>
      </div>
      <p className="role-triangle-summary">
        센터는 기획과 매칭을 맡고, 멘토와 멘티는 소수정예 멘토링으로 실전 준비를 이어갑니다.
      </p>
    </figure>
  );
}
