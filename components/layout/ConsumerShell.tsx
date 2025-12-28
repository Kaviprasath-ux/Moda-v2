import { ReactNode } from "react";
import { HeaderShell } from "./HeaderShell";
import { FooterShell } from "./FooterShell";

interface ConsumerShellProps {
  children: ReactNode;
  /** Hide the header entirely */
  hideHeader?: boolean;
  /** Hide the footer entirely */
  hideFooter?: boolean;
  /** Hide navigation links but keep header (e.g., onboarding, checkout) */
  hideNav?: boolean;
}

/**
 * ConsumerShell
 *
 * Composes the full consumer page structure:
 * HeaderShell (with navigation) + main content area + FooterShell
 *
 * Used inside (consumer)/layout.tsx to wrap all consumer pages.
 * Provides consistent page-level background and vertical layout.
 *
 * Layout hierarchy:
 * 1. Sticky header with glass effect (z-50)
 * 2. Main content area (flex-1, scrollable)
 * 3. Footer (sticky to bottom when content is short)
 *
 * Future: Contextual shell variations for different experiences
 * Future: UHNI shell with elevated styling
 */
export function ConsumerShell({
  children,
  hideHeader = false,
  hideFooter = false,
  hideNav = false,
}: ConsumerShellProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--surface-primary)" }}
    >
      {/* Header with navigation */}
      {!hideHeader && <HeaderShell hideNav={hideNav} />}

      {/* Main content area - flows below sticky header */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      {!hideFooter && <FooterShell />}
    </div>
  );
}
