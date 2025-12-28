"use client";

import { FadeIn } from "@/components/motion";
import { Surface } from "@/components/ui";
import { DiscoveryMode, DISCOVERY_MODE_INFO } from "./mockData";

interface DiscoveryModesProps {
  activeMode: DiscoveryMode;
  onModeChange: (mode: DiscoveryMode) => void;
}

/**
 * DiscoveryModeCard
 *
 * Individual mode selection card.
 * Explains capability without being technical.
 */
function DiscoveryModeCard({
  mode,
  isActive,
  onClick,
}: {
  mode: DiscoveryMode;
  isActive: boolean;
  onClick: () => void;
}) {
  const info = DISCOVERY_MODE_INFO[mode];
  const isDisabled = mode !== "text"; // Only text is active for now

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full text-left p-6 rounded-lg
        transition-all duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        ${isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}
      `}
      style={{
        backgroundColor: isActive
          ? "var(--surface-elevated)"
          : "var(--surface-secondary)",
        border: isActive
          ? "1px solid var(--color-gold)"
          : "1px solid var(--border-secondary)",
        boxShadow: isActive ? "var(--shadow-md)" : "none",
        // @ts-expect-error CSS custom property
        "--tw-ring-color": "var(--color-gold)",
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl"
          style={{
            backgroundColor: isActive
              ? "var(--color-gold)"
              : "var(--surface-tertiary)",
            color: isActive ? "var(--color-noir)" : "var(--text-secondary)",
            transition: "all 300ms ease-out",
          }}
        >
          {info.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className="text-lg font-medium"
              style={{
                fontFamily: "var(--font-display)",
                color: isActive
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
              }}
            >
              {info.title}
            </h3>
            {isDisabled && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: "var(--surface-tertiary)",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Coming Soon
              </span>
            )}
          </div>
          <p
            className="text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-tertiary)",
            }}
          >
            {info.description}
          </p>
        </div>
      </div>
    </button>
  );
}

/**
 * DiscoveryModes
 *
 * Three discovery mode options: Text, Image, Voice.
 * Text is active by default; others show "Coming Soon".
 */
export function DiscoveryModes({
  activeMode,
  onModeChange,
}: DiscoveryModesProps) {
  const modes: DiscoveryMode[] = ["text", "image", "voice"];

  // BACKEND TODO: Implement image & voice intelligence processing

  return (
    <section className="py-8">
      <FadeIn>
        <h2
          className="text-lg font-medium mb-4"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
          }}
        >
          Discovery Mode
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modes.map((mode, index) => (
          <FadeIn key={mode} delay={100 + index * 75}>
            <DiscoveryModeCard
              mode={mode}
              isActive={activeMode === mode}
              onClick={() => onModeChange(mode)}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
