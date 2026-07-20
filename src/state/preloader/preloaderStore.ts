import { create } from "zustand";

import type { PreloaderState } from "./types.ts";

/** Global preloader store. Tracks whether the intro splash animation has finished. */
export const usePreloaderStore = create<PreloaderState>((set) => ({
  isDone: false,

  /** Marks the intro preloader animation as finished. */
  finish(): void {
    set({ isDone: true });
  }
}));