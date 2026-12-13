import { Box, Flex, Icon, Text, useBreakpointValue } from "@chakra-ui/react";
import { motion, useAnimation, useScroll, useSpring, useTransform } from "framer-motion";
import type { ChangeEvent, FormEvent, JSX, ReactNode } from "react";
import { useRef, useState } from "react";
import type { IconType } from "react-icons";
import { Link } from "react-router-dom";

import { site } from "../../config";
import { useCopy, useFormSend, useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";
import {
  ACCENT,
  ACCENT_FILL,
  BG,
  CARD_BORDER,
  DIM,
  EASE,
  GRAY,
  LIGHT,
  PAGE_PAD,
  WIDE
} from "../../theme/tokens";

/** Footer page links; labels live in common.json under footer.links. */
const FOOTER_LINKS = [
  { key: "home", to: paths.public.root },
  { key: "works", to: paths.public.works },
  { key: "about", to: paths.public.about },
  { key: "blog", to: paths.public.blog },
  { key: "contact", to: paths.public.contact },
  { key: "waitlist", to: paths.public.waitlist }
] as const;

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

/**
 * Footer-specific reveal (shorter travel and quicker than the shared Reveal).
 * @param root0 - Component props.
 * @param root0.children - Content to reveal.
 * @param root0.delay - Seconds before the reveal starts.
 * @returns The animated wrapper.
 */
const RevealUp = ({
  children,
  delay = 0
}: {
  children: ReactNode;
  delay?: number;
}): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/**
 * Small uppercase "(LABEL)" caption above each footer column.
 * @param root0 - Component props.
 * @param root0.children - Caption text.
 * @returns The caption element.
 */
const FooterColumnLabel = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    fontFamily="body"
    fontSize="14px"
    fontWeight={700}
    letterSpacing="0.04em"
    color={DIM}
    textTransform="uppercase"
    mb={3}
  >
    {children}
  </Text>
);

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
  color = LIGHT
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
    underlineControls
      .start({ scaleX: 1, transition: { duration: 0.2, ease: "easeOut" } })
      .catch(() => {});
  };

  const handleMouseLeave = (): void => {
    if (underlineRef.current) underlineRef.current.style.transformOrigin = "right";
    underlineControls
      .start({ scaleX: 0, transition: { duration: 0.2, ease: "easeOut" } })
      .catch(() => {});
  };

  const content = (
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
        gap={2}
        color={color}
        fontFamily="body"
        fontSize={fontSize}
        fontWeight={700}
      >
        {label}
        {icon && (
          <Icon
            as={icon}
            boxSize="0.7em"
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
  );

  const sharedProps = {
    display: "block" as const,
    textDecoration: "none" as const,
    cursor: "pointer" as const,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave
  };

  return to ? (
    <Box
      as={Link}
      to={to}
      {...sharedProps}
    >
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

/**
 * Newsletter sign-up; the address is sent straight to my inbox.
 * @returns The newsletter form.
 */
const NewsletterForm = (): JSX.Element => {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const { status, send } = useFormSend();

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    if (status === "sending") return;
    // escapeValue: false keeps the typed address verbatim.
    const message = t("common:footer.newsletter.mailBody", {
      email,
      interpolation: { escapeValue: false }
    });
    if (
      await send({ subject: t("common:footer.newsletter.mailSubject"), email, message })
    )
      setEmail("");
  };

  const buttonLabel = {
    idle: t("common:footer.newsletter.submit"),
    sending: t("common:footer.newsletter.sending"),
    sent: t("common:footer.newsletter.sent"),
    error: t("common:footer.newsletter.error")
  }[status];

  return (
    <Box
      as="form"
      w={{ base: "100%", md: "285px" }}
      onSubmit={(e: FormEvent): void => void handleSubmit(e)}
    >
      <Text
        fontSize="14px"
        fontWeight={600}
        color={LIGHT}
        lineHeight="17px"
        mb={5}
      >
        {t("common:footer.newsletter.title")}
      </Text>
      <Box
        as="input"
        type="email"
        required
        placeholder={t("common:footer.newsletter.placeholder")}
        value={email}
        onChange={(e: ChangeEvent<HTMLInputElement>): void => setEmail(e.target.value)}
        w="100%"
        py={3}
        bg="transparent"
        borderBottom={`1px solid ${CARD_BORDER}`}
        color={LIGHT}
        fontSize="18px"
        fontWeight={500}
        outline="none"
        _placeholder={{ color: GRAY }}
        _focus={{ borderColor: ACCENT }}
      />
      <Box
        as="button"
        type="submit"
        mt={4}
        w="100%"
        h="41px"
        border={`1px solid ${CARD_BORDER}`}
        borderRadius="full"
        color={LIGHT}
        fontSize="14px"
        fontWeight={700}
        textTransform="uppercase"
        borderColor={status === "sent" || status === "error" ? ACCENT : CARD_BORDER}
        transition="border-color 0.3s ease"
        _hover={{ borderColor: ACCENT }}
      >
        {buttonLabel}
      </Box>
    </Box>
  );
};

/**
 * One line of the big black tagline in the orange closing strip.
 * @param root0 - Component props.
 * @param root0.children - Line text.
 * @returns The tagline line.
 */
const TaglineLine = ({ children }: { children: ReactNode }): JSX.Element => (
  <Text
    fontSize="56px"
    fontWeight={600}
    letterSpacing={-2.7}
    lineHeight="56px"
    color="#000"
  >
    {children}
  </Text>
);

/**
 * Site footer — CTA banner, contact/links/socials columns, and a closing wordmark strip.
 * @returns The FooterSection JSX element.
 */
export const FooterSection = (): JSX.Element => {
  const { t } = useI18n();
  const copy = useCopy("common");
  const bannerRef = useRef<HTMLDivElement>(null);
  // "start end" -> "end end": tracks only the entry, from the strip's top
  // first touching the viewport bottom (0% visible) to its own bottom
  // reaching the viewport bottom (100% visible, since the strip is shorter
  // than the viewport) — not the later exit-through-the-top phase.
  const { scrollYProgress: bannerProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end end"]
  });
  const smoothBannerProgress = useSpring(bannerProgress, {
    stiffness: 400,
    damping: 36,
    mass: 0.15
  });
  // Pulled up far enough that ~15% of the content's own height starts out
  // clipped above the container (hidden by overflow="hidden"), with the
  // rest hanging down into view — it slides fully into frame from there.
  const bannerTopPad = useBreakpointValue({ base: 64, md: 96 }) ?? 96;
  const bannerContentHeight = 224;
  const bannerTopTravel = bannerTopPad + bannerContentHeight * 0.1;
  const bannerContentY = useTransform(
    smoothBannerProgress,
    [0, 0.3, 1],
    [-bannerTopTravel, -bannerTopTravel, 0]
  );

  return (
    <Box
      as="footer"
      bg={BG}
      w="100%"
      position="relative"
    >
      <Box
        position="relative"
        bg={BG}
      >
        {/* Full-width photo, cropped to a shorter band and faded to the
            section background at the top/bottom edges so it blends in. */}
        <Box
          as="img"
          loading="lazy"
          decoding="async"
          src="/photos/Footer.webp"
          alt=""
          w="100%"
          h={{ base: "260px", md: "700px" }}
          display="block"
          style={{
            objectFit: "cover",
            objectPosition: "center",
            // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)"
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
          h={{ base: "260px", md: "700px" }}
          bg={BG}
          pointerEvents="none"
          style={{ mixBlendMode: "lighten" }}
        />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          px={PAGE_PAD}
          py={{ base: 0, md: 40 }}
          pb={{ base: 14, md: 40 }}
          mt={{ base: "-56px", md: 0 }}
          gap={{ base: 8, md: 24 }}
          position={{ base: "relative", md: "absolute" }}
          inset={{ md: 0 }}
        >
          <RevealUp>
            <Text
              fontFamily="heading"
              fontSize={{ base: "3rem", md: "8rem" }}
              fontWeight={900}
              textTransform="uppercase"
              lineHeight={1.1}
              letterSpacing="-0.00em"
              color={LIGHT}
            >
              {t("common:footer.cta.titleLine1")}
              <br />
              {t("common:footer.cta.titleLine2")}
            </Text>
          </RevealUp>

          <RevealUp delay={0.1}>
            <Flex
              direction="column"
              align="flex-start"
              gap={6}
              w={{ base: "100%", md: "420px" }}
            >
              {/* One flowing paragraph; the fixed line breaks only apply from md up. */}
              <Text
                fontSize="24px"
                fontWeight={600}
                letterSpacing="-1.5px"
                lineHeight="24px"
                color={GRAY}
                textIndent={{ base: 0, md: "40px" }}
              >
                {t("common:footer.cta.descriptionLine1")}
                <Box
                  as="br"
                  display={{ base: "none", md: "inline" }}
                />{" "}
                {t("common:footer.cta.descriptionLine2")}
                <Box
                  as="br"
                  display={{ base: "none", md: "inline" }}
                />{" "}
                {t("common:footer.cta.descriptionLine3")}
              </Text>
              <Box
                as="a"
                href={`mailto:${site.email}`}
                position="relative"
                w="100%"
                px={8}
                py={5}
                border={`2px solid ${ACCENT}`}
                borderRadius="full"
                bg={ACCENT_FILL}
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
                <span>{t("common:footer.cta.button")}</span>
              </Box>
            </Flex>
          </RevealUp>
        </Flex>
      </Box>

      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        px={PAGE_PAD}
        pt={{ base: 12, md: 16 }}
        pb={{ base: 8, md: 10 }}
        gap={{ base: 10, md: 6 }}
      >
        <Box>
          <Flex
            direction={{ base: "column", md: "row" }}
            align={{ base: "flex-start", md: "baseline" }}
            gap={{ base: 1, md: 3 }}
            mb={5}
          >
            <FooterColumnLabel>{t("common:footer.contact.emailLabel")}</FooterColumnLabel>
            <Box
              as="a"
              href={`mailto:${site.email}`}
              fontFamily="body"
              fontSize={{ base: "1.35rem", md: "1.8rem" }}
              maxW="100%"
              overflowWrap="anywhere"
              fontWeight={700}
              color={ACCENT}
              textDecoration="none"
              cursor="pointer"
            >
              {site.email}
            </Box>
          </Flex>

          <Flex
            direction={{ base: "column", md: "row" }}
            align={{ base: "flex-start", md: "baseline" }}
            gap={{ base: 1, md: 3 }}
          >
            <FooterColumnLabel>{t("common:footer.contact.phoneLabel")}</FooterColumnLabel>
            <Box
              as="a"
              href={site.phoneHref}
              fontFamily="body"
              fontSize="1.6rem"
              fontWeight={700}
              color={LIGHT}
              textDecoration="none"
              cursor="pointer"
              transition="color 0.2s ease"
              _hover={{ color: ACCENT }}
            >
              {site.phone}
            </Box>
          </Flex>
        </Box>

        <Flex gap={{ base: 8, md: 10 }}>
          <Box>
            <FooterColumnLabel>{t("common:footer.links.title")}</FooterColumnLabel>
            <Flex
              direction="column"
              gap={3}
            >
              {FOOTER_LINKS.map((link) => (
                <HoverUnderlineLink
                  key={link.key}
                  label={t(`common:footer.links.${link.key}`)}
                  to={link.to}
                  fontSize="1.6rem"
                />
              ))}
            </Flex>
          </Box>

          <Box>
            <FooterColumnLabel>{t("common:footer.socials.title")}</FooterColumnLabel>
            <Flex
              direction="column"
              gap={3}
            >
              {site.socials.map((s) => (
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

      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "flex-start", md: "flex-end" }}
        gap={4}
        px={PAGE_PAD}
        pb={{ base: 10, md: 12 }}
      >
        <Box>
          <Text
            color={DIM}
            fontSize="12px"
            fontWeight={700}
            letterSpacing="0.04em"
            textTransform="uppercase"
          >
            {t("common:footer.legal.copyright", {
              year: new Date().getFullYear(),
              name: site.name,
              interpolation: { escapeValue: false }
            })}
          </Text>
          <Flex
            mt={1}
            gap={2}
            color={LIGHT}
            fontSize="13px"
            fontWeight={600}
          >
            <Box
              as={Link}
              to={paths.public.privacy}
              _hover={{ color: ACCENT }}
              transition="color 0.2s ease"
            >
              {t("common:footer.legal.privacy")}
            </Box>
            <Text
              as="span"
              color={DIM}
            >
              &middot;
            </Text>
            <Box
              as={Link}
              to={paths.public.terms}
              _hover={{ color: ACCENT }}
              transition="color 0.2s ease"
            >
              {t("common:footer.legal.terms")}
            </Box>
          </Flex>
        </Box>
        <Text
          color={LIGHT}
          fontSize="12px"
          fontWeight={700}
          letterSpacing="0.04em"
          textTransform="uppercase"
        >
          {t("common:footer.legal.credit", {
            name: site.name,
            interpolation: { escapeValue: false }
          })}
        </Text>
      </Flex>

      {/* ── Closing wordmark strip — normal static section right after the
          rest of the footer; the internal drop animation still plays as it
          scrolls into view, so it "expands downward" naturally rather than
          being hidden/revealed via any sticky trick. ── */}
      <Box
        ref={bannerRef}
        position="relative"
        bg={ACCENT}
        pt={{ base: 16, md: 24 }}
        pb="20px"
        overflow="hidden"
      >
        <motion.div style={{ y: bannerContentY }}>
          <Flex
            justify="space-between"
            align="center"
            px={{ base: "24px", sm: "40px", md: "80px", lg: "140px", [WIDE]: "280px" }}
            gap={6}
            wrap="wrap"
          >
            <Box
              position="relative"
              display="inline-block"
            >
              <Text
                fontFamily="heading"
                fontSize={{ base: "4rem", md: "13rem" }}
                color="#000"
                lineHeight={1}
              >
                {t("common:brand.name")}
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
              {copy.footer.tagline.map((line) => (
                <TaglineLine key={line}>{line}</TaglineLine>
              ))}
            </Box>
          </Flex>
        </motion.div>
      </Box>
    </Box>
  );
};
