import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { DisplayHeading, Reveal, SectionTag } from "../../components/common";
import { useI18n } from "../../hooks";
import { workPath } from "../../router/routes/utils";
import { ACCENT, BG, BORDER, GRAY, LIGHT } from "../../theme/tokens";
import { FooterSection } from "../homepage/FooterSection";
import { useProjects } from "../homepage/projects";

/**
 * Works page — every project as a large image card, then the shared footer.
 * @returns The WorksPage JSX element.
 */
export const WorksPage = (): JSX.Element => {
  const { t } = useI18n();
  const projects = useProjects();
  return (
    <Box
      w="100%"
      bg={BG}
    >
      <Box
        px={{ base: "24px", md: "120px" }}
        pt={{ base: 36, md: 72 }}
        pb={{ base: 16, md: 32 }}
      >
        <Reveal>
          <SectionTag>{String(projects.length).padStart(2, "0")}</SectionTag>
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align={{ md: "flex-end" }}
            gap={8}
            mt={4}
          >
            <DisplayHeading>{t("works:page.title")}</DisplayHeading>
            <Text
              maxW="380px"
              fontSize="24px"
              fontWeight={600}
              letterSpacing="-1px"
              lineHeight="26px"
              color={GRAY}
            >
              {t("works:page.intro")}
            </Text>
          </Flex>
        </Reveal>

        <Grid
          templateColumns={{ base: "1fr", md: "1fr 1fr" }}
          gap={{ base: 10, md: 8 }}
          mt={{ base: 12, md: 24 }}
        >
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={(i % 2) * 0.1}
            >
              <Box
                as={Link}
                to={workPath(project.slug)}
                display="block"
                data-group=""
                borderTop={`1px solid ${BORDER}`}
                pt={5}
              >
                <Flex
                  justify="space-between"
                  align="baseline"
                  mb={4}
                >
                  <Text
                    fontSize={{ base: "1.6rem", md: "32px" }}
                    fontWeight={700}
                    letterSpacing="-1.5px"
                    color={LIGHT}
                    transition="color 0.3s ease"
                    _groupHover={{ color: ACCENT }}
                  >
                    {project.name}
                  </Text>
                  <Text
                    color={GRAY}
                    fontWeight={700}
                    fontSize="14px"
                  >
                    {String(project.id).padStart(2, "0")}.
                  </Text>
                </Flex>
                <Box
                  borderRadius="20px"
                  overflow="hidden"
                  bg="#111"
                >
                  <Box
                    as="img"
                    loading="lazy"
                    decoding="async"
                    src={project.image}
                    alt={project.name}
                    w="100%"
                    display="block"
                    transition="transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)"
                    _groupHover={{ transform: "scale(1.05)" }}
                    style={{ aspectRatio: "1 / 1", objectFit: "cover" }}
                  />
                </Box>
                <Text
                  mt={4}
                  color={GRAY}
                  fontSize="0.95rem"
                  lineHeight={1.5}
                  maxW="520px"
                >
                  {project.description}
                </Text>
              </Box>
            </Reveal>
          ))}
        </Grid>
      </Box>
      <FooterSection />
    </Box>
  );
};
