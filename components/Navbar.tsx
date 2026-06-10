"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUiStore } from "@/store/uiStore";
import { Menu, X, Home, Stethoscope, Droplets, Phone, Info } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Stethoscope },
  { href: "/prp-gfc", label: "PRP & GFC", icon: Droplets },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function Navbar() {
  const pathname = usePathname();
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUiStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 w-full z-50 transition-all duration-300",
          scrolled ? "bg-surface/95 shadow-sm backdrop-blur-md py-3" : "bg-transparent py-5"
        )}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold text-primary"
            onClick={closeMobileMenu}
          >
            Pure Medicare
          </Link>
          
          <div className="hidden md:flex items-center gap-gutter">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "font-label-md text-label-md transition-all duration-200 hover:scale-105",
                  pathname === link.href
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="accent-gradient text-on-primary font-label-md text-label-md px-6 py-3 rounded-lg hover:opacity-90 transition-opacity ml-4"
            >
              Book Now
            </Link>
          </div>

          <button
            className="md:hidden text-primary"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden",
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={closeMobileMenu}
      />
      <div
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface">
          <div>
            <div className="font-headline-md text-headline-md font-bold text-primary">Pure Medicare</div>
            <div className="font-caption text-caption text-on-surface-variant">Clinical Excellence</div>
          </div>
          <button onClick={closeMobileMenu} className="text-on-surface-variant p-2" aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 py-4 flex flex-col gap-2 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={clsx(
                  "flex items-center gap-3 rounded-lg px-4 py-3 mx-2 font-label-md text-label-md transition-colors",
                  isActive
                    ? "bg-primary-container text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <Icon size={20} />
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="p-4 border-t border-outline-variant">
          <Link
            href="/book"
            onClick={closeMobileMenu}
            className="w-full block text-center accent-gradient text-on-primary font-label-md text-label-md px-4 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Book Now
          </Link>
        </div>
      </div>
    </>
  );
}
