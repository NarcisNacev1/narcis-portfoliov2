import { Box, Flex, Grid, Icon, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import {
  BackLink,
  DisplayHeading,
  PillButton,
  Reveal,
  SectionTag
} from "../../components/common";
import { useI18n } from "../../hooks";
import { paths, workPath } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";
import {
  ACCENT,
  BG,
  BORDER,
  CARD_BORDER,
  GRAY,
  LIGHT,
  PAGE_PAD
} from "../../theme/tokens";
import { FooterSection } from "../homepage/FooterSection";
import { useProjects } from "../homepage/projects";

/**
 * One label/value pair in the project's meta row.
 * @param root0 - Component props.
 * @param root0.label - Small uppercase label.
 * @param root0.value - The value underneath.
 * @returns The meta cell.
 */
const MetaCell = ({ label, value }: { label: string; value: string }): JSX.Element => (
  <Box
    borderLeft={`1px solid ${BORDER}`}
    pl="20px"
    py={2}
  >
    <SectionTag>{label}</SectionTag>
    <Text
      mt={3}
      color={LIGHT}
      fontSize="22px"
      fontWeight={600}
      letterSpacing="-0.04em"
      lineHeight="24px"
    >
      {value}
    </Text>
  </Box>
);

/**
 * Project page — title, meta row, hero shot, overview and highlights, then a link to the next project.
 * @returns The WorkDetailPage JSX element.
 */
export const WorkDetailPage = (): JSX.Element => {
  const { slug } = useParams();
  const { t } = useI18n();
  const projects = useProjects();
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1)
    return (
      <Navigate
        to={paths.notFound}
        replace
      />
    );

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Box
      w="100%"
      bg={BG}
    >
      <Box
        px={PAGE_PAD}
        pt={{ base: 36, md: "220px" }}
      >
        <Reveal>
          <BackLink
            to={paths.public.works}
            label={t("works:detail.allWorks")}
          />
          <Flex
            mt={8}
            align="flex-start"
            gap={4}
          >
            <DisplayHeading>{project.name}</DisplayHeading>
            <SectionTag>{String(project.id).padStart(2, "0")}</SectionTag>
          </Flex>
          <Text
            mt={6}
            maxW="760px"
            fontSize={{ base: "26px", md: "36px" }}
            fontWeight={600}
            letterSpacing="-0.05em"
            lineHeight={1.1}
            color={GRAY}
          >
            {project.tagline}
          </Text>
        </Reveal>

        <Reveal delay={0.1}>
          <Grid
            templateColumns={{ base: "1fr 1fr", md: "repeat(4, 1fr)" }}
            rowGap={8}
            mt={{ base: 12, md: "80px" }}
          >
            <MetaCell
              label={t("works:detail.meta.year")}
              value={project.year}
            />
            <MetaCell
              label={t("works:detail.meta.role")}
              value={project.role}
            />
            <MetaCell
              label={t("works:detail.meta.status")}
              value={t(`works:status.${project.status}`)}
            />
            <MetaCell
              label={t("works:detail.meta.stack")}
              value={project.stack.join(", ")}
            />
          </Grid>
        </Reveal>
      </Box>

      <Box
        px={{ base: "24px", md: "120px" }}
        mt={{ base: 12, md: "100px" }}
      >
        <Reveal>
          <Box
            borderRadius={{ base: "14px", md: "20px" }}
            overflow="hidden"
            bg="#111"
          >
            <Box
              as="img"
              src={project.image}
              alt={project.name}
              w="100%"
              display="block"
              style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
            />
          </Box>
        </Reveal>
      </Box>

      <Box
        px={PAGE_PAD}
        py={{ base: 20, md: "160px" }}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: 6, md: 0 }}
        >
          <Box
            w={{ md: "400px" }}
            flexShrink={0}
          >
            <SectionTag>{t("works:detail.overview")}</SectionTag>
          </Box>
          <Box maxW="860px">
            {project.overview.map((paragraph, i) => (
              <Reveal
                key={paragraph}
                delay={i * 0.05}
              >
                <Text
                  mb={8}
                  fontSize={{ base: "24px", md: "32px" }}
                  fontWeight={600}
                  letterSpacing="-0.05em"
                  lineHeight={1.15}
                  color={i === 0 ? LIGHT : GRAY}
                >
                  {paragraph}
                </Text>
              </Reveal>
            ))}
          </Box>
        </Flex>

        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: 6, md: 0 }}
          mt={{ base: 12, md: "100px" }}
        >
          <Box
            w={{ md: "400px" }}
            flexShrink={0}
          >
            <SectionTag>{t("works:detail.highlights")}</SectionTag>
          </Box>
          <Box
            flex={1}
            maxW="860px"
          >
            {project.highlights.map((highlight, i) => (
              <Reveal
                key={highlight}
                delay={i * 0.05}
              >
                <Flex
                  gap={4}
                  py={5}
                  borderTop={`1px solid ${CARD_BORDER}`}
                  color={LIGHT}
                  fontSize={{ base: "20px", md: "26px" }}
                  fontWeight={500}
                  letterSpacing="-0.05em"
                >
                  <Text
                    as="span"
                    color={ACCENT}
                  >
                    +
                  </Text>
                  {highlight}
                </Flex>
              </Reveal>
            ))}
            {project.codeUrl && (
              <Box mt={10}>
                <PillButton
                  href={project.codeUrl}
                  label={t("works:detail.viewCode")}
                />
              </Box>
            )}
          </Box>
        </Flex>
      </Box>

      <Box
        as={Link}
        to={workPath(next.slug)}
        display="block"
        data-group=""
        px={PAGE_PAD}
        py={{ base: 16, md: "120px" }}
        borderTop={`1px solid ${CARD_BORDER}`}
      >
        <SectionTag>{t("works:detail.nextProject")}</SectionTag>
        <Flex
          mt={4}
          justify="space-between"
          align="center"
          gap={6}
        >
          <Text
            fontFamily="heading"
            fontSize={{ base: "3.5rem", md: "8rem" }}
            fontWeight={900}
            textTransform="uppercase"
            lineHeight={1}
            color={LIGHT}
            transition="color 0.3s ease"
            _groupHover={{ color: ACCENT }}
          >
            {next.name}
          </Text>
          <Icon
            as={Icons.arrowUpRight}
            boxSize={{ base: 10, md: 20 }}
            color={GRAY}
            transition="transform 0.3s ease, color 0.3s ease"
            _groupHover={{ color: ACCENT, transform: "translate(6px, -6px)" }}
          />
        </Flex>
      </Box>

      <FooterSection />
    </Box>
  );
};
