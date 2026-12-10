import { motion } from "framer-motion";
import type { JSX, ReactNode } from "react";

import { EASE } from "../../theme/tokens";

/**
 * Fades and slides its children up the first time they scroll into view.
 * @param root0 - Component props.
 * @param root0.children - Content to render.
 * @param root0.delay - Seconds before the reveal starts.
 * @param root0.x - Horizontal start offset in px.
 * @returns The animated wrapper element.
 */
export const Reveal = ({
  children,
  delay = 0,
  x = 0
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
}): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, y: 32, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);
