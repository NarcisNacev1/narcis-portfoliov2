import { create } from "zustand";

import type { PreloaderState } from "./types.ts";

/** Global preloader store. Tracks whether the splash animation has finished. */
export const usePreloaderStore = create<PreloaderState>((set) => ({
  isDone: false,

  /** Shows the preloader again, e.g. when navigating to a new page. */
  start(): void {
    set({ isDone: false });
  },

  /** Marks the intro preloader animation as finished. */
  finish(): void {
    set({ isDone: true });
  }
}));
