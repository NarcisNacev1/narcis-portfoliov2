import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Navigate, useParams } from "react-router-dom";

import { BackLink, Reveal, SectionTag } from "../../components/common";
import { useI18n } from "../../hooks";
import { paths } from "../../router/routes/utils";
import { BG, CARD_BORDER, GRAY, LIGHT, PAGE_PAD } from "../../theme/tokens";
import { useBlogPosts } from "../homepage/blogPosts";
import { FooterSection } from "../homepage/FooterSection";
import { PostCard } from "../homepage/PostCard";

/**
 * Blog post page — category, date and title, cover image, article body, then more posts.
 * @returns The BlogPostPage JSX element.
 */
export const BlogPostPage = (): JSX.Element => {
  const { slug } = useParams();
  const { t } = useI18n();
  const posts = useBlogPosts();
  const post = posts.find((item) => item.slug === slug);

  if (!post)
    return (
      <Navigate
        to={paths.notFound}
        replace
      />
    );

  const morePosts = posts.filter((other) => other.slug !== post.slug);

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
            to={paths.public.blog}
            label={t("blog:post.allInsights")}
          />

          <Flex
            mt={10}
            align="center"
            gap={4}
            wrap="wrap"
          >
            <Text
              px={4}
              py="4px"
              borderRadius="full"
              bg="#fff"
              color="#111"
              fontSize="15px"
              fontWeight={500}
              textTransform="uppercase"
            >
              {post.category}
            </Text>
            <Text
              color={LIGHT}
              fontSize="16px"
              fontWeight={500}
              textTransform="uppercase"
            >
              {post.date}
            </Text>
            <Text
              color={GRAY}
              fontSize="16px"
              fontWeight={500}
              textTransform="uppercase"
            >
              &middot; {post.readTime}
            </Text>
          </Flex>

          <Text
            as="h1"
            mt={6}
            maxW="1100px"
            fontSize={{ base: "42px", md: "80px" }}
            fontWeight={600}
            letterSpacing="-0.06em"
            lineHeight={1}
            color={LIGHT}
          >
            {post.title}
          </Text>
          <Text
            mt={6}
            maxW="720px"
            fontSize={{ base: "22px", md: "26px" }}
            fontWeight={600}
            letterSpacing="-0.04em"
            lineHeight={1.15}
            color={GRAY}
          >
            {post.excerpt}
          </Text>
        </Reveal>
      </Box>

      <Box
        px={{ base: "24px", md: "120px" }}
        mt={{ base: 12, md: "90px" }}
      >
        <Reveal>
          <Box
            borderRadius={{ base: "14px", md: "20px" }}
            overflow="hidden"
            bg="#111"
          >
            <Box
              as="img"
              src={post.image}
              alt=""
              w="100%"
              display="block"
              style={{ aspectRatio: "21 / 9", objectFit: "cover" }}
            />
          </Box>
        </Reveal>
      </Box>

      <Flex
        px={PAGE_PAD}
        py={{ base: 16, md: "140px" }}
        direction={{ base: "column", md: "row" }}
        gap={{ base: 6, md: 0 }}
      >
        <Box
          w={{ md: "400px" }}
          flexShrink={0}
        >
          <SectionTag>{t("blog:post.article")}</SectionTag>
        </Box>
        <Box
          as="article"
          maxW="760px"
        >
          {post.body.map((section, i) => (
            <Reveal key={section.heading ?? `intro-${i}`}>
              <Box mb={{ base: 10, md: 14 }}>
                {section.heading && (
                  <Text
                    as="h2"
                    mb={5}
                    fontSize={{ base: "28px", md: "40px" }}
                    fontWeight={600}
                    letterSpacing="-0.05em"
                    lineHeight={1}
                    color={LIGHT}
                  >
                    {section.heading}
                  </Text>
                )}
                {section.paragraphs.map((paragraph) => (
                  <Text
                    key={paragraph}
                    mb={5}
                    fontSize={{ base: "18px", md: "21px" }}
                    fontWeight={500}
                    lineHeight={1.55}
                    color={GRAY}
                  >
                    {paragraph}
                  </Text>
                ))}
              </Box>
            </Reveal>
          ))}
        </Box>
      </Flex>

      <Box
        px={PAGE_PAD}
        pb={{ base: 20, md: "140px" }}
        pt={{ base: 12, md: "80px" }}
        borderTop={`1px solid ${CARD_BORDER}`}
      >
        <Text
          fontFamily="heading"
          fontSize={{ base: "3rem", md: "6rem" }}
          fontWeight={900}
          textTransform="uppercase"
          lineHeight={1}
          color={LIGHT}
        >
          {t("blog:post.moreInsights")}
        </Text>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap="12px"
          mt={{ base: 10, md: "48px" }}
        >
          {morePosts.map((other, i) => (
            <Reveal
              key={other.slug}
              delay={i * 0.1}
            >
              <PostCard post={other} />
            </Reveal>
          ))}
        </Grid>
      </Box>

      <FooterSection />
    </Box>
  );
};
