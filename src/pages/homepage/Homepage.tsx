import { Box } from "@chakra-ui/react";
import type { JSX } from "react";

import { AboutSection } from "./AboutSection";
import { FAQSection } from "./FAQSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { LatestWork } from "./LatestWork";
import { ServicesSection } from "./ServicesSection";

/** Portfolio homepage — composes hero, about, and latest work sections. */
export const Homepage = (): JSX.Element => {
  return (
    <Box w="100%">
      {/*
        Hero + About share one relative wrapper so HeroSection's sticky scope
        ends when AboutSection finishes (300vh total). Without this, the hero
        stays sticky for the entire page and covers everything below.
      */}
      <Box position="relative">
        <HeroSection />
        <AboutSection />
      </Box>
      <LatestWork />
      <ServicesSection />
      <FAQSection />
      <FooterSection />
    </Box>
  );
};