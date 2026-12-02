import { useId } from "react";

/**
 * Dubai real-estate line art. Pure SVG + CSS animation, decorative only (aria-hidden).
 * Colour comes from `currentColor`: callers pass a faint ink tone on light sections and a faint
 * bone tone on dark ones. Elements with `draw` sketch themselves in when their <InView> wrapper
 * becomes visible; looping motions (`pulse-ring`, `swing`, `wave` …) are defined in globals.css
 * and all stop for reduced-motion visitors.
 */

const v = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const G = 380;

/* ───────── Hero: the Dubai skyline ───────── */

function burjKhalifa(cx: number, base = G) {
  const tiers: [number, number][] = [
    [40, base - 62], [34, base - 118], [28, base - 174], [22, base - 224], [17, base - 268], [12, base - 304], [8, base - 334], [4, base - 356],
  ];
  let d = `M${cx - tiers[0][0]} ${base}`;
  tiers.forEach(([, y], i) => {
    d += `V${y}`;
    const next = tiers[i + 1];
    if (next) d += `H${cx - next[0]}`;
  });
  d += `L${cx} ${base - 380}`;
  const rev = [...tiers].reverse();
  rev.forEach(([w], i) => {
    d += `H${cx + w}`;
    const prev = rev[i + 1];
    d += prev ? `V${prev[1]}` : `V${base}`;
  });
  return d;
}

const towers: [number, number, number][] = [
  [20, 110, 36], [62, 170, 30], [98, 130, 40], [146, 210, 26], [178, 150, 38], [226, 120, 30],
  [262, 190, 34], [300, 100, 44], [630, 150, 32], [668, 230, 26], [700, 170, 36], [820, 200, 30],
  [856, 140, 40], [904, 260, 24], [1146, 140, 40],
];

export function DubaiSkyline({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  const cls = draw ? "sky-draw" : undefined;
  return (
    <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        {towers.map(([x, h, w], i) => (
          <path key={x} className={cls} style={v(i * 90)} pathLength={1} d={`M${x} ${G}V${G - h}h${w}V${G}`} />
        ))}
        <path className={cls} style={v(500)} pathLength={1} d={`M372 ${G}V196h128V${G}M392 ${G}V216h88V${G}`} />
        <path className={cls} style={v(700)} pathLength={1} d={`M500 ${G}q60-34 120 0`} />
        <ellipse className={cls} style={v(800)} pathLength={1} cx="560" cy="300" rx="52" ry="40" />
        <ellipse className={cls} style={v(900)} pathLength={1} cx="566" cy="304" rx="24" ry="17" />
        <path className={cls} style={v(300)} pathLength={1} d={burjKhalifa(764)} strokeWidth="1.5" />
        <path className={cls} style={v(1000)} pathLength={1} d={`M952 ${G}C946 300 966 230 956 150h26C992 230 972 300 978 ${G}`} />
        <path d="M956 190h28M954 240h28M950 290h28M952 340h28" opacity="0.5" />
        <path className={cls} style={v(1100)} pathLength={1} d={`M1040 ${G}V120M1040 132Q1118 190 1112 ${G}`} strokeWidth="1.4" />
        <path d="M1040 170q34 20 52 50M1040 220q40 26 62 70M1040 270q44 30 68 82" opacity="0.5" />
        <path d="M1028 150h16" />
        <path d={`M1016 ${G}q60-12 120 0`} opacity="0.6" />
        <path d="M70 230h14M70 260h14M70 290h14M154 200h10M154 240h10M154 280h10M676 180h10M676 220h10M676 260h10M912 150h8M912 190h8M912 230h8" opacity="0.45" />
      </g>
      <g fill="currentColor">
        {[[76, 214], [158, 186], [270, 210], [674, 168], [712, 230], [828, 196], [910, 134], [1158, 262], [764, 140], [764, 230]].map(([x, y], i) => (
          <rect key={i} className="sky-light" style={v(i * 600)} x={x - 2} y={y} width="4" height="5" />
        ))}
      </g>
      <path d={`M0 ${G}H1200`} stroke="currentColor" strokeWidth="1.2" />
      <path d={`M60 ${G + 8}h120M300 ${G + 8}h80M640 ${G + 8}h260M1020 ${G + 8}h120M720 ${G + 15}h90M120 ${G + 15}h60`} stroke="currentColor" opacity="0.4" />
    </svg>
  );
}

/* ───────── Closing sections: Burj Al Arab at sunset ───────── */

function waveRow(y: number, amp: number) {
  let d = `M-800 ${y}`;
  for (let x = -800; x < 2000; x += 80) d += `q20 ${-amp} 40 0t40 0`;
  return d;
}

export function SunsetSail({ className = "" }: { className?: string }) {
  const clip = useId();
  const W = 300; // waterline in the 1200×380 box
  return (
    <svg viewBox="0 0 1200 380" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width="1200" height={W} />
        </clipPath>
      </defs>
      {/* Setting sun behind the horizon */}
      <g clipPath={`url(#${clip})`}>
        <g className="sun-bob text-copper-light">
          <circle cx="820" cy="300" r="96" fill="currentColor" opacity="0.18" />
          <circle className="draw" pathLength={1} cx="820" cy="300" r="96" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.8" />
          <circle cx="820" cy="300" r="130" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" opacity="0.6" />
        </g>
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
        {/* Burj Al Arab on its island */}
        <path className="draw" style={v(200)} pathLength={1} d={`M660 ${W}V70M660 84Q770 160 760 ${W}`} strokeWidth="1.6" />
        <path className="draw" style={v(500)} pathLength={1} d="M660 130q46 26 74 70M660 190q56 34 86 92M660 250q62 34 92 50" opacity="0.6" />
        <path d="M642 110h22M650 104v14" />
        <path className="draw" style={v(700)} pathLength={1} d={`M620 ${W}q90-18 180 0`} opacity="0.7" />
        {/* Distant shoreline towers */}
        <path className="draw" style={v(900)} pathLength={1} d={`M960 ${W}V240h26V${W}M996 ${W}V210h20V${W}M1026 ${W}V250h34V${W}M1070 ${W}V226h18V${W}M1098 ${W}V256h40V${W}`} opacity="0.5" />
        <path className="draw" style={v(900)} pathLength={1} d={`M60 ${W}V262h30V${W}M100 ${W}V244h22V${W}M132 ${W}V270h38V${W}`} opacity="0.5" />
      </g>
      {/* Waterline */}
      <path d={`M0 ${W}H1200`} stroke="currentColor" strokeWidth="1.2" />
      {/* A dhow crossing the water */}
      <g className="dhow">
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
          <path d={`M300 ${W - 4}h120l-14 14h-94z`} />
          <path d={`M358 ${W - 4}V${W - 92}M358 ${W - 92}L322 ${W - 6}M358 ${W - 86}Q402 ${W - 40} 404 ${W - 8}`} />
        </g>
      </g>
      {/* Waves */}
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path className="wave" d={waveRow(W + 22, 4)} opacity="0.55" />
        <path className="wave wave-slow" d={waveRow(W + 44, 5)} opacity="0.4" />
        <path className="wave" d={waveRow(W + 66, 6)} opacity="0.28" />
      </g>
      {/* Sun's reflection */}
      <path className="text-copper-light" d={`M770 ${W + 14}h100M786 ${W + 30}h68M800 ${W + 46}h40`} stroke="currentColor" strokeWidth="2" opacity="0.5" />
      {/* Birds */}
      <g className="birds" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M480 110q8-8 16 0q8-8 16 0" />
        <path d="M520 86q6-6 12 0q6-6 12 0" />
        <path d="M456 80q5-5 10 0q5-5 10 0" />
      </g>
    </svg>
  );
}

/* ───────── Keep your word: a house key on its ring ───────── */

export function KeySwing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 460" aria-hidden className={className}>
      <circle cx="130" cy="40" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
      <g className="swing" style={{ transformOrigin: "130px 40px" }}>
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
          {/* Bow shaped like a little house */}
          <path className="draw" pathLength={1} d="M78 170V118l52-44 52 44v52z" />
          <path className="draw" style={v(300)} pathLength={1} d="M114 170v-30h32v30" />
          <circle cx="130" cy="112" r="9" />
          {/* Blade and bits */}
          <path className="draw" style={v(500)} pathLength={1} d="M130 170v240M130 330h28v18h-14v14h18v18h-32M130 404h18" />
          <path d="M138 190v120" opacity="0.5" />
        </g>
        {/* Property tag */}
        <g className="tag-sway" style={{ transformOrigin: "130px 66px" }}>
          <path d="M130 66L194 200" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="176" y="196" width="56" height="78" rx="6" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(-12 204 235)" />
          <text x="182" y="248" transform="rotate(-12 204 235)" fill="currentColor" fontFamily="var(--font-outfit)" fontSize="15" letterSpacing="2">
            DXB
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ───────── Setup journey: Palm Jumeirah from above ───────── */

export function PalmIsland({ className = "" }: { className?: string }) {
  const fronds = Array.from({ length: 8 }, (_, i) => 100 + i * 30);
  return (
    <svg viewBox="0 0 420 440" aria-hidden className={className}>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="pulse-ring" style={v(i * 1300)} cx="210" cy="230" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
      ))}
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path className="draw" pathLength={1} d="M40 160A180 180 0 0 1 380 160" strokeWidth="5" />
        <path className="draw" style={v(300)} pathLength={1} d="M210 420V160" strokeWidth="8" />
        {fronds.map((y, i) => (
          <g key={y}>
            <path className="draw" style={v(500 + i * 120)} pathLength={1} d={`M210 ${y + 50}C160 ${y + 30} 120 ${y} 78 ${y - 10}`} strokeWidth="4" />
            <path className="draw" style={v(500 + i * 120)} pathLength={1} d={`M210 ${y + 50}C260 ${y + 30} 300 ${y} 342 ${y - 10}`} strokeWidth="4" />
          </g>
        ))}
        <path className="draw" style={v(1500)} pathLength={1} d="M210 160C200 130 206 110 210 90C214 110 220 130 210 160" strokeWidth="3" />
      </g>
    </svg>
  );
}

/* ───────── Services: an architect's tower elevation ───────── */

export function TowerElevation({ className = "" }: { className?: string }) {
  const floors = Array.from({ length: 14 }, (_, i) => 470 - i * 28);
  return (
    <svg viewBox="0 0 320 520" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <path className="draw" pathLength={1} d="M90 490V110l40-30h80l20 30v380" strokeWidth="1.8" />
        <path className="draw" style={v(400)} pathLength={1} d="M160 80V30M150 40h20" strokeWidth="1.4" />
        {floors.map((y, i) => (
          <path key={y} className="draw" style={v(500 + i * 70)} pathLength={1} d={`M90 ${y}H230`} strokeWidth="0.9" opacity="0.7" />
        ))}
        <path d="M136 110V490M184 110V490" strokeWidth="0.8" opacity="0.5" />
        <path d="M30 490H300" strokeWidth="1.6" />
        {/* Dimension line */}
        <path className="draw" style={v(1600)} pathLength={1} d="M56 110V490M50 110h12M50 490h12M56 110l-4 10M56 110l4 10M56 490l-4-10M56 490l4-10" strokeWidth="1" />
      </g>
      <text x="44" y="306" transform="rotate(-90 44 306)" fill="currentColor" fontFamily="var(--font-outfit)" fontSize="12" letterSpacing="3">
        G+13
      </text>
      {/* A floor being "scanned" as the building comes together */}
      <rect className="scan text-copper-light" x="92" y="462" width="136" height="6" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

/* ───────── Meet Abdullah: an apartment floor plan ───────── */

export function FloorPlan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 380" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect className="draw" pathLength={1} x="10" y="10" width="500" height="360" strokeWidth="3" />
        <path className="draw" style={v(400)} pathLength={1} d="M10 160H210M210 10V250M210 250H360M360 250V370M360 120H510M300 10V120H360" strokeWidth="2" />
        <path className="draw" style={v(900)} pathLength={1} d="M120 160a40 40 0 0 1 40 40M210 200a40 40 0 0 0 40 -40M360 300a40 40 0 0 1 40 40" opacity="0.7" />
        <rect className="draw" style={v(1200)} pathLength={1} x="40" y="200" width="120" height="70" opacity="0.6" />
        <rect className="draw" style={v(1300)} pathLength={1} x="250" y="290" width="80" height="50" rx="25" opacity="0.6" />
        <circle className="draw" style={v(1400)} pathLength={1} cx="430" cy="190" r="34" opacity="0.6" />
      </g>
      <g fill="currentColor" fontFamily="var(--font-outfit)" fontSize="11" letterSpacing="2">
        <text x="40" y="90">LIVING</text>
        <text x="236" y="70">KITCHEN</text>
        <text x="390" y="70">BED 01</text>
        <text x="236" y="190">HALL</text>
        <text x="400" y="320">BED 02</text>
      </g>
      <circle className="pulse-dot text-copper-light" cx="110" cy="110" r="5" fill="currentColor" />
    </svg>
  );
}

/* ───────── Trust: a Dubai map with live location pins ───────── */

const pins: [number, number, string][] = [
  [118, 168, "PALM"],
  [190, 238, "MARINA"],
  [330, 190, "DOWNTOWN"],
  [380, 150, "BUSINESS BAY"],
  [460, 104, "CREEK"],
  [270, 300, "JVC"],
];

export function DubaiMap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" aria-hidden className={className}>
      <g fill="none" stroke="currentColor">
        {/* Coastline and sea hatching */}
        <path className="draw" pathLength={1} d="M0 300C80 250 120 210 170 190S300 130 380 100 520 40 600 20" strokeWidth="1.6" />
        <path d="M20 250l40-40M50 220l50-50M90 180l60-60M150 130l60-60M230 90l50-50M320 60l40-40M420 34l26-26" opacity="0.25" />
        {/* Palm */}
        <path d="M118 168l-30-34M118 168l-40-14M118 168l-36 6M118 168l-14-38" strokeWidth="1" opacity="0.6" />
        {/* Sheikh Zayed Road */}
        <path className="draw" style={v(400)} pathLength={1} d="M40 360L200 270L360 200L560 110" strokeWidth="2.4" opacity="0.6" />
        {/* Routes between pins */}
        <path className="draw" style={v(900)} pathLength={1} d="M118 168Q160 220 190 238T330 190T380 150T460 104M190 238Q230 290 270 300T330 190" strokeWidth="1" strokeDasharray="4 6" />
      </g>
      {pins.map(([x, y, name], i) => (
        <g key={name}>
          <circle className="pulse-ring" style={v(i * 500)} cx={x} cy={y} r="18" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d={`M${x} ${y}c-7-9-9-14-9-18a9 9 0 0 1 18 0c0 4-2 9-9 18z`} fill="currentColor" opacity="0.85" />
          <text x={x + 14} y={y - 10} fill="currentColor" fontFamily="var(--font-outfit)" fontSize="10" letterSpacing="2">
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ───────── How it works: an elevated metro line, five stations ───────── */

export function MetroLine({ className = "" }: { className?: string }) {
  const track = "M20 170C160 170 200 90 340 90S540 170 680 150 860 70 980 80";
  const stations: [number, number][] = [[90, 168], [300, 94], [500, 138], [700, 146], [920, 78]];
  return (
    <svg viewBox="0 0 1000 240" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path className="draw" pathLength={1} d={track} strokeWidth="3" />
        <path d={track} strokeWidth="9" opacity="0.12" />
        {/* Viaduct pillars */}
        {[60, 160, 260, 380, 480, 600, 720, 840, 960].map((x) => (
          <path key={x} d={`M${x} 236V${x < 340 ? 150 : 140}`} strokeWidth="1" opacity="0.4" />
        ))}
      </g>
      {stations.map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="11" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x={x} y={y + 4} textAnchor="middle" fill="currentColor" fontFamily="var(--font-outfit)" fontSize="10">
            {i + 1}
          </text>
        </g>
      ))}
      {/* The train */}
      <g className="motion-reduce:hidden">
        <rect x="-22" y="-7" width="44" height="14" rx="7" fill="currentColor" className="text-copper-light" />
        <animateMotion dur="12s" repeatCount="indefinite" rotate="auto" path={track} />
      </g>
    </svg>
  );
}

/* ───────── Webinars: the Dubai Frame with a sun rising inside ───────── */

export function DubaiFrame({ className = "" }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 320 380" aria-hidden className={className}>
      <defs>
        <clipPath id={clip}>
          <rect x="90" y="80" width="140" height="270" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle className="sun-rise text-copper-light" cx="160" cy="300" r="42" fill="currentColor" opacity="0.3" />
        <path d="M90 350V300h20v-30h18v50h16v-70h14v70h14v-40h20v40h18v-60h20v80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <path className="draw" pathLength={1} d="M60 350V50h200v300M90 350V80h140v270" strokeWidth="2" />
        <path className="draw" style={v(500)} pathLength={1} d="M60 64h200M60 350h200M30 350h260" strokeWidth="1.4" />
        <path d="M60 110h30M60 170h30M60 230h30M60 290h30M230 110h30M230 170h30M230 230h30M230 290h30" strokeWidth="0.8" opacity="0.5" />
      </g>
    </svg>
  );
}

/* ───────── Home webinars: Museum of the Future, its calligraphy flowing ───────── */

export function MuseumRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 320" aria-hidden className={className}>
      <g fill="none" stroke="currentColor">
        <path className="draw" pathLength={1} d="M30 300q180-90 360 0" strokeWidth="1.6" />
        <ellipse className="draw" style={v(300)} pathLength={1} cx="210" cy="160" rx="150" ry="120" strokeWidth="2" />
        <ellipse className="draw" style={v(500)} pathLength={1} cx="226" cy="168" rx="66" ry="46" strokeWidth="1.6" />
        <ellipse className="calligraphy" cx="214" cy="162" rx="112" ry="86" strokeWidth="3" strokeDasharray="14 9 3 9 22 12" opacity="0.7" />
        <ellipse className="calligraphy calligraphy-rev" cx="216" cy="164" rx="88" ry="66" strokeWidth="2" strokeDasharray="6 10 18 8" opacity="0.5" />
      </g>
    </svg>
  );
}

/* ───────── Services page: contemporary villas with palms ───────── */

export function VillaRow({ className = "" }: { className?: string }) {
  const palm = (x: number, h: number, d: number) => (
    <g key={x} className="palm-sway" style={{ ...v(d), transformOrigin: `${x}px 250px` }}>
      <path d={`M${x} 250q4-${h / 2} 0-${h}`} fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d={`M${x} ${250 - h}q-24-6-38 10M${x} ${250 - h}q24-6 38 10M${x} ${250 - h}q-16-18-34-14M${x} ${250 - h}q16-18 34-14M${x} ${250 - h}q0-22-6-30`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </g>
  );
  return (
    <svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        {/* Villa 1 */}
        <path className="draw" pathLength={1} d="M120 250V150h170v100M100 150h210M150 150V110h120v40" strokeWidth="1.6" />
        <path d="M140 250v-60h40v60M200 175h70v40h-70z" strokeWidth="1" />
        {/* Villa 2, cantilevered */}
        <path className="draw" style={v(400)} pathLength={1} d="M420 250V170h150v80M400 170h230M450 170v-50h200v50" strokeWidth="1.6" />
        <path d="M440 250v-55h40v55M500 190h50v35h-50zM470 140h150" strokeWidth="1" />
        <path d="M600 250h120" strokeWidth="1" opacity="0.6" />
        <path d="M610 244q10-4 20 0t20 0t20 0t20 0" strokeWidth="1" opacity="0.6" className="text-copper-light" />
        {/* Villa 3 */}
        <path className="draw" style={v(800)} pathLength={1} d="M770 250V140h150v110M750 140h190M800 140V100h90v40" strokeWidth="1.6" />
        <path d="M790 250v-60h40v60M850 165h50v40h-50z" strokeWidth="1" />
        <path d="M0 250H1000" strokeWidth="1.4" />
      </g>
      {/* Windows lighting up */}
      <g fill="currentColor">
        <rect className="sky-light" style={v(0)} x="206" y="181" width="58" height="28" opacity="0.4" />
        <rect className="sky-light" style={v(1800)} x="506" y="196" width="38" height="23" opacity="0.4" />
        <rect className="sky-light" style={v(3600)} x="856" y="171" width="38" height="28" opacity="0.4" />
      </g>
      {palm(60, 120, 0)}
      {palm(350, 140, 900)}
      {palm(700, 110, 1800)}
      {palm(960, 130, 2700)}
    </svg>
  );
}

/* ───────── Mashrabiya: a slowly turning lattice of eight-point stars ───────── */

function star(cx: number, cy: number, r: number) {
  const sq = (a: number) =>
    Array.from({ length: 4 }, (_, i) => {
      const t = a + (i * Math.PI) / 2;
      return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    });
  const a = sq(Math.PI / 4);
  const b = sq(0);
  return `M${a.join("L")}ZM${b.join("L")}Z`;
}

export function Mashrabiya({ className = "" }: { className?: string }) {
  const cells = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => [200 + i * 120, 200 + j * 120] as const));
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <g className="spin">
          {cells.map(([x, y], i) => (
            <g key={i}>
              <path className="draw" style={v(i * 120)} pathLength={1} d={star(x, y, 52)} strokeWidth="1.6" />
              <circle cx={x} cy={y} r="18" strokeWidth="1" opacity="0.6" />
            </g>
          ))}
          <path d="M80 140L140 80M260 80L320 140M320 260L260 320M140 320L80 260M200 60V100M200 300V340M60 200H100M300 200H340" strokeWidth="1" opacity="0.5" />
        </g>
        <g className="spin spin-rev">
          <path className="draw" style={v(1200)} pathLength={1} d={star(200, 200, 30)} strokeWidth="2" />
        </g>
        <circle className="pulse-ring" cx="200" cy="200" r="70" strokeWidth="1" />
      </g>
    </svg>
  );
}

/* ───────── Desert dunes at golden hour ───────── */

export function Dunes({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <g className="sun-bob">
          <circle cx="930" cy="70" r="34" strokeWidth="1.4" />
          <circle cx="930" cy="70" r="50" strokeWidth="1" opacity="0.4" />
        </g>
        <g className="drift">
          <path className="draw" pathLength={1} d="M-200 200C0 120 160 120 300 170S560 230 720 150S1000 80 1180 150S1500 210 1600 170" strokeWidth="1.6" />
          <path d="M60 150c40-10 80-6 110 6M760 136c50-18 100-16 150 0" strokeWidth="1" opacity="0.5" />
        </g>
        <g className="drift drift-rev">
          <path className="draw" style={v(400)} pathLength={1} d="M-300 240C-80 190 120 200 320 226S700 250 900 206S1240 180 1500 230" strokeWidth="1.3" />
        </g>
        <g className="birds">
          <path d="M120 60q8-8 16 0q8-8 16 0M170 44q6-6 12 0q6-6 12 0" strokeWidth="1.2" />
        </g>
      </g>
      <path d="M0 258H1200" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/* ───────── Burj Khalifa with its beacon and a rising lift ───────── */

export function BurjTower({ className = "" }: { className?: string }) {
  const lift = "M100 446V90";
  return (
    <svg viewBox="0 0 200 460" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <path className="draw" pathLength={1} d={burjKhalifa(100, 450)} strokeWidth="1.8" />
        <path d="M100 446V110" strokeWidth="1" opacity="0.4" strokeDasharray="3 6" />
        {[400, 350, 300, 250, 200, 160].map((y, i) => (
          <path key={y} className="draw" style={v(600 + i * 120)} pathLength={1} d={`M${100 - 30 + i * 4} ${y}h${60 - i * 8}`} strokeWidth="1" opacity="0.6" />
        ))}
        <circle className="pulse-ring" cx="100" cy="72" r="14" strokeWidth="1" />
        <circle className="pulse-ring" style={v(1500)} cx="100" cy="72" r="14" strokeWidth="1" />
      </g>
      <circle className="pulse-dot" cx="100" cy="72" r="3" fill="currentColor" />
      <rect x="97" y="-4" width="6" height="8" rx="1" fill="currentColor">
        <animateMotion dur="9s" repeatCount="indefinite" path={lift} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
      </rect>
      <path d="M20 450H180" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* ───────── Arcade of pointed arches with swinging lanterns ───────── */

export function ArchArcade({ className = "" }: { className?: string }) {
  const B = 250;
  const S = 120;
  const arches = Array.from({ length: 9 }, (_, i) => 20 + i * 130);
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        {arches.map((x, i) => (
          <g key={x}>
            <path className="draw" style={v(i * 140)} pathLength={1} d={`M${x} ${B}V${S}Q${x} ${S - 50} ${x + 50} ${S - 84}Q${x + 100} ${S - 50} ${x + 100} ${S}V${B}`} strokeWidth="1.5" />
            <path d={`M${x + 14} ${B}V${S + 6}Q${x + 14} ${S - 36} ${x + 50} ${S - 62}Q${x + 86} ${S - 36} ${x + 86} ${S + 6}V${B}`} strokeWidth="1" opacity="0.4" />
            {i % 2 === 0 && (
              <g className="lantern" style={v(i * 300)}>
                <path d={`M${x + 50} ${S - 60}V${S - 10}`} strokeWidth="1" />
                <path d={`M${x + 42} ${S - 10}h16l-3 30h-10z`} strokeWidth="1.2" />
                <circle className="pulse-dot" cx={x + 50} cy={S + 6} r="3" fill="currentColor" stroke="none" />
              </g>
            )}
          </g>
        ))}
        <path d={`M0 ${B}H1200`} strokeWidth="1.2" />
        <path d={`M0 ${S - 96}H1200`} strokeWidth="1" opacity="0.35" />
      </g>
    </svg>
  );
}
