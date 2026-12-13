import { Box, Flex, Text } from "@chakra-ui/react";
import type { ChangeEvent, FormEvent, JSX } from "react";
import { useState } from "react";

import { Reveal, SectionTag } from "../../components/common";
import { useFormSend, useI18n } from "../../hooks";
import { ACCENT, BG, CARD_BORDER, DIM, GRAY, LIGHT } from "../../theme/tokens";

/**
 * Waitlist page — full-screen sign-up for the next open project slot.
 * The address is sent straight to my inbox.
 * @returns The WaitlistPage JSX element.
 */
export const WaitlistPage = (): JSX.Element => {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const { status, send } = useFormSend();
  // Once joined, the confirmation stays until the visitor leaves the page.
  const [joined, setJoined] = useState(false);

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    if (status === "sending" || joined) return;
    // escapeValue: false keeps the typed address verbatim.
    const message = t("waitlist:form.mailBody", {
      email,
      interpolation: { escapeValue: false }
    });
    if (await send({ subject: t("waitlist:form.mailSubject"), email, message })) {
      setJoined(true);
      setEmail("");
    }
  };

  const statusHint = {
    idle: t("waitlist:form.hint"),
    sending: t("waitlist:form.sending"),
    sent: t("waitlist:form.success"),
    error: t("waitlist:form.error")
  }[status];
  const hint = joined ? t("waitlist:form.success") : statusHint;

  return (
    <Flex
      position="relative"
      minH="100vh"
      w="100%"
      bg={BG}
      align="center"
      justify="center"
      overflow="hidden"
      px="24px"
      py={{ base: 36, md: 0 }}
    >
      {/* Soft curtain light, same treatment as the FAQ background */}
      <Box
        as="img"
        src="/photos/FAQ.webp"
        alt=""
        position="absolute"
        inset={0}
        w="100%"
        h="100%"
        opacity={0.6}
        pointerEvents="none"
        style={{
          objectFit: "cover",
          // eslint-disable-next-line @typescript-eslint/naming-convention -- vendor-prefixed CSS-in-JS key
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 70%)",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)"
        }}
      />

      <Flex
        position="relative"
        direction="column"
        align="center"
        textAlign="center"
        maxW="760px"
      >
        <Reveal>
          <SectionTag>{t("waitlist:tag")}</SectionTag>
          <Text
            mt={4}
            fontFamily="heading"
            fontSize={{ base: "4.5rem", md: "10rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={0.95}
            color={LIGHT}
          >
            {t("waitlist:titleLine1")}
            <br />
            {t("waitlist:titleLine2")}
          </Text>
          <Text
            mt={8}
            mx="auto"
            maxW="520px"
            fontSize={{ base: "22px", md: "26px" }}
            fontWeight={600}
            letterSpacing="-0.04em"
            lineHeight={1.1}
            color={GRAY}
          >
            {t("waitlist:description")}
          </Text>
        </Reveal>

        <Reveal delay={0.1}>
          <Flex
            as="form"
            onSubmit={(e: FormEvent): void => void handleSubmit(e)}
            mt={12}
            w={{ base: "100%", md: "560px" }}
            h="64px"
            p="6px"
            border={`1px solid ${CARD_BORDER}`}
            borderRadius="full"
            bg="rgba(10,10,10,0.8)"
            transition="border-color 0.3s ease"
            _focusWithin={{ borderColor: ACCENT }}
          >
            <Box
              as="input"
              type="email"
              required
              aria-label={t("waitlist:form.emailAriaLabel")}
              placeholder={t("waitlist:form.placeholder")}
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                setEmail(e.target.value)
              }
              flex={1}
              minW={0}
              px={5}
              bg="transparent"
              color={LIGHT}
              fontSize="18px"
              fontWeight={500}
              outline="none"
              _placeholder={{ color: GRAY }}
            />
            <Box
              as="button"
              type="submit"
              px={{ base: 5, md: 8 }}
              borderRadius="full"
              bg={ACCENT}
              color="#000"
              fontSize="15px"
              fontWeight={700}
              textTransform="uppercase"
              letterSpacing="0.04em"
              transition="opacity 0.2s ease"
              _hover={{ opacity: 0.85 }}
            >
              {t("waitlist:form.submit")}
            </Box>
          </Flex>
          <Text
            mt={4}
            minH="20px"
            color={joined || status === "error" ? ACCENT : DIM}
            fontSize="14px"
            fontWeight={600}
          >
            {hint}
          </Text>
        </Reveal>
      </Flex>
    </Flex>
  );
};
