import { Box } from "@chakra-ui/react";
import type { JSX } from "react";

import { CARD_BORDER, LIGHT } from "../../theme/tokens";

/**
 * Square avatar: the person's photo when one is provided, otherwise their initial.
 * @param root0 - Component props.
 * @param root0.name - Person's name, used for the alt text and fallback initial.
 * @param root0.src - Optional photo path.
 * @param root0.size - Side length in px.
 * @param root0.radius - Corner radius in px.
 * @returns The avatar element.
 */
export const Avatar = ({
  name,
  src,
  size,
  radius
}: {
  name: string;
  src?: string;
  size: number;
  radius: number;
}): JSX.Element =>
  src ? (
    <Box
      as="img"
      loading="lazy"
      decoding="async"
      src={src}
      alt={name}
      w={`${size}px`}
      h={`${size}px`}
      flexShrink={0}
      borderRadius={`${radius}px`}
      style={{ objectFit: "cover" }}
    />
  ) : (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      w={`${size}px`}
      h={`${size}px`}
      flexShrink={0}
      borderRadius={`${radius}px`}
      bg={CARD_BORDER}
      color={LIGHT}
      fontSize={`${Math.round(size * 0.4)}px`}
      fontWeight={700}
    >
      {name[0]}
    </Box>
  );
