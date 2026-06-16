import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
} from "@chakra-ui/react";
import type { JSX } from "react";

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_LINKS = ["Work", "About", "Services", "Contact"];

export const NavDrawer = ({ isOpen, onClose }: NavDrawerProps): JSX.Element => (
  <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="md">
    <DrawerOverlay bg="blackAlpha.600" backdropFilter="blur(4px)" />
    <DrawerContent bg="#0a0a0a" borderLeft="1px solid rgba(202, 202, 202, 0.1)">
      <DrawerCloseButton color="#CACACA" size="lg" top={6} right={6} />
      <DrawerBody>
        <Flex direction="column" justify="center" h="100%" gap={10} pl={10}>
          {NAV_LINKS.map((link) => (
            <Box key={link} role="group" cursor="pointer" onClick={onClose}>
              <Text
                fontSize="4xl"
                fontWeight="light"
                color="#CACACA"
                letterSpacing="0.05em"
                transition="color 0.2s ease"
                _groupHover={{ color: "white" }}
              >
                {link}
              </Text>
            </Box>
          ))}
        </Flex>
      </DrawerBody>
    </DrawerContent>
  </Drawer>
);