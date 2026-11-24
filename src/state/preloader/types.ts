export type PreloaderState = {
  isDone: boolean;

  /** Shows the preloader again, e.g. when navigating to a new page. */
  start: () => void;

  /** Marks the intro preloader animation as finished. */
  finish: () => void;
};
