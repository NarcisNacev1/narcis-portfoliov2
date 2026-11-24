import type { RouteObject } from "react-router-dom";

import { AboutPage } from "../../pages/aboutPage";
import { BlogPage } from "../../pages/blogPage";
import { ContactPage } from "../../pages/contactPage";
import { Homepage } from "../../pages/homepage";
import { WorksPage } from "../../pages/worksPage";

import { paths } from "./utils";

/** Public routes that can be accessed without authentication. */
export const publicRoutes: RouteObject[] = [
  {
    path: paths.public.root,
    element: <Homepage />
  },
  {
    path: paths.public.contact,
    element: <ContactPage />
  },
  {
    path: paths.public.works,
    element: <WorksPage />
  },
  {
    path: paths.public.about,
    element: <AboutPage />
  },
  {
    path: paths.public.blog,
    element: <BlogPage />
  }
];
