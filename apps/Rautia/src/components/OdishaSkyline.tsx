/**
 * OdishaSkyline — an original line-art skyline of Odisha, drawn for the
 * Rautia site. Left to right: the Jagannath temple shikhara (Puri) with
 * its flag and chakra, the Rajarani temple (Bhubaneswar), the Dhauli
 * Shanti Stupa, the Mukteswara torana arch, the Konark wheel, and the
 * Lingaraj temple (Bhubaneswar) — under the sun, birds and the waves
 * of the coast.
 *
 * Stroke-only, currentColor, so the footer can render it in gold on
 * black. Inspired by the Odisha skyline bands used on Odia sites
 * (gold line art on dark navy), redrawn from scratch here — no asset
 * was copied. v2 (2026-12-27): finer linework — two stroke weights
 * (5 for outlines, 3 for detail), truer temple silhouettes, the
 * Rajarani in place of the generic shrine, and the Konark wheel's
 * full 24 spokes.
 */

function polar(cx: number, cy: number, r: number, a: number): [number, number] {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export default function OdishaSkyline({ className }: { className?: string }) {
  // Konark wheel: centre (980, 240), outer r 80, full 24 spokes.
  const wheel = { cx: 980, cy: 240 };
  const longSpokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((a) => {
    const [x1, y1] = polar(wheel.cx, wheel.cy, 20, a);
    const [x2, y2] = polar(wheel.cx, wheel.cy, 72, a);
    return <line key={`l${a}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  const shortSpokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6 + Math.PI / 12).map((a) => {
    const [x1, y1] = polar(wheel.cx, wheel.cy, 20, a);
    const [x2, y2] = polar(wheel.cx, wheel.cy, 52, a);
    return <line key={`s${a}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });
  const medallions = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).map((a) => {
    const [x, y] = polar(wheel.cx, wheel.cy, 48, a);
    return <circle key={a} cx={x} cy={y} r="6" />;
  });
  // Sun rays: 8 rays, r 34 → 48, around (1460, 72).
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

      {/* Jagannath temple shikhara, Puri — ribbed tower, chakra, flag */}
      <g>
        <rect x="170" y="305" width="170" height="15" />
        <rect x="180" y="290" width="150" height="15" />
        <rect x="195" y="275" width="120" height="15" />
        <path d="M195 275 C195 185 215 115 255 72 C295 115 315 185 315 275 Z" />
        <g strokeWidth={3}>
          <path d="M255 72 C242 140 228 205 218 275" />
          <path d="M255 72 C255 140 255 205 255 275" />
          <path d="M255 72 C268 140 282 205 292 275" />
          <path d="M255 72 C232 150 210 210 200 275" />
          <path d="M255 72 C278 150 300 210 310 275" />
          <path d="M203 215 Q255 192 307 215" />
          <path d="M210 165 Q255 145 300 165" />
          <path d="M222 120 Q255 103 288 120" />
        </g>
        <path d="M240 305 V282 Q255 270 270 282 V305" />
        <rect x="247" y="58" width="16" height="14" />
        <circle cx="255" cy="48" r="9" />
        <g strokeWidth={2}>
          <path d="M246 48 H264 M255 39 V57 M249 42 L261 54 M261 42 L249 54" />
        </g>
        <path d="M255 39 V8" />
        <path d="M255 10 C266 2 278 14 290 7 L290 22 C278 29 266 17 255 25 Z" />
      </g>

      {/* Rajarani temple, Bhubaneswar — rounded ribbed tower */}
      <g>
        <rect x="360" y="290" width="110" height="30" />
        <rect x="372" y="272" width="86" height="18" />
        <path d="M372 272 C372 210 395 165 415 150 C435 165 458 210 458 272 Z" />
        <g strokeWidth={3}>
          <path d="M415 150 C405 200 398 235 395 272" />
          <path d="M415 150 C415 200 415 235 415 272" />
          <path d="M415 150 C425 200 432 235 435 272" />
          <path d="M378 225 Q415 208 452 225" />
        </g>
        <path d="M405 320 V296 Q415 288 425 296 V320" />
        <path d="M415 150 V140" />
        <circle cx="415" cy="136" r="4" />
      </g>

      {/* Dhauli Shanti Stupa — dome on a stepped base, umbrella spire */}
      <g>
        <rect x="500" y="295" width="160" height="25" />
        <g strokeWidth={3}>
          <path d="M530 298 V318 M560 298 V318 M600 298 V318 M630 298 V318" />
        </g>
        <rect x="520" y="278" width="120" height="17" />
        <path d="M530 278 A65 65 0 0 1 660 278" />
        <g strokeWidth={3}>
          <path d="M540 252 Q595 234 650 252" />
          <path d="M552 228 Q595 214 638 228" />
        </g>
        <rect x="588" y="200" width="14" height="13" />
        <path d="M578 200 H612 M582 190 H608 M586 181 H604" />
        <circle cx="595" cy="174" r="3" />
      </g>

      {/* Mukteswara torana, Bhubaneswar — arched gateway */}
      <g>
        <rect x="705" y="205" width="18" height="115" />
        <rect x="815" y="205" width="18" height="115" />
        <path d="M705 205 A64 64 0 0 1 833 205" />
        <path d="M711 205 A58 58 0 0 1 827 205" strokeWidth={3} strokeDasharray="0.5 10" />
        <path d="M723 205 A46 46 0 0 1 815 205" />
        <path d="M755 141 A14 14 0 0 1 783 141" />
        <path d="M762 132 Q769 124 776 132" strokeWidth={3} />
        <path d="M769 127 V118" />
        <circle cx="769" cy="114" r="3" />
        <circle cx="699" cy="212" r="6" />
        <circle cx="839" cy="212" r="6" />
        <path d="M705 245 H723 M815 245 H833" />
      </g>

      {/* Konark wheel — 24 spokes, dotted rim, hub, medallions */}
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
        {longSpokes}
        <g strokeWidth={3}>{shortSpokes}</g>
        {medallions}
        <circle cx={wheel.cx} cy={wheel.cy} r="16" />
        <circle cx={wheel.cx} cy={wheel.cy} r="5" />
      </g>

      {/* Lingaraj temple, Bhubaneswar — tiered tower, ribbed amalaka */}
      <g>
        <rect x="1120" y="290" width="210" height="30" />
        <g strokeWidth={3}>
          <path d="M1150 292 V318 M1180 292 V318 M1270 292 V318 M1300 292 V318" />
        </g>
        <path d="M1130 290 L1138 262 H1312 L1320 290 Z" />
        <path d="M1145 262 L1152 238 H1298 L1305 262 Z" />
        <path d="M1160 238 L1166 216 H1284 L1290 238 Z" />
        <path d="M1175 216 L1180 198 H1270 L1275 216 Z" />
        <ellipse cx="1225" cy="190" rx="30" ry="9" />
        <g strokeWidth={3}>
          <path d="M1210 183 V197 M1225 181 V199 M1240 183 V197" />
        </g>
        <path d="M1225 181 V172" />
        <circle cx="1225" cy="168" r="4" />
        <path d="M1210 320 V292 H1240 V320" />
      </g>

      {/* Ground + waves */}
      <path d="M40 320 H1560" />
      <path d={wave(348)} />
      <path d={wave(372)} opacity="0.45" />
    </svg>
  );
}
