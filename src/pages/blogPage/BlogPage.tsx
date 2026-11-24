import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";

import { BLOG_POSTS } from "../homepage/blogPosts";
import { FooterSection } from "../homepage/FooterSection";
import { PostCard } from "../homepage/PostCard";
import { GRAY, PAGE_PAD } from "../homepage/sectionTokens";
import { DisplayHeading, Reveal, SectionTag } from "../homepage/shared";

/**
 * Blog page — every post as a card, then the shared footer.
 * @returns The BlogPage JSX element.
 */
export const BlogPage = (): JSX.Element => (
  <Box w="100%" bg="#0A0A0A">
    <Box px={PAGE_PAD} pt={{ base: 36, md: "260px" }} pb={{ base: 16, md: "160px" }}>
      <Reveal>
        <SectionTag>Blog</SectionTag>
        <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ md: "flex-end" }} gap={8} mt={4}>
          <DisplayHeading>Latest insights</DisplayHeading>
          <Text maxW="440px" fontSize="26px" fontWeight={600} letterSpacing="-1px" lineHeight="26px" color={GRAY}>
            Notes on design, motion and building for the web.
          </Text>
        </Flex>
      </Reveal>

      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap="12px" mt={{ base: 12, md: "96px" }}>
        {BLOG_POSTS.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </Grid>
    </Box>
    <FooterSection />
  </Box>
);
