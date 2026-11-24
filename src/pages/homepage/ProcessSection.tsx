import { Box, Flex, Text } from "@chakra-ui/react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

import { ACCENT, CARD_BORDER, EASE, GRAY, LIGHT } from "./sectionTokens";
import { DisplayHeading, SectionTag } from "./shared";

const STEPS = [
  {
    title: "Discovery\nPhase",
    body: "Understanding your goals, pain points, audience, and what sets you apart."
  },
  {
    title: "Project\nKickoff",
    body: "Setting up projects, aligning on scope and milestones, and diving into the work."
  },
  {
    title: "Receive\n& Refine",
    body: "Sharing initial designs, gathering feedback, and fine-tuning together."
  },
  {
    title: "Continue &\nGrow",
    body: "Launching with confidence and supporting your next extraordinary moves."
  }
];

const HEADING_LINES = ["How we", "work"];

const RIGHT_GUTTER = 25;
const DESKTOP_QUERY = "(min-width: 48em)";

/**
 * One heading line that rises out of a clipped mask the first time it scrolls into view.
 * @param root0 - Component props.
 * @param root0.text - The line of text.
 * @param root0.delay - Seconds before the line starts rising.
 * @returns The animated line.
 */
const HeadingLine = ({ text, delay }: { text: string; delay: number }): JSX.Element => {
  // Watch the clipping mask, not the moving text: the text starts hidden below
  // the mask, so observing it directly would never report it as visible.
  const maskRef = useRef<HTMLDivElement>(null);
  const inView = useInView(maskRef, { once: true, amount: 0.3 });

  return (
    <Box ref={maskRef} overflow="hidden" display="block">
      <motion.span
        style={{ display: "block" }}
        initial={{ y: "105%" }}
        animate={{ y: inView ? "0%" : "105%" }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </Box>
  );
};

/**
 * One numbered step card with the title and description pinned to the bottom.
 * @param root0 - Component props.
 * @param root0.step - Step content.
 * @param root0.step.title - Step heading, may contain a line break.
 * @param root0.step.body - Step description.
 * @param root0.index - Zero-based step position.
 * @returns The step card.
 */
const StepCard = ({ step, index }: { step: (typeof STEPS)[number]; index: number }): JSX.Element => (
  <Flex
    direction="column"
    justify="space-between"
    flexShrink={0}
    w={{ base: "100%", md: "360px" }}
    h={{ base: "380px", md: "560px" }}
    border={`1px solid ${CARD_BORDER}`}
    p="23px"
  >
    <Text fontSize="31px" fontWeight={600} letterSpacing="-0.05em" color={GRAY}>
      STEP {index + 1}
      <Text as="span" color={ACCENT}>
        .
      </Text>
    </Text>
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + index * 0.12 }}
    >
      <Text
        whiteSpace="pre-line"
        fontSize="55px"
        fontWeight={700}
        letterSpacing="-0.06em"
        lineHeight="56px"
        color={LIGHT}
      >
        {step.title}
      </Text>
      <Text mt={6} fontSize="23px" fontWeight={500} letterSpacing="-0.03em" lineHeight="26px" color={GRAY}>
        {step.body}
      </Text>
    </motion.div>
  </Flex>
);

/**
 * "How We Work" — on desktop the heading and four step cards are pinned and slide sideways as you scroll;
 * on mobile they simply stack. The same element tree renders at every size so scroll tracking always binds.
 * @returns The ProcessSection JSX element.
 */
export const ProcessSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);

  // Distance the row must travel so its last card ends flush with the viewport's right edge (desktop only).
  useEffect(() => {
    const measure = (): void => {
      const row = rowRef.current;
      const isDesktop = globalThis.matchMedia(DESKTOP_QUERY).matches;
      setShift(row && isDesktop ? Math.max(0, row.scrollWidth - globalThis.innerWidth + RIGHT_GUTTER) : 0);
    };
    measure();
    globalThis.addEventListener("resize", measure);
    return (): void => globalThis.removeEventListener("resize", measure);
  }, []);

  return (
    <Box as="section" ref={sectionRef} position="relative" bg="#0A0A0A" h={{ base: "auto", md: "200vh" }}>
      <Flex
        position={{ base: "static", md: "sticky" }}
        top={0}
        h={{ base: "auto", md: "100vh" }}
        align="center"
        overflow={{ base: "visible", md: "hidden" }}
        px={{ base: "24px", md: 0 }}
        py={{ base: 20, md: 0 }}
      >
        <motion.div ref={rowRef} style={{ x, flexShrink: 0, width: "100%" }}>
          <Flex direction={{ base: "column", md: "row" }} pl={{ md: "23px" }} w={{ md: "max-content" }}>
            <Box position="relative" w={{ md: "565px" }} flexShrink={0} alignSelf="flex-start" mb={{ base: 10, md: 0 }}>
              <DisplayHeading>
                {HEADING_LINES.map((line, i) => (
                  <HeadingLine key={line} text={line} delay={i * 0.12} />
                ))}
              </DisplayHeading>
              <Box position="absolute" top="2px" left={{ base: "auto", md: "450px" }} right={{ base: 0, md: "auto" }}>
                <SectionTag>Process</SectionTag>
              </Box>
            </Box>
            <Flex direction={{ base: "column", md: "row" }} gap={{ base: 3, md: 0 }}>
              {STEPS.map((step, i) => (
                <StepCard key={step.title} step={step} index={i} />
              ))}
            </Flex>
          </Flex>
        </motion.div>
      </Flex>
    </Box>
  );
};
