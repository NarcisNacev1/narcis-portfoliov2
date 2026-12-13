import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { Avatar, Reveal, SectionTag } from "../../components/common";
import { useCopy, useI18n } from "../../hooks";
import {
  ACCENT,
  BG,
  CARD_BG,
  CARD_BORDER,
  GRAY,
  LIGHT,
  PAGE_PAD
} from "../../theme/tokens";

import type { Testimonial } from "./testimonials";
import { SHOW_TESTIMONIALS } from "./testimonials";

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }): JSX.Element => (
  <Flex
    direction="column"
    justify="space-between"
    h={{ base: "390px", md: "418px" }}
    bg={CARD_BG}
    border={`1px solid ${CARD_BORDER}`}
    borderRadius="8px"
    p="23px"
  >
    <Flex
      align="center"
      gap={3}
    >
      <Avatar
        name={testimonial.name}
        src={testimonial.avatar}
        size={65}
        radius={10}
      />
      <Box>
        <Text
          color={LIGHT}
          fontSize="26px"
          fontWeight={600}
          letterSpacing="-0.04em"
          lineHeight="29px"
        >
          {testimonial.name}
        </Text>
        <Text
          color={GRAY}
          fontSize="18px"
          fontWeight={600}
        >
          {testimonial.role}
        </Text>
      </Box>
    </Flex>
    <Box position="relative">
      <Text
        position="absolute"
        top={0}
        left={0}
        color={ACCENT}
        fontSize="31px"
        lineHeight="35px"
      >
        &quot;
      </Text>
      <Text
        textIndent={{ base: 0, md: "47px" }}
        fontSize="31px"
        fontWeight={600}
        letterSpacing="-0.05em"
        lineHeight="35px"
        color={LIGHT}
      >
        {testimonial.quote}
      </Text>
    </Box>
  </Flex>
);

const TestimonialsContent = (): JSX.Element => {
  const { t } = useI18n();
  const cards: Testimonial[] = useCopy("testimonials").cards;

  return (
    <Box
      as="section"
      bg={BG}
      px={PAGE_PAD}
      py={{ base: 14, md: "208px" }}
    >
      <Reveal>
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: 8, md: 0 }}
        >
          <Box
            w={{ md: "400px" }}
            flexShrink={0}
          >
            <Flex
              align="center"
              gap={3}
            >
              <Text
                color={ACCENT}
                fontSize="52px"
                lineHeight={1}
              >
                ★
              </Text>
              <Flex
                align="baseline"
                color={LIGHT}
                fontWeight={600}
                letterSpacing="-0.05em"
              >
                <Text
                  fontSize="57px"
                  lineHeight={1}
                  color={LIGHT}
                >
                  {t("testimonials:rating")}
                </Text>
                <Text
                  fontSize="26px"
                  color={GRAY}
                >
                  {t("testimonials:ratingOutOf")}
                </Text>
              </Flex>
            </Flex>
            <Text
              mt={2}
              fontSize="18px"
              fontWeight={500}
              color={GRAY}
            >
              {t("testimonials:ratingLabel")}
            </Text>
          </Box>
          <Box
            w={{ md: "130px" }}
            flexShrink={0}
          >
            <SectionTag>{t("testimonials:tag")}</SectionTag>
          </Box>
          <Text
            maxW="870px"
            fontSize={{ base: "36px", md: "52px" }}
            fontWeight={700}
            letterSpacing="-0.06em"
            lineHeight={{ base: "39px", md: "56px" }}
            color={LIGHT}
            textIndent={{ base: 0, md: "107px" }}
          >
            {t("testimonials:heading")}
          </Text>
        </Flex>
      </Reveal>

      <Grid
        templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
        gap="10px"
        mt={{ base: 12, md: "83px" }}
      >
        {cards.map((testimonial, i) => (
          <Reveal
            key={testimonial.name}
            delay={i * 0.1}
          >
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </Grid>
    </Box>
  );
};

/**
 * Testimonials — star rating and statement on top, three quote cards underneath.
 * Renders nothing while SHOW_TESTIMONIALS is false.
 * @returns The TestimonialsSection JSX element, or null when hidden.
 */
export const TestimonialsSection = (): JSX.Element | null =>
  SHOW_TESTIMONIALS ? <TestimonialsContent /> : null;
