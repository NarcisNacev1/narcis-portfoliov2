import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import { FiMenu } from "react-icons/fi";

interface HeroTopRightProps {
  onMenuOpen: () => void;
}

export const HeroTopRight = ({ onMenuOpen }: HeroTopRightProps): JSX.Element => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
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
    <Flex
      direction="column"
      align="flex-end"
      position="absolute"
      top={0}
      right={0}
      zIndex={3}
      p={6}
      gap={3}
    >
      <Flex align="center" gap={2}>
        <Box
          w="8px"
          h="8px"
          borderRadius="full"
          bg="green.400"
          boxShadow="0 0 6px 2px rgba(72, 187, 120, 0.5)"
        />
        <Text
          color="#CACACA"
          fontSize="xs"
          letterSpacing="0.15em"
          textTransform="uppercase"
        >
          Available for project
        </Text>
      </Flex>

      <Flex align="flex-end" gap={4}>
        <Box textAlign="right">
          <Text color="#CACACA" fontSize="2xl" fontWeight="light" lineHeight="1.1">
            {timeStr}
          </Text>
          <Text color="#CACACA" fontSize="xs" opacity={0.5} letterSpacing="0.1em">
            ({tzLabel})
          </Text>
        </Box>
        <IconButton
          aria-label="Open navigation"
          icon={<FiMenu size={20} />}
          variant="ghost"
          color="#CACACA"
          mb="2px"
          _hover={{ bg: "whiteAlpha.100", color: "white" }}
          onClick={onMenuOpen}
        />
      </Flex>
    </Flex>
  );
};