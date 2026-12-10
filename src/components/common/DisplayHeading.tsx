import { Text } from "@chakra-ui/react";
import type { JSX, ReactNode } from "react";

import { LIGHT, WIDE } from "../../theme/tokens";

/**
 * Big uppercase display heading used across sections. Scales up to its full 8rem on 1920px screens.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @returns The heading element.
 */
export const DisplayHeading = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    as="h2"
    whiteSpace={{ base: "normal", md: "nowrap" }}
    fontFamily="heading"
    fontSize={{ base: "4rem", sm: "5rem", md: "6.5rem", [WIDE]: "8rem" }}
    fontWeight={900}
    textTransform="uppercase"
    lineHeight={1}
    color={LIGHT}
  >
    {children}
  </Text>
);
