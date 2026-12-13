import { Box } from "@chakra-ui/react";
import type { MotionValue } from "framer-motion";
import { motion, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useRef } from "react";

import { DIM, LIGHT } from "../../theme/tokens";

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
  const color = useTransform(progress, [start, end], [DIM, LIGHT]);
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
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"]
  });
  const words = text.split(" ");
  return (
    <Box ref={ref}>
      {words.map((word, i) => (
        <RevealWord
          key={`${word}-${i}`}
          word={word}
          index={i}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </Box>
  );
};
