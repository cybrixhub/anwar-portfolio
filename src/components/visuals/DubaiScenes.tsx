/**
 * A second set of Dubai line-art scenes so that every section on the site gets its own picture.
 * Same rules as RealEstateVisuals: currentColor strokes, `draw` sketches in when the <InView>
 * wrapper is seen, looping motion classes live in globals.css and stop for reduced motion.
 */

type P = { className?: string };
const v = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const at = (x: number, y: number, ms = 0) => ({ transformOrigin: `${x}px ${y}px`, "--d": `${ms}ms` }) as React.CSSProperties;
const S = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function waves(y: number, amp: number, from = -160, to = 1360) {
  let d = `M${from} ${y}`;
  for (let x = from; x < to; x += 80) d += `q20 ${-amp} 40 0t40 0`;
  return d;
}

/* About hero: the two Emirates Towers */
export function EmiratesTowers({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <g className="sun-bob">
          <circle cx="300" cy="90" r="30" />
        </g>
        <path className="draw" pathLength={1} d="M690 300V70L760 20V300" />
        <path className="draw" style={v(300)} pathLength={1} d="M800 300V110L862 66V300" />
        <path className="draw" style={v(600)} pathLength={1} d="M600 300V240H960V300M640 240V210h280v30" />
        <path d="M725 60V300M831 96V300" opacity="0.4" />
        {[110, 150, 190, 230, 270].map((y) => (
          <path key={y} d={`M694 ${y}h62M804 ${y + 10}h54`} opacity="0.35" />
        ))}
      </g>
      <g fill="currentColor">
        <circle className="pulse-dot" cx="760" cy="20" r="3" />
        <circle className="pulse-dot" style={v(1200)} cx="862" cy="66" r="3" />
        {[[706, 130], [742, 200], [818, 160], [846, 240], [712, 250]].map(([x, y], i) => (
          <rect key={i} className="sky-light" style={v(i * 700)} x={x} y={y} width="5" height="6" />
        ))}
      </g>
      <path d="M0 299H1200" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* About journey: flight path into DXB */
export function FlightPath({ className = "" }: P) {
  const route = "M40 260C120 120 260 80 360 60";
  return (
    <svg viewBox="0 0 400 300" aria-hidden className={className}>
      <g {...S}>
        <path d={route} strokeWidth="1.5" strokeDasharray="4 8" />
        <circle cx="40" cy="260" r="5" strokeWidth="1.5" />
        <circle className="pulse-ring" cx="360" cy="60" r="22" strokeWidth="1" />
        <path d="M360 34c-10 0-17 7-17 16 0 12 17 26 17 26s17-14 17-26c0-9-7-16-17-16z" strokeWidth="1.6" />
        <circle cx="360" cy="50" r="5" strokeWidth="1.4" />
      </g>
      <text x="330" y="100" fill="currentColor" fontFamily="var(--font-outfit)" fontSize="15" letterSpacing="3">DXB</text>
      <g fill="currentColor">
        <path d="M-12 0L10 -3L14 -12L18 -12L16 -3L26 -2L30 -6L33 -6L31 0L33 6L30 6L26 2L16 3L18 12L14 12L10 3L-12 0Z" opacity="0.9">
          <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path={route} />
        </path>
      </g>
    </svg>
  );
}

/* About principle: two interlocked links and a turning seal — a promise kept */
export function PromiseLinks({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 420" aria-hidden className={className}>
      <g {...S}>
        <g className="float">
          <rect className="draw" pathLength={1} x="70" y="40" width="90" height="170" rx="45" strokeWidth="2.4" />
          <rect className="draw" style={v(400)} pathLength={1} x="130" y="140" width="90" height="170" rx="45" strokeWidth="2.4" />
        </g>
        <g className="spin">
          <circle cx="150" cy="350" r="44" strokeWidth="1.4" strokeDasharray="4 7" />
        </g>
        <circle cx="150" cy="350" r="30" strokeWidth="1.6" />
        <path className="draw" style={v(900)} pathLength={1} d="M136 350l10 10 18-22" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/* About experience: a laptop with code typing itself */
export function CodeScreen({ className = "" }: P) {
  const lines: [number, number, number][] = [[60, 120, 0], [76, 90, 400], [76, 140, 800], [92, 70, 1200], [60, 110, 1600], [76, 150, 2000], [60, 60, 2400]];
  return (
    <svg viewBox="0 0 360 300" aria-hidden className={className}>
      <g {...S} strokeWidth="1.8">
        <rect className="draw" pathLength={1} x="40" y="30" width="280" height="180" rx="10" />
        <path className="draw" style={v(400)} pathLength={1} d="M10 230h340l-24 30H34z" />
      </g>
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        {lines.map(([x, w, d], i) => (
          <path key={i} className="grow-x" style={v(d)} d={`M${x} ${58 + i * 20}h${w}`} opacity="0.7" />
        ))}
      </g>
      <rect className="sky-light" x="230" y="172" width="10" height="16" fill="currentColor" />
    </svg>
  );
}

/* About closing band: desert night, crescent and stars */
export function DesertNight({ className = "" }: P) {
  const stars = [[90, 60], [180, 110], [260, 40], [380, 90], [470, 50], [560, 120], [650, 70], [760, 40], [880, 100], [990, 60], [1080, 120], [1150, 40], [330, 150], [720, 140], [930, 160]];
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <path className="draw" pathLength={1} d="M1010 40a46 46 0 1 0 40 72a38 38 0 1 1-40-72z" />
        <path className="draw" style={v(400)} pathLength={1} d="M0 230C160 190 300 200 450 220S760 180 900 200S1120 230 1200 215" />
        <path d="M0 252C200 236 420 246 640 240S1000 232 1200 246" opacity="0.5" />
        <g className="shoot">
          <path d="M140 30l60 24" strokeWidth="1.4" />
        </g>
      </g>
      <g fill="currentColor">
        {stars.map(([x, y], i) => (
          <path key={i} className="sky-light" style={v((i * 530) % 4000)} d={`M${x} ${y - 5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z`} />
        ))}
      </g>
    </svg>
  );
}

/* Services · Business setup: a contract signing itself, with a seal */
export function ContractSign({ className = "" }: P) {
  const sig = "M70 300c20-30 30-30 30-10s10 20 30-14c10-16 20 0 18 12s20-6 40-20c10-6 20 0 40-4";
  return (
    <svg viewBox="0 0 320 380" aria-hidden className={className}>
      <g {...S}>
        <path className="draw" pathLength={1} d="M50 20h170l50 50v290H50z" strokeWidth="1.8" />
        <path d="M220 20v50h50" strokeWidth="1.4" />
        {[90, 116, 142, 168, 194, 220].map((y, i) => (
          <path key={y} className="draw" style={v(300 + i * 120)} pathLength={1} d={`M80 ${y}h${i % 3 === 2 ? 110 : 160}`} strokeWidth="1.2" opacity="0.6" />
        ))}
        <path d={sig} strokeWidth="1.8" opacity="0.8" />
        <circle className="pulse-ring" cx="240" cy="300" r="28" strokeWidth="1" />
        <circle cx="240" cy="300" r="22" strokeWidth="1.6" />
        <circle cx="240" cy="300" r="15" strokeWidth="1" strokeDasharray="2 4" />
      </g>
      <path d="M0 0l22-22 6 6-22 22z" fill="none" stroke="currentColor" strokeWidth="1.6">
        <animateMotion dur="6s" repeatCount="indefinite" path={sig} />
      </path>
    </svg>
  );
}

/* Services · Office: an office block whose windows light up through the evening */
export function OfficeWindows({ className = "" }: P) {
  const cols = [0, 1, 2, 3, 4];
  const rows = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 260 440" aria-hidden className={className}>
      <g {...S} strokeWidth="1.8">
        <path className="draw" pathLength={1} d="M30 440V60L130 20L230 60V440" />
        <path d="M30 80H230M130 20V60" strokeWidth="1.2" opacity="0.5" />
      </g>
      <g fill="currentColor">
        {rows.flatMap((r) =>
          cols.map((c) => (
            <rect key={`${r}-${c}`} className="sky-light" style={v(((r * 7 + c * 13) % 17) * 420)} x={48 + c * 36} y={100 + r * 36} width="22" height="20" rx="1" />
          )),
        )}
      </g>
    </svg>
  );
}

/* Services · Marketing: bars that grow and a rising trend */
export function GrowthChart({ className = "" }: P) {
  const bars = [70, 110, 95, 150, 185, 230];
  return (
    <svg viewBox="0 0 400 320" aria-hidden className={className}>
      <g {...S}>
        <path d="M40 20V280H380" strokeWidth="1.6" />
        {bars.map((h, i) => (
          <rect key={i} className="grow" style={v(i * 260)} x={70 + i * 50} y={280 - h} width="26" height={h} strokeWidth="1.4" />
        ))}
        <path className="draw" style={v(600)} pathLength={1} d="M60 230L130 190L190 200L250 130L310 100L366 40" strokeWidth="2" />
        <path d="M346 38l20 2-4 20" strokeWidth="2" />
      </g>
      <circle className="pulse-ring" cx="366" cy="40" r="16" fill="none" stroke="currentColor" />
    </svg>
  );
}

/* Services · Team & sales: a property board swinging on its post */
export function SoldSign({ className = "" }: P) {
  return (
    <svg viewBox="0 0 280 400" aria-hidden className={className}>
      <g {...S} strokeWidth="2">
        <path className="draw" pathLength={1} d="M50 400V40h170" />
        <path d="M50 70l30-30" strokeWidth="1.4" />
        <g className="swing" style={at(170, 40)}>
          <path d="M130 40v40M210 40v40" strokeWidth="1.2" />
          <rect x="100" y="80" width="140" height="100" rx="4" />
          <path d="M120 128l20-18 20 18v22h-40z" strokeWidth="1.4" />
          <text x="170" y="142" fill="currentColor" stroke="none" fontFamily="var(--font-outfit)" fontSize="22" letterSpacing="3">SOLD</text>
        </g>
      </g>
      <path d="M10 399h120" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* Services · Additional support: the Dubai Fountain dancing */
export function FountainJets({ className = "" }: P) {
  const jets = Array.from({ length: 21 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.4">
        {jets.map((i) => {
          const x = 260 + i * 34;
          const h = 70 + Math.round(110 * Math.abs(Math.sin(i * 0.55)));
          return <path key={i} className="jet" style={v((i % 7) * 380)} d={`M${x} 230V${230 - h}`} />;
        })}
        <path d="M240 230q360-70 720 0" strokeWidth="1" opacity="0.5" />
        <path className="draw" pathLength={1} d="M120 236H1080" />
        <path className="wave" d={waves(248, 4)} opacity="0.5" />
      </g>
    </svg>
  );
}

/* Services · closing note: abras crossing Dubai Creek */
export function AbraBoats({ className = "" }: P) {
  const abra = (x: number) => `M${x} 120h150l-14 16H${x + 14}zM${x + 30} 120V92h90v28M${x + 24} 92h102`;
  return (
    <svg viewBox="0 0 1200 180" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <g className="dhow">
          <path d={abra(160)} />
        </g>
        <g className="dhow dhow-rev">
          <path d={abra(760)} />
        </g>
        <path className="wave" d={waves(146, 5)} />
        <path className="wave wave-slow" d={waves(162, 4)} opacity="0.5" />
      </g>
    </svg>
  );
}

/* Services closing band: hot-air balloons over the dunes */
export function Balloons({ className = "" }: P) {
  const balloon = (x: number, y: number, r: number) =>
    `M${x} ${y + r * 1.25}C${x - r * 1.3} ${y + r * 0.4} ${x - r} ${y - r} ${x} ${y - r}C${x + r} ${y - r} ${x + r * 1.3} ${y + r * 0.4} ${x} ${y + r * 1.25}ZM${x} ${y - r}C${x - r * 0.4} ${y - r * 0.2} ${x - r * 0.3} ${y + r * 0.8} ${x} ${y + r * 1.25}C${x + r * 0.3} ${y + r * 0.8} ${x + r * 0.4} ${y - r * 0.2} ${x} ${y - r}M${x - 6} ${y + r * 1.25 + 10}h12v10h-12z`;
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <g className="float">
          <path d={balloon(820, 90, 40)} />
        </g>
        <g className="float" style={v(2000)}>
          <path d={balloon(960, 60, 26)} />
        </g>
        <g className="float" style={v(3500)}>
          <path d={balloon(1080, 120, 32)} />
        </g>
        <path className="draw" pathLength={1} d="M0 240C200 200 380 210 560 232S900 200 1200 228" />
      </g>
    </svg>
  );
}

/* How it works · comparison: Dubai Creek's Infinity Bridge with traffic */
export function InfinityBridge({ className = "" }: P) {
  const road = "M0 196H1200";
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.8">
        <path className="draw" pathLength={1} d="M600 150C560 60 440 50 440 130C440 200 560 210 600 150C640 90 760 60 760 130C760 210 640 200 600 150" />
        <path className="draw" style={v(400)} pathLength={1} d="M0 190H1200M0 202H1200" />
        {[480, 520, 560, 640, 680, 720].map((x) => (
          <path key={x} d={`M${x} 190V${x < 600 ? 150 : 150}`} strokeWidth="1" opacity="0.45" />
        ))}
        <path className="wave" d={waves(232, 4)} opacity="0.5" />
      </g>
      <g fill="currentColor">
        {[0, 3, 6].map((b) => (
          <rect key={b} x="-14" y="-4" width="14" height="6" rx="2">
            <animateMotion dur="10s" begin={`${b}s`} repeatCount="indefinite" path={road} />
          </rect>
        ))}
      </g>
    </svg>
  );
}

/* How it works closing band: Ain Dubai turning */
export function AinDubai({ className = "" }: P) {
  const cabins = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMaxYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <path className="draw" pathLength={1} d="M930 300L1000 150L1070 300M950 300L1000 150L1050 300" />
        <g className="spin spin-wheel">
          <circle cx="1000" cy="150" r="120" />
          <circle cx="1000" cy="150" r="112" opacity="0.5" />
          {cabins.map((a, i) => (
            <g key={i}>
              <path d={`M1000 150L${(1000 + 112 * Math.cos(a)).toFixed(1)} ${(150 + 112 * Math.sin(a)).toFixed(1)}`} strokeWidth="0.8" opacity="0.5" />
              <ellipse cx={(1000 + 124 * Math.cos(a)).toFixed(1)} cy={(150 + 124 * Math.sin(a)).toFixed(1)} rx="7" ry="4" />
            </g>
          ))}
        </g>
        <circle cx="1000" cy="150" r="10" />
        <path className="wave" d={waves(290, 4)} opacity="0.5" />
      </g>
    </svg>
  );
}

/* Webinars · start a business: Al Fahidi wind towers breathing */
export function WindTowers({ className = "" }: P) {
  const tower = (x: number, h: number) => `M${x} 300V${300 - h}h50V300M${x - 6} ${300 - h}h62M${x + 8} ${310 - h}v40M${x + 25} ${310 - h}v40M${x + 42} ${310 - h}v40`;
  return (
    <svg viewBox="0 0 420 320" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <path className="draw" pathLength={1} d="M20 300V200h380v100" />
        <path className="draw" style={v(300)} pathLength={1} d={tower(80, 200)} />
        <path className="draw" style={v(600)} pathLength={1} d={tower(270, 160)} />
        <path d="M160 300v-40a20 20 0 0 1 40 0v40" />
        {[90, 110, 280, 300].map((x, i) => (
          <path key={x} className="steam" style={v(i * 900)} d={`M${x} ${i < 2 ? 80 : 120}c-8-12 8-20 0-32`} strokeWidth="1.2" />
        ))}
      </g>
    </svg>
  );
}

/* Webinars · represent your business digitally: a website building itself */
export function BrowserBuild({ className = "" }: P) {
  return (
    <svg viewBox="0 0 380 300" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <rect className="draw" pathLength={1} x="20" y="20" width="340" height="250" rx="12" />
        <path d="M20 54H360" />
        <circle cx="42" cy="37" r="5" />
        <circle cx="60" cy="37" r="5" />
        <circle cx="78" cy="37" r="5" />
      </g>
      <g fill="currentColor">
        <rect className="grow-x" x="44" y="76" width="160" height="14" rx="3" opacity="0.7" />
        <rect className="grow-x" style={v(500)} x="44" y="100" width="110" height="8" rx="3" opacity="0.5" />
        <rect className="sky-light" style={v(900)} x="44" y="126" width="140" height="80" rx="6" />
        <rect className="sky-light" style={v(1700)} x="200" y="126" width="136" height="36" rx="6" />
        <rect className="sky-light" style={v(2500)} x="200" y="170" width="136" height="36" rx="6" />
        <rect className="grow-x" style={v(1300)} x="44" y="224" width="80" height="22" rx="11" opacity="0.6" />
      </g>
      <path d="M0 0v18l5-5 4 9 3-1-4-9h7z" fill="currentColor">
        <animateMotion dur="7s" repeatCount="indefinite" path="M300 250C240 200 140 260 84 236C120 170 260 150 270 144C230 110 120 90 110 84" />
      </path>
    </svg>
  );
}

/* Webinars closing band: fanoos lanterns */
export function Lanterns({ className = "" }: P) {
  const fanoos = (x: number, len: number, s: number) => {
    const y = len;
    return `M${x} 0V${y}M${x - 10 * s} ${y + 10 * s}h${20 * s}l-${4 * s}-${10 * s}h-${12 * s}zM${x - 16 * s} ${y + 10 * s}h${32 * s}l-${6 * s} ${44 * s}h-${20 * s}zM${x - 10 * s} ${y + 54 * s}h${20 * s}l-${6 * s} ${10 * s}h-${8 * s}zM${x} ${y + 64 * s}v${8 * s}M${x - 10 * s} ${y + 18 * s}l${10 * s} ${28 * s} ${10 * s}-${28 * s}`;
  };
  const items: [number, number, number][] = [[880, 40, 1.2], [960, 90, 1], [1050, 20, 1.5], [1130, 70, 0.9]];
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMin meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <path d="M820 1H1200" strokeWidth="1" opacity="0.5" />
        {items.map(([x, len, s], i) => (
          <g key={x} className="swing" style={at(x, 0, i * 700)}>
            <path className="draw" style={v(i * 250)} pathLength={1} d={fanoos(x, len, s)} />
            <circle className="pulse-dot" cx={x} cy={len + 34 * s} r={4 * s} fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Webinar detail hero: studio microphone and a live sound wave */
export function MicWave({ className = "" }: P) {
  const bars = [30, 60, 90, 50, 110, 70, 40, 80, 30];
  return (
    <svg viewBox="0 0 320 380" aria-hidden className={className}>
      <g {...S} strokeWidth="2">
        <rect className="draw" pathLength={1} x="40" y="40" width="70" height="130" rx="35" />
        <path className="draw" style={v(300)} pathLength={1} d="M24 130a51 51 0 0 0 102 0M75 181v80M40 261h70" />
        {[70, 90, 110, 130].map((y) => (
          <path key={y} d={`M52 ${y}h46`} strokeWidth="1" opacity="0.5" />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        {bars.map((h, i) => (
          <path key={i} className="jet" style={v(i * 220)} d={`M${160 + i * 18} ${150 + h / 2}V${150 - h / 2}`} />
        ))}
      </g>
    </svg>
  );
}

/* Webinar detail · what you'll learn: a compass finding direction */
export function CompassRose({ className = "" }: P) {
  return (
    <svg viewBox="0 0 360 360" aria-hidden className={className}>
      <g {...S}>
        <circle className="draw" pathLength={1} cx="180" cy="180" r="150" strokeWidth="1.6" />
        <circle cx="180" cy="180" r="128" strokeWidth="1" strokeDasharray="2 8" />
        <path className="draw" style={v(400)} pathLength={1} d="M180 50l18 112 112 18-112 18-18 112-18-112-112-18 112-18z" strokeWidth="1.4" />
        <path d="M180 100l10 70 70 10-70 10-10 70-10-70-70-10 70-10z" strokeWidth="1" opacity="0.6" />
        <g className="swing" style={at(180, 180)}>
          <path d="M180 70l12 110-12 10-12-10z" strokeWidth="2" />
        </g>
        <circle cx="180" cy="180" r="6" strokeWidth="2" />
      </g>
      <g fill="currentColor" fontFamily="var(--font-outfit)" fontSize="14" letterSpacing="2">
        <text x="174" y="22">N</text>
        <text x="340" y="185">E</text>
        <text x="175" y="352">S</text>
        <text x="8" y="185">W</text>
      </g>
    </svg>
  );
}

/* Webinar detail · topics: Cayan's twisting tower */
export function CayanTwist({ className = "" }: P) {
  const left: string[] = [];
  const right: string[] = [];
  const floors: string[] = [];
  for (let y = 440; y >= 40; y -= 20) {
    const t = (440 - y) / 400;
    const off = Math.sin(t * Math.PI * 1.5) * 22;
    left.push(`${(70 + off).toFixed(1)} ${y}`);
    right.push(`${(130 + off).toFixed(1)} ${y}`);
    floors.push(`M${(70 + off).toFixed(1)} ${y}H${(130 + off).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 200 460" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <path className="draw" pathLength={1} d={`M${left.join("L")}`} />
        <path className="draw" style={v(300)} pathLength={1} d={`M${right.join("L")}`} />
        <path d={floors.join("")} strokeWidth="0.9" opacity="0.45" />
        <rect className="scan" x="40" y="436" width="120" height="3" fill="currentColor" stroke="none" opacity="0.6" />
      </g>
      <path d="M20 450H180" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* Webinar detail · who it's for: Atlantis The Palm above the waves */
export function AtlantisArch({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <path className="draw" pathLength={1} d="M380 250V90h90v160M730 250V90h90v160" />
        <path className="draw" style={v(400)} pathLength={1} d="M470 110h260M470 110q130-110 260 0M540 250V170a60 60 0 0 1 120 0v80" />
        <path d="M425 70v20M775 70v20M410 70h30M760 70h30" />
        {[130, 160, 190, 220].map((y) => (
          <path key={y} d={`M392 ${y}h66M742 ${y}h66`} opacity="0.4" />
        ))}
        <path d="M300 250H900" />
        <path className="wave" d={waves(270, 5)} />
        <path className="wave wave-slow" d={waves(288, 4)} opacity="0.5" />
      </g>
    </svg>
  );
}

/* Webinar detail closing band: Arabic coffee, a Dubai welcome */
export function CoffeeDallah({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <path className="draw" pathLength={1} d="M930 250h100l-10-30c20-20 20-60 0-80l10-20h-100l10 20c-20 20-20 60 0 80z" />
        <path className="draw" style={v(300)} pathLength={1} d="M935 130c-40-10-60-40-90-40l20 10c30 10 40 40 74 60M1030 140c30 0 40 50 0 90M950 120c0-30 60-30 60 0M980 90v-8M972 82h16" />
        <path className="draw" style={v(600)} pathLength={1} d="M1080 250h40l-4-28h-32z" />
        {[960, 980, 1000].map((x, i) => (
          <path key={x} className="steam" style={v(i * 1100)} d={`M${x} 70c-8-12 8-20 0-32`} strokeWidth="1.2" />
        ))}
        <path d="M820 251H1200" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/* Register: a calendar, the date circled */
export function CalendarPages({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 320" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <rect className="draw" pathLength={1} x="30" y="50" width="260" height="240" rx="12" />
        <path d="M30 100H290M90 30v40M230 30v40" strokeWidth="2" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4, 5].map((c) => <rect key={`${r}${c}`} x={48 + c * 38} y={118 + r * 40} width="22" height="22" rx="3" strokeWidth="1" opacity="0.45" />),
        )}
        <circle className="pulse-ring" cx="173" cy="169" r="22" strokeWidth="1.2" />
        <circle cx="173" cy="169" r="18" strokeWidth="2" />
        <g className="swing" style={at(160, 100)}>
          <path d="M30 100h260l-10 26H40z" strokeWidth="1.2" opacity="0.6" />
        </g>
      </g>
    </svg>
  );
}

/* FAQ hero: questions and answers in conversation */
export function QnABubbles({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 400" aria-hidden className={className}>
      <g {...S} strokeWidth="1.8">
        <g className="float">
          <path className="draw" pathLength={1} d="M40 40h160a20 20 0 0 1 20 20v90a20 20 0 0 1-20 20H90l-36 30v-30H40a20 20 0 0 1-20-20V60a20 20 0 0 1 20-20z" />
          <path d="M100 90a20 20 0 1 1 26 19c-6 2-6 8-6 14M120 142v2" strokeWidth="3" />
        </g>
        <g className="float" style={v(2500)}>
          <path className="draw" style={v(500)} pathLength={1} d="M260 220H110a20 20 0 0 0-20 20v80a20 20 0 0 0 20 20h110l36 30v-30h4a20 20 0 0 0 20-20v-80a20 20 0 0 0-20-20z" />
          <circle className="pulse-dot" cx="150" cy="280" r="6" fill="currentColor" stroke="none" />
          <circle className="pulse-dot" style={v(400)} cx="185" cy="280" r="6" fill="currentColor" stroke="none" />
          <circle className="pulse-dot" style={v(800)} cx="220" cy="280" r="6" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

/* FAQ list: an oasis of date palms */
export function Oasis({ className = "" }: P) {
  const palm = (x: number, h: number) =>
    `M${x} 230C${x - 4} ${230 - h / 2} ${x + 6} ${230 - h * 0.8} ${x} ${230 - h}M${x} ${230 - h}c-20-4-40 4-56 20M${x} ${230 - h}c20-4 40 4 56 20M${x} ${230 - h}c-14-14-34-18-50-14M${x} ${230 - h}c14-14 34-18 50-14M${x} ${230 - h}c-4-16 0-28 8-36`;
  const palms: [number, number][] = [[140, 150], [220, 110], [980, 140], [1060, 100]];
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        {palms.map(([x, h], i) => (
          <g key={x} className="palm-sway" style={at(x, 230, i * 800)}>
            <path className="draw" style={v(i * 200)} pathLength={1} d={palm(x, h)} />
          </g>
        ))}
        <ellipse cx="600" cy="236" rx="280" ry="14" />
        <ellipse className="pulse-ring" cx="600" cy="236" rx="140" ry="7" strokeWidth="1" />
        <path d="M0 232H300M900 232H1200" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/* FAQ closing band: a falcon gliding */
export function Falcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMid meet" aria-hidden className={className}>
      <g {...S} strokeWidth="1.6">
        <g className="fly">
          <g className="flap">
            <path className="draw" pathLength={1} d="M950 120C920 100 870 90 800 102C860 110 900 126 935 136L925 166L950 156L975 166L965 136C1000 126 1040 110 1100 102C1030 90 980 100 950 120Z" />
          </g>
          <circle cx="950" cy="112" r="7" />
          <path d="M957 110l7 3-7 2" />
        </g>
        <path d="M760 160h70M800 180h50M1080 150h60" strokeWidth="1" opacity="0.4" />
      </g>
    </svg>
  );
}

/* Contact hero: a pin dropping on the map */
export function PinDrop({ className = "" }: P) {
  return (
    <svg viewBox="0 0 400 320" aria-hidden className={className}>
      <g {...S}>
        <path d="M0 80H400M0 160H400M0 240H400M80 0V320M160 0V320M240 0V320M320 0V320" strokeWidth="0.8" opacity="0.35" />
        <path d="M40 290C110 260 120 200 200 210" strokeWidth="1.4" strokeDasharray="4 8" />
        <ellipse className="pulse-ring" cx="200" cy="210" rx="44" ry="16" strokeWidth="1.2" />
        <ellipse className="pulse-ring" style={v(1600)} cx="200" cy="210" rx="44" ry="16" strokeWidth="1.2" />
        <g className="drop">
          <path d="M200 90c-28 0-46 20-46 44 0 34 46 72 46 72s46-38 46-72c0-24-18-44-46-44z" strokeWidth="2" />
          <circle cx="200" cy="134" r="14" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

/* Footer: a camel caravan crossing the dunes */
export function CamelCaravan({ className = "" }: P) {
  const camel = (x: number) =>
    `M${x + 20} 150C${x + 25} 125 ${x + 45} 120 ${x + 55} 135C${x + 62} 120 ${x + 80} 120 ${x + 88} 140L${x + 100} 130L${x + 108} 110L${x + 120} 112L${x + 112} 120L${x + 100} 150C${x + 95} 156 ${x + 30} 156 ${x + 20} 150ZM${x + 32} 154v30M${x + 44} 154v30M${x + 80} 154v30M${x + 92} 152v32`;
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        <g className="walk">
          <path d={camel(0)} />
          <path d={camel(140)} />
          <path d={camel(280)} />
          <path d="M120 120C150 130 160 128 190 128M260 120C290 130 300 128 330 128" strokeWidth="1" opacity="0.6" />
        </g>
        <path className="draw" pathLength={1} d="M0 190C200 170 400 176 600 186S1000 170 1200 182" />
        <path d="M0 210C300 198 600 206 900 200S1150 206 1200 204" opacity="0.5" />
      </g>
    </svg>
  );
}

/* Explore menu: one point of contact linking every specialist */
export function NetworkNodes({ className = "" }: P) {
  const c: [number, number] = [200, 200];
  const nodes: [number, number][] = [[80, 90], [320, 70], [360, 230], [270, 350], [90, 320], [40, 200], [200, 40]];
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={className}>
      <g {...S}>
        {nodes.map(([x, y], i) => (
          <path key={i} className="draw" style={v(i * 150)} pathLength={1} d={`M${c[0]} ${c[1]}L${x} ${y}`} strokeWidth="1.2" />
        ))}
        <path d={`M${nodes.map(([x, y]) => `${x} ${y}`).join("L")}Z`} strokeWidth="0.8" opacity="0.35" strokeDasharray="3 6" />
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" strokeWidth="1.4" />
        ))}
        <circle className="pulse-ring" cx={c[0]} cy={c[1]} r="40" strokeWidth="1" />
        <circle cx={c[0]} cy={c[1]} r="22" strokeWidth="2" />
      </g>
      <g fill="currentColor">
        {nodes.map(([x, y], i) => (
          <circle key={i} r="3.5">
            <animateMotion dur="3.6s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={`M${c[0]} ${c[1]}L${x} ${y}`} />
          </circle>
        ))}
      </g>
    </svg>
  );
}
