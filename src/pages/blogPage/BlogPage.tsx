import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { DisplayHeading, Reveal, SectionTag } from "../../components/common";
import { useI18n } from "../../hooks";
import { BG, GRAY, PAGE_PAD } from "../../theme/tokens";
import { useBlogPosts } from "../homepage/blogPosts";
import { FooterSection } from "../homepage/FooterSection";
import { PostCard } from "../homepage/PostCard";

/**
 * Blog page — every post as a card, then the shared footer.
 * @returns The BlogPage JSX element.
 */
export const BlogPage = (): JSX.Element => {
  const { t } = useI18n();
  const posts = useBlogPosts();
  return (
    <Box
      w="100%"
      bg={BG}
    >
      <Box
        px={PAGE_PAD}
        pt={{ base: 36, md: "260px" }}
        pb={{ base: 16, md: "160px" }}
      >
        <Reveal>
          <SectionTag>{t("blog:section.tag")}</SectionTag>
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align={{ md: "flex-end" }}
            gap={8}
            mt={4}
          >
            <DisplayHeading>{t("blog:section.title")}</DisplayHeading>
            <Text
              maxW="440px"
              fontSize="26px"
              fontWeight={600}
              letterSpacing="-1px"
              lineHeight="26px"
              color={GRAY}
            >
              {t("blog:page.intro")}
            </Text>
          </Flex>
        </Reveal>

        <Grid
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          gap="12px"
          mt={{ base: 12, md: "96px" }}
        >
          {posts.map((post, i) => (
            <Reveal
              key={post.title}
              delay={i * 0.1}
            >
              <PostCard post={post} />
            </Reveal>
          ))}
        </Grid>
      </Box>
      <FooterSection />
    </Box>
  );
};
