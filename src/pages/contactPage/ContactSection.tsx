import { Box, Flex, Icon, Input, Text, Textarea } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { ChangeEvent, FormEvent, JSX, ReactNode } from "react";
import { useState } from "react";

import { usePreloaderNear } from "../../state/preloader/usePreloaderNear";
import { Icons } from "../../theme/icons";

/* ─── Constants ─────────────────────────────────────────────── */

const GRAY = "#8F8F8F";
const ACCENT = "#FF4925";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Start revealing once the preloader has reached this fraction of its runtime — don't wait for it to fully finish. */
const REVEAL_AT_FRACTION = 0.75;

const SLOT_DURATION = 0.6;
const SLOT_STAGGER = 0.075;
const LEFT_SLOT_COUNT = 6;
const RIGHT_SLOT_COUNT = 8;
const DIVIDER_DELAY = Math.max(
  (LEFT_SLOT_COUNT - 1) * SLOT_STAGGER + SLOT_DURATION,
  (RIGHT_SLOT_COUNT - 1) * SLOT_STAGGER + SLOT_DURATION
) + 0.15;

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
  bg: "#0A0A0A",
  color: "#CACACA",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: "10px",
  fontSize: "25px",
  _placeholder: { color: "#5c5c5c" },
  _hover: { borderColor: "rgba(255,255,255,0.3)" },
  _focus: { borderColor: ACCENT, boxShadow: "none" },
  _focusVisible: { borderColor: ACCENT, boxShadow: "none" }
} as const;

/* ─── RevealUp ──────────────────────────────────────────────── */

const RevealUp = ({ children, delay = 0 }: { children: ReactNode; delay?: number }): JSX.Element => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/* ─── SlotReveal ────────────────────────────────────────────── */

/**
 * Masks its child behind an overflow-hidden window and slides it into place
 * once the intro preloader is mostly done — a slot-machine-reel style reveal.
 * @param root0 Component props.
 * @param root0.children Content to reveal.
 * @param root0.direction Reel travel direction: "up" slides in from below, "down" from above.
 * @param root0.index Stagger index — each reel's start is delayed relative to the others in its column.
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

/* ─── Divider ───────────────────────────────────────────────── */

/**
 * The section divider — expands left-to-right only after every slot reel has settled.
 * @returns The animated divider line.
 */
const Divider = (): JSX.Element => {
  const canReveal = usePreloaderNear(REVEAL_AT_FRACTION);

  return (
    <Box h="1px" my={8} overflow="hidden">
      <motion.div
        initial={{ width: "0%" }}
        animate={canReveal ? { width: "100%" } : undefined}
        transition={{ duration: 0.8, ease: EASE, delay: DIVIDER_DELAY }}
        style={{ height: "1px", background: "rgba(202,202,202,0.35)" }}
      />
    </Box>
  );
};

/* ─── InfoColumn ────────────────────────────────────────────── */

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
    <SlotReveal direction="down" index={startIndex}>
      <Text
        fontSize="14px"
        fontWeight={400}
        letterSpacing="0.01em"
        color="#727272"
        textTransform="uppercase"
        mb={3}
      >
        ({label})
      </Text>
    </SlotReveal>
    {lines.map((line, i) => (
      <SlotReveal key={line} direction="down" index={startIndex + 1 + i}>
        <Text fontSize="24px" fontWeight={500} color="#CACACA" lineHeight={1.1}>
          {line}
        </Text>
      </SlotReveal>
    ))}
  </Box>
);

/* ─── Main component ────────────────────────────────────────── */

/**
 * "Let's Work Together" contact section — statement + subtext on the left,
 * a contact form and reach-out details on the right.
 * @returns The ContactSection JSX element.
 */
export const ContactSection = (): JSX.Element => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    if (!name || !email || !message || sent) return;

    // No backend is wired up yet — this just gives the form a working feel.
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <Box
      as="section"
      position="relative"
      w="100%"
      bg="#0A0A0A"
      pt={{ base: "140px", md: "140px" }}
      pb={{ base: 20, md: 32 }}
      px={{ base: "24px", md: "280px" }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        gap={{ base: 12, md: "202px" }}
      >
        {/* ── Left: statement ── */}
        <RevealUp>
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
                (CONTACT US)
              </Text>
            </SlotReveal>
            <Box
              fontFamily="heading"
              fontSize={{ base: "56px", md: "130px" }}
              fontWeight={400}
              textTransform="uppercase"
              lineHeight={1.1}
              letterSpacing="1px"
              color="#CACACA"
            >
              <SlotReveal index={1}>
                <Text m={0} color="#CACACA">Let&apos;s</Text>
              </SlotReveal>
              <SlotReveal index={2}>
                <Text m={0} color="#CACACA">Work</Text>
              </SlotReveal>
              <SlotReveal index={3}>
                <Text m={0} color="#CACACA">Together</Text>
              </SlotReveal>
            </Box>
            <SlotReveal index={4}>
              <Text
                mt={6}
                color={GRAY}
                fontSize="22px"
                fontWeight={600}
                maxW="500px"
                pl="40px"
              >
                Have a project in mind? We'd love to hear
              </Text>
            </SlotReveal>
            <SlotReveal index={5}>
              <Text
                color={GRAY}
                fontSize="22px"
                fontWeight={600}
                maxW="500px"
              >
                about it. Lets create something great together!
              </Text>
            </SlotReveal>
          </Box>
        </RevealUp>

        {/* ── Right: form + reach-out details ── */}
        <RevealUp delay={0.1}>
          <Box
            flex={1}
            w="100%"
            maxW={{ base: "100%", md: "700px" }}
          >
            <Box
              as="form"
              onSubmit={handleSubmit}
              bg="#181818"
              border="1px solid rgba(255,255,255,0.14)"
              borderRadius="16px"
              p={{ base: 5, md: 8 }}
            >
              <Flex
                direction={{ base: "column", md: "row" }}
                gap={4}
                mb={4}
              >
                <Input
                  flex={1}
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                    setName(e.target.value)
                  }
                  required
                  px={4}
                  py={3}
                  h="auto"
                  {...fieldStyle}
                />
                <Input
                  type="email"
                  flex={1}
                  placeholder="Email"
                  value={email}
                  onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                    setEmail(e.target.value)
                  }
                  required
                  px={4}
                  py={3}
                  h="auto"
                  {...fieldStyle}
                />
              </Flex>

              <Textarea
                placeholder="Message"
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
                  By submitting you agree to our{" "}
                  <Text
                    fontSize="14px"
                    color={GRAY}
                    lineHeight={1.5}
                  >
                    <Text
                      as="span"
                      fontWeight={700}
                      color="#CACACA"
                    >
                      Terms of Service
                    </Text>{" "}
                    and{" "}
                    <Text
                      as="span"
                      fontWeight={700}
                      color="#CACACA"
                    >
                      Privacy Policy
                    </Text>
                  </Text>
                </Text>

                <Box
                  as="button"
                  type="submit"
                  disabled={sent}
                  position="relative"
                  px={7}
                  py={4}
                  border={`2px solid ${ACCENT}`}
                  borderRadius="full"
                  bg="rgba(30, 8, 5, 0.85)"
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
                    <span>{sent ? "Sent!" : "Send Message"}</span>
                    {!sent && (
                      <Icon
                        as={Icons.arrowUpRight}
                        boxSize={4}
                      />
                    )}
                  </Flex>
                </Box>
              </Flex>
            </Box>

            <SlotReveal direction="down" index={0}>
              <Text
                mt={6}
                fontWeight={500}
                fontSize="24px"
                color={GRAY}
              >
                Prefer to hop on a call?{" "}
                <Box
                  as="a"
                  href="mailto:narcis.karanfilov@gmail.com"
                  color={ACCENT}
                  fontWeight={500}
                  textDecoration="none"
                  _hover={{ opacity: 0.8 }}
                >
                  Book a call
                </Box>{" "}
                instead.
              </Text>
            </SlotReveal>

            <Divider />

            <SlotReveal direction="down" index={1}>
              <Text
                fontSize="32px"
                fontWeight={600}
                color="#fff"
                mb={6}
              >
                Visit Us
              </Text>
            </SlotReveal>

            <Flex
              gap={{ base: 8, md: 16 }}
              wrap="wrap"
            >
              <InfoColumn
                label="LOCATION"
                lines={["Skopje,", "North Macedonia"]}
                startIndex={2}
              />
              <InfoColumn
                label="AVAILABILITY"
                lines={["Monday - Friday", "9:00 AM – 6:00 PM (CET)"]}
                startIndex={5}
              />
            </Flex>
          </Box>
        </RevealUp>
      </Flex>
    </Box>
  );
};