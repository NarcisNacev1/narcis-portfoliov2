import { Box, HStack, Icon, Text } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { paths } from "../../router/routes/utils";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";
import { Icons } from "../../theme/icons";

const TECH = ["React", "TypeScript", "Framer Motion", "Vite"];

/* eslint-disable @typescript-eslint/naming-convention */
const startProjectSx = {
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
  "&:hover": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

/**
 *
 */
export const HeroSection = (): JSX.Element => {
  const { scrollY } = useScroll();
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPreloaderDone = usePreloaderStore((state) => state.isDone);

  const heroScale = useTransform(scrollY, v =>
    1 - Math.min(v / window.innerHeight, 1) * 0.08
  );
  const heroOpacity = useTransform(scrollY, v =>
    1 - Math.min(v / (window.innerHeight * 0.75), 1)
  );

  useEffect(() => {
    if (isPreloaderDone) {
      void videoRef.current?.play();
    }
  }, [isPreloaderDone]);

  return (
    <Box position="sticky" top={0} h="100vh" overflow="hidden" zIndex={1} bg="#040704">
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
        {/* Background video */}
        <Box
          as="video"
          ref={videoRef}
          src="/videos/hero.mp4"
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

        {/* Right tagline */}
        <Box position="absolute" top={{ base: "140px", md: "150px" }} right={6} zIndex={3} textAlign="right">
          <Text fontSize={{ base: "36px", md: "56px" }} fontWeight={600} letterSpacing={{ base: -1.6, md: -2.7 }} lineHeight={{ base: "36px", md: "56px" }} color="#8F8F8F">Beyond</Text>
          <Text fontSize={{ base: "36px", md: "56px" }} fontWeight={600} letterSpacing={{ base: -1.6, md: -2.7 }} lineHeight={{ base: "36px", md: "56px" }} color="#8F8F8F">Visuals.</Text>
          <Text fontSize={{ base: "36px", md: "56px" }} fontWeight={600} letterSpacing={{ base: -1.6, md: -2.7 }} lineHeight={{ base: "36px", md: "56px" }} color="#CACACA">Built with</Text>
          <Text fontSize={{ base: "36px", md: "56px" }} fontWeight={600} letterSpacing={{ base: -1.6, md: -2.7 }} lineHeight={{ base: "36px", md: "56px" }} color="#CACACA">Vision.</Text>
        </Box>

        {/* Bottom-left description */}
        <Box position="absolute" bottom={{ base: "120px", md: "130px" }} left={6} zIndex={3}>
          <Text fontSize={{ base: "22px", md: "32px" }} fontWeight={600} letterSpacing={{ base: -1, md: -1.5 }} lineHeight={{ base: "24px", md: "32px" }} color="#CACACA" pl={{ base: "24px", md: "40px" }}>
            I build brands, websites,
          </Text>
          <Text fontSize={{ base: "22px", md: "32px" }} fontWeight={600} letterSpacing={{ base: -1, md: -1.5 }} lineHeight={{ base: "24px", md: "32px" }}>
            <Text as="span" color="#CACACA">and digital experiences </Text>
            <Text as="span" color="#555555">with</Text>
          </Text>
          <Text fontSize={{ base: "22px", md: "32px" }} fontWeight={600} letterSpacing={{ base: -1, md: -1.5 }} lineHeight={{ base: "24px", md: "32px" }} color="#555555">
            intention, clarity and care.
          </Text>
        </Box>

        {/* Bottom-left "built with" strip — stands in for the template's client-logo row */}
        <HStack
          position="absolute"
          bottom={10}
          left={6}
          zIndex={3}
          gap={{ base: 4, md: 8 }}
          display={{ base: "none", md: "flex" }}
        >
          <Text fontSize="11px" fontWeight={700} letterSpacing="0.05em" textTransform="uppercase" color="#555555">
            Built with:
          </Text>
          {TECH.map(name => (
            <Text key={name} fontSize="18px" fontWeight={700} letterSpacing="-0.5px" color="#8F8F8F">
              {name}
            </Text>
          ))}
        </HStack>

        {/* Bottom-right CTA button */}
        <Box
          as={Link}
          to={paths.public.contact}
          position="absolute"
          bottom={8}
          right={8}
          zIndex={3}
          px={5}
          py={3}
          border="2px solid #FF4925"
          borderRadius="full"
          bg="rgba(30, 8, 5, 0.85)"
          color="#FF4925"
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
            <span>Start a Project</span>
            <Icon as={Icons.arrowUpRight} ml={6} boxSize={5} />
          </HStack>
        </Box>
      </motion.div>
    </Box>
  );
};