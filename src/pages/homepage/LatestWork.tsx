import { Box, Flex, HStack, Icon, Text } from "@chakra-ui/react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

import { Icons } from "../../theme/icons";

/* ─── Types & data ─────────────────────────────────────────── */

type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Lonely Knight",
    description:
      "Designed as a 2D action-adventure game, LonelyKnight challenged me to apply core C++ concepts in a real-world application.",
    image: "/projects/LonelyKnight.png"
  },
  {
    id: 2,
    name: "Next Match",
    description:
      "A Django REST framework project that manages CV uploads and ranks job positions based on relevance. ",
    image: "/projects/NextMatch.png"
  },
  {
    id: 3,
    name: "Scripted",
    description:
      " social media platform tailored for developers, offering features like post creation, commenting, liking, following, and direct messaging.",
    image: "/projects/Scripted.png"
  },
  {
    id: 4,
    name: "Aurora",
    description:
      "A Linux-based system monitoring tool for real-time diagnostics and activity tracking. Features CPU, memory, and disk monitoring with automated email alerts and USB automation capabilities.",
    image: "/projects/Aurora.png"
  }
];

/** Number of projects shown before the "More Projects" button is used. */
const INITIAL_COUNT = 3;

/** Gray used for the description text and the "View Project" cursor. */
const GRAY = "#8F8F8F";
const DARKGRAY = "#333333";

/* ─── Animation ─────────────────────────────────────────────── */

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/*
 * Push variant: new content rises from below and pushes the old content out upward.
 * Reversed when scrolling up.
 */
type PushState = { y: string; opacity: number; transition?: { duration: number; ease: typeof EASE } };

const pushVariants = {
  hidden: (dir: 1 | -1): PushState => ({
    y: dir > 0 ? "105%" : "-105%",
    opacity: 0
  }),
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1.05, ease: EASE }
  },
  exit: (dir: 1 | -1): PushState => ({
    y: dir > 0 ? "-105%" : "105%",
    opacity: 0,
    transition: { duration: 1.05, ease: EASE }
  })
};

/* Hover fill for the "More Projects" button — mirrors the homepage CTA. */
/* eslint-disable @typescript-eslint/naming-convention */
const moreProjectsSx = {
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "0%",
    background: "#FF4925",
    transition: "height 0.35s ease",
    zIndex: 0
  },
  "&:hover::before": { height: "100%" },
  "&:hover": { color: "#000", borderColor: DARKGRAY },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

/* ─── ViewProjectCursor ─────────────────────────────────────── */

/*
 * A pill that glides after the pointer (spring = the delayed "glide" feel) and
 * fades in only while an image is hovered. Outline, text and icon are all gray.
 */
const ViewProjectCursor = ({
  visible,
  x,
  y
}: {
  visible: boolean;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}): JSX.Element => (
  <motion.div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      x,
      y,
      translateX: "-50%",
      translateY: "-50%",
      pointerEvents: "none",
      zIndex: 9999
    }}
  >
    <HStack
      gap={2}
      px={5}
      py={3}
      border={`1.5px solid ${GRAY}`}
      borderRadius="full"
      bg="#0A0A0A"
      color="#fff"
      fontSize="14px"
      fontWeight={600}
      letterSpacing="1px"
      textTransform="uppercase"
      whiteSpace="nowrap"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.5)",
        transition: "opacity 0.25s ease, transform 0.25s ease"
      }}
    >
      <span>View Project</span>
      <Icon
        as={Icons.arrowUpRight}
        boxSize={4}
      />
    </HStack>
  </motion.div>
);

/* ─── AnimatedPhoto ─────────────────────────────────────────── */

/*
 * Each photo handles its own scale animation via useScroll: small on the way in,
 * biggest when centered, small again on the way out. The data-photo attribute is
 * used by the parent's IntersectionObserver.
 */
const AnimatedPhoto = ({
  project,
  isLast,
  onEnter,
  onLeave
}: {
  project: Project;
  isLast: boolean;
  onEnter: () => void;
  onLeave: () => void;
}): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Smooth out the raw scroll progress so the scale/radius glide behind the
  // scroll instead of snapping to it instantly.
  const smoothProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 90, mass: 1 });

  // 0 = entering, 0.5 = centered, 1 = leaving → grow then shrink.
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.74, 0.96, 0.74]);
  const borderRadius = useTransform(smoothProgress, [0, 0.5, 1], ["32px", "14px", "32px"]);

  return (
    <Box
      ref={ref}
      data-photo="true"
      h="100vh"
      display="flex"
      alignItems="center"
      pt="7vh"
      pb={isLast ? "30vh" : "calc(20vh + 50px)"}
    >
      {/*
       * Hover handlers live on the scaled visual box itself (not the 100vh
       * wrapper) so the "View Project" cursor only appears over the actual
       * image, never over the surrounding empty scroll space.
       */}
      <motion.div
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        style={{
          scale,
          borderRadius,
          width: "100%",
          overflow: "hidden",
          boxShadow: "0 32px 64px rgba(0,0,0,0.65)",
          cursor: "none"
        }}
      >
        <Box
          as="img"
          src={project.image}
          alt={project.name}
          w="100%"
          display="block"
          style={{ aspectRatio: "3 / 3", objectFit: "cover" }}
        />
      </motion.div>
    </Box>
  );
};

/* ─── Main component ────────────────────────────────────────── */

/**
 * Scroll-driven portfolio section. Left panel stays sticky; photos stack on the right.
 * @returns The LatestWork section JSX element.
 */
export const LatestWork = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, INITIAL_COUNT);

  // Custom "View Project" cursor — spring gives the delayed glide feeling.
  const [hovering, setHovering] = useState(false);
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const springX = useSpring(rawX, { damping: 22, stiffness: 140, mass: 0.6 });
  const springY = useSpring(rawY, { damping: 22, stiffness: 140, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent): void => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    globalThis.addEventListener("mousemove", move);
    return (): void => globalThis.removeEventListener("mousemove", move);
  }, [rawX, rawY]);

  // IntersectionObserver: update active project when a photo is 50%+ in view.
  // Re-runs when projects are revealed so the new photos are observed too.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const els = Array.from(root.querySelectorAll("[data-photo]"));
    const observers = els.map((el, index) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (index !== activeIndexRef.current) {
              setDirection(index > activeIndexRef.current ? 1 : -1);
              activeIndexRef.current = index;
              setActiveIndex(index);
            }
          }
        },
        { threshold: 0.5, rootMargin: "0px 0px 20px 0px" }
      );
      obs.observe(el);
      return obs;
    });

    return (): void => observers.forEach(o => o.disconnect());
  }, [showAll]);

  const project = PROJECTS[activeIndex];

  return (
    <Box ref={sectionRef} position="relative" bg="#0A0A0A">

      {/* Floating "View Project" cursor */}
      <ViewProjectCursor visible={hovering} x={springX} y={springY} />

      {/* ── Section title (NARCIS-style) ── */}
      <Flex justify="center" pt={20} pb={12} overflow="visible">
        <Box position="relative" display="inline-block">
          <Text
            fontFamily="heading"
            fontSize={{ base: "4.5rem", md: "11rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={1}
            letterSpacing="0.02em"
            color="#CACACA"
          >
            LATEST WORK
          </Text>
          {/* (04) positioned like the ® on NARCIS — small, above the text */}
          <Text
            position="absolute"
            top="-1.1rem"
            right={{ base: "-2rem", md: "-2.8rem" }}
            fontFamily="body"
            fontSize={{ base: "0.75rem", md: "0.9rem" }}
            fontWeight={400}
            color="#CACACA"
            lineHeight={1.4}
          >
            ({String(PROJECTS.length).padStart(2, "0")})
          </Text>
        </Box>
      </Flex>

      {/* ── Two-column layout ── */}
      <Flex px={{ base: "80px", md: "200px" }} gap={{ base: 8, md: 14 }} align="flex-start">

        {/* ── LEFT: sticky info panel ── */}
        <Box
          position="sticky"
          top="55px"
          h="100vh"
          w={{ base: "45%", md: "38%" }}
          flexShrink={0}
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          overflow="hidden"
          pt="8vh"
          pb="calc(20vh + 50px)"
          pl={{ base: "24px", md: "48px" }}
        >
          {/* Top group: number + nav */}
          <Box>
            {/* Large project number — slot-machine push animation */}
            <Box position="relative" overflow="hidden" h={{ base: "6rem", md: "8.5rem" }} mb={6}>
              <AnimatePresence mode="sync" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={pushVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{ position: "absolute", width: "100%" }}
                >
                  <Text
                    fontFamily="heading"
                    fontSize={{ base: "6rem", md: "8.5rem" }}
                    fontWeight={900}
                    color="#333333"
                    lineHeight={1}
                    letterSpacing="-0.03em"
                  >
                    {String(project.id).padStart(2, "0")}.
                  </Text>
                </motion.div>
              </AnimatePresence>
            </Box>

            {/* Nav list — active item line expands and lights up */}
            <Flex direction="column" gap={4}>
              {visibleProjects.map((p, i) => (
                <Flex key={p.id} align="center" gap={3}>
                  <Box
                    h="1.5px"
                    bg={i === activeIndex ? "#fff" : "#444"}
                    flexShrink={0}
                    style={{
                      width: i === activeIndex ? "28px" : "10px",
                      transition: "width 0.35s ease, background-color 0.35s ease"
                    }}
                  />
                  <Text
                    fontFamily="body"
                    fontSize={i === activeIndex ? "0.9rem" : "0.8rem"}
                    color={i === activeIndex ? "#fff" : "#444"}
                    fontWeight={i === activeIndex ? 600 : 400}
                    lineHeight={1}
                    style={{ transition: "color 0.35s ease, font-size 0.35s ease" }}
                  >
                    {p.name}
                  </Text>
                </Flex>
              ))}
            </Flex>
          </Box>

          {/* Bottom: project name + description — push animation */}
          <Box position="relative" overflow="hidden" minH="140px">
            <AnimatePresence mode="sync" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={pushVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ position: "absolute", width: "100%" }}
              >
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "1.8rem", md: "2.5rem" }}
                  fontWeight={700}
                  color="#fff"
                  lineHeight={1.05}
                  letterSpacing="-0.025em"
                  mb={3}
                >
                  {project.name}
                </Text>
                <Text
                  fontFamily="body"
                  fontSize="1.05rem"
                  color={GRAY}
                  lineHeight={1.7}
                >
                  {project.description}
                </Text>
              </motion.div>
            </AnimatePresence>
          </Box>
        </Box>

        {/* ── RIGHT: photos stacked ── */}
        <Box flex={1}>
          {visibleProjects.map((p, i) => (
            <AnimatedPhoto
              key={p.id}
              project={p}
              isLast={i === visibleProjects.length - 1}
              onEnter={(): void => setHovering(true)}
              onLeave={(): void => setHovering(false)}
            />
          ))}
        </Box>
      </Flex>

      {/* ── "More Projects" button — wide, centered, homepage-style hover ── */}
      {!showAll && PROJECTS.length > INITIAL_COUNT && (
        <Flex justify="center" pb="100px">
          <Box
            as="button"
            onClick={(): void => setShowAll(true)}
            position="relative"
            w="616px"
            py={4}
            textAlign="center"
            border={`0.1px solid ${DARKGRAY}`}
            borderRadius="full"
            bg="#0A0A0A"
            color="#FF4925"
            fontSize="14px"
            fontWeight={700}
            letterSpacing="0.1px"
            textTransform="uppercase"
            cursor="pointer"
            overflow="hidden"
            sx={moreProjectsSx}
          >
            <Box as="span">More Projects</Box>
          </Box>
        </Flex>
      )}
    </Box>
  );
};