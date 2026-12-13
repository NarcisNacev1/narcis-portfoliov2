import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { animate, useInView } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

import {
  Avatar,
  DisplayHeading,
  Reveal,
  SectionTag,
  WordReveal
} from "../../components/common";
import { useCopy, useI18n } from "../../hooks";
import { ACCENT, BG, BORDER, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";

import { PROJECTS } from "./projects";
import { FEATURED_TESTIMONIAL, SHOW_TESTIMONIALS } from "./testimonials";

/*
 * Only numbers that are true. The first two are counted from the projects
 * data, so they stay correct as you add work. Add more (years coding,
 * clients, etc.) once you have real figures.
 */
const TECH_COUNT = new Set(PROJECTS.flatMap((p) => p.stack)).size;

/** Stat numbers, merged by index with the labels in home.json (whyMe.stats). */
const STAT_VALUES = [
  { value: PROJECTS.length, suffix: "" },
  { value: TECH_COUNT, suffix: "+" },
  { value: 1, suffix: "" }
];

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
    <Flex
      ref={ref}
      align="baseline"
      lineHeight={1}
      fontWeight={600}
      letterSpacing="-0.05em"
    >
      <Text
        fontSize={{ base: "73px", md: "94px" }}
        color={GRAY}
      >
        {display}
      </Text>
      <Text
        fontSize={{ base: "73px", md: "94px" }}
        color={ACCENT}
      >
        {suffix}
      </Text>
    </Flex>
  );
};

/**
 * "Why me" — headline numbers in ruled columns, then (once real ones exist) a highlighted client quote beside a project shot.
 * @returns The WhyUsSection JSX element.
 */
export const WhyUsSection = (): JSX.Element => {
  const { t } = useI18n();
  const { whyMe } = useCopy("home");
  const stats = STAT_VALUES.map((stat, i) => ({ ...stat, label: whyMe.stats[i].label }));

  return (
    <Box
      as="section"
      position="relative"
      bg={BG}
      overflow="hidden"
      py={{ base: 14, md: "156px" }}
    >
      {/* Soft curtain light behind the numbers, faded into the page at every edge */}
      <Box
        as="img"
        loading="lazy"
        decoding="async"
        src="/photos/FAQ.webp"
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
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)"
        }}
      />

      <Box
        position="relative"
        px={PAGE_PAD}
      >
        <Reveal>
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            gap={10}
          >
            <Box position="relative">
              <Box
                position={{ base: "static", md: "absolute" }}
                top="13px"
                left={0}
                mb={{ base: 3, md: 0 }}
              >
                <SectionTag>{t("home:whyMe.tag")}</SectionTag>
              </Box>
              <DisplayHeading>
                <Text
                  as="span"
                  display="block"
                  color={LIGHT}
                  pl={{ base: 0, md: "97px" }}
                >
                  {t("home:whyMe.headingLine1")}
                </Text>
                <Text
                  as="span"
                  display="block"
                  color={LIGHT}
                >
                  {t("home:whyMe.headingLine2")}
                </Text>
              </DisplayHeading>
            </Box>
            <Text
              maxW="442px"
              alignSelf={{ md: "flex-end" }}
              mb={{ md: "14px" }}
              fontSize="26px"
              fontWeight={600}
              letterSpacing="-0.6px"
              lineHeight="26px"
              color={GRAY}
              textIndent={{ base: 0, md: "52px" }}
            >
              {t("home:whyMe.intro")}
            </Text>
          </Flex>
        </Reveal>

        <Grid
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          rowGap={{ base: 6, md: 10 }}
          mt={{ base: 14, md: "94px" }}
        >
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.1}
            >
              <Box
                h="10px"
                ml="-1px"
                backgroundImage="repeating-linear-gradient(to right, rgba(255,255,255,0.22) 0 1px, transparent 1px 23px)"
              />
              <Box
                borderLeft={`1px solid ${BORDER}`}
                pl="23px"
                pt={5}
                pb={5}
                minH={{ base: "auto", md: "221px" }}
                display={{ base: "flex", md: "block" }}
                alignItems="center"
                gap={6}
              >
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                />
                <Text
                  mt={{ base: 0, md: 8 }}
                  maxW="208px"
                  fontSize="21px"
                  fontWeight={600}
                  lineHeight="21px"
                  color={GRAY}
                >
                  {stat.label}
                </Text>
              </Box>
            </Reveal>
          ))}
        </Grid>

        {SHOW_TESTIMONIALS && (
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align="center"
            gap={12}
            mt={{ base: 14, md: "260px" }}
          >
            <Box
              w={{ base: "100%", md: "769px" }}
              position="relative"
            >
              <Text
                position="absolute"
                top="-8px"
                left={0}
                fontFamily="heading"
                fontSize="62px"
                lineHeight={1}
                color={ACCENT}
              >
                &ldquo;
              </Text>
              <Box
                textIndent={{ base: 0, md: "78px" }}
                fontSize={{ base: "39px", md: "57px" }}
                fontWeight={700}
                letterSpacing="-0.06em"
                lineHeight={{ base: "42px", md: "56px" }}
              >
                <WordReveal text={FEATURED_TESTIMONIAL.quote} />
              </Box>
              <Box
                mt={8}
                pt={6}
                borderTop={`1px solid ${BORDER}`}
              >
                <Flex
                  align="center"
                  gap={4}
                >
                  <Avatar
                    name={FEATURED_TESTIMONIAL.name}
                    src={FEATURED_TESTIMONIAL.avatar}
                    size={88}
                    radius={16}
                  />
                  <Box>
                    <Text
                      color={LIGHT}
                      fontSize="26px"
                      fontWeight={600}
                      letterSpacing="-0.04em"
                    >
                      {FEATURED_TESTIMONIAL.name}
                    </Text>
                    <Text
                      color={GRAY}
                      fontSize="18px"
                      fontWeight={600}
                    >
                      {FEATURED_TESTIMONIAL.role}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            </Box>

            <Box
              w={{ base: "100%", md: "490px" }}
              flexShrink={0}
              h={{ base: "468px", md: "626px" }}
              borderRadius="10px"
              overflow="hidden"
            >
              <Box
                as="img"
                loading="lazy"
                decoding="async"
                src="/projects/NextMatch.webp"
                alt=""
                w="100%"
                h="100%"
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Flex>
        )}
      </Box>
    </Box>
  );
};
