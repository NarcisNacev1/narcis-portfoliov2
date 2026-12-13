import { Box } from "@chakra-ui/react";
import type { JSX } from "react";

import { AboutSection } from "./AboutSection";
import { BlogSection } from "./BlogSection";
import { ExperienceSection } from "./ExperienceSection";
import { FAQSection } from "./FAQSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { LatestWork } from "./LatestWork";
import { PricingSection } from "./PricingSection";
import { ProcessSection } from "./ProcessSection";
import { ServicesSection } from "./ServicesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { WhyUsSection } from "./WhyUsSection";

/**
 * Portfolio homepage — composes every homepage section in order, from the hero to the footer.
 * @returns The Homepage JSX element.
 */
export const Homepage = (): JSX.Element => {
  return (
    <Box
      w="100%"
      style={{ overflowX: "clip" }}
    >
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
      <WhyUsSection />
      <ExperienceSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <BlogSection />
      <FooterSection />
    </Box>
  );
};
