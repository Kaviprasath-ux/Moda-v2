import { ReactNode } from "react";
import Link from "next/link";
import { ConsumerNav } from "@/components/navigation";

interface HeaderShellProps {
  logo?: ReactNode;
  children?: ReactNode;
  /** Hide navigation (useful for onboarding, checkout, etc.) */
  hideNav?: boolean;
}

/**
 * HeaderShell
 *
 * Premium header with glass effect and minimal navigation.
 * Slim, calm, and respects the intelligence-led experience.
 *
 * Design principles:
 * - Navigation is orientation, not exploration
 * - Intelligence remains the hero
 * - Invisible yet useful
 *
 * Future: Contextual navigation based on page context
 * Future: Floating intelligence actions
 * Future: Profile menu
 * Future: UHNI mode with elevated styling
 */
export function HeaderShell({ logo, children, hideNav = false }: HeaderShellProps) {
  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        // Glass effect - subtle transparency with backdrop blur
        backgroundColor: "rgba(var(--surface-primary-rgb, 250, 249, 246), 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        // Subtle bottom divider
        borderBottom: "1px solid var(--border-secondary)",
      }}
    >
      <div
        className="
          w-full max-w-[1320px] mx-auto
          px-5 sm:px-8 lg:px-12
          h-14 sm:h-16
          flex items-center justify-between
        "
      >
        {/* Logo / Wordmark */}
        <div className="flex items-center">
          {logo || (
            <Link
              href="/"
              className="transition-opacity hover:opacity-70"
              style={{ textDecoration: "none" }}
            >
              <span
                className="text-lg sm:text-xl tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.01em",
                }}
              >
                ModaGlimmora
              </span>
            </Link>
          )}
        </div>

        {/* Navigation Area */}
        <div className="flex items-center gap-6">
          {/* Consumer Navigation */}
          {!hideNav && <ConsumerNav />}

          {/* Additional header actions (passed as children) */}
          {children}
        </div>
      </div>
    </header>
  );
}
