"use client";

import { ReactNode } from "react";

interface SelectionCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * SelectionCard
 *
 * Elegant selection card for onboarding choices.
 * Gold accent on selection. Calm hover states.
 * No checkboxes — pure visual selection.
 */
export function SelectionCard({
  title,
  description,
  icon,
  selected = false,
  onClick,
  disabled = false,
}: SelectionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full text-left
        p-6 sm:p-8
        rounded-lg
        transition-all duration-300 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
      style={{
        backgroundColor: selected
          ? "var(--surface-elevated)"
          : "var(--surface-secondary)",
        border: selected
          ? "1px solid var(--color-gold)"
          : "1px solid var(--border-secondary)",
        boxShadow: selected ? "var(--shadow-md)" : "none",
        // @ts-expect-error CSS custom property
        "--tw-ring-color": "var(--color-gold)",
      }}
    >
      <div className="flex items-start gap-4">
        {icon && (
          <div
            className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
            style={{
              backgroundColor: selected
                ? "var(--color-gold)"
                : "var(--surface-tertiary)",
              color: selected ? "var(--color-noir)" : "var(--text-secondary)",
              transition: "all 300ms ease-out",
            }}
          >
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3
            className="text-lg sm:text-xl font-medium mb-1"
            style={{
              fontFamily: "var(--font-display)",
              color: selected ? "var(--text-primary)" : "var(--text-secondary)",
              transition: "color 300ms ease-out",
            }}
          >
            {title}
          </h3>
          {description && (
            <p
              className="text-sm sm:text-base"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-tertiary)",
              }}
            >
              {description}
            </p>
          )}
        </div>
        {/* Selection indicator */}
        <div
          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: selected
              ? "var(--color-gold)"
              : "var(--surface-tertiary)",
            border: selected ? "none" : "1px solid var(--border-primary)",
            transition: "all 300ms ease-out",
          }}
        >
          {selected && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              style={{ color: "var(--color-noir)" }}
            >
              <path
                d="M11.5 4L5.5 10L2.5 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
    </button>
  );
}
