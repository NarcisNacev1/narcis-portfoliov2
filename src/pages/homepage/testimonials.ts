import testimonialsCopy from "../../i18n/locales/en/testimonials.json";

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  /** Path to a square photo, e.g. "/photos/testimonials/jane.jpg". Falls back to the initial when missing. */
  avatar?: string;
};

/*
 * TODO: the people and quotes in testimonials.json are PLACEHOLDERS carried
 * over from the reference design — they are not real. Replace them with real
 * testimonials from colleagues, mentors or clients (with their permission)
 * and add their photos.
 */

/**
 * Keep this false until the quotes are real. While false, the testimonials
 * section and the featured quote are hidden everywhere.
 */
export const SHOW_TESTIMONIALS = false;

/** The large highlighted quote in the "Why us" section (text lives in testimonials.json). */
export const FEATURED_TESTIMONIAL: Testimonial = testimonialsCopy.featured;
