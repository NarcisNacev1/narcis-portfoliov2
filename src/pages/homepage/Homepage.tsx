import { Box, Flex, Heading, Icon, useDisclosure } from "@chakra-ui/react";
import type { JSX } from "react";

import { HeroTopRight, NavDrawer } from "../../components/ui/homepage";
import { useI18n } from "../../hooks";
import { Icons } from "../../theme/icons";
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
        >

        </Box>
      </Flex>

      <HeroTopRight onMenuOpen={onOpen} />
      <NavDrawer isOpen={isOpen} onClose={onClose} />
    </Box>
  );
};