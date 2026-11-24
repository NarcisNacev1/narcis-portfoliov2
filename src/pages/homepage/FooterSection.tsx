import { Box, Flex, Icon, Text, useBreakpointValue } from "@chakra-ui/react";
import { motion, useAnimation, useScroll, useSpring, useTransform } from "framer-motion";
import type { ChangeEvent, FormEvent, JSX, ReactNode } from "react";
import { useRef, useState } from "react";
import type { IconType } from "react-icons";
import { Link } from "react-router-dom";

import { Icons } from "../../theme/icons";

/* ─── Data ──────────────────────────────────────────────────── */

const ACCENT = "#FF4925";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Works", to: "/works" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" }
];

const SOCIALS = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Behance", href: "#" }
];

/* eslint-disable @typescript-eslint/naming-convention */
const ctaSx = {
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

/* ─── Reveal ────────────────────────────────────────────────── */

const RevealUp = ({ children, delay = 0 }: { children: ReactNode; delay?: number }): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/* ─── Footer column ─────────────────────────────────────────── */

const FooterColumnLabel = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    fontFamily="body"
    fontSize="14px"
    fontWeight={700}
    letterSpacing="0.04em"
    color="#555"
    textTransform="uppercase"
    mb={3}
  >
    {children}
  </Text>
);

/* ─── HoverUnderlineLink ────────────────────────────────────── */

/*
 * Same hover treatment as NavigationMenu's nav items: content nudges right
 * and an orange underline grows in from the left; on leave it recedes back
 * toward the right, so the motion always reads as directional.
 */
const HoverUnderlineLink = ({
  label,
  to,
  href,
  icon,
  external,
  fontSize,
  color = "#CACACA"
}: {
  label: string;
  to?: string;
  href?: string;
  icon?: IconType;
  external?: boolean;
  fontSize: string;
  color?: string;
}): JSX.Element => {
  const underlineRef = useRef<HTMLDivElement>(null);
  const underlineControls = useAnimation();

  const handleMouseEnter = (): void => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "left";
    underlineControls.start({ scaleX: 1, transition: { duration: 0.2, ease: "easeOut" } }).catch(() => {});
  };

  const handleMouseLeave = (): void => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "right";
    underlineControls.start({ scaleX: 0, transition: { duration: 0.2, ease: "easeOut" } }).catch(() => {});
  };

  const content = (
    <motion.div
      whileHover={{ x: 6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start" }}
    >
      <Flex align="center" gap={2} color={color} fontFamily="body" fontSize={fontSize} fontWeight={700}>
        {label}
        {icon && <Icon as={icon} boxSize="0.7em" />}
      </Flex>
      <motion.div
        ref={underlineRef}
        initial={{ scaleX: 0 }}
        animate={underlineControls}
        style={{
          width: "100%",
          height: "2px",
          background: "linear-gradient(to right, #FF4925, #e84040)",
          transformOrigin: "left",
          marginTop: "2px"
        }}
      />
    </motion.div>
  );

  const sharedProps = {
    display: "block" as const,
    textDecoration: "none" as const,
    cursor: "pointer" as const,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave
  };

  return to ? (
    <Box as={Link} to={to} {...sharedProps}>
      {content}
    </Box>
  ) : (
    <Box
      as="a"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...sharedProps}
    >
      {content}
    </Box>
  );
};


const NewsletterForm = (): JSX.Element => {
  const [email, setEmail] = useState("");
  return (
    <Box
      as="form"
      w={{ base: "100%", md: "285px" }}
      onSubmit={(e: FormEvent): void => {
        e.preventDefault();
        const body = encodeURIComponent("Please add " + email + " to the newsletter.");
        globalThis.location.href = "mailto:narcis.karanfilov@gmail.com?subject=Newsletter&body=" + body;
      }}
    >
      <Text fontSize="14px" fontWeight={600} color="#CACACA" lineHeight="17px" mb={5}>
        Sign up for my newsletter to get latest insights and updates
      </Text>
      <Box
        as="input"
        type="email"
        required
        placeholder="Enter email address"
        value={email}
        onChange={(e: ChangeEvent<HTMLInputElement>): void => setEmail(e.target.value)}
        w="100%"
        py={3}
        bg="transparent"
        borderBottom="1px solid #2A2A2A"
        color="#CACACA"
        fontSize="18px"
        fontWeight={500}
        outline="none"
        _placeholder={{ color: "#8F8F8F" }}
        _focus={{ borderColor: ACCENT }}
      />
      <Box
        as="button"
        type="submit"
        mt={4}
        w="100%"
        h="41px"
        border="1px solid #2A2A2A"
        borderRadius="full"
        color="#CACACA"
        fontSize="14px"
        fontWeight={700}
        textTransform="uppercase"
        transition="border-color 0.3s ease"
        _hover={{ borderColor: ACCENT }}
      >
        Subscribe
      </Box>
    </Box>
  );
};

/* ─── Main component ────────────────────────────────────────── */

/**
 * Site footer — CTA banner, contact/links/socials columns, and a closing wordmark strip.
 * @returns The FooterSection JSX element.
 */
export const FooterSection = (): JSX.Element => {
  const bannerRef = useRef<HTMLDivElement>(null);
  // "start end" -> "end end": tracks only the entry, from the strip's top
  // first touching the viewport bottom (0% visible) to its own bottom
  // reaching the viewport bottom (100% visible, since the strip is shorter
  // than the viewport) — not the later exit-through-the-top phase.
  const { scrollYProgress: bannerProgress } = useScroll({ target: bannerRef, offset: ["start end", "end end"] });
  const smoothBannerProgress = useSpring(bannerProgress, { stiffness: 400, damping: 36, mass: 0.15 });
  // Pulled up far enough that ~15% of the content's own height starts out
  // clipped above the container (hidden by overflow="hidden"), with the
  // rest hanging down into view — it slides fully into frame from there.
  const bannerTopPad = useBreakpointValue({ base: 64, md: 96 }) ?? 96;
  const bannerContentHeight = 224;
  const bannerTopTravel = bannerTopPad + bannerContentHeight * 0.1;
  const bannerContentY = useTransform(smoothBannerProgress, [0, 0.3, 1], [-bannerTopTravel, -bannerTopTravel, 0]);

  return (
    <Box as="footer" bg="#0A0A0A" w="100%" position="relative">
      {/* ── "Let's Work Together" CTA ── */}
      <Box position="relative" bg="#0A0A0A">
        {/* Full-width photo, cropped to a shorter band and faded to the
            section background at the top/bottom edges so it blends in. */}
        <Box
          as="img"
          src="/photos/Footer.png"
          alt=""
          w="100%"
          h={{ base: "360px", md: "700px" }}
          display="block"
          style={{
            objectFit: "cover",
            objectPosition: "center",
            // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)"
          }}
        />
        {/* The photo's own near-black (~#060605) sits below the section's
            #0A0A0A, which reads as a visible seam on flat laptop panels. A
            "lighten" blend floors every pixel at the page background color
            without touching anything already brighter than it. */}
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          w="100%"
          h={{ base: "360px", md: "700px" }}
          bg="#0A0A0A"
          pointerEvents="none"
          style={{ mixBlendMode: "lighten" }}
        />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          px={{ base: "24px", md: "260px" }}
          py={{ base: 16, md: 40 }}
          gap={{ base: 10, md: 24 }}
          position="absolute"
          inset={0}
        >
          <RevealUp>
            <Text
              fontFamily="heading"
              fontSize={{ base: "3rem", md: "8rem" }}
              fontWeight={900}
              textTransform="uppercase"
              lineHeight={1.1}
              letterSpacing="-0.00em"
              color="#CACACA"
            >
              Let&apos;s Work
              <br />
              Together
            </Text>
          </RevealUp>

          <RevealUp delay={0.1}>
            <Flex direction="column" align="flex-start" gap={6} w={{ base: "100%", md: "420px" }}>
              <Box>
                <Text
                  fontSize="24px"
                  fontWeight={600}
                  letterSpacing="-1.5px"
                  lineHeight="24px"
                  color="#8F8F8F"
                  pl="40px"
                >
                  Have a project in mind? We&apos;d love
                </Text>
                <Text fontSize="24px" fontWeight={600} letterSpacing="-1.5px" lineHeight="24px" color="#8F8F8F">
                  to hear about it. Let&apos;s create
                </Text>
                <Text fontSize="24px" fontWeight={600} letterSpacing="-1.5px" lineHeight="24px" color="#8F8F8F">
                  something great together!
                </Text>
              </Box>
              <Box
                as="a"
                href="mailto:narcis.karanfilov@gmail.com"
                position="relative"
                w="100%"
                px={8}
                py={5}
                border={`2px solid ${ACCENT}`}
                borderRadius="full"
                bg="rgba(30, 8, 5, 0.85)"
                color={ACCENT}
                fontSize="1.1rem"
                fontWeight={600}
                letterSpacing="1px"
                textTransform="uppercase"
                textDecoration="none"
                textAlign="center"
                cursor="pointer"
                overflow="hidden"
                sx={ctaSx}
              >
                <span>Get in Touch</span>
              </Box>
            </Flex>
          </RevealUp>
        </Flex>
      </Box>

      {/* ── Contact / links / socials ── */}
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        px={{ base: "24px", md: "260px" }}
        pt={{ base: 12, md: 16 }}
        pb={{ base: 8, md: 10 }}
        gap={{ base: 10, md: 6 }}
      >
        <Box>
          <Flex align="baseline" gap={3} mb={5}>
            <FooterColumnLabel>(Email)</FooterColumnLabel>
            <Box
              as="a"
              href="mailto:narcis.karanfilov@gmail.com"
              fontFamily="body"
              fontSize="1.8rem"
              fontWeight={700}
              color={ACCENT}
              textDecoration="none"
              cursor="pointer"
            >
              narcis.karanfilov@gmail.com
            </Box>
          </Flex>

          <Flex align="baseline" gap={3}>
            <FooterColumnLabel>(Phone)</FooterColumnLabel>
            <Box
              as="a"
              href="tel:+38971344010"
              fontFamily="body"
              fontSize="1.6rem"
              fontWeight={700}
              color="#CACACA"
              textDecoration="none"
              cursor="pointer"
              transition="color 0.2s ease"
              _hover={{ color: ACCENT }}
            >
              +389 71 344 010
            </Box>
          </Flex>
        </Box>

        <Flex gap={{ base: 8, md: 10 }}>
          <Box>
            <FooterColumnLabel>(Links)</FooterColumnLabel>
            <Flex direction="column" gap={3}>
              {FOOTER_LINKS.map(link => (
                <HoverUnderlineLink key={link.label} label={link.label} to={link.to} fontSize="1.6rem" />
              ))}
            </Flex>
          </Box>

          <Box>
            <FooterColumnLabel>(Socials)</FooterColumnLabel>
            <Flex direction="column" gap={3}>
              {SOCIALS.map(s => (
                <HoverUnderlineLink
                  key={s.label}
                  label={s.label}
                  href={s.href}
                  external
                  icon={Icons.arrowUpRight}
                  fontSize="1.6rem"
                />
              ))}
            </Flex>
          </Box>
        </Flex>

        <NewsletterForm />
      </Flex>

      {/* ── Closing wordmark strip — normal static section right after the
          rest of the footer; the internal drop animation still plays as it
          scrolls into view, so it "expands downward" naturally rather than
          being hidden/revealed via any sticky trick. ── */}
      <Box ref={bannerRef} position="relative" bg={ACCENT} pt={{ base: 16, md: 24 }} pb="20px" overflow="hidden">
        <motion.div style={{ y: bannerContentY }}>
          <Flex justify="space-between" align="center" px={{ base: "24px", md: "280px" }} gap={6} wrap="wrap">
            <Box position="relative" display="inline-block">
              <Text fontFamily="heading" fontSize={{ base: "4rem", md: "13rem" }} color="#000" lineHeight={1}>
                NARCIS
              </Text>
              <Icon
                as={Icons.FaRegRegistered}
                position="absolute"
                top="0.1rem"
                right={{ base: "-1.5rem", md: "-2.5rem" }}
                color="#000"
                boxSize={{ base: 4, md: 6 }}
              />
            </Box>
            <Box textAlign="right">
              <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#000">
                Beyond
              </Text>
              <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#000">
                Visuals.
              </Text>
              <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#000">
                Built with
              </Text>
              <Text fontSize="56px" fontWeight={600} letterSpacing={-2.7} lineHeight="56px" color="#000">
                Vision.
              </Text>
            </Box>
          </Flex>
        </motion.div>
      </Box>
    </Box>
  );
};