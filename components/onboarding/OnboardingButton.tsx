"use client";

import { ReactNode } from "react";

interface OnboardingButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}

/**
 * OnboardingButton
 *
 * Elegant buttons for onboarding navigation.
 * Primary uses gold accent. Secondary is subtle.
 */
export function OnboardingButton({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  type = "button",
  className = "",
}: OnboardingButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: disabled
            ? "var(--surface-tertiary)"
            : "var(--color-gold)",
          color: disabled ? "var(--text-muted)" : "var(--color-noir)",
          border: "none",
        };
      case "secondary":
        return {
          backgroundColor: "transparent",
          color: "var(--text-secondary)",
          border: "1px solid var(--border-primary)",
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          color: "var(--text-tertiary)",
          border: "none",
        };
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-8 py-4
        text-base font-medium
        rounded-lg
        transition-all duration-300 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
      style={{
        fontFamily: "var(--font-body)",
        ...getVariantStyles(),
        // @ts-expect-error CSS custom property
        "--tw-ring-color": "var(--color-gold)",
      }}
    >
      {children}
    </button>
  );
}
