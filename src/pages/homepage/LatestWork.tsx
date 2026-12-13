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
import { Link } from "react-router-dom";

import { PillButton } from "../../components/common";
import { useI18n } from "../../hooks";
import type { TypedT } from "../../i18n/hooks";
import { paths, workPath } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";
import {
  BG,
  DIM,
  EASE,
  GRAY,
  LIGHT,
  NUMBER_GREY,
  PAGE_PAD,
  WIDE
} from "../../theme/tokens";

import type { ProjectWithCopy } from "./projects";
import { useProjects } from "./projects";

/*
 * Push variant: new content rises from below and pushes the old content out upward.
 * Reversed when scrolling up.
 */
type PushState = {
  y: string;
  opacity: number;
  transition?: { duration: number; ease: typeof EASE };
};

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

/**
 * Accessible "View <project>" label for the project image links.
 * @param t - The translate function.
 * @param name - The project's name.
 * @returns The translated label.
 */
const viewLabel = (t: TypedT, name: string): string =>
  t("works:latest.viewLabel", { name, interpolation: { escapeValue: false } });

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
}): JSX.Element => {
  const { t } = useI18n();
  return (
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
        bg={BG}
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
        <span>{t("works:latest.viewProject")}</span>
        <Icon
          as={Icons.arrowUpRight}
          boxSize={4}
        />
      </HStack>
    </motion.div>
  );
};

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
  project: ProjectWithCopy;
  isLast: boolean;
  onEnter: () => void;
  onLeave: () => void;
}): JSX.Element => {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Smooth out the raw scroll progress so the scale/radius glide behind the
  // scroll instead of snapping to it instantly.
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 90,
    mass: 1
  });

  // 0 = entering, 0.5 = centered, 1 = leaving → grow then shrink.
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.74, 0.96, 0.74]);
  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    ["32px", "14px", "32px"]
  );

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
        <Link
          to={workPath(project.slug)}
          aria-label={viewLabel(t, project.name)}
          style={{ cursor: "none" }}
        >
          <Box
            as="img"
            loading="lazy"
            decoding="async"
            src={project.image}
            alt={project.name}
            w="100%"
            display="block"
            style={{ aspectRatio: "3 / 3", objectFit: "cover" }}
          />
        </Link>
      </motion.div>
    </Box>
  );
};

/*
 * Phones get a simple stacked list (image, then number, name and text) instead
 * of the sticky two-column scroll layout, which is too cramped below md.
 */
const MobileProjectList = ({
  projects
}: {
  projects: ProjectWithCopy[];
}): JSX.Element => {
  const { t } = useI18n();
  return (
    <Flex
      direction="column"
      gap={14}
      px="24px"
      pb={14}
      display={{ base: "flex", md: "none" }}
    >
      {projects.map((p) => (
        <Box key={p.id}>
          <Link
            to={workPath(p.slug)}
            aria-label={viewLabel(t, p.name)}
          >
            <Box
              as="img"
              loading="lazy"
              decoding="async"
              src={p.image}
              alt={p.name}
              w="100%"
              display="block"
              borderRadius="14px"
              boxShadow="0 24px 48px rgba(0,0,0,0.55)"
              style={{ aspectRatio: "4 / 3", objectFit: "cover" }}
            />
          </Link>
          <Flex
            align="baseline"
            gap={3}
            mt={5}
            mb={2}
          >
            <Text
              fontFamily="heading"
              fontSize="2rem"
              fontWeight={900}
              color={NUMBER_GREY}
              lineHeight={1}
            >
              {String(p.id).padStart(2, "0")}.
            </Text>
            <Text
              fontFamily="body"
              fontSize="2rem"
              fontWeight={600}
              color={LIGHT}
              lineHeight={1}
              letterSpacing="-0.06em"
            >
              {p.name}
            </Text>
          </Flex>
          <Text
            fontFamily="body"
            fontSize="0.95rem"
            color={GRAY}
            lineHeight={1.6}
          >
            {p.description}
          </Text>
        </Box>
      ))}
    </Flex>
  );
};

/**
 * Scroll-driven portfolio section. Left panel stays sticky; photos stack on the right.
 * @returns The LatestWork section JSX element.
 */
export const LatestWork = (): JSX.Element => {
  const { t } = useI18n();
  const projects = useProjects();
  const sectionRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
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

    return (): void => observers.forEach((o) => o.disconnect());
  }, []);

  const project = projects[activeIndex];

  return (
    <Box
      ref={sectionRef}
      position="relative"
      bg={BG}
    >
      <ViewProjectCursor
        visible={hovering}
        x={springX}
        y={springY}
      />

      <Flex
        justify={{ base: "flex-start", md: "center" }}
        px={{ base: PAGE_PAD.base, md: 0 }}
        pt={20}
        pb={12}
        overflow="visible"
      >
        <Box
          position="relative"
          display="inline-block"
          maxW={{ base: "calc(100% - 2.5rem)", md: "none" }}
        >
          <Text
            fontFamily="heading"
            fontSize={{ base: "3.6rem", md: "11rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={1}
            letterSpacing="0.02em"
            color={LIGHT}
          >
            {t("works:latest.title")}
          </Text>
          {/* (04) positioned like the ® on NARCIS — small, above the text */}
          <Text
            position="absolute"
            top="-1.1rem"
            right={{ base: "-2rem", md: "-2.8rem" }}
            fontFamily="body"
            fontSize={{ base: "0.75rem", md: "0.9rem" }}
            fontWeight={400}
            color={LIGHT}
            lineHeight={1.4}
          >
            ({String(projects.length).padStart(2, "0")})
          </Text>
        </Box>
      </Flex>

      <MobileProjectList projects={projects} />

      {/* ── Two-column layout (md and up) ── */}
      <Flex
        px={{ base: "16px", md: "80px", lg: "140px", [WIDE]: "200px" }}
        gap={{ base: 4, md: 14 }}
        align="flex-start"
        display={{ base: "none", md: "flex" }}
      >
        <Box
          position="sticky"
          top="55px"
          h="100vh"
          w={{ base: "42%", md: "38%" }}
          flexShrink={0}
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          overflow="hidden"
          pt="8vh"
          pb="calc(20vh + 50px)"
          pl={{ base: 0, md: "48px" }}
        >
          <Box>
            {/* Large project number — slot-machine push animation */}
            <Box
              position="relative"
              overflow="hidden"
              h={{ base: "4rem", md: "8.5rem" }}
              mb={6}
            >
              <AnimatePresence
                mode="sync"
                custom={direction}
              >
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
                    fontSize={{ base: "4rem", md: "8.5rem" }}
                    fontWeight={900}
                    color={NUMBER_GREY}
                    lineHeight={1}
                    letterSpacing="-0.03em"
                  >
                    {String(project.id).padStart(2, "0")}.
                  </Text>
                </motion.div>
              </AnimatePresence>
            </Box>

            {/* Nav list — active item line expands and lights up */}
            <Flex
              direction="column"
              gap={4}
            >
              {projects.map((p, i) => (
                <Flex
                  key={p.id}
                  align="center"
                  gap={3}
                >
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
                    color={i === activeIndex ? "#fff" : DIM}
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
          <Box
            position="relative"
            overflow="hidden"
            minH={{ base: "200px", md: "140px" }}
          >
            <AnimatePresence
              mode="sync"
              custom={direction}
            >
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
                  fontFamily="body"
                  fontSize={{ base: "2rem", md: "56px" }}
                  fontWeight={600}
                  color={LIGHT}
                  lineHeight={1}
                  letterSpacing="-0.06em"
                  mb={3}
                >
                  {project.name}
                </Text>
                <Text
                  fontFamily="body"
                  fontSize={{ base: "0.85rem", md: "1.05rem" }}
                  color={GRAY}
                  lineHeight={1.7}
                >
                  {project.description}
                </Text>
              </motion.div>
            </AnimatePresence>
          </Box>
        </Box>

        <Box flex={1}>
          {projects.map((p, i) => (
            <AnimatedPhoto
              key={p.id}
              project={p}
              isLast={i === projects.length - 1}
              onEnter={(): void => setHovering(true)}
              onLeave={(): void => setHovering(false)}
            />
          ))}
        </Box>
      </Flex>

      <Flex
        justify="center"
        pb={{ base: 14, md: 32 }}
      >
        <PillButton
          as={Link}
          to={paths.public.works}
          label={t("works:latest.moreProjects")}
        />
      </Flex>
    </Box>
  );
};
