"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// Define TypeScript interfaces for customization
export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  items?: NavItem[];
  className?: string;
}

const defaultNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Project", href: "/project" },
  { label: "Work With Us", href: "/work" },
  { label: "Join Us", href: "/join" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ items = defaultNavItems, className }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full h-[80px] lg:h-[88px] backdrop-blur-md border-b flex items-center justify-between px-6 md:px-10 lg:px-12 xl:px-16 transition-colors duration-300 shadow-sm",
        isOpen ? "bg-white dark:bg-zinc-950 border-gray-100 dark:border-gray-800 lg:bg-white/30 lg:dark:bg-zinc-950/80 lg:border-white/20 lg:dark:border-white/10" : "bg-white/30 dark:bg-zinc-950/80 border-white/20 dark:border-white/10",
        className
      )}
    >
      {/* Brand Logo Container */}
      <div className="relative flex items-center h-full">
        <Link
          href="/"
          onClick={closeMenu}
          className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
        >
          {/* Desktop/Laptop Responsive Logo */}
          <div className="relative hidden lg:block lg:w-[210px] lg:h-[46px] xl:w-[230px] xl:h-[50px] transition-transform duration-300 hover:scale-[1.02]">
            <Image
              src="/members/logo codelines.png"
              alt="CODELINES - Unnes IT Association Logo"
              fill
              sizes="(max-width: 1280px) 210px, 230px"
              priority
              className="object-contain dark:hidden"
            />
            <Image
              src="/logo-codelines-white.png"
              alt="CODELINES - Unnes IT Association Logo"
              fill
              sizes="(max-width: 1280px) 210px, 230px"
              priority
              className="object-contain hidden dark:block"
            />
          </div>
          {/* Mobile/Tablet Logo */}
          <div className="relative block lg:hidden w-[140px] h-[36px] md:w-[160px] md:h-[40px] transition-transform duration-300 hover:scale-[1.02]">
            <Image
              src="/logo-codelines-mobile.png"
              alt="CODELINES Logo"
              fill
              sizes="(max-width: 768px) 140px, 160px"
              priority
              className="object-contain dark:hidden"
            />
            <Image
              src="/logo-codelines-white.png"
              alt="CODELINES Logo"
              fill
              sizes="(max-width: 768px) 140px, 160px"
              priority
              className="object-contain hidden dark:block"
            />
          </div>
        </Link>
      </div>

      {/* Desktop/Laptop Navigation Links */}
      <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
        {items.map((item, idx) => {
          // Normalize active matching rules
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(item.href));

          return (
            <Link
              key={idx}
              id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              href={item.href}
              className={cn(
                "relative font-sans font-semibold transition-all duration-200 ease-in-out select-none",
                "text-[15px] xl:text-[16px]",
                isActive
                  ? "text-[#10b981] dark:text-[#34d399] font-bold px-4 py-[6px] xl:px-[18px] xl:py-[8px] scale-100"
                  : "text-slate-500 dark:text-gray-400 hover:text-[#10b981] dark:hover:text-[#34d399] hover:scale-[1.02] px-4 py-[6px] xl:px-[18px] xl:py-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Hardware-Accelerated Interactive Animated Hamburger Toggle Button */}
      <button
        id="mobile-nav-toggle"
        onClick={toggleMenu}
        className="flex lg:hidden flex-col items-center justify-center w-11 h-11 gap-1.5 rounded-xl hover:bg-white/10 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        aria-label="Toggle navigation menu"
      >
        <span
          className={cn(
            "w-6 h-[2px] bg-slate-700 dark:bg-gray-300 rounded-full transition-all duration-300 ease-out origin-center",
            isOpen && "rotate-45 translate-y-[8px]"
          )}
        />
        <span
          className={cn(
            "w-6 h-[2px] bg-slate-700 dark:bg-gray-300 rounded-full transition-all duration-200 ease-out",
            isOpen && "opacity-0 scale-x-0"
          )}
        />
        <span
          className={cn(
            "w-6 h-[2px] bg-slate-700 dark:bg-gray-300 rounded-full transition-all duration-300 ease-out origin-center",
            isOpen && "-rotate-45 -translate-y-[8px]"
          )}
        />
      </button>

      {/* Mobile/Tablet Glassmorphic Dropdown Drawer (Saves Layout Bounds & Animates Downward) */}
      <div
        id="mobile-navigation-menu"
        className={cn(
          "fixed inset-x-0 top-[80px] lg:top-[88px] z-40 w-full h-[calc(100vh-80px)] lg:h-[calc(100vh-88px)] bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-gray-800 flex flex-col items-center justify-start py-12 px-6 gap-6 transition-all duration-300 ease-in-out lg:hidden",
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-4 opacity-0 pointer-events-none"
        )}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col w-full max-w-sm gap-3 items-center justify-center">
          {items.map((item, idx) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <Link
                key={idx}
                id={`mobile-nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                href={item.href}
                onClick={closeMenu}
                className={cn(
                  "w-full text-center font-sans text-[18px] font-semibold py-3 rounded-2xl select-none transition-all duration-300 ease-out",
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0 pointer-events-none",
                  isActive
                    ? "text-[#10b981] dark:text-[#34d399] font-bold"
                    : "text-slate-500 dark:text-gray-400 hover:text-[#10b981] dark:hover:text-[#34d399] hover:bg-gray-50 dark:hover:bg-white/5"
                )}
                style={{
                  transitionDelay: isOpen ? `${idx * 40}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}


