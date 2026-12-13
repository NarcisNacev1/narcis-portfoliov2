import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { JSX } from "react";

import { DisplayHeading, Reveal, SectionTag } from "../../components/common";
import { useCopy, useI18n } from "../../hooks";
import { ACCENT, BG, BORDER, DIM, EASE, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";

type Job = {
  period: string;
  role: string;
  company: string;
  location: string;
  current: boolean;
  body: string;
};

/**
 * Small orange dot that softly pulses, marking the current role.
 * @returns The pulsing dot.
 */
const LiveDot = (): JSX.Element => (
  <Box
    position="relative"
    w="8px"
    h="8px"
    flexShrink={0}
  >
    <motion.span
      style={{ position: "absolute", inset: 0, borderRadius: "50%", background: ACCENT }}
      animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
    />
    <Box
      position="absolute"
      inset={0}
      borderRadius="50%"
      bg={ACCENT}
    />
  </Box>
);

/**
 * One ruled row of the timeline: index and dates, role and company, then a short description.
 * The orange rule sweeps across the top border on hover.
 * @param root0 - Component props.
 * @param root0.job - The role to show.
 * @param root0.index - Zero-based row position.
 * @param root0.nowLabel - Label shown next to the current role.
 * @returns The experience row.
 */
const JobRow = ({
  job,
  index,
  nowLabel
}: {
  job: Job;
  index: number;
  nowLabel: string;
}): JSX.Element => (
  <Reveal delay={index * 0.08}>
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      style={{ position: "relative" }}
    >
      <Box
        h="1px"
        bg={BORDER}
      />
      <motion.div
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: ACCENT,
          transformOrigin: "left"
        }}
      />
      <Grid
        templateColumns={{ base: "1fr", md: "220px 1fr 1fr" }}
        columnGap={10}
        rowGap={4}
        py={{ base: 8, md: 10 }}
      >
        <Flex
          direction={{ base: "row", md: "column" }}
          gap={{ base: 4, md: 2 }}
          align={{ base: "center", md: "flex-start" }}
        >
          <Text
            fontSize="14px"
            fontWeight={700}
            letterSpacing="0.04em"
            color={DIM}
          >
            {String(index + 1).padStart(2, "0")}
          </Text>
          <Text
            fontSize="18px"
            fontWeight={600}
            letterSpacing="-0.02em"
            color={GRAY}
          >
            {job.period}
          </Text>
          {job.current && (
            <Flex
              align="center"
              gap={2}
            >
              <LiveDot />
              <Text
                fontSize="14px"
                fontWeight={700}
                letterSpacing="0.04em"
                textTransform="uppercase"
                color={ACCENT}
              >
                {nowLabel}
              </Text>
            </Flex>
          )}
        </Flex>

        <motion.div
          variants={{ rest: { x: 0 }, hover: { x: 12 } }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Text
            fontSize={{ base: "34px", md: "44px" }}
            fontWeight={600}
            letterSpacing="-0.05em"
            lineHeight={1}
            color={LIGHT}
          >
            {job.role}
          </Text>
          <Text
            mt={3}
            fontSize="20px"
            fontWeight={600}
            letterSpacing="-0.03em"
            color={GRAY}
          >
            {job.company}
            <Text
              as="span"
              color={ACCENT}
            >
              .
            </Text>
            <Text
              as="span"
              color={DIM}
            >
              {" "}
              {job.location}
            </Text>
          </Text>
        </motion.div>

        {/* On phones only the current job keeps its description, so the timeline stays short. */}
        <Text
          display={{ base: job.current ? "block" : "none", md: "block" }}
          maxW="520px"
          fontSize={{ base: "17px", md: "20px" }}
          fontWeight={500}
          letterSpacing="-0.02em"
          lineHeight={{ base: "24px", md: "26px" }}
          color={GRAY}
        >
          {job.body}
        </Text>
      </Grid>
    </motion.div>
  </Reveal>
);

/**
 * "Experience" — heading and intro, then a ruled timeline of past and current roles.
 * @returns The ExperienceSection JSX element.
 */
export const ExperienceSection = (): JSX.Element => {
  const { t } = useI18n();
  const { experience } = useCopy("home");

  return (
    <Box
      as="section"
      id="experience"
      position="relative"
      bg={BG}
      px={PAGE_PAD}
      py={{ base: 14, md: "156px" }}
    >
      <Reveal>
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          gap={10}
          mb={{ base: 12, md: "94px" }}
        >
          <Box position="relative">
            <Box
              position={{ base: "static", md: "absolute" }}
              top="13px"
              left={0}
              mb={{ base: 3, md: 0 }}
            >
              <SectionTag>{t("home:experience.tag")}</SectionTag>
            </Box>
            <DisplayHeading>
              {experience.headingLines.map((line, i) => (
                <Text
                  as="span"
                  key={line}
                  display="block"
                  color={LIGHT}
                  pl={{ base: 0, md: i === 0 ? "140px" : 0 }}
                >
                  {line}
                </Text>
              ))}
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
            {t("home:experience.intro")}
          </Text>
        </Flex>
      </Reveal>

      <Box>
        {experience.items.map((job, i) => (
          <JobRow
            key={`${job.company}-${job.role}`}
            job={job}
            index={i}
            nowLabel={experience.nowLabel}
          />
        ))}
        <Box
          h="1px"
          bg={BORDER}
        />
      </Box>
    </Box>
  );
};
