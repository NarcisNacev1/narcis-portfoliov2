import type { I18nNamespace, I18nResources } from "../i18n/keys";

import { useI18n } from "./useI18n";

/**
 * Reads a whole translation namespace as a typed object, in the active language.
 * Use it for lists and structured content (FAQ items, projects, blog posts);
 * use t("ns:key") for single strings.
 * @param ns - The namespace to read, e.g. "works".
 * @returns The namespace's content, typed from the English JSON file.
 */
export function useCopy<N extends I18nNamespace>(ns: N): I18nResources[N] {
  const { i18n } = useI18n();
  const bundle: unknown =
    i18n.getResourceBundle(i18n.language, ns) ?? i18n.getResourceBundle("en", ns);
  return bundle as I18nResources[N];
}
