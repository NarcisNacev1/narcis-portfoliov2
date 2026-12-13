import { Box, Flex, Text } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import type { JSX } from "react";
import { useState } from "react";

import { site } from "../../config/site";
import { useCopy, useI18n } from "../../hooks";
import { ACCENT, BG, BORDER, EASE, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";

/** Fixed height of the background photo (and the section's minimum height). */
const PHOTO_H = { base: "800px", md: "950px" };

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
      border={`1px solid ${BORDER}`}
      borderRadius="16px"
      px={{ base: 5, md: "28px" }}
      py={{ base: 6, md: "30px" }}
      cursor="pointer"
      transition="border-color 0.2s ease"
      _hover={{ borderColor: "rgba(255,255,255,0.3)" }}
      /* eslint-disable-next-line @typescript-eslint/naming-convention -- nested selector key, not a style prop */
      sx={{ "&:hover .faq-question": { color: "#fff" } }}
    >
      <Flex
        justify="space-between"
        align="center"
        gap={4}
      >
        <Text
          className="faq-question"
          fontWeight={600}
          fontSize={{ base: "22px", md: "32px" }}
          letterSpacing="-0.05em"
          lineHeight={1}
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
            <Text
              mt={5}
              color={GRAY}
              fontSize={{ base: "16px", md: "18px" }}
              fontWeight={500}
              lineHeight={1.4}
            >
              {answer}
            </Text>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  </motion.div>
);

/**
 * FAQ section — wordmark + contact prompt on the left, accordion of questions on the right.
 * @returns The FAQSection JSX element.
 */
export const FAQSection = (): JSX.Element => {
  const { t } = useI18n();
  const { items } = useCopy("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box
      as="section"
      position="relative"
      w="100%"
      bg={BG}
      minH={PHOTO_H}
      // Cards slide in from the right; clip so they never cause sideways scroll.
      overflowX="clip"
    >
      {/* Same treatment as the footer's photo — a real <img>, fixed height so
          it never rescales/"zooms" as the accordion opens and grows the
          section taller. minH above guarantees the section is always at
          least this tall, so the image can't overflow past the section's own
          box into whatever comes after it; any extra height from an open
          card just shows the plain section background below the image. */}
      <Box
        as="img"
        loading="lazy"
        decoding="async"
        src="/photos/FAQ.webp"
        alt=""
        position="absolute"
        top={0}
        left={0}
        right={0}
        w="100%"
        h={PHOTO_H}
        style={{
          objectFit: "cover",
          objectPosition: "center",
          // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)"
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
        h={PHOTO_H}
        bg={BG}
        pointerEvents="none"
        style={{ mixBlendMode: "lighten" }}
      />

      <Flex
        position="relative"
        direction={{ base: "column", md: "row" }}
        align="flex-start"
        px={PAGE_PAD}
        py={{ base: 14, md: 48 }}
        gap={{ base: 10, md: "17px" }}
      >
        <motion.div
          style={{ flexShrink: 0 }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Box
            w={{ base: "100%", md: "400px" }}
            mr={{ md: "56px" }}
          >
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
              color={LIGHT}
              pt={{ base: 0, md: "28px" }}
            >
              {t("faq:heading")}
            </Text>
            <Text
              mt={6}
              color={LIGHT}
              fontSize="1rem"
              fontWeight={600}
            >
              {t("faq:contactPrompt")}
            </Text>
            <Box
              as="a"
              href={`mailto:${site.email}`}
              color={ACCENT}
              fontWeight={600}
              fontSize="1rem"
              textDecoration="none"
              transition="opacity 0.2s ease"
              _hover={{ opacity: 0.8 }}
            >
              {t("faq:contactLink")}
            </Box>
          </Box>
        </motion.div>

        <Flex
          direction="column"
          gap="12px"
          flex={1}
          w="100%"
          maxW={{ base: "100%", md: "929px" }}
        >
          {items.map((faq, i) => (
            <FAQItem
              key={faq.question}
              index={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={(): void => setOpenIndex((prev) => (prev === i ? null : i))}
            />
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};
