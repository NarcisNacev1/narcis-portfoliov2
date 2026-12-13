import { Box, Flex } from "@chakra-ui/react";
import type { JSX } from "react";

import { useI18n, useLanguage } from "../../hooks";
import { CARD_BG, DIM, LIGHT } from "../../theme/tokens";

const LANGS = ["en", "mk"] as const;

type LanguageToggleProps = {
  /** Height of the pill in px. */
  size?: number;
};

/**
 * EN / MK pill switch. The active language is highlighted; tapping anywhere on it
 * switches to the other one, and the choice is remembered.
 * @param root0 - Component props.
 * @param root0.size - Height of the pill in px.
 * @returns The language toggle.
 */
export const LanguageToggle = ({ size = 40 }: LanguageToggleProps): JSX.Element => {
  const { t } = useI18n();
  const { currentLang, setLanguage } = useLanguage();
  const active = currentLang.startsWith("mk") ? "mk" : "en";
  const next = active === "en" ? "mk" : "en";

  return (
    <Flex
      as="button"
      type="button"
      aria-label={t("common:language.switchTo")}
      title={t("common:language.switchTo")}
      onClick={(): void => setLanguage(next)}
      align="center"
      h={`${size}px`}
      p="4px"
      gap="2px"
      borderRadius="full"
      bg={CARD_BG}
      cursor="pointer"
      transition="background 0.25s ease"
      _hover={{ bg: "#262626" }}
    >
      {LANGS.map((lang) => (
        <Box
          key={lang}
          as="span"
          display="flex"
          alignItems="center"
          h="100%"
          px="10px"
          borderRadius="full"
          bg={lang === active ? LIGHT : "transparent"}
          color={lang === active ? "#0A0A0A" : DIM}
          fontSize="11px"
          fontWeight={700}
          letterSpacing="0.1em"
          textTransform="uppercase"
          transition="background 0.25s ease, color 0.25s ease"
        >
          {lang}
        </Box>
      ))}
    </Flex>
  );
};
