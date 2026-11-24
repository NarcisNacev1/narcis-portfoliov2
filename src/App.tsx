import type { JSX } from "react";
import { RouterProvider } from "react-router-dom";

import { Preloader } from "./components/ui/Preloader";
import { useServiceWorker } from "./hooks";
import { router } from "./router";
import { usePreloaderStore } from "./state/preloader/preloaderStore";
import { watchRouteLoader } from "./state/preloader/watchRouteLoader";

// Replay the preloader on every page change, not just the first load.
watchRouteLoader(router);

/**
 * Root application component.
 * @returns The router with all the pages
 */
export const App = (): JSX.Element => {
  useServiceWorker();
  const isPreloaderDone = usePreloaderStore((state) => state.isDone);

  return (
    <>
      {!isPreloaderDone && <Preloader />}
      <RouterProvider router={router} />
    </>
  );
};
