import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { data } from "../config";
import { storage, storageKeys } from "../utils/storage";

import about_en from "./locales/en/about.json";
import blog_en from "./locales/en/blog.json";
import common_en from "./locales/en/common.json";
import contact_en from "./locales/en/contact.json";
import error_en from "./locales/en/error.json";
import faq_en from "./locales/en/faq.json";
import home_en from "./locales/en/home.json";
import legal_en from "./locales/en/legal.json";
import pricing_en from "./locales/en/pricing.json";
import testimonials_en from "./locales/en/testimonials.json";
import waitlist_en from "./locales/en/waitlist.json";
import works_en from "./locales/en/works.json";
import about_mk from "./locales/mk/about.json";
import blog_mk from "./locales/mk/blog.json";
import common_mk from "./locales/mk/common.json";
import contact_mk from "./locales/mk/contact.json";
import error_mk from "./locales/mk/error.json";
import faq_mk from "./locales/mk/faq.json";
import home_mk from "./locales/mk/home.json";
import legal_mk from "./locales/mk/legal.json";
import pricing_mk from "./locales/mk/pricing.json";
import testimonials_mk from "./locales/mk/testimonials.json";
import waitlist_mk from "./locales/mk/waitlist.json";
import works_mk from "./locales/mk/works.json";

export const SUPPORTED_LANGS = ["en", "mk"] as const;

/**
 * Picks the starting language: the visitor's saved choice, else Macedonian for
 * Macedonian browsers, else the default.
 * @returns A supported language code.
 */
const getInitialLang = (): string => {
  const saved = storage.get<string>(storageKeys.appLang);
  if (saved && (SUPPORTED_LANGS as readonly string[]).includes(saved)) {
    return saved;
  }
  return navigator.language.toLowerCase().startsWith("mk") ? "mk" : data.defaultAppLang;
};

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: common_en,
      error: error_en,
      home: home_en,
      faq: faq_en,
      pricing: pricing_en,
      testimonials: testimonials_en,
      works: works_en,
      blog: blog_en,
      contact: contact_en,
      about: about_en,
      legal: legal_en,
      waitlist: waitlist_en
    },
    mk: {
      common: common_mk,
      error: error_mk,
      home: home_mk,
      faq: faq_mk,
      pricing: pricing_mk,
      testimonials: testimonials_mk,
      works: works_mk,
      blog: blog_mk,
      contact: contact_mk,
      about: about_mk,
      legal: legal_mk,
      waitlist: waitlist_mk
    }
  },
  lng: getInitialLang(),
  fallbackLng: data.defaultAppLang,
  ns: [
    "common",
    "error",
    "home",
    "faq",
    "pricing",
    "testimonials",
    "works",
    "blog",
    "contact",
    "about",
    "legal",
    "waitlist"
  ],
  defaultNS: "common"
});

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});
document.documentElement.lang = i18n.language;
