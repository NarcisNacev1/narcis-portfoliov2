import { Box } from "@chakra-ui/react";
import type { ElementType, JSX } from "react";

import { ACCENT, ACCENT_FILL } from "../../theme/tokens";

/* eslint-disable @typescript-eslint/naming-convention */
const pillSx = {
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "0%",
    background: ACCENT,
    transition: "height 0.35s ease",
    zIndex: 0
  },
  "&:hover::before": { height: "100%" },
  "&:hover": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

/**
 * Pill button with the orange fill-from-bottom hover used by the hero and footer CTAs.
 * @param root0 - Component props.
 * @param root0.label - Button text.
 * @param root0.href - Plain link target.
 * @param root0.to - Router link target.
 * @param root0.as - Element or component to render as.
 * @param root0.fullWidth - Stretch to the container width.
 * @returns The button element.
 */
export const PillButton = ({
  label,
  href,
  to,
  as,
  fullWidth = false
}: {
  label: string;
  href?: string;
  to?: string;
  as?: ElementType;
  fullWidth?: boolean;
}): JSX.Element => (
  <Box
    as={as ?? "a"}
    href={href}
    to={to}
    position="relative"
    display="inline-block"
    w={fullWidth ? "100%" : "auto"}
    px={8}
    py={4}
    border={`2px solid ${ACCENT}`}
    borderRadius="full"
    bg={ACCENT_FILL}
    color={ACCENT}
    fontSize="1rem"
    fontWeight={600}
    letterSpacing="1px"
    textTransform="uppercase"
    textDecoration="none"
    textAlign="center"
    cursor="pointer"
    overflow="hidden"
    sx={pillSx}
  >
    <span>{label}</span>
  </Box>
);
