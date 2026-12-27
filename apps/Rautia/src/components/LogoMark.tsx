/**
 * LogoMark — the Rautia Samaj logo (concept A, "Rising R", chosen
 * 2026-12-27). One unbroken stroke draws the R, with the sun rising
 * over it. The R takes currentColor so it inverts with the header
 * (white over the hero, ink on white); the sun stays gold.
 */
export default function LogoMark({
  className,
  sun = '#c9a227',
}: {
  className?: string;
  sun?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M80 220 V44 H136 A42 42 0 0 1 136 128 H98 L170 220"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="202" cy="30" r="14" fill={sun} stroke="none" />
    </svg>
  );
}
