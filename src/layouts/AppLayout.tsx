import { useDisclosure } from "@chakra-ui/react";
import Lenis from "lenis";
import type { JSX } from "react";
import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";

import { Navbar } from "../components/ui/Navbar";
import { NavigationMenu } from "../components/ui/NavigationMenu";

/** Root layout — initialises Lenis smooth scroll and composes nav + page outlet. */
export const AppLayout = (): JSX.Element => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scroll while nav menu is open so it doesn't fight with overflow:hidden
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [isOpen]);

  return (
    <>
      <Navbar onMenuOpen={onOpen} />
      <NavigationMenu isOpen={isOpen} onClose={onClose} />
      <Outlet />
    </>
  );
};