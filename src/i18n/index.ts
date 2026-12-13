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

const savedLang = storage.get<string>(storageKeys.appLang) || data.defaultAppLang;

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
    }
  },
  lng: savedLang,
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
