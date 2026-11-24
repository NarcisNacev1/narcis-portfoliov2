import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { FooterSection } from "../homepage/FooterSection";
import { ProcessSection } from "../homepage/ProcessSection";
import { GRAY, LIGHT, PAGE_PAD } from "../homepage/sectionTokens";
import { DisplayHeading, Reveal, SectionTag, WordReveal } from "../homepage/shared";
import { TestimonialsSection } from "../homepage/TestimonialsSection";
import { WhyUsSection } from "../homepage/WhyUsSection";

const STATEMENT =
  "I combine years of web design and branding expertise to craft meaningful, story-driven experiences.";

/**
 * About page — intro statement, the numbers, how I work, what clients say, then the shared footer.
 * @returns The AboutPage JSX element.
 */
export const AboutPage = (): JSX.Element => (
  <Box w="100%" bg="#0A0A0A">
    <Box px={PAGE_PAD} pt={{ base: 36, md: "260px" }} pb={{ base: 8, md: "60px" }}>
      <Reveal>
        <SectionTag>About</SectionTag>
        <Box mt={4}>
          <DisplayHeading>About me</DisplayHeading>
        </Box>
      </Reveal>
      <Flex direction={{ base: "column", md: "row" }} justify="space-between" gap={12} mt={{ base: 12, md: "120px" }}>
        <Box
          maxW="900px"
          textIndent={{ md: "100px" }}
          fontSize={{ base: "32px", md: "57px" }}
          fontWeight={600}
          letterSpacing="-0.05em"
          lineHeight={1.1}
          color={LIGHT}
        >
          <WordReveal text={STATEMENT} />
        </Box>
        <Reveal delay={0.1}>
          <Text maxW="420px" fontSize="22px" fontWeight={500} letterSpacing="-0.04em" lineHeight="26px" color={GRAY}>
            I build brands, websites and digital products with intention, clarity and care, from the first sketch to
            the final line of code.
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
