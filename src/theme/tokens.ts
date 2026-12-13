/**
 * Design tokens shared by every page section: colors, motion and page padding.
 * Import these instead of hard-coding hex values in components.
 */

/** Brand orange used for highlights, CTAs and accents. */
export const ACCENT = "#FF4925";
/** Main light text color. */
export const LIGHT = "#CACACA";
/** Secondary text color. */
export const GRAY = "#8F8F8F";
/** Muted text, e.g. section tags. Lightest grey that still meets WCAG AA contrast (4.5:1) on BG. */
export const DIM = "#7A7A7A";
/** Big decorative numbers (01., 02.): faint, but readable as large text (3:1 on BG). */
export const NUMBER_GREY = "#5E5E5E";
/** Start colour of the about statement's word-by-word reveal: dim, but readable as large text (3:1). */
export const DIM_LARGE = "#666666";
/** Page background. */
export const BG = "#0A0A0A";
/** Hairline borders and dividers. */
export const BORDER = "rgba(255,255,255,0.14)";
/** Card surface. */
export const CARD_BG = "#1A1A1A";
/** Card outline. */
export const CARD_BORDER = "#2A2A2A";
/** Dark translucent fill behind the orange pill buttons. */
export const ACCENT_FILL = "rgba(30, 8, 5, 0.85)";

/** Default easing curve for every reveal and transition. */
export const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Breakpoint key for 1920px+ screens, the size the desktop design was drawn at. Use as `{ [WIDE]: value }`. */
export const WIDE = "2xl";

/** Horizontal page padding: grows with the screen, reaching the full 260px only on large monitors. */
export const PAGE_PAD = {
  base: "24px",
  sm: "40px",
  md: "80px",
  lg: "140px",
  xl: "200px",
  "2xl": "260px"
};

/** Widest the page content ever gets; beyond this it stays centred between two hairlines. */
export const MAX_W = 1920;
