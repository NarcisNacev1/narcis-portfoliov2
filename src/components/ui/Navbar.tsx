import { Box, Flex, Heading, Icon, IconButton, Text } from "@chakra-ui/react";
import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";
import { BG, CARD_BG, EASE, LIGHT, MAX_W } from "../../theme/tokens";
import { LanguageToggle } from "../common";

const LOGO_LARGE = 13;
const LOGO_SMALL = 3.2;
const BUTTON_HOVER_BG = "#262626";

type NavbarProps = {
  onMenuOpen: () => void;
};

/**
 * Formats the visitor's timezone as e.g. "GMT+2" or "GMT+5:30".
 * @param date - The current time.
 * @returns The GMT offset label.
 */
const formatTimezone = (date: Date): string => {
  const offsetMin = -date.getTimezoneOffset();
  const offsetHr = Math.floor(Math.abs(offsetMin) / 60);
  const offsetMn = Math.abs(offsetMin) % 60;
  const sign = offsetMin >= 0 ? "+" : "-";
  const minutes = offsetMn ? `:${String(offsetMn).padStart(2, "0")}` : "";
  return `GMT${sign}${offsetHr}${minutes}`;
};

/**
 * Live clock with the visitor's timezone, ticking every second.
 * @returns The clock element (hidden on phones).
 */
const Clock = (): JSX.Element => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return (): void => clearInterval(id);
  }, []);

  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  return (
    <Flex
      direction="column"
      align="flex-end"
      display={{ base: "none", md: "flex" }}
    >
      <Text
        color={LIGHT}
        fontSize="sm"
        fontWeight="700"
        letterSpacing="0.05em"
        lineHeight="1.2"
      >
        {timeStr}
      </Text>
      <Text
        color={LIGHT}
        fontSize="10px"
        opacity={0.45}
        fontWeight="400"
        letterSpacing="0.08em"
        lineHeight="1.2"
      >
        ({formatTimezone(now)})
      </Text>
    </Flex>
  );
};

/**
 * Green dot with the "available for project" status.
 * @returns The availability badge (hidden on phones).
 */
const AvailabilityBadge = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <Flex
      align="center"
      gap={2}
      display={{ base: "none", md: "flex" }}
    >
      <Box
        w="7px"
        h="7px"
        borderRadius="full"
        bg="green.400"
        flexShrink={0}
        boxShadow="0 0 6px 2px rgba(72, 187, 120, 0.5)"
      />
      <Box display={{ base: "none", md: "block" }}>
        <Text
          color={LIGHT}
          fontSize="xs"
          letterSpacing="0.15em"
          fontWeight="700"
          textTransform="uppercase"
          lineHeight="1.2"
        >
          {t("common:navbar.availability.title")}
        </Text>
        <Text
          color={LIGHT}
          fontSize="10px"
          opacity={0.45}
          letterSpacing="0.1em"
          textTransform="uppercase"
          lineHeight="1.2"
        >
          {t("common:navbar.availability.subtitle")}
        </Text>
      </Box>
    </Flex>
  );
};

/**
 * Fixed top navigation: the NARCIS logo (large at the top of the homepage,
 * small everywhere else), availability status, clock, contact CTA and menu button.
 * @param root0 - Component props.
 * @param root0.onMenuOpen - Opens the navigation menu.
 * @returns The navbar element.
 */
export const Navbar = ({ onMenuOpen }: NavbarProps): JSX.Element => {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const isHome = pathname === paths.public.root;
  const narcisFontSizeVal = useMotionValue(isHome ? LOGO_LARGE : LOGO_SMALL);
  const narcisContentScale = useTransform(narcisFontSizeVal, (v) => v / LOGO_LARGE);
  const isSmallRef = useRef(!isHome);
  const mobileBarOpacity = useMotionValue(isHome ? 0 : 1);

  useEffect(() => {
    if (isHome) return;
    isSmallRef.current = true;
    narcisFontSizeVal.jump(LOGO_SMALL);
    mobileBarOpacity.jump(1);
  }, [isHome, narcisFontSizeVal, mobileBarOpacity]);

  useEffect(() => {
    if (!isHome) return;
    const sync = (v: number): void => {
      if (globalThis.location.pathname !== paths.public.root) return;
      const shouldBeSmall = v > 5;
      if (shouldBeSmall !== isSmallRef.current) {
        isSmallRef.current = shouldBeSmall;
        void animate(narcisFontSizeVal, shouldBeSmall ? LOGO_SMALL : LOGO_LARGE, {
          duration: 0.65,
          ease: EASE
        });
        void animate(mobileBarOpacity, shouldBeSmall ? 1 : 0, {
          duration: 0.4,
          ease: EASE
        });
      }
    };
    sync(scrollY.get());
    return scrollY.on("change", sync);
  }, [isHome, scrollY, narcisFontSizeVal, mobileBarOpacity]);

  return (
    <>
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        mx="auto"
        maxW={`${MAX_W}px`}
        h="90px"
        zIndex={99}
        pointerEvents="none"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)"
        }}
      />
      {/* On phones the soft gradient lets text show through behind the logo, so a solid bar fades in once scrolled. */}
      <Box
        as={motion.div}
        display={{ base: "block", md: "none" }}
        position="fixed"
        top={0}
        left={0}
        right={0}
        h="88px"
        zIndex={99}
        pointerEvents="none"
        style={{
          opacity: mobileBarOpacity,
          background: `linear-gradient(to bottom, ${BG} 0%, ${BG} 68%, transparent 100%)`
        }}
      />
      <Box
        as="nav"
        position="fixed"
        top={0}
        left={0}
        right={0}
        mx="auto"
        maxW={`${MAX_W}px`}
        zIndex={100}
        px={6}
        py={4}
        style={{ background: "transparent" }}
      >
        <Box
          position="absolute"
          top={0}
          left={0}
          pl={6}
          pt={4}
          pointerEvents="none"
          zIndex={0}
        >
          <motion.div style={{ transformOrigin: "top left", scale: narcisContentScale }}>
            <Box
              position="relative"
              display="inline-block"
            >
              <Heading
                fontSize={{ base: "5.2rem", md: "13rem" }}
                color={LIGHT}
                lineHeight={1}
              >
                {t("common:brand.name")}
              </Heading>
              <Icon
                as={Icons.FaRegRegistered}
                position="absolute"
                top="0.1rem"
                right={{ base: "-1.4rem", md: "-2rem" }}
                color={LIGHT}
                boxSize={6}
              />
            </Box>
          </motion.div>
        </Box>

        <Flex
          align="center"
          justify="space-between"
          position="relative"
          zIndex={1}
        >
          {/* Left placeholder keeps layout balanced */}
          <Box />

          <Flex
            align="center"
            gap={6}
          >
            <AvailabilityBadge />
            <Clock />
            <Box display={{ base: "none", md: "block" }}>
              <LanguageToggle />
            </Box>

            <Box
              as={Link}
              to={paths.public.contact}
              display={{ base: "none", md: "inline-block" }}
              px={4}
              py="10px"
              border="1px solid transparent"
              borderRadius="full"
              bg={CARD_BG}
              color={LIGHT}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.1em"
              textTransform="uppercase"
              transition="all 0.25s ease"
              _hover={{ bg: BUTTON_HOVER_BG, color: "white" }}
            >
              {t("common:navbar.contactCta")}
            </Box>

            <IconButton
              aria-label={t("common:navbar.openMenu")}
              icon={
                <Icon
                  as={Icons.menu}
                  boxSize={4}
                />
              }
              variant="ghost"
              color={LIGHT}
              boxSize="40px"
              minW="40px"
              bg={CARD_BG}
              borderRadius="full"
              _hover={{ bg: BUTTON_HOVER_BG, color: "white" }}
              onClick={onMenuOpen}
            />
          </Flex>
        </Flex>
      </Box>
    </>
  );
};
