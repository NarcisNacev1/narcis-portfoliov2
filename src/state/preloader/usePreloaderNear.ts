import { useEffect, useState } from "react";

import { PRELOADER_TOTAL_MS } from "./constants";
import { usePreloaderStore } from "./preloaderStore";

/**
 * True once the preloader has fully finished, or once it has reached the
 * given fraction of its total runtime — whichever happens first. Lets other
 * animations start before the splash has completely lifted away. Restarts
 * whenever the preloader is shown again (e.g. on page navigation).
 * @param fraction Fraction (0–1) of the preloader's total runtime to wait for.
 * @returns Whether the threshold has been reached.
 */
export const usePreloaderNear = (fraction: number): boolean => {
  const isDone = usePreloaderStore((state) => state.isDone);
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    if (isDone) return;

    const timer = setTimeout(() => setElapsed(true), PRELOADER_TOTAL_MS * fraction);
    return (): void => {
      clearTimeout(timer);
      setElapsed(false);
    };
  }, [isDone, fraction]);

  return isDone || elapsed;
};
