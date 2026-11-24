import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { ACCENT, CARD_BG, CARD_BORDER, GRAY, LIGHT, PAGE_PAD } from "./sectionTokens";
import { Reveal, SectionTag } from "./shared";

const TESTIMONIALS = [
  {
    name: "Mario Baskoro",
    role: "CTO of Arjuna",
    quote:
      "Our socials used to feel scattered and inconsistent. Now, everything is on-brand, engaging, and performing better."
  },
  {
    name: "Evelyn Widjaja",
    role: "Marketing Lead at Bima",
    quote: "From branding to the website to social—everything was cohesive, strategic, and done with serious care."
  },
  {
    name: "Karina Wulandari",
    role: "Founder at Batavia",
    quote: "Working with them felt like having an in-house team that just gets it."
  }
];

/**
 * Testimonials — star rating and statement on top, three quote cards underneath.
 * @returns The TestimonialsSection JSX element.
 */
export const TestimonialsSection = (): JSX.Element => (
  <Box as="section" bg="#0A0A0A" px={PAGE_PAD} py={{ base: 20, md: "208px" }}>
    <Reveal>
      <Flex direction={{ base: "column", md: "row" }} gap={{ base: 8, md: 0 }}>
        <Box w={{ md: "400px" }} flexShrink={0}>
          <Flex align="center" gap={3}>
            <Text color={ACCENT} fontSize="52px" lineHeight={1}>
              ★
            </Text>
            <Flex align="baseline" color={LIGHT} fontWeight={600} letterSpacing="-0.05em">
              <Text fontSize="57px" lineHeight={1} color={LIGHT}>
                4.9
              </Text>
              <Text fontSize="26px" color={GRAY}>
                /5
              </Text>
            </Flex>
          </Flex>
          <Text mt={2} fontSize="18px" fontWeight={500} color={GRAY}>
            Rated by happy clients
          </Text>
        </Box>
        <Box w={{ md: "130px" }} flexShrink={0}>
          <SectionTag>Testimonials</SectionTag>
        </Box>
        <Text
          maxW="870px"
          fontSize={{ base: "36px", md: "52px" }}
          fontWeight={700}
          letterSpacing="-0.06em"
          lineHeight={{ base: "39px", md: "56px" }}
          color={LIGHT}
          textIndent="107px"
        >
          I deliver data-driven and result-focused work. Hear what clients say about it.
        </Text>
      </Flex>
    </Reveal>

    <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap="10px" mt={{ base: 12, md: "83px" }}>
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.1}>
          <Flex
            direction="column"
            justify="space-between"
            h={{ base: "390px", md: "418px" }}
            bg={CARD_BG}
            border={`1px solid ${CARD_BORDER}`}
            borderRadius="8px"
            p="23px"
          >
            <Flex align="center" gap={3}>
              <Flex
                w="65px"
                h="65px"
                borderRadius="10px"
                align="center"
                justify="center"
                bg={CARD_BORDER}
                color={LIGHT}
                fontSize="26px"
                fontWeight={700}
              >
                {t.name[0]}
              </Flex>
              <Box>
                <Text color={LIGHT} fontSize="26px" fontWeight={600} letterSpacing="-0.04em" lineHeight="29px">
                  {t.name}
                </Text>
                <Text color={GRAY} fontSize="18px" fontWeight={600}>
                  {t.role}
                </Text>
              </Box>
            </Flex>
            <Box position="relative">
              <Text position="absolute" top={0} left={0} color={ACCENT} fontSize="31px" lineHeight="35px">
                &quot;
              </Text>
              <Text
                textIndent="47px"
                fontSize="31px"
                fontWeight={600}
                letterSpacing="-0.05em"
                lineHeight="35px"
                color={LIGHT}
              >
                {t.quote}
              </Text>
            </Box>
          </Flex>
        </Reveal>
      ))}
    </Grid>
  </Box>
);
