import type { TextProps } from "@chakra-ui/react";
import { Box, HStack, Icon, Text } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { useCopy, useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";
import { Icons } from "../../theme/icons";
import { ACCENT, ACCENT_FILL, DIM, GRAY, LIGHT } from "../../theme/tokens";

/** Hero video backdrop color, shown before the video paints. */
const HERO_BG = "#040704";

/* eslint-disable @typescript-eslint/naming-convention -- CSS selector keys */
const startProjectSx = {
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "0%",
    background: ACCENT,
    transition: "height 0.35s ease",
    zIndex: 0
  },
  "&:hover::before": { height: "100%" },
  "&:hover": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

/** Shared type styles for the large right-hand tagline lines. */
const taglineTextProps: TextProps = {
  fontSize: { base: "36px", md: "56px" },
  fontWeight: 600,
  letterSpacing: { base: -1.6, md: -2.7 },
  lineHeight: { base: "36px", md: "56px" }
};

/** Colors of the tagline lines, by index: the first two muted, the rest light. */
const TAGLINE_COLORS = [GRAY, GRAY, LIGHT, LIGHT];

/** Shared type styles for the bottom-left intro lines. */
const introTextProps: TextProps = {
  fontSize: { base: "22px", md: "32px" },
  fontWeight: 600,
  letterSpacing: { base: -1, md: -1.5 },
  lineHeight: { base: "24px", md: "32px" }
};

/**
 * Full-screen hero: background video, tagline, intro and the "Start a Project" CTA.
 * Stays sticky and shrinks/fades as the about section scrolls over it.
 * @returns The HeroSection JSX element.
 */
export const HeroSection = (): JSX.Element => {
  const { t } = useI18n();
  const { hero } = useCopy("home");
  const { scrollY } = useScroll();
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPreloaderDone = usePreloaderStore((state) => state.isDone);

  const heroScale = useTransform(scrollY, v =>
    1 - Math.min(v / window.innerHeight, 1) * 0.08
  );
  const heroOpacity = useTransform(scrollY, v =>
    1 - Math.min(v / (window.innerHeight * 0.75), 1)
  );

  // iOS Safari only autoplays when the muted attribute is in the DOM, which React doesn't set.
  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!isPreloaderDone || !video) {
      return;
    }

    const tryPlay = (): void => {
      if (video.paused && !video.ended) {
        void video.play().catch(() => undefined);
      }
    };

    tryPlay();
    // Retry once data has arrived, and on the first tap if autoplay is blocked (e.g. Low Power Mode).
    // iOS only counts a tap as permission to play on touchend, not touchstart.
    video.addEventListener("canplay", tryPlay, { once: true });
    window.addEventListener("touchend", tryPlay, { once: true, passive: true });
    window.addEventListener("click", tryPlay, { once: true });

    return (): void => {
      video.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchend", tryPlay);
      window.removeEventListener("click", tryPlay);
    };
  }, [isPreloaderDone]);

  return (
    <Box position="sticky" top={0} h="100vh" overflow="hidden" zIndex={1} bg={HERO_BG}>
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          scale: heroScale,
          opacity: heroOpacity,
          transformOrigin: "center top"
        }}
      >
        <Box
          as="video"
          ref={videoRef}
          src="/videos/hero.mp4"
          poster="/videos/hero-poster.webp"
          preload="auto"
          muted
          playsInline
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          objectFit="cover"
          zIndex={0}
        />

        <Box position="absolute" top={{ base: "140px", md: "150px" }} right={6} zIndex={3} textAlign="right">
          {hero.taglineLines.map((line, i) => (
            <Text key={line} {...taglineTextProps} color={TAGLINE_COLORS[i]}>{line}</Text>
          ))}
        </Box>

        <Box position="absolute" bottom={{ base: "120px", md: "130px" }} left={6} zIndex={3}>
          <Text {...introTextProps} color={LIGHT} pl={{ base: 0, md: "40px" }}>
            {t("home:hero.intro.line1")}
          </Text>
          <Text {...introTextProps}>
            <Text as="span" color={LIGHT}>{t("home:hero.intro.line2")}</Text>
            <Text as="span" color={DIM}>{t("home:hero.intro.line2Muted")}</Text>
          </Text>
          <Text {...introTextProps} color={DIM}>
            {t("home:hero.intro.line3")}
          </Text>
        </Box>

        <Box
          as={Link}
          to={paths.public.contact}
          position="absolute"
          bottom={8}
          right={8}
          zIndex={3}
          px={5}
          py={3}
          border={`2px solid ${ACCENT}`}
          borderRadius="full"
          bg={ACCENT_FILL}
          color={ACCENT}
          fontSize="19px"
          fontWeight={600}
          letterSpacing="1px"
          textTransform="uppercase"
          textDecoration="none"
          cursor="pointer"
          overflow="hidden"
          display="inline-block"
          sx={startProjectSx}
        >
          <HStack as="span" gap={2} align="center">
            <span>{t("home:hero.cta")}</span>
            <Icon as={Icons.arrowUpRight} ml={6} boxSize={5} />
          </HStack>
        </Box>
      </motion.div>
    </Box>
  );
};
