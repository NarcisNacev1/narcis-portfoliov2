import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";

const ABOUT_WORDS = [
  "I", "combine", "years", "of", "web", "design", "and",
  "branding", "expertise", "to", "craft", "meaningful,",
  "story-driven", "experiences.",
];

interface AnimatedWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const AnimatedWord = ({ word, index, total, progress }: AnimatedWordProps): JSX.Element => {
  const start = index / total;
  const end = Math.min((index + 0.7) / total, 1);
  const color = useTransform(progress, [start, end], ["#555555", "#CACACA"]);
  return <motion.span style={{ color }}>{word}{" "}</motion.span>;
};

export const AboutSection = (): JSX.Element => {
  const { scrollY } = useScroll();

  const wordProgress = useTransform(scrollY, v => {
    const start = window.innerHeight * 0.6;
    const end = window.innerHeight * 1.4;
    return Math.max(0, Math.min(1, (v - start) / (end - start)));
  });

  return (
    <Box position="relative" h="200vh" zIndex={2} bg="#0A0A0A" borderRadius="24px 24px 0 0">
      <Flex position="sticky" top={0} align="center" justify="center" h="100vh" px={{ base: 8, md: 20 }}>
        <Box position="relative" maxW="1000px" w="100%">
          {/* (ABOUT) label */}
          <Text
            position="absolute"
            top="-5"
            left="-16"
            color="#555555"
            fontSize="13px"
            fontWeight={700}
            letterSpacing="0.06em"
            textTransform="uppercase"
            whiteSpace="nowrap"
          >
            (ABOUT)
          </Text>

          {/* Word-by-word animated statement */}
          <Box fontSize="3.5625rem" lineHeight="1.1" letterSpacing="-0.04em" fontWeight={600}>
            {ABOUT_WORDS.flatMap((word, i) => {
              const el = (
                <AnimatedWord
                  key={i}
                  word={word}
                  index={i}
                  total={ABOUT_WORDS.length}
                  progress={wordProgress}
                />
              );
              if (i === 6 || i === 11) return [el, <br key={`b${i}`} />];
              return [el];
            })}
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};