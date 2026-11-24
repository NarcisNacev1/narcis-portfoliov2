import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom";

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const EASE = [0.76, 0, 0.24, 1] as const;

const PANEL_VARIANTS = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: { duration: 0.7, ease: EASE, when: "beforeChildren" },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.5, ease: EASE, when: "afterChildren" },
  },
};

const CONTENT_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const ITEM_VARIANTS = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
  exit: { y: -12, opacity: 0, transition: { duration: 0.25, ease: "easeIn" } },
};

const LINE_VARIANTS = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.5 },
  },
  exit: { scaleX: 0, transition: { duration: 0.15 } },
};

const FOOTER_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: 0.6 },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
};

const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "WORKS", to: "/works" },
  { label: "ABOUT", to: "/about" },
  { label: "BLOG", to: "/blog" },
  { label: "CONTACT", to: "/contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Behance", href: "#" }
];

const MotionBox = motion(Box);

interface NavLinkItemProps {
  label: string;
  to: string;
  isActive: boolean;
  onClose: () => void;
}

const NavLinkItem = ({ label, to, isActive, onClose }: NavLinkItemProps): JSX.Element => {
  const underlineRef = useRef<HTMLDivElement>(null);
  const underlineControls = useAnimation();

  const handleMouseEnter = () => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "left";
    void underlineControls.start({
      scaleX: 1,
      transition: { duration: 0.2, ease: "easeOut" },
    });
  };

  const handleMouseLeave = () => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "right";
    void underlineControls.start({
      scaleX: 0,
      transition: { duration: 0.2, ease: "easeOut" },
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
        {/* Inline wrapper — underline matches this width */}
        <motion.div
          whileHover={{ x: 6 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <Flex align="center" gap={3}>
            <Text
              fontSize={{ base: "3.5rem", md: "5rem" }}
              fontFamily="heading"
              fontWeight={900}
              color="#CACACA"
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
                bg="#FF4925"
                flexShrink={0}
                mb="4px"
              />
            )}
          </Flex>

          {/* Orange underline — width matches the inline content above */}
          <motion.div
            ref={underlineRef}
            initial={{ scaleX: 0 }}
            animate={underlineControls}
            style={{
              width: "100%",
              height: "2px",
              background: "linear-gradient(to right, #FF4925, #e84040)",
              transformOrigin: "left",
              marginTop: "2px",
            }}
          />
        </motion.div>
      </Box>

      {/* Animated divider line */}
      <MotionBox
        variants={LINE_VARIANTS}
        style={{ transformOrigin: "left" }}
        h="1px"
        bg="#2a2a2a"
      />
    </MotionBox>
  );
};

export const NavigationMenu = ({ isOpen, onClose }: NavigationMenuProps): JSX.Element => {
  const { pathname } = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark backdrop — no blur */}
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

          {/* Side panel */}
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
              {/* Top bar */}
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
                    bg="#FF4925"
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
                    MENU
                  </Text>
                </Flex>

                <Box
                  as="button"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  w="44px"
                  h="44px"
                  borderRadius="full"
                  border="1px solid rgba(202, 202, 202, 0.2)"
                  color="#CACACA"
                  cursor="pointer"
                  bg="transparent"
                  transition="border-color 0.2s ease, color 0.2s ease"
                  _hover={{ borderColor: "rgba(202, 202, 202, 0.6)", color: "white" }}
                  onClick={onClose}
                >
                  <IoCloseOutline size={20} />
                </Box>
              </Flex>

              {/* Divider below top bar — full width, breaks out of px padding */}
              <Box
                h="1px"
                bg="rgba(202, 202, 202, 0.1)"
                mx={{ base: -6, md: -10 }}
              />

              {/* Nav links */}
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
                    key={link.label}
                    label={link.label}
                    to={link.to}
                    isActive={pathname === link.to}
                    onClose={onClose}
                  />
                ))}
              </MotionBox>

              {/* Bottom info */}
              <MotionBox variants={FOOTER_VARIANTS}>
                <Box
                  h="1px"
                  bg="rgba(202, 202, 202, 0.1)"
                  mx={{ base: -6, md: -10 }}
                  mb={6}
                />
                <Flex
                  direction="column"
                  gap={5}
                >
                  <Box>
                    <Text
                      fontFamily="body"
                      fontSize="11px"
                      fontWeight={700}
                      letterSpacing="0.15em"
                      color="#555"
                      textTransform="uppercase"
                      mb={1}
                    >
                      (EMAIL)
                    </Text>
                    <Box
                      as="a"
                      href="mailto:narcis.karanfilov@gmail.com"
                      fontFamily="body"
                      fontSize="1.6rem"
                      color="#FF4925"
                      letterSpacing="0.02em"
                      textDecoration="none"
                      display="block"
                      transition="color 0.2s ease"
                    >
                      narcis.karanfilov@gmail.com
                    </Box>
                  </Box>

                  <Box>
                    <Text
                      fontFamily="body"
                      fontSize="11px"
                      fontWeight={700}
                      letterSpacing="0.15em"
                      color="#555"
                      textTransform="uppercase"
                      mb={2}
                    >
                      (SOCIALS)
                    </Text>
                    <Grid
                      templateColumns="repeat(3, auto)"
                      gap={2}
                      w="fit-content"
                    >
                      {SOCIALS.map((s) => (
                        <Flex
                          key={s.label}
                          as="a"
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          align="center"
                          gap={1}
                          color="#CACACA"
                          fontSize="1.25rem"
                          letterSpacing="0.06em"
                          fontFamily="body"
                          minW="130px"
                          transition="color 0.2s ease"
                          _hover={{ color: "white" }}
                          textDecoration="none"
                        >
                          {s.label}
                          <FiArrowUpRight size={17} />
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