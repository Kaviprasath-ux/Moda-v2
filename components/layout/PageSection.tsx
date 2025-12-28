import { ReactNode } from "react";

interface PageSectionProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  spacing?: "compact" | "default" | "generous";
}

/**
 * PageSection
 *
 * Provides vertical rhythm between content sections.
 * Supports optional title and description for section headers.
 * Maintains consistent spacing throughout consumer pages.
 */
export function PageSection({
  children,
  className = "",
  title,
  description,
  spacing = "default",
}: PageSectionProps) {
  const spacingStyles = {
    compact: "py-8 sm:py-10",
    default: "py-12 sm:py-16 lg:py-20",
    generous: "py-16 sm:py-24 lg:py-32",
  };

  return (
    <section className={`${spacingStyles[spacing]} ${className}`.trim()}>
      {(title || description) && (
        <header className="mb-8 sm:mb-12">
          {title && (
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              {title}
            </h2>
          )}
          {description && (
            <p
              className="mt-3 text-base sm:text-lg max-w-2xl"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
              }}
            >
              {description}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
