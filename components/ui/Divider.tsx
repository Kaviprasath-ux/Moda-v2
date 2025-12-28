interface DividerProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "subtle" | "default" | "accent";
}

/**
 * Divider
 *
 * Horizontal or vertical divider using subtle border tokens.
 * Maintains visual consistency across the application.
 */
export function Divider({
  className = "",
  orientation = "horizontal",
  variant = "default",
}: DividerProps) {
  const variantStyles = {
    subtle: "var(--border-secondary)",
    default: "var(--border-primary)",
    accent: "var(--border-accent)",
  };

  if (orientation === "vertical") {
    return (
      <div
        className={`h-full w-px ${className}`.trim()}
        style={{ backgroundColor: variantStyles[variant] }}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={`w-full border-0 ${className}`.trim()}
      style={{
        height: "1px",
        backgroundColor: variantStyles[variant],
      }}
      role="separator"
      aria-orientation="horizontal"
    />
  );
}
