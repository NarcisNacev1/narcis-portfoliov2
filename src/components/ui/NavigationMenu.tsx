import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { Variants } from "framer-motion";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import type { JSX, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

import { site } from "../../config";
import { useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";
import { ACCENT, CARD_BORDER, DIM, EASE, LIGHT } from "../../theme/tokens";
import { LanguageToggle } from "../common";

type NavigationMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const PANEL_DIVIDER = "rgba(202, 202, 202, 0.1)";

const PANEL_VARIANTS: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: { duration: 0.7, ease: EASE, when: "beforeChildren" }
  },
  exit: {
    x: "100%",
    transition: { duration: 0.5, ease: EASE, when: "afterChildren" }
  }
};

const CONTENT_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } }
};

const ITEM_VARIANTS: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
  exit: { y: -12, opacity: 0, transition: { duration: 0.25, ease: "easeIn" } }
};

const LINE_VARIANTS: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.5 }
  },
  exit: { scaleX: 0, transition: { duration: 0.15 } }
};

const FOOTER_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: 0.6 }
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.2 } }
};

const NAV_LINKS = [
  { key: "home", to: paths.public.root },
  { key: "works", to: paths.public.works },
  { key: "about", to: paths.public.about },
  { key: "blog", to: paths.public.blog },
  { key: "contact", to: paths.public.contact }
] as const;

const MotionBox = motion.create(Box);

type NavLinkItemProps = {
  label: string;
  to: string;
  isActive: boolean;
  onClose: () => void;
};

/**
 * One large menu link: nudges right on hover while an orange underline grows
 * in from the left, then recedes toward the right on leave.
 * @param root0 - Component props.
 * @param root0.label - Link text.
 * @param root0.to - Router target.
 * @param root0.isActive - Whether this is the current page (shows the orange square).
 * @param root0.onClose - Closes the menu on click.
 * @returns The animated link row with its divider.
 */
const NavLinkItem = ({ label, to, isActive, onClose }: NavLinkItemProps): JSX.Element => {
  const underlineRef = useRef<HTMLDivElement>(null);
  const underlineControls = useAnimation();

  const handleMouseEnter = (): void => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "left";
    void underlineControls.start({
      scaleX: 1,
      transition: { duration: 0.2, ease: "easeOut" }
    });
  };

  const handleMouseLeave = (): void => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "right";
    void underlineControls.start({
      scaleX: 0,
      transition: { duration: 0.2, ease: "easeOut" }
    });
  };

  return (
    <MotionBox variants={ITEM_VARIANTS}>
      <Box
        as={Link}
        to={to}
        display="block"
        textDecoration="none"
        cursor="pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClose}
        py={3}
        sx={{ _hover: {} }}
      >
        <motion.div
          whileHover={{ x: 6 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-start"
          }}
        >
          <Flex
            align="center"
            gap={3}
          >
            <Text
              fontSize={{ base: "3.5rem", md: "5rem" }}
              fontFamily="heading"
              fontWeight={900}
              color={LIGHT}
              textTransform="uppercase"
              letterSpacing="-0.01em"
              lineHeight="1"
            >
              {label}
            </Text>
            {isActive && (
              <Box
                as="span"
                display="inline-block"
                w="14px"
                h="14px"
                bg={ACCENT}
                flexShrink={0}
                mb="4px"
              />
            )}
          </Flex>

          <motion.div
            ref={underlineRef}
            initial={{ scaleX: 0 }}
            animate={underlineControls}
            style={{
              width: "100%",
              height: "2px",
              background: `linear-gradient(to right, ${ACCENT}, #e84040)`,
              transformOrigin: "left",
              marginTop: "2px"
            }}
          />
        </motion.div>
      </Box>

      <MotionBox
        variants={LINE_VARIANTS}
        style={{ transformOrigin: "left" }}
        h="1px"
        bg={CARD_BORDER}
      />
    </MotionBox>
  );
};

/**
 * Small "(LABEL)" caption above the email and socials blocks.
 * @param root0 - Component props.
 * @param root0.children - Caption text.
 * @param root0.mb - Bottom margin.
 * @returns The caption element.
 */
const InfoLabel = ({
  children,
  mb
}: {
  children: ReactNode;
  mb: number;
}): JSX.Element => (
  <Text
    fontFamily="body"
    fontSize="11px"
    fontWeight={700}
    letterSpacing="0.15em"
    color={DIM}
    textTransform="uppercase"
    mb={mb}
  >
    {children}
  </Text>
);

/**
 * Full-width hairline that breaks out of the panel's horizontal padding.
 * @param root0 - Component props.
 * @param root0.mb - Optional bottom margin.
 * @returns The divider element.
 */
const PanelDivider = ({ mb }: { mb?: number }): JSX.Element => (
  <Box
    h="1px"
    bg={PANEL_DIVIDER}
    mx={{ base: -6, md: -10 }}
    mb={mb}
  />
);

/**
 * Slide-in navigation panel with the page links, email and socials.
 * Closes on backdrop click, the close button, a link click or Escape.
 * @param root0 - Component props.
 * @param root0.isOpen - Whether the menu is shown.
 * @param root0.onClose - Closes the menu.
 * @returns The animated menu (nothing while closed).
 */
export const NavigationMenu = ({ isOpen, onClose }: NavigationMenuProps): JSX.Element => {
  const { t } = useI18n();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return (): void => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 199,
              background: "rgba(0, 0, 0, 0.65)"
            }}
            onClick={onClose}
          />

          <MotionBox
            key="nav-panel"
            position="fixed"
            top={0}
            right={0}
            bottom={0}
            w={{ base: "100%", md: "460px" }}
            zIndex={200}
            bg="#0f0f0f"
            borderLeft="1px solid rgba(202, 202, 202, 0.08)"
            variants={PANEL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Flex
              direction="column"
              h="100%"
              px={{ base: 6, md: 10 }}
              py={{ base: 6, md: 8 }}
            >
              <Flex
                justify="space-between"
                align="center"
                mb={6}
              >
                <Flex
                  align="center"
                  gap={2}
                >
                  <Box
                    w="12px"
                    h="12px"
                    bg={ACCENT}
                    flexShrink={0}
                  />
                  <Text
                    fontFamily="body"
                    fontSize="xs"
                    fontWeight={700}
                    letterSpacing="0.2em"
                    color="#666"
                    textTransform="uppercase"
                  >
                    {t("common:menu.title")}
                  </Text>
                </Flex>

                <Flex
                  align="center"
                  gap={3}
                >
                  <LanguageToggle size={44} />
                  <Box
                    as="button"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    w="44px"
                    h="44px"
                    borderRadius="full"
                    border="1px solid rgba(202, 202, 202, 0.2)"
                    color={LIGHT}
                    cursor="pointer"
                    bg="transparent"
                    transition="border-color 0.2s ease, color 0.2s ease"
                    _hover={{ borderColor: "rgba(202, 202, 202, 0.6)", color: "white" }}
                    onClick={onClose}
                  >
                    <Icons.close size={20} />
                  </Box>
                </Flex>
              </Flex>

              <PanelDivider />

              <MotionBox
                variants={CONTENT_VARIANTS}
                flex={1}
                display="flex"
                flexDirection="column"
                justifyContent="center"
                pt={4}
              >
                {NAV_LINKS.map((link) => (
                  <NavLinkItem
                    key={link.key}
                    label={t(`common:menu.links.${link.key}`)}
                    to={link.to}
                    isActive={pathname === link.to}
                    onClose={onClose}
                  />
                ))}
              </MotionBox>

              <MotionBox variants={FOOTER_VARIANTS}>
                <PanelDivider mb={6} />
                <Flex
                  direction="column"
                  gap={5}
                >
                  <Box>
                    <InfoLabel mb={1}>{t("common:menu.emailLabel")}</InfoLabel>
                    <Box
                      as="a"
                      href={`mailto:${site.email}`}
                      fontFamily="body"
                      fontSize={{ base: "1.15rem", md: "1.6rem" }}
                      color={ACCENT}
                      letterSpacing="0.02em"
                      textDecoration="none"
                      display="block"
                      transition="color 0.2s ease"
                    >
                      {site.email}
                    </Box>
                  </Box>

                  <Box>
                    <InfoLabel mb={2}>{t("common:menu.socialsLabel")}</InfoLabel>
                    <Grid
                      templateColumns="repeat(2, auto)"
                      columnGap={10}
                      rowGap={2}
                      w="fit-content"
                    >
                      {site.socials.map((s) => (
                        <Flex
                          key={s.label}
                          as="a"
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          align="center"
                          gap={1}
                          color={LIGHT}
                          fontSize="1.25rem"
                          letterSpacing="0.06em"
                          fontFamily="body"
                          minW="130px"
                          transition="color 0.2s ease"
                          _hover={{ color: "white" }}
                          textDecoration="none"
                        >
                          {s.label}
                          <Icons.arrowUpRight size={17} />
                        </Flex>
                      ))}
                    </Grid>
                  </Box>
                </Flex>
              </MotionBox>
            </Flex>
          </MotionBox>
        </>
      )}
    </AnimatePresence>
  );
};
