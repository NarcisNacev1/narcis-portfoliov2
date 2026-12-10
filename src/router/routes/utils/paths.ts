/** Application route paths used throughout the whole frontend. */
export const paths = {
  notFound: "/404",
  public: {
    root: "/",
    contact: "/contact",
    works: "/works",
    workDetail: "/works/:slug",
    about: "/about",
    blog: "/blog",
    blogPost: "/blog/:slug",
    waitlist: "/waitlist",
    privacy: "/legal/privacy-policy",
    terms: "/legal/terms-of-service"
  },
  app: {}
};

/**
 * Builds the URL of a single project page.
 * @param slug - The project's slug.
 * @returns The project page path.
 */
export const workPath = (slug: string): string => `/works/${slug}`;

/**
 * Builds the URL of a single blog post.
 * @param slug - The post's slug.
 * @returns The blog post path.
 */
export const blogPostPath = (slug: string): string => `/blog/${slug}`;
