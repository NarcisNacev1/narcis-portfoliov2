import { useMemo } from "react";

import { useCopy } from "../../hooks";
import type { I18nResources } from "../../i18n/keys";

/** A post's URL slug; each one has its text under `posts.<slug>` in blog.json. */
export type BlogPostSlug = keyof I18nResources["blog"]["posts"];

/** One section of an article body. */
export type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

/** Structural post data. All visitor-facing text lives in blog.json. */
export type BlogPost = {
  slug: BlogPostSlug;
  image: string;
};

/** A post's translated text, read from blog.json. */
export type BlogPostCopy = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: BlogSection[];
};

/** A post together with its translated text. */
export type BlogPostWithCopy = BlogPost & BlogPostCopy;

// The post copy in blog.json is a draft — review and rewrite in your own voice before publishing.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-clarity-beats-creativity-in-web-design",
    image: "/projects/LonelyKnight.webp"
  },
  {
    slug: "why-motion-design-makes-your-website-feel-alive",
    image: "/projects/Aurora.webp"
  },
  {
    slug: "what-to-look-for-in-a-premium-website-template",
    image: "/projects/NextMatch.webp"
  }
];

/**
 * Finds a blog post by its URL slug.
 * @param slug - The slug from the URL.
 * @returns The matching post, if any.
 */
export const findPost = (slug: string | undefined): BlogPost | undefined =>
  BLOG_POSTS.find((post) => post.slug === slug);

/**
 * Every blog post merged with its text in the active language, in display order.
 * @returns The posts with their copy.
 */
export function useBlogPosts(): BlogPostWithCopy[] {
  const copy = useCopy("blog");
  return useMemo(
    () => BLOG_POSTS.map((post) => ({ ...post, ...copy.posts[post.slug] })),
    [copy]
  );
}
