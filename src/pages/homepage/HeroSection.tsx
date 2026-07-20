import { Box, HStack, Icon, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { Icons } from "../../theme/icons";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";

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
    zIndex: 0,
  },
  "&:hover::before": { height: "100%" },
  "&:hover": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 },
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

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
          transformOrigin: "center top",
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
        <Box position="absolute" top="150px" right={6} zIndex={3} textAlign="right">
          <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#8F8F8F">Beyond</Text>
          <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#8F8F8F">Visuals.</Text>
          <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#CACACA">Built with</Text>
          <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#CACACA">Vision.</Text>
        </Box>

        {/* Bottom-left description */}
        <Box position="absolute" bottom="130px" left={6} zIndex={3}>
          <Text fontSize="32px" fontWeight={600} letterSpacing={-1.5} lineHeight="32px" color="#CACACA" pl="40px">
            I build brands, websites,
          </Text>
          <Text fontSize="32px" fontWeight={600} letterSpacing={-1.5} lineHeight="32px">
            <Text as="span" color="#CACACA">and digital experiences </Text>
            <Text as="span" color="#555555">with</Text>
          </Text>
          <Text fontSize="32px" fontWeight={600} letterSpacing={-1.5} lineHeight="32px" color="#555555">
            intention, clarity and care.
          </Text>
        </Box>

        {/* Bottom-right CTA button */}
        <Box
          as="button"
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
          cursor="pointer"
          overflow="hidden"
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