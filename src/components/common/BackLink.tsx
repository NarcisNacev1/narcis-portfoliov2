import { Flex, Icon } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { Icons } from "../../theme/icons";
import { ACCENT, GRAY } from "../../theme/tokens";

/**
 * Small uppercase "← label" link back to a listing page, used at the top of detail pages.
 * @param root0 - Component props.
 * @param root0.to - Router link target.
 * @param root0.label - Link text.
 * @returns The link element.
 */
export const BackLink = ({ to, label }: { to: string; label: string }): JSX.Element => (
  <Flex
    as={Link}
    to={to}
    align="center"
    gap={2}
    w="fit-content"
    color={GRAY}
    fontSize="14px"
    fontWeight={700}
    textTransform="uppercase"
    letterSpacing="0.04em"
    transition="color 0.2s ease"
    _hover={{ color: ACCENT }}
  >
    <Icon
      as={Icons.arrowUpRight}
      boxSize={3}
      transform="rotate(-135deg)"
    />
    {label}
  </Flex>
);
