import { Box, Flex, Text } from "@chakra-ui/react";
import type { MotionValue } from "framer-motion";
import { motion, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";

import { useCopy, useI18n } from "../../hooks";
import { BG, DIM, DIM_LARGE, LIGHT } from "../../theme/tokens";

type AnimatedWordProps = {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

/**
 * One word of the about statement; fades from dim to light as scroll progress passes it.
 * @param root0 - Component props.
 * @param root0.word - The word to render.
 * @param root0.index - Position of the word in the statement.
 * @param root0.total - Number of words in the statement.
 * @param root0.progress - Scroll progress from 0 to 1.
 * @returns The animated word.
 */
const AnimatedWord = ({
  word,
  index,
  total,
  progress
}: AnimatedWordProps): JSX.Element => {
  const start = index / total;
  const end = Math.min((index + 0.7) / total, 1);
  const color = useTransform(progress, [start, end], [DIM_LARGE, LIGHT]);
  return <motion.span style={{ color }}>{word} </motion.span>;
};

/**
 * About statement that slides over the sticky hero; its words light up one by one while scrolling.
 * The text wraps on its own with balanced line lengths, so no line is ever left with a single word.
 * Below it, a row of quick facts and a link to the full About page.
 * @returns The AboutSection JSX element.
 */
export const AboutSection = (): JSX.Element => {
  const { t } = useI18n();
  const { about } = useCopy("home");
  const { scrollY } = useScroll();

  const words = about.statement.split(" ");

  const wordProgress = useTransform(scrollY, (v) => {
    const start = window.innerHeight * 0.6;
    const end = window.innerHeight * 1.4;
    return Math.max(0, Math.min(1, (v - start) / (end - start)));
  });

  return (
    <Box
      position="relative"
      h={{ base: "170vh", md: "200vh" }}
      zIndex={2}
      bg={BG}
      borderRadius="24px 24px 0 0"
    >
      <Flex
        position="sticky"
        top={0}
        align="center"
        justify="center"
        h="100vh"
        px={{ base: 8, md: 20 }}
      >
        <Box
          position="relative"
          maxW="1000px"
          w="100%"
        >
          <Text
            position={{ base: "static", md: "absolute" }}
            top="-5"
            left="-16"
            mb={{ base: 3, md: 0 }}
            color={DIM}
            fontSize="13px"
            fontWeight={700}
            letterSpacing="0.06em"
            textTransform="uppercase"
            whiteSpace="nowrap"
          >
            {t("home:about.tag")}
          </Text>

          <Box
            fontSize={{ base: "2.25rem", md: "3.5625rem" }}
            lineHeight="1.1"
            letterSpacing="-0.04em"
            fontWeight={600}
            sx={{ textWrap: "balance" }}
          >
            {words.map((word, i) => (
              <AnimatedWord
                key={`${word}-${i}`}
                word={word}
                index={i}
                total={words.length}
                progress={wordProgress}
              />
            ))}
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};
