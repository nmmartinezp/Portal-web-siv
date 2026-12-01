"use client";
import Content from "./Content";
import Item from "./Item";
import ToggleButton from "./ToggleButton";
import Logo from "./Logo";
import { NavBarProps } from "./NavBar.types";
import { useNavBar } from "@/shared/context/NavbarProvider";
import { useEffect, useState } from "react";

function NavBar({ children, className = "" }: NavBarProps) {
  const { isOpen } = useNavBar();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div
      className={`max-lg:fixed max-lg:inset-0 max-lg:w-dvw max-lg:z-10 h-full w-full flex max-lg:flex-col justify-between max-lg:bg-[#131820d1] overflow-hidden scrollbar-none ${className} ${isOpen ? "max-lg:h-dvh max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:backdrop-blur-sm" : "max-lg:h-0"} transition-all duration-500 ease-in-out ${
        isScrolled
          ? "lg:bg-[#0000005e] lg:shadow-md lg:backdrop-blur-sm"
          : "lg:bg-transparent"
      }`}
    >
      {children}
    </div>
  );
}

NavBar.Content = Content;
NavBar.Item = Item;
NavBar.ToggleButton = ToggleButton;
NavBar.Logo = Logo;

export default NavBar;
