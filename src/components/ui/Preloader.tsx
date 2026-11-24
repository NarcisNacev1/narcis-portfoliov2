import { Heading, Icon } from "@chakra-ui/react";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Icons } from "../../theme/icons";
import { PRELOADER_HOLD_MS, PRELOADER_SLIDE_MS } from "../../state/preloader/constants";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";

const ORANGE = "#FF4925";
const INK = "#050505";

/**
 * Full-screen intro splash shown once per page load/refresh: the NARCIS
 * mark fades/rises in over the brand orange, then the whole overlay slides
 * up (with the mark fading out upward) to reveal the homepage underneath.
 */
export const Preloader = (): JSX.Element => {
  const [slideUp, setSlideUp] = useState(false);
  const finish = usePreloaderStore((state) => state.finish);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => setSlideUp(true), PRELOADER_HOLD_MS);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: slideUp ? "-100%" : 0 }}
      transition={{ duration: PRELOADER_SLIDE_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (slideUp) {
          document.body.style.overflow = "";
          finish();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: ORANGE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={
          slideUp
            ? { opacity: 0, y: -40, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }
            : { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 } }
        }
        style={{ position: "relative", display: "inline-block" }}
      >
        <Heading fontSize={{ base: "3.5rem", md: "5.5rem", lg: "7rem" }} color={INK} lineHeight={1} fontWeight={700}>
          NARCIS
        </Heading>
        <Icon
          as={Icons.FaRegRegistered}
          position="absolute"
          top={{ base: "0", md: "0.05rem" }}
          right={{ base: "-1rem", md: "-1.6rem" }}
          color={INK}
          boxSize={{ base: 4, md: 6 }}
        />
      </motion.div>
    </motion.div>
  );
};