import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import { FiMenu } from "react-icons/fi";

type NavbarProps = {
  onMenuOpen: () => void;
};

export const Navbar = ({ onMenuOpen }: NavbarProps): JSX.Element => {
  const [now, setNow] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const offsetMin = -now.getTimezoneOffset();
  const offsetHr = Math.floor(Math.abs(offsetMin) / 60);
  const offsetMn = Math.abs(offsetMin) % 60;
  const tzLabel = `GMT${offsetMin >= 0 ? "+" : "-"}${offsetHr}${offsetMn ? `:${String(offsetMn).padStart(2, "0")}` : ""}`;

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={100}
      px={6}
      py={4}
      style={{
        background: scrolled ? "rgba(10, 10, 10, 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(202, 202, 202, 0.08)"
          : "1px solid transparent",
        transition:
          "background 0.35s ease, backdrop-filter 0.35s ease, border-color 0.35s ease",
      }}
    >
      <Flex align="center" justify="space-between">
        <Text
          fontSize="md"
          fontWeight="700"
          letterSpacing="0.25em"
          color="#CACACA"
          textTransform="uppercase"
          cursor="pointer"
          userSelect="none"
          opacity={scrolled ? 1 : 0}
          pointerEvents={scrolled ? "auto" : "none"}
          style={{ transition: "opacity 0.35s ease" }}
        >
          NARCIS
        </Text>

        <Flex align="center" gap={6}>
          <Flex align="center" gap={2}>
            <Box
              w="7px"
              h="7px"
              borderRadius="full"
              bg="green.400"
              flexShrink={0}
              boxShadow="0 0 6px 2px rgba(72, 187, 120, 0.5)"
            />
            <Text
              color="#CACACA"
              fontSize="xs"
              letterSpacing="0.15em"
              fontWeight="700"
              textTransform="uppercase"
              display={{ base: "none", md: "block" }}
            >
              Available for project
            </Text>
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

          <IconButton
            aria-label="Open navigation"
            icon={<FiMenu size={16} />}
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
              color: "white",
            }}
            onClick={onMenuOpen}
          />
        </Flex>
      </Flex>
    </Box>
  );
};