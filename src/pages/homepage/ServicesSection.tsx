import { Box, Flex, HStack, Text, useBreakpointValue } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import type { JSX, ReactNode } from "react";
import { useEffect, useState } from "react";

/* ─── Types & data ─────────────────────────────────────────── */

type Service = {
  id: number;
  title: string;
  titleLines: string[];
  tagline: string;
  tags: string[];
  image: string;
};

const SERVICES: Service[] = [
  {
    id: 1,
    title: "Web Design & Development",
    titleLines: ["Web Design &", "Development"],
    tagline: "Logos, colors, type, your brand, fully alive.",
    tags: ["Responsive Design", "Interaction Design", "CMS Integration", "SEO Optimization"],
    image: "/photos/web.avif"
  },
  {
    id: 2,
    title: "Branding",
    titleLines: ["Branding"],
    tagline: "Identity systems that make you instantly recognizable.",
    tags: ["Logo Design", "Visual Identity", "Brand Guidelines", "Art Direction"],
    image: "/photos/brand.avif"
  },
  {
    id: 3,
    title: "Social Media",
    titleLines: ["Social", "Media"],
    tagline: "Content and strategy that keeps your audience engaged.",
    tags: ["Content Strategy", "Community Management", "Paid Campaigns", "Analytics"],
    image: "/photos/social.avif"
  },
  {
    id: 4,
    title: "Motion Design",
    titleLines: ["Motion", "Design"],
    tagline: "Animation and video that bring your story to life.",
    tags: ["2D Animation", "Video Editing", "Micro-interactions", "Storyboarding"],
    image: "/photos/motion.avif"
  }
];

const GRAY = "#8F8F8F";
const ACCENT = "#FF4925";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/* ─── useCanHover ───────────────────────────────────────────── */

/*
 * Whether the pointer supports true hover (desktop mouse/trackpad) vs a
 * coarse touch pointer. Rows switch between hover-to-expand and tap-to-toggle
 * based on this instead of relying on synthetic touch->mouse events, which
 * would otherwise fight with tap and cause the row to flicker.
 */
const useCanHover = (): boolean => {
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const mq = globalThis.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const handler = (e: MediaQueryListEvent): void => setCanHover(e.matches);
    mq.addEventListener("change", handler);
    return (): void => mq.removeEventListener("change", handler);
  }, []);

  return canHover;
};

/* ─── ServiceImage ──────────────────────────────────────────── */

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
    <Box as="img" src={src} alt={alt} w="100%" h="100%" display="block" style={{ objectFit: "cover" }} />
  </motion.div>
);

/* ─── SlotReveal ────────────────────────────────────────────── */

/*
 * Masks content and slides it up from below on enter / back down on exit —
 * the same "slot machine" reveal used for the Latest Work numbers.
 */
const SlotReveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }): JSX.Element => (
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

/* ─── ServiceRow ────────────────────────────────────────────── */

const ROW_HOVER_BG = "#181818";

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
  // Image sits between the number and text; text starts right where the
  // image's own right padding ends, so the idle title (below) can line up
  // with it exactly instead of being anchored independently from the right.
  // Pushed 300px further right than the number so the image never overlaps it.
  const IMAGE_PL_MD = 500;
  const IMAGE_PR_MD = 100;
  const IMAGE_W_MD = 420;

  // Shared top offset so the number, the idle/expanded title, and the image
  // all line up along the same top edge instead of being vertically centered.
  const rowTopPad = useBreakpointValue({ base: "24px", md: "40px" }) ?? "40px";

  const numberPl = useBreakpointValue({ base: "24px", md: "200px" }) ?? "200px";
  const numberIdleSize = useBreakpointValue({ base: "1.5rem", md: "2rem" }) ?? "2rem";
  const numberActiveSize = useBreakpointValue({ base: "2.25rem", md: "3rem" }) ?? "3rem";
  const rowTopPadNum = useBreakpointValue({ base: 24, md: 40 }) ?? 40;
  // Roughly centers the idle-size number within the collapsed row height
  // (lineHeight is 1, so the text block height ≈ its font size in px).
  const numberIdleOffset = useBreakpointValue({ base: (110 - 24) / 2, md: (140 - 32) / 2 }) ?? (140 - 32) / 2;
  const imagePl = useBreakpointValue({ base: "100px", md: `${IMAGE_PL_MD}px` }) ?? `${IMAGE_PL_MD}px`;
  const imagePr = useBreakpointValue({ base: "24px", md: `${IMAGE_PR_MD}px` }) ?? `${IMAGE_PR_MD}px`;
  const imageWidth = useBreakpointValue({ base: "240px", md: `${IMAGE_W_MD}px` }) ?? `${IMAGE_W_MD}px`;
  const imageHeight = useBreakpointValue({ base: "170px", md: "280px" }) ?? "280px";
  const textPl = useBreakpointValue({ base: "24px", md: `${IMAGE_PL_MD + IMAGE_W_MD + IMAGE_PR_MD}px` })
    ?? `${IMAGE_PL_MD + IMAGE_W_MD + IMAGE_PR_MD}px`;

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
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE, delay: revealDelay }}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "1px",
            background: "rgba(255,255,255,0.16)",
            transformOrigin: "left center"
          }}
        />
      )}

      {/* Number — persists across collapsed/expanded. Centered while idle,
          glides up to line up with the image/title top edge on hover. */}
      <Box position="absolute" left={numberPl} top={0} bottom={0} zIndex={2} pointerEvents="none">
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
            style={{ fontWeight: 900, color: "#4a4a4a", lineHeight: 1 }}
          >
            {String(service.id).padStart(2, "0")}
            <Box as="span" color={ACCENT}>.</Box>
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
            fontWeight={800}
            fontSize={{ base: "1.25rem", md: "1.85rem" }}
            letterSpacing="-0.01em"
            color="#CACACA"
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
              <Box flexShrink={0} pl={imagePl} pr={imagePr}>
                <ServiceImage src={service.image} alt={service.title} width={imageWidth} height={imageHeight} />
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
                  {service.titleLines.map(line => (
                    <Text
                      key={line}
                      fontWeight={900}
                      fontSize={{ base: "1.9rem", md: "2.75rem" }}
                      lineHeight={0.98}
                      letterSpacing="-0.02em"
                      color="#CACACA"
                    >
                      {line}
                    </Text>
                  ))}
                </SlotReveal>

                <SlotReveal delay={0.3}>
                  <Text fontSize="1rem" color={GRAY} mt={1}>
                    {service.tagline}
                  </Text>
                </SlotReveal>

                <SlotReveal delay={0.45}>
                  <HStack gap={3} mt="100px" justify="flex-start" flexWrap="wrap">
                    {service.tags.map(tag => (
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

/* ─── Main component ────────────────────────────────────────── */

/**
 * "How We Can Help" accordion — collapsed rows expand into a full preview
 * (image, tagline, tags) on hover (desktop) or tap (touch).
 * @returns The ServicesSection JSX element.
 */
export const ServicesSection = (): JSX.Element => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const canHover = useCanHover();

  const collapsedHeight = useBreakpointValue({ base: 110, md: 140 }) ?? 140;
  const expandedHeight = useBreakpointValue({ base: 540, md: 380 }) ?? 380;

  return (
    <Box position="relative" bg="#0A0A0A" w="100%">
      {/* ── Section title (NARCIS-style, matches Latest Work) ── */}
      <Flex justify="center" pt={20} pb={12} overflow="visible">
        <Box position="relative" display="inline-block">
          <Text
            fontFamily="heading"
            fontSize={{ base: "3.4rem", md: "7.5rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={1}
            letterSpacing="0.02em"
            color="#CACACA"
            textAlign="center"
          >
            HOW I CAN HELP
          </Text>
          <Text
            position="absolute"
            top="-1.1rem"
            right={{ base: "-4.5rem", md: "-6.5rem" }}
            fontSize={{ base: "0.75rem", md: "0.9rem" }}
            fontWeight={400}
            color="#CACACA"
            lineHeight={1.4}
          >
            (SERVICES)
          </Text>
        </Box>
      </Flex>

      {/* ── Accordion list ── */}
      <Box
        position="relative"
        onMouseLeave={canHover ? (): void => setActiveIndex(null) : undefined}
        pb={{ base: 16, md: 24 }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "1px",
            background: "rgba(255,255,255,0.16)",
            transformOrigin: "left center"
          }}
        />
        {SERVICES.map((service, i) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={i}
            isLast={i === SERVICES.length - 1}
            isActive={activeIndex === i}
            collapsedHeight={collapsedHeight}
            expandedHeight={expandedHeight}
            onEnter={canHover ? (): void => setActiveIndex(i) : undefined}
            onClick={canHover ? undefined : (): void => setActiveIndex(prev => (prev === i ? null : i))}
          />
        ))}
      </Box>
    </Box>
  );
};