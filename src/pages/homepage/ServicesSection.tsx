import { Box, Flex, HStack, Text, useBreakpointValue } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import type { JSX, ReactNode } from "react";
import { useState, useSyncExternalStore } from "react";

import { useCopy, useI18n } from "../../hooks";
import {
  ACCENT,
  BG,
  DIM,
  EASE,
  GRAY,
  LIGHT,
  NUMBER_GREY,
  PAGE_PAD,
  WIDE
} from "../../theme/tokens";

type Service = {
  id: number;
  title: string;
  titleLines: string[];
  tagline: string;
  tags: string[];
  image: string;
};

/** Non-text service data, merged by index with the copy in home.json (services.items). */
const SERVICE_MEDIA = [
  { id: 1, image: "/photos/web.avif" }, // Websites & Landing Pages
  { id: 2, image: "/photos/motion.avif" }, // Full-Stack Web Apps: building blocks
  { id: 3, image: "/projects/Aurora.webp" }, // Frontend Development: a real dashboard I built
  { id: 4, image: "/photos/social.avif" } // WordPress & Content
];

const ROW_HOVER_BG = "#181818";
const NUMBER_COLOR = NUMBER_GREY;
const DIVIDER_COLOR = "rgba(255,255,255,0.16)";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

const subscribeToHoverQuery = (onChange: () => void): (() => void) => {
  const mq = globalThis.matchMedia(HOVER_QUERY);
  mq.addEventListener("change", onChange);
  return (): void => mq.removeEventListener("change", onChange);
};

const getCanHover = (): boolean => globalThis.matchMedia(HOVER_QUERY).matches;

/**
 * Server snapshot: assume a hover-capable pointer when there is no window.
 * @returns Always true.
 */
const getServerCanHover = (): boolean => true;

/**
 * Whether the pointer supports true hover (desktop mouse/trackpad) vs a
 * coarse touch pointer. Rows switch between hover-to-expand and tap-to-toggle
 * based on this instead of relying on synthetic touch->mouse events, which
 * would otherwise fight with tap and cause the row to flicker.
 * @returns True when the device has a fine, hover-capable pointer.
 */
const useCanHover = (): boolean =>
  useSyncExternalStore(subscribeToHoverQuery, getCanHover, getServerCanHover);

/**
 * Hairline divider that draws in left to right the first time it scrolls into view.
 * @param root0 - Component props.
 * @param root0.edge - Which edge of the parent the line sits on.
 * @param root0.delay - Seconds before the line starts drawing.
 * @returns The animated line.
 */
const DrawnLine = ({
  edge,
  delay = 0
}: {
  edge: "top" | "bottom";
  delay?: number;
}): JSX.Element => (
  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      [edge]: 0,
      height: "1px",
      background: DIVIDER_COLOR,
      transformOrigin: "left center"
    }}
  />
);

/*
 * Grows from a single point outward in every direction (scale 0 -> 1 with a
 * centered transform-origin), rather than sliding or fading in.
 */
const ServiceImage = ({
  src,
  alt,
  width,
  height
}: {
  src: string;
  alt: string;
  width: string;
  height: string;
}): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0 }}
    transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
    style={{
      width,
      height,
      borderRadius: "16px",
      flexShrink: 0,
      transformOrigin: "center center",
      overflow: "hidden",
      boxShadow: "0 24px 48px rgba(0,0,0,0.55)"
    }}
  >
    <Box
      as="img"
      loading="lazy"
      decoding="async"
      src={src}
      alt={alt}
      w="100%"
      h="100%"
      display="block"
      style={{ objectFit: "cover" }}
    />
  </motion.div>
);

/*
 * Masks content and slides it up from below on enter / back down on exit —
 * the same "slot machine" reveal used for the Latest Work numbers.
 */
const SlotReveal = ({
  children,
  delay = 0
}: {
  children: ReactNode;
  delay?: number;
}): JSX.Element => (
  <Box overflow="hidden">
    <motion.div
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      exit={{ y: "110%" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  </Box>
);

const ServiceRow = ({
  service,
  index,
  isLast,
  isActive,
  collapsedHeight,
  expandedHeight,
  onEnter,
  onClick
}: {
  service: Service;
  index: number;
  isLast: boolean;
  isActive: boolean;
  collapsedHeight: number;
  expandedHeight: number;
  onEnter?: () => void;
  onClick?: () => void;
}): JSX.Element => {
  const revealDelay = index * 0.08;
  // Row layout: number | image | text. The text starts where the image's right
  // padding ends, so the collapsed title lines up with the expanded one. Spacing
  // grows with the screen and reaches the original design at 1920px.
  const desktop = useBreakpointValue({
    base: { numberPl: 24, imagePl: 100, imageW: 240, imagePr: 24 },
    md: { numberPl: 80, imagePl: 240, imageW: 320, imagePr: 60 },
    lg: { numberPl: 140, imagePl: 300, imageW: 360, imagePr: 80 },
    xl: { numberPl: 200, imagePl: 400, imageW: 400, imagePr: 90 },
    [WIDE]: { numberPl: 200, imagePl: 500, imageW: 420, imagePr: 100 }
  }) ?? { numberPl: 200, imagePl: 500, imageW: 420, imagePr: 100 };

  // Shared top offset so the number, the idle/expanded title, and the image
  // all line up along the same top edge instead of being vertically centered.
  const rowTopPad = useBreakpointValue({ base: "24px", md: "40px" }) ?? "40px";

  const numberPl = `${desktop.numberPl}px`;
  const numberIdleSize = useBreakpointValue({ base: "1.5rem", md: "2rem" }) ?? "2rem";
  const numberActiveSize = useBreakpointValue({ base: "2.25rem", md: "3rem" }) ?? "3rem";
  const rowTopPadNum = useBreakpointValue({ base: 24, md: 40 }) ?? 40;
  // Roughly centers the idle-size number within the collapsed row height
  // (lineHeight is 1, so the text block height ≈ its font size in px).
  const numberIdleOffset =
    useBreakpointValue({ base: (110 - 24) / 2, md: (140 - 32) / 2 }) ?? (140 - 32) / 2;
  const imagePl = `${desktop.imagePl}px`;
  const imagePr = `${desktop.imagePr}px`;
  const imageWidth = `${desktop.imageW}px`;
  const imageHeight = useBreakpointValue({ base: "170px", md: "280px" }) ?? "280px";
  // Mobile: text starts after the number. Desktop: right where the image's own padding ends.
  const isMobile = useBreakpointValue({ base: true, md: false }) ?? false;
  const textPl = isMobile
    ? "76px"
    : `${desktop.imagePl + desktop.imageW + desktop.imagePr}px`;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      onMouseEnter={onEnter}
      onClick={onClick}
      onKeyDown={(e): void => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{ height: isActive ? expandedHeight : collapsedHeight }}
      whileHover={{ backgroundColor: ROW_HOVER_BG }}
      transition={{
        height: { duration: 1.1, ease: EASE },
        backgroundColor: { duration: 0.3, ease: "easeOut" }
      }}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "default"
      }}
    >
      {/* Bottom border — draws in left to right as the row scrolls into view.
          Skipped on the last row; nothing follows it, so it shouldn't get a
          trailing divider. */}
      {!isLast && (
        <DrawnLine
          edge="bottom"
          delay={revealDelay}
        />
      )}

      {/* Number — persists across collapsed/expanded. Centered while idle,
          glides up to line up with the image/title top edge on hover. */}
      <Box
        position="absolute"
        left={numberPl}
        top={0}
        bottom={0}
        zIndex={2}
        pointerEvents="none"
      >
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE, delay: revealDelay + 0.1 }}
        >
          <motion.div
            animate={{
              fontSize: isActive ? numberActiveSize : numberIdleSize,
              y: isActive ? rowTopPadNum : numberIdleOffset
            }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{
              fontWeight: 600,
              color: NUMBER_COLOR,
              lineHeight: 1,
              letterSpacing: "-0.05em"
            }}
          >
            {String(service.id).padStart(2, "0")}
            <Box
              as="span"
              color={ACCENT}
            >
              .
            </Box>
          </motion.div>
        </motion.div>
      </Box>

      {/* Collapsed title — fades/slides away on hover, number stays put. Left
          edge lines up with the expanded heading's left edge (textPl). */}
      <motion.div
        animate={{ opacity: isActive ? 0 : 1, y: isActive ? -24 : 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          paddingTop: rowTopPad,
          paddingLeft: textPl,
          paddingRight: "40px",
          pointerEvents: "none"
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE, delay: revealDelay + 0.15 }}
        >
          <Text
            fontWeight={600}
            fontSize={{ base: "22px", md: "32px" }}
            letterSpacing="-0.05em"
            color={LIGHT}
            whiteSpace="nowrap"
          >
            {service.title}
          </Text>
        </motion.div>
      </motion.div>

      {/* Expanded content — image sits between the number and text, text slot-reveals on the right */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Flex
              h="100%"
              direction={{ base: "column", md: "row" }}
              align="flex-start"
              justify="flex-start"
              gap={{ base: 4, md: 0 }}
              pt={rowTopPad}
              pr="40px"
              pb={{ base: 5, md: 0 }}
            >
              <Box
                flexShrink={0}
                pl={imagePl}
                pr={imagePr}
              >
                <ServiceImage
                  src={service.image}
                  alt={service.title}
                  width={imageWidth}
                  height={imageHeight}
                />
              </Box>

              <Flex
                flex={1}
                direction="column"
                align="flex-start"
                textAlign="left"
                justify="flex-start"
                gap={2}
              >
                <SlotReveal delay={0.15}>
                  {service.titleLines.map((line) => (
                    <Text
                      key={line}
                      fontWeight={600}
                      fontSize={{ base: "2rem", md: "56px" }}
                      lineHeight={1}
                      letterSpacing="-0.06em"
                      color={LIGHT}
                    >
                      {line}
                    </Text>
                  ))}
                </SlotReveal>

                <SlotReveal delay={0.3}>
                  <Text
                    fontSize="1rem"
                    color={GRAY}
                    mt={1}
                  >
                    {service.tagline}
                  </Text>
                </SlotReveal>

                <SlotReveal delay={0.45}>
                  <HStack
                    gap={3}
                    mt={{ base: 5, md: "100px" }}
                    justify="flex-start"
                    flexWrap="wrap"
                  >
                    {service.tags.map((tag) => (
                      <Box
                        key={tag}
                        px={5}
                        py={2}
                        border={`1px solid ${GRAY}`}
                        borderRadius="full"
                        fontSize="0.95rem"
                        color={GRAY}
                        whiteSpace="nowrap"
                      >
                        {tag}
                      </Box>
                    ))}
                  </HStack>
                </SlotReveal>
              </Flex>
            </Flex>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/**
 * "How We Can Help" accordion — collapsed rows expand into a full preview
 * (image, tagline, tags) on hover (desktop) or tap (touch).
 * @returns The ServicesSection JSX element.
 */
export const ServicesSection = (): JSX.Element => {
  const { t } = useI18n();
  const { services: servicesCopy } = useCopy("home");
  const services: Service[] = SERVICE_MEDIA.map((media, i) => ({
    ...media,
    ...servicesCopy.items[i]
  }));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const canHover = useCanHover();

  const collapsedHeight = useBreakpointValue({ base: 110, md: 140 }) ?? 140;
  const expandedHeight = useBreakpointValue({ base: 540, md: 380 }) ?? 380;

  return (
    <Box
      position="relative"
      bg={BG}
      w="100%"
    >
      <Flex
        justify={{ base: "flex-start", md: "center" }}
        px={{ base: PAGE_PAD.base, md: 0 }}
        pt={{ base: 14, md: 20 }}
        pb={{ base: 10, md: 12 }}
        overflow="visible"
      >
        <Box
          position="relative"
          display="flex"
          flexDirection={{ base: "column-reverse", md: "row" }}
        >
          <Text
            fontFamily="heading"
            fontSize={{ base: "2.8rem", md: "7.5rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={1}
            letterSpacing="0.02em"
            color={LIGHT}
            textAlign={{ base: "left", md: "center" }}
          >
            {t("home:services.heading")}
          </Text>
          <Text
            position={{ base: "static", md: "absolute" }}
            top="-1.1rem"
            right="-6.5rem"
            mb={{ base: 3, md: 0 }}
            fontSize={{ base: "13px", md: "0.9rem" }}
            fontWeight={{ base: 700, md: 400 }}
            letterSpacing={{ base: "0.06em", md: "normal" }}
            color={{ base: DIM, md: LIGHT }}
            lineHeight={1.4}
          >
            {t("home:services.tag")}
          </Text>
        </Box>
      </Flex>

      <Box
        position="relative"
        onMouseLeave={canHover ? (): void => setActiveIndex(null) : undefined}
        pb={{ base: 16, md: 24 }}
      >
        <DrawnLine edge="top" />
        {services.map((service, i) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={i}
            isLast={i === services.length - 1}
            isActive={activeIndex === i}
            collapsedHeight={collapsedHeight}
            expandedHeight={expandedHeight}
            onEnter={canHover ? (): void => setActiveIndex(i) : undefined}
            onClick={
              canHover
                ? undefined
                : (): void => setActiveIndex((prev) => (prev === i ? null : i))
            }
          />
        ))}
      </Box>
    </Box>
  );
};
