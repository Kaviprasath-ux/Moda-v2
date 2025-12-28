import { ReactNode } from "react";

interface FooterShellProps {
  children?: ReactNode;
}

/**
 * FooterShell
 *
 * Structural footer wrapper with minimal styling.
 * Content slots prepared for future implementation.
 */
export function FooterShell({ children }: FooterShellProps) {
  return (
    <footer
      className="w-full mt-auto"
      style={{
        backgroundColor: "var(--surface-secondary)",
        borderTop: "1px solid var(--border-secondary)",
      }}
    >
      <div
        className="
          w-full max-w-[1320px] mx-auto
          px-5 sm:px-8 lg:px-12
          py-8 sm:py-12
        "
      >
        {children || (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span
              className="text-sm"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-tertiary)",
              }}
            >
              ModaGlimmora
            </span>
            <span
              className="text-xs"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-muted)",
              }}
            >
              Luxury Fashion Intelligence
            </span>
          </div>
        )}
      </div>
    </footer>
  );
}
