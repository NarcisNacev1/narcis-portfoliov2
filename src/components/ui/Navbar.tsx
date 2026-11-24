import { Box, Flex, Heading, Icon, IconButton, Text } from "@chakra-ui/react";
import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { paths } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";

type NavbarProps = {
  onMenuOpen: () => void;
};

/**
 *
 * @param root0
 * @param root0.onMenuOpen
 */
export const Navbar = ({ onMenuOpen }: NavbarProps): JSX.Element => {
  const [now, setNow] = useState(new Date());
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const isHome = pathname === paths.public.root;
  const narcisFontSizeVal = useMotionValue(isHome ? 13 : 3.2);
  const narcisContentScale = useTransform(narcisFontSizeVal, v => v / 13);
  const isSmallRef = useRef(!isHome);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // On non-home pages NARCIS stays small and doesn't react to scroll.
  useEffect(() => {
    if (isHome) return;
    isSmallRef.current = true;
    narcisFontSizeVal.set(3.2);
  }, [isHome, narcisFontSizeVal]);

  useEffect(() => {
    if (!isHome) return;
    return scrollY.on("change", v => {
      const shouldBeSmall = v > 5;
      if (shouldBeSmall !== isSmallRef.current) {
        isSmallRef.current = shouldBeSmall;
        void animate(narcisFontSizeVal, shouldBeSmall ? 3.2 : 13, {
          duration: 0.65,
          ease: [0.76, 0, 0.24, 1]
        });
      }
    });
  }, [isHome, scrollY, narcisFontSizeVal]);

  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  const offsetMin = -now.getTimezoneOffset();
  const offsetHr = Math.floor(Math.abs(offsetMin) / 60);
  const offsetMn = Math.abs(offsetMin) % 60;
  const tzLabel = `GMT${offsetMin >= 0 ? "+" : "-"}${offsetHr}${offsetMn ? `:${String(offsetMn).padStart(2, "0")}` : ""}`;

  return (
    <>
      {/* Top gradient vignette — fades from near-black down to transparent */}
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        h="90px"
        zIndex={99}
        pointerEvents="none"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)"
        }}
      />
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={100}
      px={6}
      py={4}
      style={{ background: "transparent" }}
    >
      {/* NARCIS — scales from 13rem down to ~3.2rem; heading + icon shrink together */}
      <Box position="absolute" top={0} left={0} pl={6} pt={4} pointerEvents="none" zIndex={0}>
        <motion.div style={{ transformOrigin: "top left", scale: narcisContentScale }}>
          <Box position="relative" display="inline-block">
            <Heading fontSize={{ base: "6rem", md: "13rem" }} color="#CACACA" lineHeight={1}>
              NARCIS
            </Heading>
            <Icon
              as={Icons.FaRegRegistered}
              position="absolute"
              top="0.1rem"
              right={{ base: "-1.4rem", md: "-2rem" }}
              color="#CACACA"
              boxSize={6}
            />
          </Box>
        </motion.div>
      </Box>

      <Flex align="center" justify="space-between" position="relative" zIndex={1}>
        {/* Left placeholder keeps layout balanced */}
        <Box />

        <Flex align="center" gap={6}>
          <Flex align="center" gap={2} display={{ base: "none", md: "flex" }}>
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
                color="#CACACA"
                fontSize="xs"
                letterSpacing="0.15em"
                fontWeight="700"
                textTransform="uppercase"
                lineHeight="1.2"
              >
                Available for project
              </Text>
              <Text
                color="#CACACA"
                fontSize="10px"
                opacity={0.45}
                letterSpacing="0.1em"
                textTransform="uppercase"
                lineHeight="1.2"
              >
                Open for new work
              </Text>
            </Box>
          </Flex>

          <Flex direction="column" align="flex-end">
            <Text
              color="#CACACA"
              fontSize="sm"
              fontWeight="700"
              letterSpacing="0.05em"
              lineHeight="1.2"
            >
              {timeStr}
            </Text>
            <Text
              color="#CACACA"
              fontSize="10px"
              opacity={0.45}
              fontWeight="400"
              letterSpacing="0.08em"
              lineHeight="1.2"
            >
              ({tzLabel})
            </Text>
          </Flex>

          <Box
            as={Link}
            to={paths.public.contact}
            display={{ base: "none", md: "inline-block" }}
            px={4}
            py={2}
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="full"
            bg="blackAlpha.600"
            color="#CACACA"
            fontSize="xs"
            fontWeight="700"
            letterSpacing="0.1em"
            textTransform="uppercase"
            transition="all 0.25s ease"
            _hover={{ bg: "whiteAlpha.100", borderColor: "whiteAlpha.500", color: "white" }}
          >
            Let&apos;s talk
          </Box>

          <IconButton
            aria-label="Open navigation"
            icon={<Icon as={Icons.menu} boxSize={4} />}
            variant="ghost"
            color="#CACACA"
            boxSize="36px"
            minW="36px"
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="md"
            _hover={{
              bg: "whiteAlpha.100",
              borderColor: "whiteAlpha.500",
              color: "white"
            }}
            onClick={onMenuOpen}
          />
        </Flex>
      </Flex>
    </Box>
    </>
  );
};