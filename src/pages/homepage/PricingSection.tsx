import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { paths } from "../../router/routes/utils";

import { ACCENT, CARD_BG, CARD_BORDER, GRAY, LIGHT, PAGE_PAD } from "./sectionTokens";
import { DisplayHeading, Reveal } from "./shared";

const ANNUAL_DISCOUNT = 0.2;

const PLANS = [
  {
    name: "Starter",
    blurb: "Perfect for solo founders and early stage brands.",
    monthly: 2400,
    popular: false,
    features: [
      "1 Senior designer",
      "72 hours turn around time",
      "One request at a time",
      "Pause or cancel anytime",
      "Up to 40 hours per month",
      "Async communication"
    ]
  },
  {
    name: "Growth",
    blurb: "Perfect for scaling businesses ready to go deeper.",
    monthly: 4200,
    popular: true,
    features: [
      "2 Senior designers",
      "48 hours turn around time",
      "Two requests at a time",
      "Pause or cancel anytime",
      "Up to 70 hours per month",
      "Async communication"
    ]
  }
];

const formatPrice = (monthly: number, isAnnual: boolean): string =>
  Math.round(isAnnual ? monthly * (1 - ANNUAL_DISCOUNT) : monthly).toString();

/**
 * Pricing — heading, billing toggle and bespoke link on the left; Starter and Growth cards on the right.
 * @returns The PricingSection JSX element.
 */
export const PricingSection = (): JSX.Element => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <Box as="section" bg="#0A0A0A" px={PAGE_PAD} py={{ base: 20, md: "156px" }}>
      <Flex direction={{ base: "column", md: "row" }} gap={{ base: 12, md: "17px" }}>
        <Reveal>
          <Flex direction="column" justify="space-between" w={{ md: "400px" }} h="100%" minH={{ md: "683px" }} mr={{ md: "56px" }} gap={10}>
            <Box>
              <DisplayHeading>Pricing</DisplayHeading>
              <Text
                mt={5}
                fontSize="26px"
                fontWeight={600}
                letterSpacing="-0.6px"
                lineHeight="26px"
                color={GRAY}
                textIndent="32px"
              >
                From launch to scale, I&apos;ve got you covered at every stage.
              </Text>
              <Flex
                role="group"
                aria-label="Billing period"
                mt={5}
                h="60px"
                border={`1px solid ${CARD_BORDER}`}
                borderRadius="full"
                p="5px"
              >
                {[
                  { label: "Monthly", annual: false },
                  { label: "Annual", annual: true }
                ].map(option => {
                  const active = isAnnual === option.annual;
                  return (
                    <Flex
                      key={option.label}
                      as="button"
                      type="button"
                      aria-pressed={active}
                      onClick={(): void => setIsAnnual(option.annual)}
                      flex={1}
                      align="center"
                      justify="center"
                      gap={2}
                      borderRadius="full"
                      bg={active ? "#333" : "transparent"}
                      color={active ? LIGHT : GRAY}
                      fontSize="18px"
                      fontWeight={700}
                      transition="background 0.25s ease, color 0.25s ease"
                    >
                      {option.label}
                      {option.annual && (
                        <Text as="span" color={ACCENT}>
                          -20%
                        </Text>
                      )}
                    </Flex>
                  );
                })}
              </Flex>
            </Box>

            <Flex align="center" justify="space-between" gap={4} borderTop={`1px solid ${CARD_BORDER}`} pt={5}>
              <Box>
                <Text color={LIGHT} fontSize="31px" fontWeight={700} letterSpacing="-0.05em">
                  Bespoke
                </Text>
                <Text mt={1} color={GRAY} fontSize="18px" fontWeight={500} lineHeight="22px" maxW="221px">
                  Perfect for specialized needs or early-stage projects.
                </Text>
              </Box>
              <Flex
                as={Link}
                to={paths.public.contact}
                align="center"
                justify="center"
                h="64px"
                px={5}
                flexShrink={0}
                border={`1px solid ${CARD_BORDER}`}
                borderRadius="full"
                color={ACCENT}
                fontSize="18px"
                fontWeight={700}
                textTransform="uppercase"
                transition="border-color 0.3s ease"
                _hover={{ borderColor: ACCENT }}
              >
                Contact me
              </Flex>
            </Flex>
          </Flex>
        </Reveal>

        {PLANS.map((plan, i) => (
          <Reveal key={plan.name} delay={(i + 1) * 0.1}>
            <Flex
              direction="column"
              w={{ md: "456px" }}
              minH="683px"
              h="100%"
              bg={plan.popular ? "#0A0A0A" : CARD_BG}
              border={`1px solid ${plan.popular ? "rgba(255,73,37,0.35)" : CARD_BORDER}`}
              borderTop={`8px solid ${plan.popular ? ACCENT : "#333"}`}
              borderRadius="8px"
              p="23px"
            >
              <Flex align="baseline" gap={3}>
                <Text color={LIGHT} fontSize="36px" fontWeight={600} letterSpacing="-0.05em">
                  {plan.name}
                </Text>
                {plan.popular && (
                  <Text color={ACCENT} fontSize="17px" fontWeight={500} textTransform="uppercase">
                    (Popular)
                  </Text>
                )}
              </Flex>
              <Text mt={1} color={GRAY} fontSize="18px" fontWeight={500}>
                {plan.blurb}
              </Text>
              <Box my={5} h="1px" bg={CARD_BORDER} />

              <Flex direction="column" gap="8px" flex={1} mt={3}>
                {plan.features.map(feature => (
                  <Flex key={feature} gap={3} color={LIGHT} fontSize="26px" fontWeight={500} letterSpacing="-0.05em">
                    <Text as="span" color={ACCENT}>
                      +
                    </Text>
                    {feature}
                  </Flex>
                ))}
              </Flex>

              <Flex align="baseline" mt={8} mb={5} color={LIGHT} lineHeight={1} letterSpacing="-0.05em">
                <Text color={GRAY} fontSize="26px" alignSelf="flex-start" mt={1}>
                  $
                </Text>
                <Text fontSize="73px" fontWeight={700} color={LIGHT}>
                  {formatPrice(plan.monthly, isAnnual)}
                </Text>
                <Text color={GRAY} fontSize="23px" fontWeight={500}>
                  /mo
                </Text>
              </Flex>

              <Flex
                as={Link}
                to={paths.public.contact}
                align="center"
                justify="center"
                h="65px"
                border="1px solid rgba(255,255,255,0.14)"
                borderRadius="full"
                bg="#050505"
                color={ACCENT}
                fontSize="18px"
                fontWeight={700}
                textTransform="uppercase"
                transition="border-color 0.3s ease"
                _hover={{ borderColor: ACCENT }}
              >
                Book this package
              </Flex>
            </Flex>
          </Reveal>
        ))}
      </Flex>
    </Box>
  );
};
