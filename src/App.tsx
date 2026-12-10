import type { JSX } from "react";
import { RouterProvider } from "react-router-dom";

import { Preloader } from "./components/ui/Preloader";
import { router } from "./router";
import { usePreloaderStore } from "./state/preloader/preloaderStore";
import { watchRouteLoader } from "./state/preloader/watchRouteLoader";

watchRouteLoader(router);

/**
 * Root application component.
 * @returns The router with all the pages
 */
export const App = (): JSX.Element => {
  const isPreloaderDone = usePreloaderStore((state) => state.isDone);

  return (
    <>
      {!isPreloaderDone && <Preloader />}
      <RouterProvider router={router} />
    </>
  );
};
