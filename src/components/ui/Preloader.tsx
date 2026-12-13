import { Heading, Icon } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import { useI18n } from "../../hooks";
import { PRELOADER_HOLD_MS, PRELOADER_SLIDE_MS } from "../../state/preloader/constants";
import { usePreloaderStore } from "../../state/preloader/preloaderStore";
import { Icons } from "../../theme/icons";
import { ACCENT, EASE } from "../../theme/tokens";

const INK = "#050505";

/**
 * Full-screen intro splash shown once per page load/refresh: the NARCIS
 * mark fades/rises in over the brand orange, then the whole overlay slides
 * up (with the mark fading out upward) to reveal the homepage underneath.
 * @returns The full-screen preloader overlay.
 */
export const Preloader = (): JSX.Element => {
  const { t } = useI18n();
  const [slideUp, setSlideUp] = useState(false);
  const finish = usePreloaderStore((state) => state.finish);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => setSlideUp(true), PRELOADER_HOLD_MS);

    return (): void => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: slideUp ? "-100%" : 0 }}
      transition={{ duration: PRELOADER_SLIDE_MS / 1000, ease: EASE }}
      onAnimationComplete={(): void => {
        if (slideUp) {
          document.body.style.overflow = "";
          finish();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: ACCENT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={
          slideUp
            ? { opacity: 0, y: -40, transition: { duration: 0.6, ease: EASE } }
            : {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }
              }
        }
        style={{ position: "relative", display: "inline-block" }}
      >
        <Heading
          fontSize={{ base: "3.5rem", md: "5.5rem", lg: "7rem" }}
          color={INK}
          lineHeight={1}
          fontWeight={700}
        >
          {t("common:brand.name")}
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
