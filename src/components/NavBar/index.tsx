"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react";
import MenuIcon from "../Test_Items/MenuIcon";
import MenuCart from "../MenuCart";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

export default function NavBar() {
  const navRef = useRef(null);
  const menuIconRef = useRef<HTMLDivElement>(null);
  const menuCartRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (navRef.current) {
      gsap.from(menuIconRef.current, {
        opacity: 0,
        duration: 2,
        ease: "power4.out",
      });
      gsap.from(menuCartRef.current, {
        opacity: 0,
        duration: 4,
        ease: "power4.out",
      });
    }
  }, []);
  return (
    <Navbar ref={navRef} maxWidth="full">
      <NavbarBrand>
        <div ref={menuIconRef}>
          <MenuIcon />
        </div>
      </NavbarBrand>
      <NavbarContent justify="end">
        <NavbarItem>
          <div ref={menuCartRef}>
            <MenuCart />
          </div>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
