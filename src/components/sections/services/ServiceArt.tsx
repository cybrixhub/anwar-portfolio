import type { ServiceKey } from "@/data/services";

/**
 * Architectural line drawings, one per service chapter. Drawn as SVG so they are crisp,
 * tiny and honest (no stock photos pretending to be client work).
 */
export function ServiceArt({ id, className = "" }: { id: ServiceKey; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg viewBox="0 0 400 300" aria-hidden className={className}>
      {id === "setup" && (
        <g {...s}>
          {/* Licence document with seal, skyline behind */}
          <path d="M20 260h360M60 260V150h30v110M100 260V90h40v170M150 260V120h26v140M300 260V70l20-20 20 20v190M350 260V140h24v120" opacity="0.45" />
          <rect x="170" y="60" width="130" height="170" />
          <path d="M190 95h90M190 115h90M190 135h60M190 155h75" />
          <circle cx="262" cy="196" r="20" />
          <circle cx="262" cy="196" r="13" />
          <path d="M252 214l-6 22 16-8 16 8-6-22" />
        </g>
      )}
      {id === "office" && (
        <g {...s}>
          {/* Isometric floor plan */}
          <path d="M200 40 360 130 200 220 40 130Z" />
          <path d="M200 40v20M360 130v20l-160 90-160-90v-20M200 220v20" opacity="0.5" />
          <path d="M120 85l160 90M280 85 120 175" opacity="0.35" />
          <path d="M150 112l30 17-30 17-30-17ZM250 112l30 17-30 17-30-17Z" />
          <path d="M200 160l24 14-24 14-24-14Z" />
          <circle cx="310" cy="128" r="6" />
          <path d="M310 122v-14M90 128h-24" />
        </g>
      )}
      {id === "technology" && (
        <g {...s}>
          {/* Browser window connected to system nodes */}
          <rect x="40" y="50" width="200" height="140" />
          <path d="M40 72h200" />
          <circle cx="54" cy="61" r="3" />
          <circle cx="66" cy="61" r="3" />
          <path d="M60 96h90M60 112h140M60 128h120M60 160h60" opacity="0.6" />
          <path d="M240 120h50M290 120V60h50M290 120v60h50M290 120h70" />
          <rect x="340" y="46" width="28" height="28" />
          <rect x="340" y="166" width="28" height="28" />
          <circle cx="368" cy="120" r="14" />
          <path d="M120 190v40M80 250h80M100 230h40" opacity="0.5" />
        </g>
      )}
      {id === "marketing" && (
        <g {...s}>
          {/* Funnel feeding a growth curve */}
          <path d="M40 60h140l-50 70v60l-40 20v-80Z" />
          <path d="M55 82h110M75 104h70" opacity="0.5" />
          <path d="M210 250h170M210 250V60" opacity="0.5" />
          <path d="M210 230c40-6 60-30 90-70s50-70 80-90" />
          <circle cx="250" cy="216" r="4" />
          <circle cx="300" cy="160" r="4" />
          <circle cx="345" cy="104" r="4" />
          <path d="M100 210c30 40 70 40 110 20" strokeDasharray="4 6" />
        </g>
      )}
      {id === "people" && (
        <g {...s}>
          {/* Team table seen from above, with a pipeline */}
          <rect x="110" y="100" width="180" height="90" rx="45" />
          {[140, 200, 260].map((x) => (
            <g key={x}>
              <circle cx={x} cy="78" r="12" />
              <circle cx={x} cy="212" r="12" />
            </g>
          ))}
          <circle cx="88" cy="145" r="12" />
          <circle cx="312" cy="145" r="12" />
          <path d="M40 262h80l20-12h60l20 12h80l20-12h40" opacity="0.5" />
          <path d="M200 120v50M175 145h50" opacity="0.4" />
        </g>
      )}
    </svg>
  );
}
