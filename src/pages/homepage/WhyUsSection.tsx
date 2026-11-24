import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { animate, useInView } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

import { ACCENT, BORDER, GRAY, LIGHT, PAGE_PAD } from "./sectionTokens";
import { DisplayHeading, Reveal, SectionTag, WordReveal } from "./shared";

const STATS = [
  { value: 40, suffix: "+", label: "Successful projects completed" },
  { value: 5, suffix: "+", label: "Years of experience in building for the web" },
  { value: 98, suffix: "%", label: "Customer satisfaction rate" },
  { value: 12, suffix: "M", label: "In client revenue growth" }
];

const QUOTE =
  "Working with Narcis felt personal. The process was smooth, the design was stunning, and everything had meaning.";

/**
 * Counts from 0 to `value` once the number scrolls into view.
 * @param root0 - Component props.
 * @param root0.value - Final number to count up to.
 * @param root0.suffix - Symbol shown after the number.
 * @returns The animated counter.
 */
const Counter = ({ value, suffix }: { value: number; suffix: string }): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v): void => setDisplay(Math.round(v))
    });
    return (): void => controls.stop();
  }, [inView, value]);

  return (
    <Flex ref={ref} align="baseline" lineHeight={1} fontWeight={600} letterSpacing="-0.05em">
      <Text fontSize={{ base: "73px", md: "94px" }} color={GRAY}>
        {display}
      </Text>
      <Text fontSize={{ base: "73px", md: "94px" }} color={ACCENT}>
        {suffix}
      </Text>
    </Flex>
  );
};

/**
 * "Why Us" — headline numbers in ruled columns, then a highlighted client quote beside a project shot.
 * @returns The WhyUsSection JSX element.
 */
export const WhyUsSection = (): JSX.Element => (
  <Box as="section" position="relative" bg="#0A0A0A" overflow="hidden" py={{ base: 20, md: "156px" }}>
    {/* Soft curtain light behind the numbers, faded into the page at every edge */}
    <Box
      as="img"
      src="/photos/FAQ.png"
      alt=""
      position="absolute"
      top={0}
      right={0}
      w="75%"
      h="987px"
      opacity={0.7}
      pointerEvents="none"
      display={{ base: "none", md: "block" }}
      style={{
        objectFit: "cover",
        // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
        WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)"
      }}
    />

    <Box position="relative" px={PAGE_PAD}>
      <Reveal>
        <Flex direction={{ base: "column", md: "row" }} justify="space-between" gap={10}>
          <Box position="relative">
            <Box position="absolute" top="13px" left={0}>
              <SectionTag>Why us</SectionTag>
            </Box>
            <DisplayHeading>
              <Text as="span" display="block" color={LIGHT} pl={{ base: 0, md: "97px" }}>
                Numbers
              </Text>
              <Text as="span" display="block" color={LIGHT}>
                Don&apos;t lie
              </Text>
            </DisplayHeading>
          </Box>
          <Text
            maxW="442px"
            alignSelf={{ md: "center" }}
            fontSize="26px"
            fontWeight={600}
            letterSpacing="-0.6px"
            lineHeight="26px"
            color={GRAY}
            textIndent="52px"
          >
            With a decade of expertise, I craft bold brands and high-impact digital experiences that get results.
          </Text>
        </Flex>
      </Reveal>

      <Grid templateColumns={{ base: "1fr 1fr", md: "repeat(4, 1fr)" }} rowGap={10} mt={{ base: 14, md: "94px" }}>
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.1}>
            <Box
              h="10px"
              ml="-1px"
              backgroundImage="repeating-linear-gradient(to right, rgba(255,255,255,0.22) 0 1px, transparent 1px 23px)"
            />
            <Box borderLeft={`1px solid ${BORDER}`} pl="23px" pt={5} pb={5} minH="221px">
              <Counter value={stat.value} suffix={stat.suffix} />
              <Text mt={8} maxW="208px" fontSize="21px" fontWeight={600} lineHeight="21px" color={GRAY}>
                {stat.label}
              </Text>
            </Box>
          </Reveal>
        ))}
      </Grid>

      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align="center"
        gap={12}
        mt={{ base: 20, md: "260px" }}
      >
        <Box w={{ base: "100%", md: "769px" }} position="relative">
          <Text position="absolute" top="-8px" left={0} fontFamily="heading" fontSize="62px" lineHeight={1} color={ACCENT}>
            &ldquo;
          </Text>
          <Box
            textIndent="78px"
            fontSize={{ base: "39px", md: "57px" }}
            fontWeight={700}
            letterSpacing="-0.06em"
            lineHeight={{ base: "42px", md: "56px" }}
          >
            <WordReveal text={QUOTE} />
          </Box>
          <Box mt={8} pt={6} borderTop={`1px solid ${BORDER}`}>
            <Flex align="center" gap={4}>
              <Flex
                w="88px"
                h="88px"
                borderRadius="16px"
                align="center"
                justify="center"
                bg="#2A2A2A"
                color={LIGHT}
                fontSize="34px"
                fontWeight={700}
              >
                D
              </Flex>
              <Box>
                <Text color={LIGHT} fontSize="26px" fontWeight={600} letterSpacing="-0.04em">
                  Dianna Sulastri
                </Text>
                <Text color={GRAY} fontSize="18px" fontWeight={600}>
                  Founder at Mandala
                </Text>
              </Box>
            </Flex>
          </Box>
        </Box>

        <Box w={{ base: "100%", md: "490px" }} flexShrink={0} h={{ base: "468px", md: "626px" }} borderRadius="10px" overflow="hidden">
          <Box as="img" src="/projects/NextMatch.png" alt="" w="100%" h="100%" style={{ objectFit: "cover" }} />
        </Box>
      </Flex>
    </Box>
  </Box>
);
