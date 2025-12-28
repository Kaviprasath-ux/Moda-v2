import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "intelligence" | "premium" | "success" | "warning";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Badge
 *
 * Small label component for categorization and status.
 * Intelligence variant uses gold accent for AI-related features.
 * Premium variant for exclusive content markers.
 */
export function Badge({
  children,
  variant = "default",
  size = "sm",
  className = "",
}: BadgeProps) {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "intelligence":
        return {
          backgroundColor: "var(--color-gold)",
          color: "var(--color-noir)",
        };
      case "premium":
        return {
          backgroundColor: "var(--color-champagne)",
          color: "var(--color-bronze)",
        };
      case "success":
        return {
          backgroundColor: "var(--color-success)",
          color: "var(--color-ivory)",
        };
      case "warning":
        return {
          backgroundColor: "var(--color-warning)",
          color: "var(--color-noir)",
        };
      default:
        return {
          backgroundColor: "var(--surface-tertiary)",
          color: "var(--text-secondary)",
        };
    }
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center
        font-medium tracking-wide uppercase
        rounded
        ${sizeStyles[size]}
        ${className}
      `.trim()}
      style={{
        fontFamily: "var(--font-body)",
        borderRadius: "var(--radius-sm)",
        ...getVariantStyles(),
      }}
    >
      {children}
    </span>
  );
}
