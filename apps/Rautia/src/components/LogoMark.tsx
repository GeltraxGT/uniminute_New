/**
 * LogoMark — the Rautia Samaj logo (concept A, "Rising R", chosen
 * 2026-12-27). One unbroken stroke draws the R, with the sun rising
 * over it. The R takes currentColor so it inverts with the header
 * (white over the hero, ink on white); the sun stays gold.
 *
 * The viewBox is cropped tight to the artwork (stroke-inclusive ink
 * bbox x 67–216, y 16–230, plus 1 unit of padding). The old 0 0 256 256
 * box had lopsided dead space — 67 units on the left, 40 on the
 * right — so the mark sat off-centre in its own box and never looked
 * aligned with the name next to it. With the tight box, flex
 * centering aligns the artwork itself.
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
      viewBox="66 15 151 216"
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
