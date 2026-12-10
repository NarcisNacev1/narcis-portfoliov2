import { extendTheme } from "@chakra-ui/react";

import { Text } from "./components";
import { config } from "./config.ts";
import { colors, radii, shadows, typography, zIndices } from "./foundations";
import { styles } from "./visual";

/**
 * Screen-width breakpoints. The desktop layout (`md`) starts at 1280px, so
 * phones and tablets (portrait and landscape) all get the stacked layout;
 * `lg`–`2xl` let the desktop layout open up on bigger laptops and monitors.
 */
const breakpoints = {
  sm: "30em", // 480px: large phones
  md: "80em", // 1280px: laptops, where the desktop layout starts
  lg: "90em", // 1440px
  xl: "105em", // 1680px
  "2xl": "120em" // 1920px: the size the desktop design was drawn at
};

const overrides = {
  config,
  breakpoints,
  colors,
  zIndices,
  shadows,
  styles,
  radii,
  fonts: typography.fonts,
  fontSizes: typography.fontSizes,
  fontWeights: typography.fontWeights,
  lineHeights: typography.lineHeights,
  letterSpacings: typography.letterSpacings,
  components: {
    Text
  }
};

export default extendTheme(overrides);
