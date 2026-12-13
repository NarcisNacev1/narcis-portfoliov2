import { Text } from "@chakra-ui/react";
import type { JSX, ReactNode } from "react";

import { DIM } from "../../theme/tokens";

/**
 * Small "(LABEL)" tag shown above each section heading.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @returns The tag element.
 */
export const SectionTag = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    fontSize="14px"
    fontWeight={700}
    letterSpacing="0.04em"
    color={DIM}
    textTransform="uppercase"
  >
    ({children})
  </Text>
);
