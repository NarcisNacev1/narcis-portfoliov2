import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { PillButton, Reveal, SectionTag } from "../../components/common";
import { useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { BG, GRAY, LIGHT } from "../../theme/tokens";

/**
 * 404 Not Found page displayed when a user navigates to a non-existent route.
 * @returns A full-screen giant "404" with a message and a button back home.
 */
export const NotFoundPage = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      minH="100vh"
      w="100%"
      bg={BG}
      px="24px"
      textAlign="center"
    >
      <Reveal>
        <SectionTag>{t("common:notFound.tag")}</SectionTag>
        <Text
          as="h1"
          mt={2}
          fontFamily="heading"
          fontSize={{ base: "10rem", md: "24rem" }}
          fontWeight={900}
          lineHeight={0.9}
          color={LIGHT}
        >
          {t("common:notFound.code")}
        </Text>
        <Text
          mt={6}
          fontSize={{ base: "28px", md: "40px" }}
          fontWeight={600}
          letterSpacing="-0.05em"
          color={LIGHT}
        >
          {t("common:notFound.title")}
        </Text>
        <Text
          mt={3}
          mx="auto"
          maxW="420px"
          fontSize="20px"
          fontWeight={500}
          lineHeight={1.3}
          color={GRAY}
        >
          {t("common:notFound.description")}
        </Text>
        <Box mt={10}>
          <PillButton
            as={Link}
            to={paths.public.root}
            label={t("common:notFound.cta")}
          />
        </Box>
      </Reveal>
    </Flex>
  );
};
