import type { DataRouter } from "react-router-dom";

import { usePreloaderStore } from "./preloaderStore";

/**
 * Shows the preloader again every time the router moves to a different page,
 * so each navigation plays the same splash as a fresh page load.
 * @param router The application router to watch.
 */
export const watchRouteLoader = (router: DataRouter): void => {
  let lastPath = router.state.location.pathname;

  router.subscribe((state) => {
    const nextPath = state.location.pathname;
    if (nextPath === lastPath) return;

    lastPath = nextPath;
    usePreloaderStore.getState().start();
  });
};
