"use client";

import { FadeIn } from "@/components/motion";

interface SearchEntryProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

/**
 * SearchEntry
 *
 * Large, calm search input with gold focus accent.
 * Intentionally prominent but not aggressive.
 */
export function SearchEntry({
  value,
  onChange,
  onSubmit,
  placeholder = "Search designers, styles, moods, occasions…",
}: SearchEntryProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  // BACKEND TODO: Implement unified intelligence search

  return (
    <FadeIn>
      <div className="relative">
        <div
          className="absolute left-6 top-1/2 -translate-y-1/2 text-xl"
          style={{ color: "var(--text-muted)" }}
        >
          ◎
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="
            w-full
            pl-16 pr-6 py-5
            text-lg sm:text-xl
            rounded-xl
            border-2
            transition-all duration-300
            focus:outline-none
          "
          style={{
            fontFamily: "var(--font-body)",
            backgroundColor: "var(--surface-elevated)",
            color: "var(--text-primary)",
            borderColor: value ? "var(--color-gold)" : "var(--border-secondary)",
            boxShadow: value ? "var(--shadow-glow)" : "var(--shadow-sm)",
          }}
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-1 rounded-full transition-colors duration-200"
            style={{
              color: "var(--text-muted)",
            }}
          >
            ✕
          </button>
        )}
      </div>
    </FadeIn>
  );
}
