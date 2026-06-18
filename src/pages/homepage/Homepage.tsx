import { Box, Flex, Heading, HStack, Icon, Text, useDisclosure } from "@chakra-ui/react";
import type { JSX } from "react";

import { HeroTopRight, NavDrawer } from "../../components/ui/homepage";
import { useI18n } from "../../hooks";
import { Icons } from "../../theme/icons";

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
 * Homepage component that displays a welcome message, a link to the GitHub
 * repository, a language switcher, and a theme toggle — demonstrating the
 * i18n and color mode systems built into the blueprint.
 * @returns A centered layout with the blueprint title, description, GitHub link, language buttons, and theme buttons.
 */
export const Homepage = (): JSX.Element => {
  const { t } = useI18n();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box
      position="relative"
      w="100%"
      h="100vh"
      overflow="hidden"
    >
      {/* Background video */}
      <Box
        as="video"
        src="/videos/hero.mp4"
        autoPlay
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

      <Flex
        direction="column"
        align="flex-start"
        position="absolute"
        top={0}
        left={0}
        zIndex={3}
        pointerEvents="none"
      >
        <Box
          position="relative"
          display="inline-block"
        >
          <Heading
            fontSize="13rem"
            pl={6}
            pt={3}
            color="#CACACA"
          >
            {t("common:homepage.title")}
          </Heading>
          <Icon
            as={Icons.FaRegRegistered}
            position="absolute"
            top="2rem"
            color="#CACACA"
            right="-2rem"
            boxSize={6}
          />
        </Box>
        <Box
          position="relative"
          display="inline-block"
        ></Box>
      </Flex>

      {/* Right tagline — below HeroTopRight */}
      <Box
        position="absolute"
        top="150px"
        right={6}
        zIndex={3}
        textAlign="right"
      >
        <Text
          fontSize="56px"
          fontWeight={600}
          letterSpacing={-2.7}
          lineHeight="56px"
          color="#8F8F8F"
        >
          Beyond
        </Text>
        <Text
          fontSize="56px"
          fontWeight={600}
          letterSpacing={-2.7}
          lineHeight="56px"
          color="#8F8F8F"
        >
          Visuals.
        </Text>
        <Text
          fontSize="56px"
          fontWeight={600}
          letterSpacing={-2.7}
          lineHeight="56px"
          color="#CACACA"
        >
          Built with
        </Text>
        <Text
          fontSize="56px"
          fontWeight={600}
          letterSpacing={-2.7}
          lineHeight="56px"
          color="#CACACA"
        >
          Vision.
        </Text>
      </Box>

      {/* Bottom-left description */}
      <Box
        position="absolute"
        bottom="130px"
        left={6}
        zIndex={3}
      >
        <Text
          fontSize="32px"
          fontWeight={600}
          letterSpacing={-1.5}
          lineHeight="32px"
          color="#CACACA"
          pl="40px"
        >
          I build brands, websites,
        </Text>
        <Text
          fontSize="32px"
          fontWeight={600}
          letterSpacing={-1.5}
          lineHeight="32px"
        >
          <Text
            as="span"
            color="#CACACA"
          >
            and digital experiences{" "}
          </Text>
          <Text
            as="span"
            color="#555555"
          >
            with
          </Text>
        </Text>
        <Text
          fontSize="32px"
          fontWeight={600}
          letterSpacing={-1.5}
          lineHeight="32px"
          color="#555555"
        >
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
        <HStack
          as="span"
          gap={2}
          align="center"
        >
          <span>Start a Project</span>
          <Icon
            as={Icons.arrowUpRight}
            ml={6}
            boxSize={5}
          />
        </HStack>
      </Box>

      <HeroTopRight onMenuOpen={onOpen} />
      <NavDrawer
        isOpen={isOpen}
        onClose={onClose}
      />
    </Box>
  );
};