import { Box, useDisclosure } from "@chakra-ui/react";
import Lenis from "lenis";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { Navbar } from "../components/ui/Navbar";
import { NavigationMenu } from "../components/ui/NavigationMenu";
import { BORDER, MAX_W } from "../theme/tokens";

/**
 * Root layout — initialises Lenis smooth scroll and composes nav + page outlet.
 * @returns The navbar, navigation menu and the current page.
 */
export const AppLayout = (): JSX.Element => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let rafId: number;
    const raf = (time: number): void => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return (): void => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    globalThis.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    onCloseRef.current();
  }, [pathname]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (isOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [isOpen]);

  return (
    <>
      <Navbar onMenuOpen={onOpen} />
      <NavigationMenu
        isOpen={isOpen}
        onClose={onClose}
      />
      <Box
        position="relative"
        maxW={`${MAX_W}px`}
        mx="auto"
        sx={{
          [`@media (min-width: ${MAX_W + 1}px)`]: {
            borderLeft: `1px solid ${BORDER}`,
            borderRight: `1px solid ${BORDER}`
          }
        }}
      >
        <Outlet />
      </Box>
    </>
  );
};
