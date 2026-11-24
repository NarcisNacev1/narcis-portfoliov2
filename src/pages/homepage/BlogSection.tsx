import { Box, Flex, Grid, Icon, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { paths } from "../../router/routes/utils";
import { Icons } from "../../theme/icons";

import { BLOG_POSTS } from "./blogPosts";
import { CategoryPill, PostCard } from "./PostCard";
import { ACCENT, CARD_BORDER, PAGE_PAD } from "./sectionTokens";
import { DisplayHeading, Reveal, SectionTag } from "./shared";

/**
 * Blog — one featured post and two compact posts side by side.
 * @returns The BlogSection JSX element.
 */
export const BlogSection = (): JSX.Element => {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <Box as="section" bg="#0A0A0A" px={PAGE_PAD} py={{ base: 20, md: "120px" }}>
      <Reveal>
        <Flex justify="space-between" align="flex-end" gap={6}>
          <Box position="relative">
            <Box position="absolute" top="2px" right={{ base: "-10px", md: "-70px" }}>
              <SectionTag>Blog</SectionTag>
            </Box>
            <DisplayHeading>Latest insights</DisplayHeading>
          </Box>
          <Flex
            as={Link}
            to={paths.public.blog}
            display={{ base: "none", md: "flex" }}
            align="center"
            justify="space-between"
            gap={10}
            w="200px"
            h="53px"
            px={5}
            border="1px solid #2A2A2A"
            borderRadius="full"
            bg="#0A0A0A"
            color={ACCENT}
            fontSize="18px"
            fontWeight={700}
            textTransform="uppercase"
            textDecoration="none"
            transition="border-color 0.3s ease"
            _hover={{ borderColor: ACCENT }}
          >
            See all
            <Icon as={Icons.arrowUpRight} boxSize={4} />
          </Flex>
        </Flex>
      </Reveal>

      <Grid templateColumns={{ base: "1fr", md: "534fr 262fr 262fr" }} gap="12px" mt={{ base: 10, md: "31px" }}>
        <Reveal>
          <Box
            as={Link}
            to={paths.public.blog}
            role="group"
            position="relative"
            display="block"
            h={{ base: "340px", md: "522px" }}
            border={`1px solid ${CARD_BORDER}`}
            borderRadius="8px"
            overflow="hidden"
          >
            <CategoryPill label={featured.category} />
            <Box
              as="img"
              src={featured.image}
              alt=""
              position="absolute"
              inset={0}
              w="100%"
              h="100%"
              transition="transform 0.6s ease"
              _groupHover={{ transform: "scale(1.04)" }}
              style={{ objectFit: "cover" }}
            />
            <Box
              position="absolute"
              inset={0}
              background="linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 55%)"
            />
            <Box position="absolute" left="23px" right="23px" bottom="23px">
              <Text color="#fff" fontSize="18px" fontWeight={500}>
                {featured.date}
              </Text>
              <Text mt={3} color="#fff" fontSize="33px" fontWeight={700} letterSpacing="-0.05em" lineHeight="36px">
                {featured.title}
              </Text>
            </Box>
          </Box>
        </Reveal>

        {rest.map((post, i) => (
          <Reveal key={post.title} delay={(i + 1) * 0.1}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </Grid>
    </Box>
  );
};
