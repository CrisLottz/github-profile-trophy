// The look of an old CRT screen, for cards asked for with `crt=true`: dark
// scanlines, darker edges (a vignette) and a soft phosphor glow on each
// trophy. It is static: nothing blinks or moves.
//
// The scanlines and the vignette are drawn over each trophy's own panel, not
// over the whole image, so the page between and around the panels is left
// alone in both light and dark themes.

export const CRT_DEFS = `
  <defs>
    <pattern id="crt-scanlines" width="8" height="3" patternUnits="userSpaceOnUse">
      <rect y="2" width="8" height="1" fill="#000" fill-opacity="0.3" />
    </pattern>
    <radialGradient id="crt-vignette" cx="50%" cy="50%" r="75%">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#000" stop-opacity="0.45" />
    </radialGradient>
    <filter id="crt-glow" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur stdDeviation="1.2" result="blur" />
      <feComponentTransfer in="blur" result="halo">
        <feFuncA type="linear" slope="0.7" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="halo" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
`;

// Opens the group whose content gets the phosphor glow.
export const CRT_GLOW_START = `<g filter="url(#crt-glow)">`;

// Closes the glowing group.
export const CRT_GLOW_END = `</g>`;

// The scanlines and the vignette over a shape, given as the attributes of the
// panel's rect (x, y, rx, width, height).
export function crtOverlay(shape: string): string {
  return `
    <rect ${shape} fill="url(#crt-scanlines)" />
    <rect ${shape} fill="url(#crt-vignette)" />
  `;
}
