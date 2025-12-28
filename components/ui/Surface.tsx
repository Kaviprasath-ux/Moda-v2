import { ReactNode } from "react";

interface SurfaceProps {
  children: ReactNode;
  variant?: "default" | "elevated" | "sunken";
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg";
  className?: string;
  as?: "div" | "article" | "section" | "aside";
}

/**
 * Surface
 *
 * Card-like wrapper with soft radius and elegant shadows.
 * Supports elevated (lifted) and sunken (inset) variants.
 * Foundation for cards, panels, and contained content.
 */
export function Surface({
  children,
  variant = "default",
  padding = "md",
  radius = "md",
  className = "",
  as: Component = "div",
}: SurfaceProps) {
  const paddingStyles = {
    none: "",
    sm: "p-3 sm:p-4",
    md: "p-4 sm:p-6",
    lg: "p-6 sm:p-8 lg:p-10",
  };

  const radiusStyles = {
    none: "0",
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "elevated":
        return {
          backgroundColor: "var(--surface-elevated)",
          boxShadow: "var(--shadow-md)",
        };
      case "sunken":
        return {
          backgroundColor: "var(--surface-secondary)",
          boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.04)",
        };
      default:
        return {
          backgroundColor: "var(--surface-elevated)",
          boxShadow: "var(--shadow-sm)",
        };
    }
  };

  return (
    <Component
      className={`${paddingStyles[padding]} ${className}`.trim()}
      style={{
        borderRadius: radiusStyles[radius],
        border: "1px solid var(--border-secondary)",
        ...getVariantStyles(),
      }}
    >
      {children}
    </Component>
  );
}
