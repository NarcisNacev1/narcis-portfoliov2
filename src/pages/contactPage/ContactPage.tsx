import { Box } from "@chakra-ui/react";
import type { JSX } from "react";

import { FAQSection } from "../homepage/FAQSection";
import { FooterSection } from "../homepage/FooterSection";

import { ContactSection } from "./ContactSection";

/**
 * Contact page — reach-out form, then the same FAQ + footer as the homepage.
 * @returns The ContactPage JSX element.
 */
export const ContactPage = (): JSX.Element => {
  return (
    <Box w="100%">
      <ContactSection />
      <FAQSection />
      <FooterSection />
    </Box>
  );
};
