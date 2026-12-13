import type about from "./locales/en/about.json";
import type blog from "./locales/en/blog.json";
import type common from "./locales/en/common.json";
import type contact from "./locales/en/contact.json";
import type errors from "./locales/en/error.json";
import type faq from "./locales/en/faq.json";
import type home from "./locales/en/home.json";
import type legal from "./locales/en/legal.json";
import type pricing from "./locales/en/pricing.json";
import type testimonials from "./locales/en/testimonials.json";
import type waitlist from "./locales/en/waitlist.json";
import type works from "./locales/en/works.json";

/**
 * Flatten nested JSON keys into "a.b.c" strings.
 * Arrays stop the recursion: the array's own path is the key, and its items
 * are read as a whole with useCopy() rather than one string at a time.
 */
type FlatKeys<T, Prev extends string = ""> = T extends string | number | boolean | null
  ? Prev
  : T extends readonly unknown[]
    ? Prev
    : T extends object
      ? {
          [K in keyof T & string]: FlatKeys<T[K], Prev extends "" ? K : `${Prev}.${K}`>;
        }[keyof T & string]
      : never;

type CommonFlat = FlatKeys<typeof common>;
type ErrorsFlat = FlatKeys<typeof errors>;
type HomeFlat = FlatKeys<typeof home>;
type FaqFlat = FlatKeys<typeof faq>;
type PricingFlat = FlatKeys<typeof pricing>;
type TestimonialsFlat = FlatKeys<typeof testimonials>;
type WorksFlat = FlatKeys<typeof works>;
type BlogFlat = FlatKeys<typeof blog>;
type ContactFlat = FlatKeys<typeof contact>;
type AboutFlat = FlatKeys<typeof about>;
type LegalFlat = FlatKeys<typeof legal>;
type WaitlistFlat = FlatKeys<typeof waitlist>;

export type CommonKey = `common:${CommonFlat}`;
export type ErrorKey = `error:${ErrorsFlat}`;
export type HomeKey = `home:${HomeFlat}`;
export type FaqKey = `faq:${FaqFlat}`;
export type PricingKey = `pricing:${PricingFlat}`;
export type TestimonialsKey = `testimonials:${TestimonialsFlat}`;
export type WorksKey = `works:${WorksFlat}`;
export type BlogKey = `blog:${BlogFlat}`;
export type ContactKey = `contact:${ContactFlat}`;
export type AboutKey = `about:${AboutFlat}`;
export type LegalKey = `legal:${LegalFlat}`;
export type WaitlistKey = `waitlist:${WaitlistFlat}`;

export type AnyI18nKey =
  | CommonKey
  | ErrorKey
  | HomeKey
  | FaqKey
  | PricingKey
  | TestimonialsKey
  | WorksKey
  | BlogKey
  | ContactKey
  | AboutKey
  | LegalKey
  | WaitlistKey;

/** The English bundles, used to type whole-namespace reads in useCopy(). */
export type I18nResources = {
  common: typeof common;
  error: typeof errors;
  home: typeof home;
  faq: typeof faq;
  pricing: typeof pricing;
  testimonials: typeof testimonials;
  works: typeof works;
  blog: typeof blog;
  contact: typeof contact;
  about: typeof about;
  legal: typeof legal;
  waitlist: typeof waitlist;
};

export type I18nNamespace = keyof I18nResources;
