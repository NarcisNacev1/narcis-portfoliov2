import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { DisplayHeading, Reveal, SectionTag } from "../../components/common";
import { site } from "../../config";
import { useCopy, useI18n } from "../../hooks";
import { BG, CARD_BORDER, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";
import { FooterSection } from "../homepage/FooterSection";

type LegalDocKey = "privacy" | "terms";

/**
 * Fills the {{name}} / {{email}} placeholders used in the legal copy with the site's details.
 * @param text - Copy from the legal namespace.
 * @returns The text with the placeholders replaced.
 */
const fillSite = (text: string): string =>
  text.replace(/\{\{name\}\}/g, site.name).replace(/\{\{email\}\}/g, site.email);

/**
 * Shared layout for the legal pages — title, last-updated date, then numbered sections.
 * @param root0 - Component props.
 * @param root0.docKey - Which document of the legal namespace to render.
 * @returns The legal page element.
 */
const LegalLayout = ({ docKey }: { docKey: LegalDocKey }): JSX.Element => {
  const { t } = useI18n();
  const doc = useCopy("legal")[docKey];

  return (
    <Box
      w="100%"
      bg={BG}
    >
      <Box
        px={PAGE_PAD}
        pt={{ base: 36, md: "220px" }}
        pb={{ base: 20, md: "160px" }}
      >
        <Reveal>
          <SectionTag>{t("legal:tag")}</SectionTag>
          <Box mt={4}>
            <DisplayHeading>{doc.title}</DisplayHeading>
          </Box>
          <Text
            mt={6}
            color={GRAY}
            fontSize="16px"
            fontWeight={600}
            textTransform="uppercase"
            letterSpacing="0.02em"
          >
            {t("legal:lastUpdated", {
              date: doc.updated,
              interpolation: { escapeValue: false }
            })}
          </Text>
        </Reveal>

        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: 10, md: 0 }}
          mt={{ base: 12, md: "100px" }}
        >
          <Box
            w={{ md: "400px" }}
            flexShrink={0}
          />
          <Box maxW="760px">
            <Reveal>
              <Text
                fontSize={{ base: "22px", md: "28px" }}
                fontWeight={600}
                letterSpacing="-0.04em"
                lineHeight={1.2}
                color={LIGHT}
              >
                {fillSite(doc.intro)}
              </Text>
            </Reveal>

            {doc.sections.map((section, i) => (
              <Reveal key={section.heading}>
                <Box
                  mt={{ base: 10, md: 14 }}
                  pt={6}
                  borderTop={`1px solid ${CARD_BORDER}`}
                >
                  <Flex
                    align="baseline"
                    gap={4}
                  >
                    <Text
                      color="#4a4a4a"
                      fontSize="20px"
                      fontWeight={600}
                    >
                      {String(i + 1).padStart(2, "0")}.
                    </Text>
                    <Text
                      as="h2"
                      color={LIGHT}
                      fontSize={{ base: "24px", md: "30px" }}
                      fontWeight={600}
                      letterSpacing="-0.05em"
                    >
                      {section.heading}
                    </Text>
                  </Flex>
                  {section.paragraphs.map((paragraph) => (
                    <Text
                      key={paragraph}
                      mt={4}
                      color={GRAY}
                      fontSize="18px"
                      fontWeight={500}
                      lineHeight={1.55}
                    >
                      {fillSite(paragraph)}
                    </Text>
                  ))}
                </Box>
              </Reveal>
            ))}
          </Box>
        </Flex>
      </Box>
      <FooterSection />
    </Box>
  );
};

/**
 * Privacy policy page.
 * @returns The PrivacyPolicyPage JSX element.
 */
export const PrivacyPolicyPage = (): JSX.Element => <LegalLayout docKey="privacy" />;

/**
 * Terms of service page.
 * @returns The TermsOfServicePage JSX element.
 */
export const TermsOfServicePage = (): JSX.Element => <LegalLayout docKey="terms" />;
