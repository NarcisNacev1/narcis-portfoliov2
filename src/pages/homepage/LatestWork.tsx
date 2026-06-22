import { Box, Flex, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

/* ─── Types & data ─────────────────────────────────────────── */

interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Arjuna",
    description:
      "Personal portfolio website crafted for a creative director with a focus on brand identity and storytelling.",
    image: "/projects/LonelyKnight.png"
  },
  {
    id: 2,
    name: "Nakula",
    description:
      "Framer-based portfolio blending fluid motion with intentional typography for a digital creative studio.",
    image: "/projects/NextMatch.png"
  },
  {
    id: 3,
    name: "Drift",
    description:
      "Minimal habit-tracking mobile app built around a motion-first interaction model.",
    image: "/projects/cat2.png"
  },
  {
    id: 4,
    name: "Vertex",
    description:
      "SaaS analytics dashboard turning complex data into clear, beautiful visual stories.",
    image: "/projects/cat2.png"
  }
];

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
    transition: { duration: 0.55, ease: EASE }
  },
  exit: (dir: 1 | -1): PushState => ({
    y: dir > 0 ? "-105%" : "105%",
    opacity: 0,
    transition: { duration: 0.55, ease: EASE }
  })
};

/* ─── AnimatedPhoto ─────────────────────────────────────────── */

/*
 * Each photo handles its own scale-in animation via useScroll.
 * The data-photo attribute is used by the parent's IntersectionObserver.
 */
const AnimatedPhoto = ({ project }: { project: Project }): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 0.9]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["32px", "14px"]);

  return (
    <Box
      ref={ref}
      data-photo="true"
      h="100vh"
      display="flex"
      alignItems="center"
      pt="7vh"
      pb="calc(20vh + 50px)"
    >
      <motion.div
        style={{
          scale,
          borderRadius,
          width: "100%",
          overflow: "hidden",
          boxShadow: "0 32px 64px rgba(0,0,0,0.65)"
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

  // IntersectionObserver: update active project when a photo is 50%+ in view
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
  }, []);

  const project = PROJECTS[activeIndex];

  return (
    <Box ref={sectionRef} position="relative" bg="#0A0A0A">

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
              {PROJECTS.map((p, i) => (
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
                  color="#666"
                  lineHeight={1.7}
                >
                  {project.description}
                </Text>
              </motion.div>
            </AnimatePresence>
          </Box>
        </Box>

        {/* ── RIGHT: photos stacked ── */}
        <Box flex={1} pb={20}>
          {PROJECTS.map(p => (
            <AnimatedPhoto key={p.id} project={p} />
          ))}
        </Box>
      </Flex>
    </Box>
  );
};