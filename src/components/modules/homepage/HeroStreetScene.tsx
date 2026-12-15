type BuildingProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  cols: number;
  rows: number;
};

function Building({ x, y, w, h, fill, cols, rows }: BuildingProps) {
  const pad = 16;
  const gap = 12;
  const winW = (w - pad * 2 - gap * (cols - 1)) / cols;
  const winH = 16;
  const startY = y + 20;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      <rect x={x} y={y} width={w} height={6} fill="#d8dfe6" opacity={0.9} />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`${x + pad + c * (winW + gap)}:${startY + r * (winH + 14)}`}
            x={x + pad + c * (winW + gap)}
            y={startY + r * (winH + 14)}
            width={winW}
            height={winH}
            rx={2}
            fill="#bfd2de"
            opacity={0.85}
          />
        )),
      )}
    </g>
  );
}

function Tree({
  x,
  groundY,
  size,
  tone,
}: {
  x: number;
  groundY: number;
  size: number;
  tone: "deep" | "light";
}) {
  const canopy = tone === "deep" ? "#2f8f6b" : "#3ba47b";
  const highlight = tone === "deep" ? "#3fa57c" : "#57b98e";
  const trunkH = size * 0.9;
  const canopyY = groundY - trunkH - size * 0.55;

  return (
    <g>
      <rect
        x={x - 4}
        y={groundY - trunkH}
        width={8}
        height={trunkH}
        rx={3}
        fill="#8a6244"
      />
      <circle cx={x} cy={canopyY} r={size} fill={canopy} />
      <circle
        cx={x - size * 0.32}
        cy={canopyY - size * 0.36}
        r={size * 0.58}
        fill={highlight}
        opacity={0.7}
      />
    </g>
  );
}

function Lamppost({
  x,
  baseY,
  height,
}: {
  x: number;
  baseY: number;
  height: number;
}) {
  const topY = baseY - height;

  return (
    <g>
      <rect
        x={x - 2.5}
        y={topY}
        width={5}
        height={height}
        rx={2.5}
        fill="#123b57"
      />
      <rect
        x={x - 8}
        y={baseY - 5}
        width={16}
        height={6}
        rx={3}
        fill="#123b57"
      />
      <path
        d={`M${x} ${topY + 6} V${topY - 8} H${x - 30}`}
        fill="none"
        stroke="#123b57"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={x - 34} cy={topY - 8} r={15} fill="#ffe3a3" opacity={0.45} />
      <rect
        x={x - 44}
        y={topY - 16}
        width={20}
        height={14}
        rx={5}
        fill="#123b57"
      />
    </g>
  );
}

/**
 * Flat vector stand-in for the hero photograph: a sunlit neighbourhood street
 * with sidewalks, a crosswalk, street trees and municipal lampposts.
 */
export default function HeroStreetScene() {
  return (
    <svg
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="hero-street-scene-title"
      className="h-full w-full"
    >
      <title id="hero-street-scene-title">
        Sunlit neighbourhood street with well-maintained sidewalks, a crosswalk,
        street trees and municipal lampposts
      </title>

      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcebfa" />
          <stop offset="1" stopColor="#f4faff" />
        </linearGradient>
        <linearGradient id="hero-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7d0d9" />
          <stop offset="1" stopColor="#b7c2cc" />
        </linearGradient>
      </defs>

      <rect width="800" height="300" fill="url(#hero-sky)" />

      {/* Sun and clouds */}
      <circle cx="664" cy="84" r="42" fill="#ffe6b0" opacity={0.55} />
      <circle cx="664" cy="84" r="26" fill="#ffd98a" />
      <g fill="#ffffff" opacity={0.85} className="hero-cloud-drift">
        <ellipse cx="120" cy="72" rx="52" ry="15" />
        <ellipse cx="158" cy="84" rx="34" ry="12" />
        <ellipse cx="520" cy="56" rx="44" ry="13" />
      </g>

      {/* Background skyline */}
      <g fill="#dce8f2" opacity={0.6}>
        <rect x="30" y="140" width="80" height="160" />
        <rect x="112" y="118" width="58" height="182" />
        <rect x="466" y="132" width="70" height="168" />
        <rect x="540" y="150" width="88" height="150" />
        <rect x="632" y="124" width="52" height="176" />
        <rect x="700" y="146" width="74" height="154" />
      </g>

      {/* Street front buildings */}
      <Building
        x={-10}
        y={150}
        w={150}
        h={150}
        fill="#f0e7d9"
        cols={3}
        rows={3}
      />
      <Building
        x={150}
        y={170}
        w={120}
        h={130}
        fill="#e8eff4"
        cols={2}
        rows={2}
      />
      <Building
        x={280}
        y={130}
        w={150}
        h={170}
        fill="#f4ebdf"
        cols={3}
        rows={4}
      />
      <Building
        x={440}
        y={178}
        w={120}
        h={122}
        fill="#e3edf2"
        cols={2}
        rows={2}
      />
      <Building
        x={570}
        y={158}
        w={120}
        h={142}
        fill="#efe6d8"
        cols={2}
        rows={3}
      />
      <Building
        x={700}
        y={185}
        w={110}
        h={115}
        fill="#e9f0f4"
        cols={2}
        rows={2}
      />

      {/* Trees behind the sidewalk edge */}
      <Tree x={92} groundY={300} size={44} tone="deep" />
      <Tree x={356} groundY={300} size={34} tone="light" />
      <Tree x={612} groundY={300} size={42} tone="deep" />

      {/* Sidewalk, curb, road, foreground sidewalk */}
      <rect x="0" y="300" width="800" height="44" fill="#e7edf2" />
      <g stroke="#d9e1e9" strokeWidth="2">
        <line x1="40" y1="300" x2="40" y2="344" />
        <line x1="140" y1="300" x2="140" y2="344" />
        <line x1="240" y1="300" x2="240" y2="344" />
        <line x1="340" y1="300" x2="340" y2="344" />
        <line x1="440" y1="300" x2="440" y2="344" />
        <line x1="540" y1="300" x2="540" y2="344" />
        <line x1="640" y1="300" x2="640" y2="344" />
        <line x1="740" y1="300" x2="740" y2="344" />
      </g>
      <rect x="0" y="344" width="800" height="6" fill="#d3dce5" />
      <rect x="0" y="350" width="800" height="66" fill="url(#hero-road)" />

      {/* Lane markings */}
      <g fill="#eef2f6" opacity={0.85}>
        <rect x="30" y="380" width="46" height="5" rx="2" />
        <rect x="106" y="380" width="46" height="5" rx="2" />
        <rect x="182" y="380" width="46" height="5" rx="2" />
        <rect x="258" y="380" width="46" height="5" rx="2" />
        <rect x="334" y="380" width="46" height="5" rx="2" />
        <rect x="410" y="380" width="46" height="5" rx="2" />
        <rect x="486" y="380" width="46" height="5" rx="2" />
      </g>

      {/* Crosswalk */}
      <g fill="#ffffff" opacity={0.9}>
        {[588, 618, 648, 678, 708, 738].map((x) => (
          <rect key={x} x={x} y={352} width={16} height={62} rx={2} />
        ))}
      </g>

      {/* Municipal car */}
      <g className="hero-car-drive">
        <ellipse
          cx="216"
          cy="398"
          rx="74"
          ry="6"
          fill="#9fadba"
          opacity={0.35}
        />
        <rect x="150" y="362" width="132" height="27" rx="9" fill="#ffffff" />
        <rect x="176" y="349" width="76" height="18" rx="8" fill="#ffffff" />
        <rect x="182" y="352" width="26" height="12" rx="3" fill="#b7cbd8" />
        <rect x="216" y="352" width="26" height="12" rx="3" fill="#b7cbd8" />
        <rect x="150" y="377" width="132" height="5" fill="#159a91" />
        <circle cx="180" cy="390" r="8" fill="#3d4a55" />
        <circle cx="252" cy="390" r="8" fill="#3d4a55" />
        <circle cx="180" cy="390" r="3" fill="#c9d3db" />
        <circle cx="252" cy="390" r="3" fill="#c9d3db" />
      </g>

      {/* Lampposts */}
      <Lamppost x={470} baseY={344} height={158} />
      <Lamppost x={728} baseY={344} height={124} />

      {/* Low planting along the sidewalk edge */}
      <g>
        <circle cx="300" cy="332" r="13" fill="#57b98e" />
        <circle cx="318" cy="337" r="9" fill="#3ba47b" />
        <circle cx="694" cy="330" r="11" fill="#3ba47b" />
        <circle cx="710" cy="335" r="8" fill="#57b98e" />
      </g>

      <rect x="0" y="416" width="800" height="5" fill="#d3dce5" />
      <rect x="0" y="421" width="800" height="29" fill="#edf1f5" />
    </svg>
  );
}
