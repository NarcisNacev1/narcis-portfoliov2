import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { DisplayHeading, Reveal, SectionTag, WordReveal } from "../../components/common";
import { useI18n } from "../../hooks";
import { BG, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";
import { FooterSection } from "../homepage/FooterSection";
import { ProcessSection } from "../homepage/ProcessSection";
import { TestimonialsSection } from "../homepage/TestimonialsSection";
import { WhyUsSection } from "../homepage/WhyUsSection";

/**
 * About page — intro statement, the numbers, how I work, testimonials (when enabled), then the shared footer.
 * @returns The AboutPage JSX element.
 */
export const AboutPage = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <Box
      w="100%"
      bg={BG}
    >
      <Box
        px={PAGE_PAD}
        pt={{ base: 36, md: "260px" }}
        pb={{ base: 8, md: "60px" }}
      >
        <Reveal>
          <SectionTag>{t("about:tag")}</SectionTag>
          <Box mt={4}>
            <DisplayHeading>{t("about:heading")}</DisplayHeading>
          </Box>
        </Reveal>
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          gap={12}
          mt={{ base: 12, md: "120px" }}
        >
          <Box
            flex="1 1 0"
            minW={0}
            maxW="900px"
            textIndent={{ md: "100px" }}
            fontSize={{ base: "32px", md: "57px" }}
            fontWeight={600}
            letterSpacing="-0.05em"
            lineHeight={1.1}
            color={LIGHT}
          >
            <WordReveal text={t("about:statement")} />
          </Box>
          <Reveal delay={0.1}>
            <Text
              w={{ md: "320px", xl: "420px" }}
              fontSize="22px"
              fontWeight={500}
              letterSpacing="-0.04em"
              lineHeight="26px"
              color={GRAY}
            >
              {t("about:side")}
            </Text>
          </Reveal>
        </Flex>
      </Box>
      <WhyUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FooterSection />
    </Box>
  );
};
