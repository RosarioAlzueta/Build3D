"use client";

/* Shared FDM-printed piece SVG components used in HeroObjects and FooterRain. */

function FaceWithLayers({
  id,
  points,
  fill,
  brightness,
  layerOpacity = 0.09,
  layerSpacing = 4,
}: {
  id: string;
  points: string;
  fill: string;
  brightness?: number;
  layerOpacity?: number;
  layerSpacing?: number;
}) {
  const filterStyle = brightness ? { filter: `brightness(${brightness})` } : undefined;
  return (
    <>
      <defs>
        <pattern
          id={`lp-${id}`}
          x="0"
          y="0"
          width="400"
          height={layerSpacing}
          patternUnits="userSpaceOnUse"
        >
          <rect width="400" height="0.9" y="0" fill={`rgba(0,0,0,${layerOpacity})`} />
        </pattern>
        <clipPath id={`cp-${id}`}>
          <polygon points={points} />
        </clipPath>
      </defs>
      <polygon points={points} fill={fill} style={filterStyle} />
      <rect
        x="0"
        y="0"
        width="400"
        height="400"
        fill={`url(#lp-${id})`}
        clipPath={`url(#cp-${id})`}
      />
      <polygon points={points} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
    </>
  );
}

export function PrintedBlock({
  color,
  size = 110,
  uid,
}: {
  color: string;
  size?: number;
  uid: string;
}) {
  const w = size;
  const h = size * 0.55;
  const sk = size * 0.45;
  const top = `${sk},0 ${w + sk},0 ${w},${sk} 0,${sk}`;
  const left = `0,${sk} ${w},${sk} ${w},${sk + h} 0,${sk + h}`;
  const right = `${w},${sk} ${w + sk},0 ${w + sk},${h} ${w},${sk + h}`;
  const hx = w * 0.38;
  const hy = sk + h * 0.38;
  const hr = size * 0.1;
  return (
    <svg
      viewBox={`0 0 ${w + sk} ${sk + h}`}
      width={w + sk}
      height={sk + h}
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <FaceWithLayers
        id={`top-${uid}`}
        points={top}
        fill={color}
        brightness={1.25}
        layerOpacity={0.06}
      />
      <FaceWithLayers id={`left-${uid}`} points={left} fill={color} layerSpacing={3.5} />
      <FaceWithLayers
        id={`right-${uid}`}
        points={right}
        fill={color}
        brightness={0.68}
        layerSpacing={3.5}
      />
      <ellipse cx={hx} cy={hy} rx={hr} ry={hr * 0.7} fill="rgba(0,0,0,0.35)" />
      <ellipse cx={hx} cy={hy} rx={hr * 0.55} ry={hr * 0.38} fill="rgba(0,0,0,0.55)" />
    </svg>
  );
}

export function PrintedHex({
  color,
  size = 120,
  uid,
}: {
  color: string;
  size?: number;
  uid: string;
}) {
  const n = (v: number) => Math.round(v * 100) / 100;
  const r = size / 2;
  const depth = size * 0.22;
  const sk = size * 0.15;
  const hex = (cx: number, cy: number, radius: number, flat = false) =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = ((i * 60 + (flat ? 0 : 30)) * Math.PI) / 180;
      return `${n(cx + radius * Math.cos(angle))},${n(cy + radius * Math.sin(angle))}`;
    }).join(" ");
  const topPts = hex(r + sk * 0.5, sk, r, true);
  const a = (deg: number) => (deg * Math.PI) / 180;
  const topLeft = [
    [n(r + sk * 0.5 + r * Math.cos(a(180))), n(sk + r * Math.sin(a(180)))],
    [n(r + sk * 0.5 + r * Math.cos(a(240))), n(sk + r * Math.sin(a(240)))],
  ];
  const topRight = [
    [n(r + sk * 0.5 + r * Math.cos(a(300))), n(sk + r * Math.sin(a(300)))],
    [n(r + sk * 0.5 + r * Math.cos(a(0))), n(sk + r * Math.sin(a(0)))],
  ];
  const leftFace = `${topLeft[0][0]},${topLeft[0][1]} ${topLeft[1][0]},${topLeft[1][1]} ${topLeft[1][0]},${n(topLeft[1][1] + depth)} ${topLeft[0][0]},${n(topLeft[0][1] + depth)}`;
  const rightFace = `${topRight[0][0]},${topRight[0][1]} ${topRight[1][0]},${topRight[1][1]} ${topRight[1][0]},${n(topRight[1][1] + depth)} ${topRight[0][0]},${n(topRight[0][1] + depth)}`;
  const vw = n((r + sk * 0.5 + r) * 2);
  const vh = n(sk + r + depth + 4);
  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      width={vw}
      height={vh}
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <FaceWithLayers
        id={`hl-${uid}`}
        points={leftFace}
        fill={color}
        brightness={0.82}
        layerSpacing={3}
      />
      <FaceWithLayers
        id={`hr-${uid}`}
        points={rightFace}
        fill={color}
        brightness={0.65}
        layerSpacing={3}
      />
      <FaceWithLayers
        id={`ht-${uid}`}
        points={topPts}
        fill={color}
        brightness={1.3}
        layerOpacity={0.04}
        layerSpacing={5}
      />
      <ellipse cx={r + sk * 0.5} cy={sk} rx={r * 0.38} ry={r * 0.22} fill="rgba(0,0,0,0.5)" />
    </svg>
  );
}

export function PrintedLBracket({
  color,
  size = 100,
  uid,
}: {
  color: string;
  size?: number;
  uid: string;
}) {
  const u = size / 2.8;
  const d = u * 0.52;
  const armW = u * 0.7;
  const longH = size * 0.42;
  const topLong = `${d},0 ${size + d},0 ${size},${d} 0,${d}`;
  const topShort = `${d},${d + longH - armW} ${d + u},${d + longH - armW} ${u},${d + longH} 0,${d + longH}`;
  const frontLong = `0,${d} ${armW},${d} ${armW},${d + longH} 0,${d + longH}`;
  const frontShort = `${armW},${d} ${size},${d} ${size},${d + armW} ${armW},${d + armW}`;
  const sideLong = `${armW},${d} ${armW + d},0 ${armW + d},${longH} ${armW},${d + longH}`;
  const sideShort = `${size},${d} ${size + d},0 ${size + d},${armW - d} ${size},${d + armW}`;
  const vw = size + d + 2;
  const vh = d + longH + 2;
  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      width={vw}
      height={vh}
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <FaceWithLayers
        id={`lbl-sl-${uid}`}
        points={sideLong}
        fill={color}
        brightness={0.62}
        layerSpacing={3.5}
      />
      <FaceWithLayers
        id={`lbl-ss-${uid}`}
        points={sideShort}
        fill={color}
        brightness={0.72}
        layerSpacing={3.5}
      />
      <FaceWithLayers id={`lbl-fl-${uid}`} points={frontLong} fill={color} layerSpacing={3.5} />
      <FaceWithLayers
        id={`lbl-fs-${uid}`}
        points={frontShort}
        fill={color}
        brightness={0.9}
        layerSpacing={3.5}
      />
      <FaceWithLayers
        id={`lbl-tl-${uid}`}
        points={topLong}
        fill={color}
        brightness={1.3}
        layerOpacity={0.05}
      />
      <FaceWithLayers
        id={`lbl-ts-${uid}`}
        points={topShort}
        fill={color}
        brightness={1.2}
        layerOpacity={0.05}
      />
      <ellipse
        cx={armW * 0.5}
        cy={d + longH * 0.25}
        rx={armW * 0.18}
        ry={armW * 0.12}
        fill="rgba(0,0,0,0.4)"
      />
      <ellipse
        cx={armW * 0.5}
        cy={d + longH * 0.7}
        rx={armW * 0.18}
        ry={armW * 0.12}
        fill="rgba(0,0,0,0.4)"
      />
    </svg>
  );
}
