/** How long the intro preloader mark sits still before it starts sliding away. */
export const PRELOADER_HOLD_MS = 1600;

/** How long the preloader's slide-up-and-away transition takes. */
export const PRELOADER_SLIDE_MS = 900;

/** Total time from mount until the preloader has fully finished. */
export const PRELOADER_TOTAL_MS = PRELOADER_HOLD_MS + PRELOADER_SLIDE_MS;
