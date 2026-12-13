import type { TextProps } from "@chakra-ui/react";
import { Box, Flex, HStack, Icon, Text, useBreakpointValue } from "@chakra-ui/react";
import type { MotionProps, MotionValue } from "framer-motion";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useTransform
} from "framer-motion";
import type { JSX, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { useCopy, useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";
import { Icons } from "../../theme/icons";
import { ACCENT, ACCENT_FILL, BG, DIM, EASE, GRAY, LIGHT } from "../../theme/tokens";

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

/** Small uppercase label used for the viewfinder overlay on phones. */
const hudTextProps: TextProps = {
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  lineHeight: 1.3,
  color: LIGHT,
  sx: { fontVariantNumeric: "tabular-nums" }
};

const FRAME_RADIUS = "20px";

/**
 * One L-shaped viewfinder corner.
 * @param root0 - Component props.
 * @param root0.corner - Which corner of the frame it sits in.
 * @returns The corner bracket.
 */
const CornerBracket = ({
  corner
}: {
  corner: "tl" | "tr" | "bl" | "br";
}): JSX.Element => {
  const top = corner[0] === "t";
  const left = corner[1] === "l";
  const edge = "2px solid rgba(255,255,255,0.75)";
  return (
    <Box
      position="absolute"
      w="18px"
      h="18px"
      top={top ? "14px" : undefined}
      bottom={top ? undefined : "14px"}
      left={left ? "14px" : undefined}
      right={left ? undefined : "14px"}
      borderTop={top ? edge : undefined}
      borderBottom={top ? undefined : edge}
      borderLeft={left ? edge : undefined}
      borderRight={left ? undefined : edge}
      zIndex={3}
    />
  );
};

/**
 * Camera-style running timecode (HH:MM:SS:FF at 25fps), updated without re-rendering.
 * @returns The timecode element.
 */
const Timecode = (): JSX.Element => {
  const text = useMotionValue("00:00:00:00");
  useAnimationFrame((time) => {
    const frames = Math.floor(time / 40);
    const pad = (n: number): string => String(n).padStart(2, "0");
    const secs = Math.floor(frames / 25);
    text.set(
      `${pad(Math.floor(secs / 3600))}:${pad(Math.floor(secs / 60) % 60)}:${pad(secs % 60)}:${pad(frames % 25)}`
    );
  });
  return (
    <Text
      as={motion.span}
      {...hudTextProps}
    >
      {text as unknown as ReactNode}
    </Text>
  );
};

/**
 * Fade-and-rise entrance for the text under the frame, staggered by index.
 * @param index - Position in the stagger order.
 * @param show - Whether the entrance should play.
 * @returns Motion props for a motion element.
 */
const riseIn = (index: number, show: boolean): MotionProps => ({
  initial: { opacity: 0, y: 24 },
  animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  transition: { duration: 0.8, ease: EASE, delay: 0.55 + index * 0.1 }
});

const FRAME_CLOSED = `inset(49% 0% 49% 0% round ${FRAME_RADIUS})`;
const FRAME_OPEN = `inset(0% 0% 0% 0% round ${FRAME_RADIUS})`;

const TAGLINE_MOBILE: TextProps = {
  fontSize: "34px",
  fontWeight: 600,
  letterSpacing: "-1.6px",
  lineHeight: "36px"
};

type MobileHeroProps = {
  video: JSX.Element;
  isReady: boolean;
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
};

/**
 * Phone hero: the video sits in a camera-viewfinder frame that opens like an eyelid,
 * with the tagline, intro and a full-width CTA underneath.
 * @param root0 - Component props.
 * @param root0.video - The shared hero video element.
 * @param root0.isReady - Whether the preloader is done and the intro may play.
 * @param root0.scale - Scroll-driven scale of the whole hero.
 * @param root0.opacity - Scroll-driven opacity of the whole hero.
 * @returns The mobile hero.
 */
const MobileHero = ({ video, isReady, scale, opacity }: MobileHeroProps): JSX.Element => {
  const { t } = useI18n();
  const { hero } = useCopy("home");
  const { hud } = hero;

  return (
    <Box
      position="sticky"
      top={0}
      h="100svh"
      overflow="hidden"
      zIndex={1}
      bg={BG}
    >
      <motion.div
        style={{ height: "100%", scale, opacity, transformOrigin: "center top" }}
      >
        <Flex
          direction="column"
          h="100%"
          px={4}
          pt="108px"
          pb={5}
          gap={4}
        >
          {/* The frame opens from a thin slit, like an eyelid, once the preloader is gone. */}
          <motion.div
            style={{
              position: "relative",
              flex: 1,
              minHeight: 240,
              borderRadius: FRAME_RADIUS,
              overflow: "hidden",
              background: HERO_BG,
              border: "1px solid rgba(255,255,255,0.08)"
            }}
            initial={{ clipPath: FRAME_CLOSED }}
            animate={{ clipPath: isReady ? FRAME_OPEN : FRAME_CLOSED }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
          >
            {video}
            <Box
              position="absolute"
              inset={0}
              zIndex={1}
              pointerEvents="none"
              bg="radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)"
            />

            <CornerBracket corner="tl" />
            <CornerBracket corner="tr" />
            <CornerBracket corner="bl" />
            <CornerBracket corner="br" />

            <Flex
              position="absolute"
              top="20px"
              left="40px"
              right="40px"
              justify="space-between"
              zIndex={3}
            >
              <HStack gap="6px">
                <motion.div
                  style={{ width: 7, height: 7, borderRadius: "50%", background: ACCENT }}
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
                <Text {...hudTextProps}>{hud.rec}</Text>
              </HStack>
              <Timecode />
            </Flex>

            <Flex
              position="absolute"
              bottom="20px"
              left="40px"
              right="40px"
              justify="space-between"
              align="flex-end"
              zIndex={3}
            >
              <Box>
                <Text {...hudTextProps}>{hud.name}</Text>
                <Text
                  {...hudTextProps}
                  color={GRAY}
                >
                  {hud.role}
                </Text>
              </Box>
              <Text
                {...hudTextProps}
                color={GRAY}
              >
                {hud.location}
              </Text>
            </Flex>
          </motion.div>

          <motion.div {...riseIn(0, isReady)}>
            <Text
              {...TAGLINE_MOBILE}
              color={GRAY}
            >
              {hero.taglineLines[0]} {hero.taglineLines[1]}
            </Text>
            <Text
              {...TAGLINE_MOBILE}
              color={LIGHT}
            >
              {hero.taglineLines[2]}{" "}
              <Text
                as="span"
                color={ACCENT}
              >
                {hero.taglineLines[3]}
              </Text>
            </Text>
          </motion.div>

          <motion.div {...riseIn(1, isReady)}>
            <Text
              fontSize="17px"
              fontWeight={600}
              letterSpacing="-0.5px"
              lineHeight="22px"
              color={LIGHT}
              maxW="340px"
            >
              {t("home:hero.intro.line1")} {t("home:hero.intro.line2")}
              <Text
                as="span"
                color={DIM}
              >
                {t("home:hero.intro.line2Muted")} {t("home:hero.intro.line3")}
              </Text>
            </Text>
          </motion.div>

          <motion.div {...riseIn(2, isReady)}>
            <Flex
              as={Link}
              to={paths.public.contact}
              position="relative"
              align="center"
              justify="space-between"
              w="100%"
              px={6}
              py="14px"
              border={`2px solid ${ACCENT}`}
              borderRadius="full"
              bg={ACCENT_FILL}
              color={ACCENT}
              fontSize="17px"
              fontWeight={600}
              letterSpacing="1px"
              textTransform="uppercase"
              overflow="hidden"
              sx={startProjectSx}
            >
              <span>{t("home:hero.cta")}</span>
              <Icon
                as={Icons.arrowUpRight}
                boxSize={5}
                position="relative"
                zIndex={1}
              />
            </Flex>
          </motion.div>
        </Flex>
      </motion.div>
    </Box>
  );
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
  const isMobile = useBreakpointValue({ base: true, md: false }, { ssr: false }) ?? false;

  const heroScale = useTransform(
    scrollY,
    (v) => 1 - Math.min(v / window.innerHeight, 1) * 0.08
  );
  const heroOpacity = useTransform(
    scrollY,
    (v) => 1 - Math.min(v / (window.innerHeight * 0.75), 1)
  );

  // iOS Safari only autoplays when the muted attribute is in the DOM, which React doesn't set.
  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
    }
  }, [isMobile]);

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
  }, [isPreloaderDone, isMobile]);

  const video = (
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
      objectPosition={{ base: "50% 45%", md: "50% 50%" }}
      zIndex={0}
    />
  );

  if (isMobile) {
    return (
      <MobileHero
        video={video}
        isReady={isPreloaderDone}
        scale={heroScale}
        opacity={heroOpacity}
      />
    );
  }

  return (
    <Box
      position="sticky"
      top={0}
      h="100vh"
      overflow="hidden"
      zIndex={1}
      bg={HERO_BG}
    >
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
        {video}

        <Box
          position="absolute"
          top={{ base: "140px", md: "150px" }}
          right={6}
          zIndex={3}
          textAlign="right"
        >
          {hero.taglineLines.map((line, i) => (
            <Text
              key={line}
              {...taglineTextProps}
              color={TAGLINE_COLORS[i]}
            >
              {line}
            </Text>
          ))}
        </Box>

        <Box
          position="absolute"
          bottom={{ base: "120px", md: "130px" }}
          left={6}
          zIndex={3}
        >
          <Text
            {...introTextProps}
            color={LIGHT}
            pl={{ base: 0, md: "40px" }}
          >
            {t("home:hero.intro.line1")}
          </Text>
          <Text {...introTextProps}>
            <Text
              as="span"
              color={LIGHT}
            >
              {t("home:hero.intro.line2")}
            </Text>
            <Text
              as="span"
              color={DIM}
            >
              {t("home:hero.intro.line2Muted")}
            </Text>
          </Text>
          <Text
            {...introTextProps}
            color={DIM}
          >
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
          <HStack
            as="span"
            gap={2}
            align="center"
          >
            <span>{t("home:hero.cta")}</span>
            <Icon
              as={Icons.arrowUpRight}
              ml={6}
              boxSize={5}
            />
          </HStack>
        </Box>
      </motion.div>
    </Box>
  );
};
