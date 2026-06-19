import { useDisclosure } from "@chakra-ui/react";
import type { JSX } from "react";
import { Outlet } from "react-router-dom";

import { Navbar } from "../components/ui/Navbar";
import { NavigationMenu } from "../components/ui/NavigationMenu";

export const AppLayout = (): JSX.Element => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Navbar onMenuOpen={onOpen} />
      <NavigationMenu isOpen={isOpen} onClose={onClose} />
      <Outlet />
    </>
  );
};