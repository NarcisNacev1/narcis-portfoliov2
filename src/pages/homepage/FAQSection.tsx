import { Box, Flex, Text } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import type { JSX } from "react";
import { useState } from "react";

/* ─── Data ──────────────────────────────────────────────────── */

const GRAY = "#8F8F8F";
const ACCENT = "#FF4925";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const FAQS = [
  {
    question: "What's your typical process for a new project?",
    answer:
      "We start with a discovery phase to understand your goals, audience, and competitors. From there, we move into strategy, design, and development—keeping you in the loop at every stage. Each service has its own milestones, but collaboration is constant throughout."
  },
  {
    question: "How long does a project usually take?",
    answer:
      "Timelines vary depending on scope, but most projects wrap up in 4-8 weeks from kickoff to launch. I'll give you a clear timeline estimate after our first discovery call."
  },
  {
    question: "Do you offer packages or custom quotes?",
    answer:
      "Yes — most engagements start with a fixed-scope package for common needs like a site, brand, or campaign, but I'm happy to put together a custom quote for anything outside that."
  },
  {
    question: "What's included in a branding package?",
    answer:
      "A branding package typically includes logo design, a color and type system, brand guidelines, and core templates so the identity holds up across every touchpoint."
  },
  {
    question: "Can you work with our existing dev or marketing team?",
    answer:
      "Absolutely. I regularly collaborate with in-house developers and marketing teams, plugging into existing workflows and handing off clean, well-documented work."
  }
];

/* ─── PlusMinusIcon ─────────────────────────────────────────── */

/* A plus whose vertical bar collapses away into a minus, with the whole
   glyph spinning through the transition instead of just swapping icons. */
const PlusMinusIcon = ({ isOpen }: { isOpen: boolean }): JSX.Element => (
  <motion.div
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.45, ease: EASE }}
    style={{ position: "relative", width: 20, height: 20, flexShrink: 0 }}
  >
    <Box
      position="absolute"
      top="50%"
      left={0}
      right={0}
      h="2px"
      bg={ACCENT}
      style={{ transform: "translateY(-50%)" }}
    />
    <motion.div
      animate={{ scaleY: isOpen ? 0 : 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      style={{
        position: "absolute",
        left: "50%",
        top: 0,
        bottom: 0,
        width: "2px",
        background: ACCENT,
        transform: "translateX(-50%)"
      }}
    />
  </motion.div>
);

/* ─── FAQItem ───────────────────────────────────────────────── */

const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
  index
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: EASE, delay: index * 0.08 }}
  >
    <Box
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onClick={onToggle}
      onKeyDown={(e): void => {
        if (e.key === "Enter" || e.key === " ") onToggle();
      }}
      border="1px solid rgba(255,255,255,0.14)"
      borderRadius="16px"
      px={{ base: 5, md: 8 }}
      py={{ base: 6, md: 9 }}
      cursor="pointer"
      transition="border-color 0.2s ease"
      _hover={{ borderColor: "rgba(255,255,255,0.3)" }}
      /* eslint-disable-next-line @typescript-eslint/naming-convention -- nested selector key, not a style prop */
      sx={{ "&:hover .faq-question": { color: "#fff" } }}
    >
      <Flex justify="space-between" align="center" gap={4}>
        <Text
          className="faq-question"
          fontWeight={800}
          fontSize={{ base: "1.2rem", md: "24px" }}
          color={GRAY}
          transition="color 0.5s ease 0.15s"
        >
          {question}
        </Text>
        <PlusMinusIcon isOpen={isOpen} />
      </Flex>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ overflow: "hidden" }}
          >
            <Text mt={4} color={GRAY} fontSize={{ base: "0.9rem", md: "0.95rem" }} lineHeight={1.6}>
              {answer}
            </Text>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  </motion.div>
);

/* ─── Main component ────────────────────────────────────────── */

/**
 * FAQ section — wordmark + contact prompt on the left, accordion of questions on the right.
 * @returns The FAQSection JSX element.
 */
export const FAQSection = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box as="section" position="relative" w="100%" bg="#0A0A0A" minH={{ base: "800px", md: "950px" }}>
      {/* Same treatment as the footer's photo — a real <img>, fixed height so
          it never rescales/"zooms" as the accordion opens and grows the
          section taller. minH above guarantees the section is always at
          least this tall, so the image can't overflow past the section's own
          box into whatever comes after it; any extra height from an open
          card just shows the plain section background below the image. */}
      <Box
        as="img"
        src="/photos/FAQ.png"
        alt=""
        position="absolute"
        top={0}
        left={0}
        right={0}
        w="100%"
        h={{ base: "800px", md: "950px" }}
        style={{
          objectFit: "cover",
          objectPosition: "center",
          // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)"
        }}
      />
      {/* The photo's own near-black (~#030303) sits below the section's
          #0A0A0A, which reads as a visible seam on flat laptop panels. A
          "lighten" blend floors every pixel at the page background color
          without touching anything already brighter than it. */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        w="100%"
        h={{ base: "800px", md: "950px" }}
        bg="#0A0A0A"
        pointerEvents="none"
        style={{ mixBlendMode: "lighten" }}
      />

      <Flex
        position="relative"
        direction={{ base: "column", md: "row" }}
        align="flex-start"
        px={{ base: "24px", md: "260px" }}
        py={{ base: 24, md: 48 }}
        gap={{ base: 10, md: 37 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Box flexShrink={0} w={{ base: "100%", md: "auto" }} minW={{ base: "auto", md: "320px" }}>
            {/* Nudged down to visually line up with the first card's title —
                the card's own padding + line-height inset the question text
                below the card's top border, which this offset matches. */}
            <Text
              fontFamily="heading"
              fontSize={{ base: "4rem", md: "140px" }}
              fontWeight={900}
              textTransform="uppercase"
              lineHeight={0.95}
              letterSpacing="-0.01em"
              color="#CACACA"
              pt={{ base: 0, md: "28px" }}
            >
              FAQ
            </Text>
            <Text mt={6} color="#CACACA" fontSize="1rem" fontWeight={600}>
              Got specific questions?
            </Text>
            <Box
              as="a"
              href="mailto:narcis.karanfilov@gmail.com"
              color={ACCENT}
              fontWeight={600}
              fontSize="1rem"
              textDecoration="none"
              transition="opacity 0.2s ease"
              _hover={{ opacity: 0.8 }}
            >
              Contact Us
            </Box>
          </Box>
        </motion.div>

        <Flex direction="column" gap={4} flex={1} w="100%" maxW={{ base: "100%", md: "935px" }}>
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.question}
              index={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={(): void => setOpenIndex(prev => (prev === i ? null : i))}
            />
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};
