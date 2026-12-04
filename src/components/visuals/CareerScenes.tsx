/** Line-art scenes for the broker careers page (same conventions as DubaiScenes). */

type P = { className?: string };
const v = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const S = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* Hero: towers with "hiring" pins popping up over the city */
export function HiringSkyline({ className = "" }: P) {
  const towers: [number, number, number][] = [[40, 150, 60], [120, 230, 50], [190, 180, 70], [290, 300, 46], [356, 210, 64], [440, 260, 52], [512, 170, 70]];
  const pins: [number, number][] = [[145, 100], [313, 30], [472, 70], [225, 150]];
  return (
    <svg viewBox="0 0 600 420" aria-hidden className={className}>
      <g {...S} strokeWidth="1.5">
        {towers.map(([x, h, w], i) => (
          <path key={x} className="draw" style={v(i * 140)} pathLength={1} d={`M${x} 400V${400 - h}h${w}V400`} />
        ))}
        <path d="M0 400H600" />
        {pins.map(([x, y], i) => (
          <g key={x} className="drop" style={{ animationDelay: `${i * 1.2}s` }}>
            <circle cx={x} cy={y} r="18" strokeWidth="1.6" />
            <path d={`M${x - 6} ${y + 4}v-6a6 6 0 0 1 12 0v6M${x - 9} ${y + 4}h18`} strokeWidth="1.4" />
            <path d={`M${x} ${y + 18}v14`} strokeWidth="1" strokeDasharray="2 4" />
          </g>
        ))}
        {pins.map(([x, y], i) => (
          <circle key={`r${x}`} className="pulse-ring" style={v(i * 1200)} cx={x} cy={y} r="26" strokeWidth="1" />
        ))}
      </g>
      <g fill="currentColor">
        {[[60, 280], [140, 220], [214, 260], [306, 160], [380, 240], [460, 200], [536, 280], [160, 320], [400, 320]].map(([x, y], i) => (
          <rect key={i} className="sky-light" style={v(i * 520)} x={x} y={y} width="6" height="7" />
        ))}
      </g>
    </svg>
  );
}

/* Broker path: the BRN card, with a scan line and a verified seal */
export function BrnCard({ className = "" }: P) {
  return (
    <svg viewBox="0 0 360 260" aria-hidden className={className}>
      <g {...S}>
        <g className="float">
          <rect className="draw" pathLength={1} x="30" y="40" width="300" height="180" rx="14" strokeWidth="2" />
          <rect x="54" y="74" width="70" height="86" rx="6" strokeWidth="1.5" />
          <circle cx="89" cy="104" r="14" strokeWidth="1.4" />
          <path d="M66 150c4-18 42-18 46 0" strokeWidth="1.4" />
          {[84, 104, 124, 144].map((y, i) => (
            <path key={y} className="draw" style={v(400 + i * 150)} pathLength={1} d={`M146 ${y}h${i === 0 ? 120 : 150 - i * 20}`} strokeWidth="1.4" />
          ))}
          <path d="M54 186h120" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="282" cy="180" r="20" strokeWidth="1.6" />
          <path className="draw" style={v(1200)} pathLength={1} d="M272 180l7 7 13-15" strokeWidth="2" />
          <rect className="scan" x="36" y="214" width="288" height="3" fill="currentColor" stroke="none" opacity="0.5" />
        </g>
        <circle className="pulse-ring" cx="282" cy="180" r="30" strokeWidth="1" />
      </g>
      <text x="146" y="66" fill="currentColor" fontFamily="var(--font-outfit)" fontSize="13" letterSpacing="3">
        BROKER · BRN
      </text>
    </svg>
  );
}

/* Talent pool: brokers orbiting one tower — one contact, many opportunities */
export function TalentOrbit({ className = "" }: P) {
  const people = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
  const person = (x: number, y: number) => `M${x} ${y - 4}m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M${x - 12} ${y + 18}c2-12 22-12 24 0`;
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={className}>
      <g {...S}>
        <circle cx="200" cy="200" r="150" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="200" cy="200" r="100" strokeWidth="1" opacity="0.5" />
        <path className="draw" pathLength={1} d="M180 250V150l20-20 20 20v100M180 250h40M190 165h20M190 185h20M190 205h20M190 225h20" strokeWidth="1.8" />
        <circle className="pulse-ring" cx="200" cy="200" r="60" strokeWidth="1" />
        <g className="spin spin-wheel">
          {people.map((a, i) => (
            <path key={i} d={person(200 + 150 * Math.cos(a), 200 + 150 * Math.sin(a))} strokeWidth="1.6" />
          ))}
        </g>
      </g>
    </svg>
  );
}

/* Employers: an offer letter sliding out of its envelope */
export function OfferEnvelope({ className = "" }: P) {
  return (
    <svg viewBox="0 0 360 340" aria-hidden className={className}>
      <g {...S}>
        <g className="float">
          <rect x="90" y="40" width="180" height="180" rx="4" strokeWidth="1.6" />
          <path d="M114 74h90M114 98h132M114 122h120M114 146h80" strokeWidth="1.2" opacity="0.6" />
          <path className="draw" pathLength={1} d="M114 190c14-16 22-16 26-4s14 8 26-6 18 2 30-2" strokeWidth="1.6" />
        </g>
        <path className="draw" style={v(300)} pathLength={1} d="M50 160v150h260V160L180 250z" strokeWidth="2" />
        <path d="M50 310l100-80M310 310l-100-80" strokeWidth="1.4" opacity="0.7" />
        <circle className="pulse-ring" cx="180" cy="250" r="22" strokeWidth="1" />
        <circle cx="180" cy="250" r="14" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/* FAQ: a front door swinging open onto a lit hallway */
export function OpenDoor({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 400" aria-hidden className={className}>
      <g {...S}>
        <path className="draw" pathLength={1} d="M60 380V60h180v320" strokeWidth="2" />
        <path d="M30 380h240" strokeWidth="1.4" />
        {[0, 1, 2].map((i) => (
          <path key={i} className="sky-light" style={v(i * 900)} d={`M${120 + i * 30} 120l${-10 + i * 10} 240`} strokeWidth="1" />
        ))}
        <g className="swing" style={{ transformOrigin: "60px 220px" }}>
          <path d="M60 60l110 24v272l-110 24z" strokeWidth="1.8" />
          <circle cx="150" cy="226" r="5" strokeWidth="1.6" />
        </g>
      </g>
    </svg>
  );
}
