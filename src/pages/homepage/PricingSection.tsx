import type { FlexProps } from "@chakra-ui/react";
import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { DisplayHeading, Reveal } from "../../components/common";
import { useCopy, useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import {
  ACCENT,
  BG,
  BORDER,
  CARD_BG,
  CARD_BORDER,
  GRAY,
  LIGHT,
  PAGE_PAD,
  WIDE
} from "../../theme/tokens";

/*
 * Intro prices while I build up my first reviews. Change the numbers here;
 * plan names, blurbs and features live in pricing.json under the same id.
 */
const CURRENCY = "€";

type PlanId = "landing" | "website";

type Plan = {
  id: PlanId;
  price: number;
  popular: boolean;
};

const PLANS: Plan[] = [
  { id: "landing", price: 49, popular: false },
  { id: "website", price: 129, popular: true }
];

/** Border on the popular plan card (translucent accent). */
const POPULAR_BORDER = "rgba(255,73,37,0.35)";
/** Top stripe on the regular plan cards. */
const PLAN_STRIPE = "#333";
/** Fill behind the "Book this package" button. */
const BOOK_BUTTON_BG = "#050505";

/**
 * Rounded outlined link to the contact page; the border turns orange on hover.
 * @param root0 - Component props; anything besides label is passed to the Flex (size, border, fill).
 * @param root0.label - Button text.
 * @returns The link element.
 */
const OutlineLink = ({ label, ...rest }: { label: string } & FlexProps): JSX.Element => (
  <Flex
    as={Link}
    to={paths.public.contact}
    align="center"
    justify="center"
    borderRadius="full"
    color={ACCENT}
    fontSize="18px"
    fontWeight={700}
    textTransform="uppercase"
    transition="border-color 0.3s ease"
    _hover={{ borderColor: ACCENT }}
    {...rest}
  >
    {label}
  </Flex>
);

const PlanCard = ({ plan }: { plan: Plan }): JSX.Element => {
  const { t } = useI18n();
  const copy = useCopy("pricing").plans[plan.id];

  return (
    <Flex
      direction="column"
      w={{ md: "360px", [WIDE]: "456px" }}
      minH={{ md: "683px" }}
      h="100%"
      bg={plan.popular ? BG : CARD_BG}
      border={`1px solid ${plan.popular ? POPULAR_BORDER : CARD_BORDER}`}
      borderTop={`8px solid ${plan.popular ? ACCENT : PLAN_STRIPE}`}
      borderRadius="8px"
      p="23px"
    >
      <Flex
        align="baseline"
        gap={3}
      >
        <Text
          color={LIGHT}
          fontSize="36px"
          fontWeight={600}
          letterSpacing="-0.05em"
        >
          {copy.name}
        </Text>
        {plan.popular && (
          <Text
            color={ACCENT}
            fontSize="17px"
            fontWeight={500}
            textTransform="uppercase"
          >
            {t("pricing:popular")}
          </Text>
        )}
      </Flex>
      <Text
        mt={1}
        color={GRAY}
        fontSize="18px"
        fontWeight={500}
      >
        {copy.blurb}
      </Text>
      <Box
        my={5}
        h="1px"
        bg={CARD_BORDER}
      />

      <Flex
        direction="column"
        gap="8px"
        flex={1}
        mt={3}
      >
        {copy.features.map((feature) => (
          <Flex
            key={feature}
            gap={3}
            color={LIGHT}
            fontSize="26px"
            fontWeight={500}
            letterSpacing="-0.05em"
          >
            <Text
              as="span"
              color={ACCENT}
            >
              +
            </Text>
            {feature}
          </Flex>
        ))}
      </Flex>

      <Flex
        align="baseline"
        mt={8}
        mb={5}
        color={LIGHT}
        lineHeight={1}
        letterSpacing="-0.05em"
      >
        <Text
          color={GRAY}
          fontSize="26px"
          alignSelf="flex-start"
          mt={1}
        >
          {CURRENCY}
        </Text>
        <Text
          fontSize="73px"
          fontWeight={700}
          color={LIGHT}
        >
          {plan.price}
        </Text>
        <Text
          color={GRAY}
          fontSize="23px"
          fontWeight={500}
        >
          {t("pricing:perProject")}
        </Text>
      </Flex>

      <OutlineLink
        label={t("pricing:bookCta")}
        h="65px"
        border={`1px solid ${BORDER}`}
        bg={BOOK_BUTTON_BG}
      />
    </Flex>
  );
};

/**
 * Pricing — heading, intro-price note and custom-project link on the left; the two package cards on the right.
 * @returns The PricingSection JSX element.
 */
export const PricingSection = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <Box
      as="section"
      bg={BG}
      px={PAGE_PAD}
      py={{ base: 14, md: "156px" }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        gap={{ base: 12, md: "17px" }}
      >
        <Reveal>
          <Flex
            direction="column"
            justify="space-between"
            w={{ md: "340px", [WIDE]: "400px" }}
            h="100%"
            minH={{ md: "683px" }}
            mr={{ md: "24px", [WIDE]: "56px" }}
            gap={10}
          >
            <Box>
              <DisplayHeading>{t("pricing:heading")}</DisplayHeading>
              <Text
                mt={5}
                fontSize="26px"
                fontWeight={600}
                letterSpacing="-0.6px"
                lineHeight="26px"
                color={GRAY}
                textIndent={{ base: 0, md: "32px" }}
              >
                {t("pricing:intro")}
              </Text>
              <Flex
                mt={5}
                h="60px"
                align="center"
                gap={3}
                px={6}
                border={`1px solid ${CARD_BORDER}`}
                borderRadius="full"
                color={LIGHT}
                fontSize="18px"
                fontWeight={700}
              >
                <Box
                  w="8px"
                  h="8px"
                  borderRadius="full"
                  bg={ACCENT}
                  flexShrink={0}
                />
                {t("pricing:introNote")}
              </Flex>
            </Box>

            <Flex
              align="center"
              justify="space-between"
              gap={4}
              borderTop={`1px solid ${BORDER}`}
              pt={6}
            >
              <Box>
                <Text
                  color={LIGHT}
                  fontSize="31px"
                  fontWeight={700}
                  letterSpacing="-0.05em"
                >
                  {t("pricing:custom.title")}
                </Text>
                <Text
                  mt={1}
                  color={GRAY}
                  fontSize="18px"
                  fontWeight={500}
                  lineHeight="22px"
                  maxW="221px"
                >
                  {t("pricing:custom.text")}
                </Text>
              </Box>
              <OutlineLink
                label={t("pricing:custom.cta")}
                h="64px"
                px={5}
                flexShrink={0}
                border={`1px solid ${CARD_BORDER}`}
              />
            </Flex>
          </Flex>
        </Reveal>

        {PLANS.map((plan, i) => (
          <Reveal
            key={plan.id}
            delay={(i + 1) * 0.1}
          >
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </Flex>
    </Box>
  );
};
