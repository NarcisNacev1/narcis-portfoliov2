import type { ComponentType, JSX } from "react";
import type { RouteObject } from "react-router-dom";

import { Homepage } from "../../pages/homepage";

import { paths } from "./utils";

/*
 * The homepage ships with the first load, since most visitors land there.
 * Every other page is fetched only when someone opens it, so the first
 * download stays small.
 */

/**
 * Turns a page loader into a route `lazy` function: the page's code is
 * downloaded the first time the route is opened.
 * @param load - Imports the page module and returns its component.
 * @returns The route's lazy loader.
 */
const lazyPage =
  (load: () => Promise<ComponentType>): (() => Promise<{ element: JSX.Element }>) =>
  async () => {
    const Page = await load();
    return { element: <Page /> };
  };

/** Public routes that can be accessed without authentication. */
export const publicRoutes: RouteObject[] = [
  {
    path: paths.public.root,
    element: <Homepage />
  },
  {
    path: paths.public.contact,
    lazy: lazyPage(async () => (await import("../../pages/contactPage")).ContactPage)
  },
  {
    path: paths.public.works,
    lazy: lazyPage(async () => (await import("../../pages/worksPage")).WorksPage)
  },
  {
    path: paths.public.workDetail,
    lazy: lazyPage(
      async () => (await import("../../pages/workDetailPage")).WorkDetailPage
    )
  },
  {
    path: paths.public.about,
    lazy: lazyPage(async () => (await import("../../pages/aboutPage")).AboutPage)
  },
  {
    path: paths.public.blog,
    lazy: lazyPage(async () => (await import("../../pages/blogPage")).BlogPage)
  },
  {
    path: paths.public.blogPost,
    lazy: lazyPage(async () => (await import("../../pages/blogPostPage")).BlogPostPage)
  },
  {
    path: paths.public.waitlist,
    lazy: lazyPage(async () => (await import("../../pages/waitlistPage")).WaitlistPage)
  },
  {
    path: paths.public.privacy,
    lazy: lazyPage(async () => (await import("../../pages/legalPage")).PrivacyPolicyPage)
  },
  {
    path: paths.public.terms,
    lazy: lazyPage(async () => (await import("../../pages/legalPage")).TermsOfServicePage)
  }
];
