/**
 * OdishaSkyline — the footer vector art from the user's own
 * Ordissa-Sepaktraw repo (Geltrax69/Ordissa-Sepaktraw,
 * src/components/OdishaArt.tsx), his Sepak Takraw site's footer.
 * Copied 2026-12-27 on his word ("pull these repo and copy its
 * fotter vector art. of temples. and use it") to replace the
 * hand-drawn skyline this file used to hold.
 *
 * Left to right: the Jagannath temple (Puri) with its waving flag
 * and chakra, the porch hall, the Dhauli Shanti Stupa, the
 * Mukteswar torana arch (Bhubaneswar), the Konark wheel, and the
 * Sun Temple (Konark) — under the sun, birds and the waves.
 *
 * Two changes from the source: the takraw ball that rallies across
 * the monuments was left out — it belongs to the sport site, not
 * this one — and the Tailwind classes are gone (this site has no
 * Tailwind; the footer wrapper sizes the svg). Colour comes from
 * `currentColor` (gold in the footer); motion lives in index.css
 * (.odisha-*) and stops under prefers-reduced-motion.
 */

const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)] as const;
};

/** Konark sun-temple wheel around 0,0 (r = 100): 8 broad spokes with medallions, 8 thin ones, beaded rim. */
function WheelShape() {
  return (
    <>
      <circle r="98" />
      <circle r="88" />
      <circle r="76" />
      <circle r="22" />
      <circle r="13" />
      <circle r="4" fill="currentColor" />
      {Array.from({ length: 32 }, (_, i) => {
        const [x, y] = polar(82, i * 11.25);
        return <circle key={i} cx={x} cy={y} r="2.2" fill="currentColor" stroke="none" />;
      })}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M22-3 L42-7 M22 3 L42 7 M56-7 L76-3 M56 7 L76 3" />
          <circle cx="49" r="9" />
          <circle cx="49" r="3" fill="currentColor" stroke="none" />
          <path d="M22 0 H76" transform="rotate(22.5)" />
        </g>
      ))}
    </>
  );
}

export default function OdishaSkyline({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 -30 1200 290"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Jagannath temple, Puri */}
      <g>
        <path d="M150 28 V-22" />
        <path
          className="odisha-flag"
          d="M150-22 C136-30 124-12 108-20 C96-25 88-14 76-16 C92-6 104-4 116-6 C130-8 138-2 150-6"
        />
        <circle cx="150" cy="22" r="9" />
        <path d="M150 13 V31 M141 22 H159 M144 16 L156 28 M156 16 L144 28" strokeWidth="1.4" />
        <path d="M142 42 C142 34 158 34 158 42" />
        <path d="M128 50 C128 40 172 40 172 50 C172 60 128 60 128 50 Z M138 43 V57 M150 42 V58 M162 43 V57" />
        <path d="M104 220 V150 C104 108 122 74 134 60 H166 C178 74 196 108 196 150 V220" />
        <path d="M120 150 C120 110 134 80 141 60 M137 150 C137 112 143 82 147 60 M163 150 C163 112 157 82 153 60 M180 150 C180 110 166 80 159 60" />
        <path d="M100 150 H200 M100 158 H200 M100 196 H200 M96 220 H204 M122 158 V196 M178 158 V196" />
        <path d="M138 196 V176 C138 166 162 166 162 176 V196" />
        {/* porch hall */}
        <path d="M212 220 V176 H288 V220 M206 176 H294 L286 164 H214 Z M218 164 L224 152 H276 L282 164 M230 152 L236 140 H264 L270 152 M242 140 C242 130 258 130 258 140 M250 132 V122" />
        <path d="M238 220 V196 C238 186 262 186 262 196 V220" />
      </g>

      {/* Shanti Stupa, Dhauli */}
      <g>
        <path d="M336 190 A66 66 0 0 1 468 190" />
        <path d="M350 172 C372 160 432 160 454 172" />
        <path d="M322 190 H482 V202 H322 Z M314 202 H490 V220 H314 Z" />
        <path d="M334 202 V220 M354 202 V220 M374 202 V220 M430 202 V220 M450 202 V220 M470 202 V220" />
        <path d="M390 220 V206 C390 196 414 196 414 206 V220" />
        <path d="M390 124 V112 H414 V124 M402 112 V66 M384 104 C390 96 414 96 420 104 Z M388 92 C394 84 410 84 416 92 Z M392 80 C396 73 408 73 412 80 Z" />
      </g>

      {/* Mukteswar torana, Bhubaneswar */}
      <g>
        <path d="M532 220 V132 M556 220 V132 M604 220 V132 M628 220 V132" />
        <path d="M526 220 H562 M598 220 H634 M528 206 H560 M600 206 H632 M526 132 H562 M598 132 H634 M530 142 H558 M602 142 H630 M530 160 H558 M602 160 H630" />
        <path d="M540 142 V160 M548 142 V160 M612 142 V160 M620 142 V160" strokeWidth="1.4" />
        <path d="M524 132 C524 60 636 60 636 132 M556 132 C556 98 604 98 604 132 M540 132 C540 80 620 80 620 132" />
        <path d="M524 118 C512 118 512 102 524 104 M636 118 C648 118 648 102 636 104" />
        <path d="M566 76 C566 64 594 64 594 76 M580 66 V54 M574 54 H586" />
        <circle cx="580" cy="90" r="5" />
      </g>

      {/* Konark wheel */}
      <g transform="translate(760 148) scale(.72)" strokeWidth="2.6">
        <g className="odisha-spin">
          <WheelShape />
        </g>
      </g>

      {/* Sun Temple, Konark */}
      <g>
        <path d="M870 220 V168 H1050 V220 M860 168 H1060 M856 220 H1064" />
        <path d="M866 168 L878 154 H1042 L1054 168 M878 154 L888 142 H1032 L1042 154" />
        <path d="M896 142 V132 H1024 V142 M890 132 L902 118 H1018 L1030 132 M902 118 L912 106 H1008 L1018 118" />
        <path d="M920 106 V98 H1000 V106 M914 98 L926 86 H994 L1006 98 M926 86 L938 74 H982 L994 86" />
        <path d="M936 66 C936 56 984 56 984 66 C984 76 936 76 936 66 Z M960 58 V44 M954 50 H966" />
        <path d="M942 220 V184 H978 V220 M948 220 V190 H972 V220" />
        <path d="M884 176 V212 M900 176 V212 M916 176 V212 M1004 176 V212 M1020 176 V212 M1036 176 V212" />
      </g>

      {/* Sun over the Bay of Bengal */}
      <g transform="translate(1126 52)">
        <circle r="20" />
        <g className="odisha-spin">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={i % 2 ? 'M28 0 H36' : 'M28 0 H44'}
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
      </g>
      <path
        d="M1064 6 q7-8 14 0 q7-8 14 0 M686 22 q6-7 12 0 q6-7 12 0 M280 44 q6-7 12 0 q6-7 12 0"
        strokeWidth="1.8"
      />

      {/* Shore: two wave rows, each drawn one period (40) wider than the view so the drift loops */}
      <path d="M0 222 H1200" strokeWidth="1.4" />
      <path className="odisha-wave" d={`M-40 238 ${'q10-10 20 0 t20 0 '.repeat(33)}`} />
      <path
        className="odisha-wave odisha-wave-back"
        opacity=".55"
        d={`M-40 252 ${'q10-8 20 0 t20 0 '.repeat(33)}`}
      />
    </svg>
  );
}
