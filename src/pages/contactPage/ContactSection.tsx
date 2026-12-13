import { Box, Flex, Icon, Input, Text, Textarea } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { ChangeEvent, FormEvent, JSX, ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { site } from "../../config";
import { useCopy, useFormSend, useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { usePreloaderNear } from "../../state/preloader/usePreloaderNear";
import { Icons } from "../../theme/icons";
import {
  ACCENT,
  ACCENT_FILL,
  BG,
  BORDER,
  DIM,
  EASE,
  GRAY,
  LIGHT,
  WIDE
} from "../../theme/tokens";

/** Start revealing once the preloader has reached this fraction of its runtime — don't wait for it to fully finish. */
const REVEAL_AT_FRACTION = 0.75;

const SLOT_DURATION = 0.6;
const SLOT_STAGGER = 0.075;
const LEFT_SLOT_COUNT = 5;
const RIGHT_SLOT_COUNT = 8;
const DIVIDER_DELAY =
  Math.max(
    (LEFT_SLOT_COUNT - 1) * SLOT_STAGGER + SLOT_DURATION,
    (RIGHT_SLOT_COUNT - 1) * SLOT_STAGGER + SLOT_DURATION
  ) + 0.15;

/** Slot index of the first info column's label, in the right-hand reel column. */
const INFO_START_INDEX = 2;

/** Form card surface — a touch darker than the shared card color. */
const FORM_BG = "#181818";

/* eslint-disable @typescript-eslint/naming-convention */
const submitSx = {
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
  "&:hover::before, &:disabled::before": { height: "100%" },
  "&:hover, &:disabled": { color: "#000" },
  "& span": { position: "relative", zIndex: 1 }
} as const;
/* eslint-enable @typescript-eslint/naming-convention */

const fieldStyle = {
  bg: BG,
  color: LIGHT,
  border: `1px solid ${BORDER}`,
  borderRadius: "10px",
  fontSize: "25px",
  _placeholder: { color: "#5c5c5c" },
  _hover: { borderColor: "rgba(255,255,255,0.3)" },
  _focus: { borderColor: ACCENT, boxShadow: "none" },
  _focusVisible: { borderColor: ACCENT, boxShadow: "none" }
} as const;

const inputStyle = {
  flex: 1,
  required: true,
  px: 4,
  py: 3,
  h: "auto",
  ...fieldStyle
} as const;

const legalLinkStyle = {
  fontWeight: 700,
  color: LIGHT,
  _hover: { color: ACCENT },
  transition: "color 0.2s ease"
} as const;

/**
 * Fades and slides its children up the first time they scroll into view.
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
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/**
 * Masks its child behind an overflow-hidden window and slides it into place
 * once the intro preloader is mostly done — a slot-machine-reel style reveal.
 * @param root0 - Component props.
 * @param root0.children - Content to reveal.
 * @param root0.direction - Reel travel direction: "up" slides in from below, "down" from above.
 * @param root0.index - Stagger index — each reel's start is delayed relative to the others in its column.
 * @returns The masked, animated reel.
 */
const SlotReveal = ({
  children,
  direction = "up",
  index = 0
}: {
  children: ReactNode;
  direction?: "up" | "down";
  index?: number;
}): JSX.Element => {
  const canReveal = usePreloaderNear(REVEAL_AT_FRACTION);

  return (
    <Box overflow="hidden">
      <motion.div
        initial={{ y: direction === "up" ? "110%" : "-110%" }}
        animate={canReveal ? { y: "0%" } : undefined}
        transition={{ duration: SLOT_DURATION, ease: EASE, delay: index * SLOT_STAGGER }}
      >
        {children}
      </motion.div>
    </Box>
  );
};

/**
 * The section divider — expands left-to-right only after every slot reel has settled.
 * @returns The animated divider line.
 */
const Divider = (): JSX.Element => {
  const canReveal = usePreloaderNear(REVEAL_AT_FRACTION);

  return (
    <Box
      h="1px"
      my={8}
      overflow="hidden"
    >
      <motion.div
        initial={{ width: "0%" }}
        animate={canReveal ? { width: "100%" } : undefined}
        transition={{ duration: 0.8, ease: EASE, delay: DIVIDER_DELAY }}
        style={{ height: "1px", background: "rgba(202,202,202,0.35)" }}
      />
    </Box>
  );
};

/**
 * Left column: tag, "Let's Work Together" heading and the intro paragraph, each on its own reel.
 * @returns The intro block.
 */
const ContactIntro = (): JSX.Element => {
  const { t } = useI18n();
  const { heading } = useCopy("contact");
  const headingRef = useRef<HTMLDivElement>(null);

  // Shrink the heading just enough that its widest line fits the column, so long
  // words (e.g. in Macedonian) never break mid-word.
  useLayoutEffect(() => {
    const el = headingRef.current;
    if (!el) {
      return;
    }
    const fit = (): void => {
      el.style.setProperty("--fit", "1");
      const widest = Math.max(
        ...[...el.querySelectorAll("p")].map((line) => line.scrollWidth)
      );
      el.style.setProperty("--fit", String(Math.min(1, el.clientWidth / widest)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    void document.fonts.ready.then(fit);
    return (): void => observer.disconnect();
  }, [heading]);

  return (
    <Box
      flexShrink={0}
      maxW={{ base: "100%", md: "590px" }}
    >
      <SlotReveal index={0}>
        <Text
          fontSize="14px"
          fontWeight={400}
          letterSpacing="0.05em"
          color="#FFFFFF"
          textTransform="uppercase"
          mb={2}
        >
          ({t("contact:tag")})
        </Text>
      </SlotReveal>
      <Box
        ref={headingRef}
        fontFamily="heading"
        fontSize={{
          base: "calc(56px * var(--fit, 1))",
          md: "calc(110px * var(--fit, 1))",
          [WIDE]: "calc(130px * var(--fit, 1))"
        }}
        fontWeight={400}
        textTransform="uppercase"
        lineHeight={1.1}
        letterSpacing="1px"
        color={LIGHT}
      >
        {heading.map((line, i) => (
          <SlotReveal
            key={line}
            index={1 + i}
          >
            <Text
              m={0}
              color={LIGHT}
              whiteSpace="nowrap"
            >
              {line}
            </Text>
          </SlotReveal>
        ))}
      </Box>
      <SlotReveal index={1 + heading.length}>
        <Text
          mt={6}
          color={GRAY}
          fontSize="22px"
          fontWeight={600}
          maxW="500px"
          textIndent={{ base: 0, md: "40px" }}
        >
          {t("contact:intro.start")}
          <Box
            as="br"
            display={{ base: "none", [WIDE]: "inline" }}
          />{" "}
          {t("contact:intro.end")}
        </Text>
      </SlotReveal>
    </Box>
  );
};

/**
 * Contact form — name, email and message, sent straight to my inbox on submit.
 * @returns The form card.
 */
const ContactForm = (): JSX.Element => {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { status, send } = useFormSend();
  const busy = status === "sending" || status === "sent";

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    if (!name || !email || !message || busy) return;
    // escapeValue: false keeps the visitor's raw text (no HTML entities) in the subject.
    const subject = t("contact:form.mailSubject", {
      name,
      interpolation: { escapeValue: false }
    });
    if (await send({ subject, name, email, message })) {
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  const buttonLabel = {
    idle: t("contact:form.send"),
    sending: t("contact:form.sending"),
    sent: t("contact:form.sent"),
    error: t("contact:form.send")
  }[status];

  return (
    <Box
      as="form"
      onSubmit={(e: FormEvent): void => void handleSubmit(e)}
      bg={FORM_BG}
      border={`1px solid ${BORDER}`}
      borderRadius="16px"
      p={{ base: 5, md: 8 }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        gap={4}
        mb={4}
      >
        <Input
          placeholder={t("contact:form.namePlaceholder")}
          value={name}
          onChange={(e: ChangeEvent<HTMLInputElement>): void => setName(e.target.value)}
          {...inputStyle}
        />
        <Input
          type="email"
          placeholder={t("contact:form.emailPlaceholder")}
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>): void => setEmail(e.target.value)}
          {...inputStyle}
        />
      </Flex>

      <Textarea
        placeholder={t("contact:form.messagePlaceholder")}
        value={message}
        onChange={(e): void => setMessage(e.target.value)}
        required
        rows={2}
        mb={5}
        resize="vertical"
        {...fieldStyle}
      />

      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "flex-start", md: "center" }}
        gap={4}
      >
        <Text
          fontSize="14px"
          color={GRAY}
          lineHeight={1.5}
        >
          {t("contact:form.agreePrefix")}{" "}
          {/* A block span, not a nested <p>: same line break, valid HTML. */}
          <Text
            as="span"
            display="block"
            fontSize="14px"
            color={GRAY}
            lineHeight={1.5}
          >
            <Text
              as={Link}
              to={paths.public.terms}
              {...legalLinkStyle}
            >
              {t("contact:form.terms")}
            </Text>{" "}
            {t("contact:form.and")}{" "}
            <Text
              as={Link}
              to={paths.public.privacy}
              {...legalLinkStyle}
            >
              {t("contact:form.privacy")}
            </Text>
          </Text>
        </Text>

        <Box
          as="button"
          type="submit"
          disabled={busy}
          position="relative"
          px={7}
          py={4}
          border={`2px solid ${ACCENT}`}
          borderRadius="full"
          bg={ACCENT_FILL}
          color={ACCENT}
          fontSize="15px"
          fontWeight={600}
          letterSpacing="1px"
          textTransform="uppercase"
          cursor="pointer"
          overflow="hidden"
          whiteSpace="nowrap"
          flexShrink={0}
          sx={submitSx}
        >
          <Flex
            as="span"
            gap={2}
            align="center"
          >
            <span>{buttonLabel}</span>
            {(status === "idle" || status === "error") && (
              <Icon
                as={Icons.arrowUpRight}
                boxSize={4}
              />
            )}
          </Flex>
        </Box>
      </Flex>
      {status === "error" && (
        <Text
          mt={4}
          fontSize="14px"
          fontWeight={600}
          color={ACCENT}
        >
          {t("contact:form.error", { email: site.email })}
        </Text>
      )}
    </Box>
  );
};

/**
 * One labelled column of reach-out details, each line on its own reel.
 * @param root0 - Component props.
 * @param root0.label - Column label, shown in parentheses.
 * @param root0.lines - Detail lines.
 * @param root0.startIndex - Slot index of the label; the lines follow it.
 * @returns The info column.
 */
const InfoColumn = ({
  label,
  lines,
  startIndex
}: {
  label: string;
  lines: string[];
  startIndex: number;
}): JSX.Element => (
  <Box>
    <SlotReveal
      direction="down"
      index={startIndex}
    >
      <Text
        fontSize="14px"
        fontWeight={400}
        letterSpacing="0.01em"
        color={DIM}
        textTransform="uppercase"
        mb={3}
      >
        ({label})
      </Text>
    </SlotReveal>
    {lines.map((line, i) => (
      <SlotReveal
        key={line}
        direction="down"
        index={startIndex + 1 + i}
      >
        <Text
          fontSize="24px"
          fontWeight={500}
          color={LIGHT}
          lineHeight={1.1}
        >
          {line}
        </Text>
      </SlotReveal>
    ))}
  </Box>
);

/**
 * "Book a call" line, divider and the "Where I'm based" location / availability columns.
 * @returns The details block.
 */
const ContactDetails = (): JSX.Element => {
  const { t } = useI18n();
  const { columns } = useCopy("contact").based;

  // Each column takes one reel for its label plus one per line.
  const startIndexes = columns.map((_, i) =>
    columns
      .slice(0, i)
      .reduce((index, column) => index + 1 + column.lines.length, INFO_START_INDEX)
  );

  return (
    <>
      <SlotReveal
        direction="down"
        index={0}
      >
        <Text
          mt={6}
          fontWeight={500}
          fontSize="24px"
          color={GRAY}
        >
          {t("contact:call.prompt")}{" "}
          <Box
            as="a"
            href={site.bookingUrl || `mailto:${site.email}`}
            target={site.bookingUrl ? "_blank" : undefined}
            rel={site.bookingUrl ? "noopener noreferrer" : undefined}
            color={ACCENT}
            fontWeight={500}
            textDecoration="none"
            _hover={{ opacity: 0.8 }}
          >
            {t("contact:call.link")}
          </Box>{" "}
          {t("contact:call.suffix")}
        </Text>
      </SlotReveal>

      <Divider />

      <SlotReveal
        direction="down"
        index={1}
      >
        <Text
          fontSize="32px"
          fontWeight={600}
          color="#fff"
          mb={6}
        >
          {t("contact:based.heading")}
        </Text>
      </SlotReveal>

      <Flex
        gap={{ base: 8, md: 16 }}
        wrap="wrap"
      >
        {columns.map((column, i) => (
          <InfoColumn
            key={column.label}
            label={column.label}
            lines={column.lines}
            startIndex={startIndexes[i]}
          />
        ))}
      </Flex>
    </>
  );
};

/**
 * "Let's Work Together" contact section — statement + subtext on the left,
 * a contact form and reach-out details on the right.
 * @returns The ContactSection JSX element.
 */
export const ContactSection = (): JSX.Element => (
  <Box
    as="section"
    position="relative"
    w="100%"
    bg={BG}
    pt={{ base: "140px", md: "140px" }}
    pb={{ base: 20, md: 32 }}
    px={{ base: "24px", sm: "40px", md: "80px", lg: "140px", [WIDE]: "280px" }}
  >
    <Flex
      direction={{ base: "column", md: "row" }}
      justify="space-between"
      gap={{ base: 12, md: "80px", [WIDE]: "202px" }}
    >
      <RevealUp>
        <ContactIntro />
      </RevealUp>

      <RevealUp delay={0.1}>
        <Box
          flex={1}
          w="100%"
          maxW={{ base: "100%", md: "700px" }}
        >
          <ContactForm />
          <ContactDetails />
        </Box>
      </RevealUp>
    </Flex>
  </Box>
);
