import { Box, Text } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { ElementType, JSX, ReactNode } from "react";
import { useRef } from "react";

import { ACCENT, DIM, EASE, LIGHT } from "./sectionTokens";

/**
 * Fades and slides its children up the first time they scroll into view.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @param root0.delay - Seconds before the reveal starts.
 * @param root0.x - Horizontal start offset in px.
 * @returns The animated wrapper element.
 */
export const Reveal = ({
  children,
  delay = 0,
  x = 0
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
}): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, y: 32, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/**
 * Small "(LABEL)" tag shown above each section heading.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @returns The tag element.
 */
export const SectionTag = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text fontSize="14px" fontWeight={700} letterSpacing="0.04em" color={DIM} textTransform="uppercase">
    ({children})
  </Text>
);

/**
 * Big uppercase display heading used across sections.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @returns The heading element.
 */
export const DisplayHeading = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    as="h2"
    whiteSpace={{ base: "normal", md: "nowrap" }}
    fontFamily="heading"
    fontSize={{ base: "4rem", md: "8rem" }}
    fontWeight={900}
    textTransform="uppercase"
    lineHeight={1}
    color={LIGHT}
  >
    {children}
  </Text>
);

/* eslint-disable @typescript-eslint/naming-convention */
const pillSx = {
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "0%",
    background: ACCENT,
    transition: "height 0.35s ease",
    zIndex: 0
  },
  "&:hover::before": { height: "100%" },
  "&:hover": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

/**
 * Pill button with the orange fill-from-bottom hover used by the hero and footer CTAs.
 * @param root0 - Component props.
 * @param root0.label - Button text.
 * @param root0.href - Plain link target.
 * @param root0.to - Router link target.
 * @param root0.as - Element or component to render as.
 * @param root0.fullWidth - Stretch to the container width.
 * @returns The button element.
 */
export const PillButton = ({
  label,
  href,
  to,
  as,
  fullWidth = false
}: {
  label: string;
  href?: string;
  to?: string;
  as?: ElementType;
  fullWidth?: boolean;
}): JSX.Element => (
  <Box
    as={as ?? "a"}
    href={href}
    to={to}
    position="relative"
    display="inline-block"
    w={fullWidth ? "100%" : "auto"}
    px={8}
    py={4}
    border={`2px solid ${ACCENT}`}
    borderRadius="full"
    bg="rgba(30, 8, 5, 0.85)"
    color={ACCENT}
    fontSize="1rem"
    fontWeight={600}
    letterSpacing="1px"
    textTransform="uppercase"
    textDecoration="none"
    textAlign="center"
    cursor="pointer"
    overflow="hidden"
    sx={pillSx}
  >
    <span>{label}</span>
  </Box>
);

/**
 * One word of a scroll-driven sentence; fades from dim to light as progress passes it.
 * @param root0 - Component props.
 * @param root0.word - The word to render.
 * @param root0.index - Position of the word in the sentence.
 * @param root0.total - Number of words in the sentence.
 * @param root0.progress - Scroll progress from 0 to 1.
 * @returns The animated word.
 */
const RevealWord = ({
  word,
  index,
  total,
  progress
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}): JSX.Element => {
  const start = index / total;
  const end = Math.min((index + 0.7) / total, 1);
  const color = useTransform(progress, [start, end], ["#555555", LIGHT]);
  return <motion.span style={{ color }}>{word} </motion.span>;
};

/**
 * Sentence whose words light up one by one while the block scrolls through the viewport.
 * @param root0 - Component props.
 * @param root0.text - The sentence to reveal.
 * @returns The animated sentence.
 */
export const WordReveal = ({ text }: { text: string }): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <Box ref={ref}>
      {words.map((word, i) => (
        <RevealWord key={`${word}-${i}`} word={word} index={i} total={words.length} progress={scrollYProgress} />
      ))}
    </Box>
  );
};
