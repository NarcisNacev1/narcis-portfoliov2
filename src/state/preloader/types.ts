export type PreloaderState = {
  isDone: boolean;

  /** Marks the intro preloader animation as finished. */
  finish: () => void;
};