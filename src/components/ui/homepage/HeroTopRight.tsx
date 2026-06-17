import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import { FiMenu } from "react-icons/fi";

type HeroTopRightProps = {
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
      direction="row"
      align="flex-start"
      position="absolute"
      top={0}
      right={0}
      zIndex={3}
      px={6}
      py={4}
      gap={6}
    >
      {/* Available badge */}
      <Flex align="center" gap={2} mt="9px">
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
        >
          Available for project
        </Text>
      </Flex>

      {/* Clock */}
      <Flex direction="column" align="flex-end" mt="4px">
        <Text color="#CACACA" fontSize="sm" fontWeight="700" letterSpacing="0.05em" lineHeight="1.2">
          {timeStr}
        </Text>
        <Text color="#CACACA" fontSize="10px" opacity={0.45} fontWeight="400" letterSpacing="0.08em" lineHeight="1.2">
          ({tzLabel})
        </Text>
      </Flex>

      {/* Menu button */}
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
        _hover={{ bg: "whiteAlpha.100", borderColor: "whiteAlpha.500", color: "white" }}
        onClick={onMenuOpen}
      />
    </Flex>
  );
};