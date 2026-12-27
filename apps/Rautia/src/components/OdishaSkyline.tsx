/**
 * OdishaSkyline — an original line-art skyline of Odisha, drawn for the
 * Rautia site. Left to right: the Jagannath temple shikhara (Puri) with
 * its flag, a small tiered shrine, the Dhauli Shanti Stupa, the
 * Mukteswara torana arch, the Konark wheel, and a tiered Lingaraj-style
 * temple — under the sun, birds and the waves of the coast.
 *
 * Stroke-only, currentColor, so the footer can render it in gold on
 * black. Inspired by the Odisha skyline bands used on Odia sites
 * (gold line art on dark navy), redrawn from scratch here — no asset
 * was copied.
 */

function polar(cx: number, cy: number, r: number, a: number): [number, number] {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export default function OdishaSkyline({ className }: { className?: string }) {
  // Konark wheel: centre (980, 240), outer r 80.
  const wheel = { cx: 980, cy: 240 };
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((a) => {
    const [x1, y1] = polar(wheel.cx, wheel.cy, 20, a);
    const [x2, y2] = polar(wheel.cx, wheel.cy, 72, a);
    return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  const spokeDots = [0, 60, 120, 180, 240, 300].map((d) => {
    const a = (d * Math.PI) / 180;
    const [x, y] = polar(wheel.cx, wheel.cy, 48, a);
    return <circle key={d} cx={x} cy={y} r="7" />;
  });
  // Sun rays: 8 rays, r 34 → 46, around (1460, 72).
  const sunRays = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).map((a) => {
    const [x1, y1] = polar(1460, 72, 34, a);
    const [x2, y2] = polar(1460, 72, 48, a);
    return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  // Waves: one hump is 40px wide; 40 humps span the 1600 viewBox.
  const wave = (y: number) => `M0 ${y} q20 -14 40 0 ${'t40 0 '.repeat(39)}`;

  return (
    <svg
      className={className}
      viewBox="0 0 1600 400"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Sky: sun, ringed planet, birds */}
      <g className="oui-sky-sun">
        <circle cx="1460" cy="72" r="26" />
        {sunRays}
      </g>
      <circle cx="940" cy="70" r="16" />
      <ellipse cx="940" cy="70" rx="27" ry="9" transform="rotate(-18 940 70)" />
      <path d="M410 92 q7 -9 14 0 q7 -9 14 0" />
      <path d="M690 66 q7 -9 14 0 q7 -9 14 0" />
      <path d="M1170 104 q7 -9 14 0 q7 -9 14 0" />

      {/* Jagannath temple shikhara, Puri — ribbed tower, flag on top */}
      <g>
        <rect x="180" y="290" width="150" height="30" />
        <rect x="195" y="265" width="120" height="25" />
        <path d="M195 265 C195 180 215 110 255 70 C295 110 315 180 315 265 Z" />
        <path d="M255 70 C240 140 225 200 215 265" />
        <path d="M255 70 C255 140 255 200 255 265" />
        <path d="M255 70 C270 140 285 200 295 265" />
        <path d="M205 200 Q255 175 305 200" />
        <path d="M212 155 Q255 135 298 155" />
        <rect x="245" y="55" width="20" height="15" />
        <circle cx="255" cy="46" r="9" />
        <path d="M246 46 H264 M255 37 V55" />
        <path d="M255 37 V6" />
        <path d="M255 8 C268 0 282 14 296 6 L296 24 C282 32 268 18 255 26 Z" />
      </g>

      {/* Small tiered shrine */}
      <g>
        <rect x="360" y="290" width="100" height="30" />
        <rect x="375" y="255" width="70" height="35" />
        <path d="M370 255 L380 232 H440 L450 255 Z" />
        <path d="M382 232 L390 212 H430 L438 232 Z" />
        <path d="M392 212 L398 196 H422 L428 212 Z" />
        <path d="M410 196 V186" />
        <circle cx="410" cy="182" r="4" />
        <path d="M398 320 V292 H422 V320" />
      </g>

      {/* Dhauli Shanti Stupa — dome on a stepped base, umbrella spire */}
      <g>
        <rect x="500" y="295" width="160" height="25" />
        <rect x="520" y="278" width="120" height="17" />
        <path d="M530 278 A65 65 0 0 1 660 278" />
        <path d="M542 252 Q595 234 648 252" />
        <rect x="588" y="200" width="14" height="13" />
        <path d="M578 200 H612 M582 190 H608 M586 181 H604" />
        <circle cx="595" cy="174" r="3" />
      </g>

      {/* Mukteswara torana — arched gateway */}
      <g>
        <rect x="705" y="205" width="18" height="115" />
        <rect x="815" y="205" width="18" height="115" />
        <path d="M705 205 A64 64 0 0 1 833 205" />
        <path d="M723 205 A46 46 0 0 1 815 205" />
        <path d="M755 141 A14 14 0 0 1 783 141" />
        <path d="M769 127 V118" />
        <circle cx="769" cy="114" r="3" />
        <circle cx="699" cy="212" r="6" />
        <circle cx="839" cy="212" r="6" />
        <path d="M705 245 H723 M815 245 H833" />
      </g>

      {/* Konark wheel — 12 spokes, dotted rim, hub */}
      <g>
        <circle cx={wheel.cx} cy={wheel.cy} r="80" />
        <circle cx={wheel.cx} cy={wheel.cy} r="58" />
        <circle
          cx={wheel.cx}
          cy={wheel.cy}
          r="69"
          strokeWidth="4"
          strokeDasharray="0.5 13.5"
        />
        {spokes}
        {spokeDots}
        <circle cx={wheel.cx} cy={wheel.cy} r="16" />
        <circle cx={wheel.cx} cy={wheel.cy} r="5" />
      </g>

      {/* Tiered Lingaraj-style temple */}
      <g>
        <rect x="1120" y="290" width="210" height="30" />
        <rect x="1130" y="262" width="190" height="28" />
        <rect x="1145" y="238" width="160" height="24" />
        <rect x="1160" y="216" width="130" height="22" />
        <rect x="1175" y="198" width="100" height="18" />
        <ellipse cx="1225" cy="190" rx="30" ry="9" />
        <path d="M1225 181 V172" />
        <circle cx="1225" cy="168" r="3" />
        <path d="M1210 320 V292 H1240 V320" />
        <path d="M1150 292 V318 M1180 292 V318 M1270 292 V318 M1300 292 V318" />
      </g>

      {/* Ground + waves */}
      <path d="M40 320 H1560" />
      <path d={wave(348)} />
      <path d={wave(372)} opacity="0.45" />
    </svg>
  );
}
