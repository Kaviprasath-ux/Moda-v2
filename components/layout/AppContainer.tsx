import { ReactNode } from "react";

interface AppContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "main";
  size?: "default" | "narrow" | "wide";
}

/**
 * AppContainer
 *
 * Centers content with editorial max-width and responsive padding.
 * The foundation for all page-level content containers.
 */
export function AppContainer({
  children,
  className = "",
  as: Component = "div",
  size = "default",
}: AppContainerProps) {
  const sizeStyles = {
    narrow: "max-w-[720px]",
    default: "max-w-[1080px]",
    wide: "max-w-[1320px]",
  };

  return (
    <Component
      className={`
        w-full mx-auto
        px-5 sm:px-8 lg:px-12
        ${sizeStyles[size]}
        ${className}
      `.trim()}
    >
      {children}
    </Component>
  );
}
