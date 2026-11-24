import { Box, Flex, Text } from "@chakra-ui/react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

import { paths } from "../../router/routes/utils";

import type { BlogPost } from "./blogPosts";
import { CARD_BORDER, GRAY } from "./sectionTokens";

/**
 * White category pill shown over each post image.
 * @param root0 - Component props.
 * @param root0.label - Category text.
 * @returns The pill element.
 */
export const CategoryPill = ({ label }: { label: string }): JSX.Element => (
  <Text
    position="absolute"
    top="18px"
    left="18px"
    zIndex={2}
    px={4}
    py="4px"
    borderRadius="full"
    bg="#fff"
    color="#111"
    fontSize="17px"
    fontWeight={500}
    textTransform="uppercase"
  >
    {label}
  </Text>
);

/**
 * Compact post card: image with category pill on top, date, then title and excerpt at the bottom.
 * @param root0 - Component props.
 * @param root0.post - The post to show.
 * @returns The card element.
 */
export const PostCard = ({ post }: { post: BlogPost }): JSX.Element => (
  <Flex
    as={Link}
    to={paths.public.blog}
    role="group"
    direction="column"
    justify="space-between"
    h="100%"
    minH={{ base: "480px", md: "522px" }}
    border={`1px solid ${CARD_BORDER}`}
    borderRadius="8px"
    p="10px"
    textDecoration="none"
  >
    <Box>
      <Box position="relative" h="214px" borderRadius="5px" overflow="hidden">
        <CategoryPill label={post.category} />
        <Box
          as="img"
          src={post.image}
          alt=""
          w="100%"
          h="100%"
          transition="transform 0.6s ease"
          _groupHover={{ transform: "scale(1.06)" }}
          style={{ objectFit: "cover" }}
        />
      </Box>
      <Text px="5px" mt={4} color="#CACACA" fontSize="18px" fontWeight={500}>
        {post.date}
      </Text>
    </Box>
    <Box px="5px" pb="5px" mt={6}>
      <Text color="#fff" fontSize="26px" fontWeight={700} letterSpacing="-0.05em" lineHeight="26px">
        {post.title}
      </Text>
      <Text mt={3} color={GRAY} fontSize="18px" fontWeight={500} lineHeight="21px" noOfLines={2}>
        {post.excerpt}
      </Text>
    </Box>
  </Flex>
);
