"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * ConsumerNav
 *
 * Minimal, luxury navigation for the consumer experience.
 * Navigation is orientation, not exploration.
 *
 * Design principles:
 * - Invisible yet useful
 * - Intelligence remains the hero
 * - Calm, premium aesthetic
 *
 * Future: Context-aware navigation based on user intent
 * Future: Floating intelligence actions
 * Future: Profile menu integration
 * Future: UHNI mode with personalized navigation
 */

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Discover", href: "/discover" },
  { label: "Wardrobe", href: "/wardrobe" },
  { label: "Orders", href: "/orders" },
  { label: "Concierge", href: "/concierge" },
];

// BACKEND TODO: Fetch user preferences for nav item ordering
// BACKEND TODO: Check feature flags for nav item visibility

/**
 * Desktop Navigation Links
 */
function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-8">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link group relative"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
              fontWeight: 400,
              letterSpacing: "0.02em",
              color: isActive ? "var(--text-primary)" : "var(--text-tertiary)",
              transition: "color var(--transition-fast)",
              textDecoration: "none",
            }}
          >
            <span className="relative">
              {item.label}
              {/* Active indicator - subtle underline */}
              <span
                className="absolute -bottom-1 left-0 h-px bg-current transition-all"
                style={{
                  width: isActive ? "100%" : "0%",
                  opacity: isActive ? 0.6 : 0,
                  transitionDuration: "250ms",
                  transitionTimingFunction: "ease",
                }}
              />
              {/* Hover indicator */}
              <span
                className="absolute -bottom-1 left-0 h-px bg-current opacity-0 group-hover:opacity-30 transition-opacity"
                style={{
                  width: "100%",
                  transitionDuration: "250ms",
                }}
              />
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Mobile Menu Icon (Hamburger)
 */
function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="relative w-5 h-4 flex flex-col justify-between">
      <span
        className="block h-px w-full transition-all duration-300 ease-out"
        style={{
          backgroundColor: "var(--text-primary)",
          transform: isOpen ? "rotate(45deg) translateY(7.5px)" : "none",
        }}
      />
      <span
        className="block h-px w-full transition-all duration-300 ease-out"
        style={{
          backgroundColor: "var(--text-primary)",
          opacity: isOpen ? 0 : 1,
          transform: isOpen ? "translateX(-10px)" : "none",
        }}
      />
      <span
        className="block h-px w-full transition-all duration-300 ease-out"
        style={{
          backgroundColor: "var(--text-primary)",
          transform: isOpen ? "rotate(-45deg) translateY(-7.5px)" : "none",
        }}
      />
    </div>
  );
}

/**
 * Mobile Navigation Panel
 */
function MobileNav({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-opacity duration-300"
        style={{
          backgroundColor: "var(--surface-overlay)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Panel */}
      <div
        className="fixed top-0 right-0 z-50 h-full w-72 md:hidden transition-transform duration-300 ease-out"
        style={{
          backgroundColor: "var(--surface-elevated)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          boxShadow: isOpen ? "var(--shadow-xl)" : "none",
        }}
      >
        {/* Panel Header */}
        <div
          className="flex items-center justify-between px-6 h-16"
          style={{ borderBottom: "1px solid var(--border-secondary)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.125rem",
              fontWeight: 500,
              color: "var(--text-primary)",
            }}
          >
            Menu
          </span>
          <button
            onClick={onClose}
            className="p-2 -mr-2 transition-opacity hover:opacity-60"
            aria-label="Close menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ color: "var(--text-primary)" }}
            >
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="px-6 py-8">
          <ul className="space-y-6">
            {NAV_ITEMS.map((item, index) => {
              const isActive = pathname === item.href;

              return (
                <li
                  key={item.href}
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateX(0)" : "translateX(20px)",
                    transition: `opacity 300ms ease ${index * 50 + 100}ms, transform 300ms ease ${index * 50 + 100}ms`,
                  }}
                >
                  <Link
                    href={item.href}
                    className="block py-1 transition-opacity hover:opacity-60"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "1.125rem",
                      fontWeight: isActive ? 500 : 400,
                      letterSpacing: "0.01em",
                      color: isActive
                        ? "var(--text-primary)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Future: Profile section */}
        {/* BACKEND TODO: Add user profile summary here */}
      </div>
    </>
  );
}

/**
 * Mobile Menu Button
 */
function MobileMenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className="md:hidden p-2 -mr-2 transition-opacity hover:opacity-60"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
    >
      <MenuIcon isOpen={isOpen} />
    </button>
  );
}

/**
 * ConsumerNav - Main Export
 *
 * Combines desktop and mobile navigation patterns.
 */
export function ConsumerNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Desktop Navigation */}
      <DesktopNav />

      {/* Mobile Menu Button */}
      <MobileMenuButton isOpen={mobileMenuOpen} onClick={toggleMenu} />

      {/* Mobile Navigation Panel */}
      <MobileNav isOpen={mobileMenuOpen} onClose={closeMenu} />
    </>
  );
}

export default ConsumerNav;
