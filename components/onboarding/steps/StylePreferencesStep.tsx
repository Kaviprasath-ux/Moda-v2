"use client";

import { FadeIn } from "@/components/motion";
import { SelectionCard } from "../SelectionCard";
import { OnboardingButton } from "../OnboardingButton";

interface StylePreferencesStepProps {
  selectedStyles: string[];
  onStyleToggle: (style: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const STYLE_OPTIONS = [
  {
    id: "minimal",
    title: "Minimal",
    description: "Clean lines, neutral tones, understated elegance",
    icon: "◯",
  },
  {
    id: "classic",
    title: "Classic",
    description: "Timeless pieces, refined silhouettes, enduring style",
    icon: "◇",
  },
  {
    id: "contemporary",
    title: "Contemporary",
    description: "Modern edge, current trends, thoughtful expression",
    icon: "△",
  },
  {
    id: "avant-garde",
    title: "Avant-Garde",
    description: "Bold statements, artistic vision, boundary-pushing",
    icon: "✦",
  },
];

/**
 * StylePreferencesStep
 *
 * Elegant style selection with minimal cards.
 * Multi-select enabled. Gold accent on selection.
 */
export function StylePreferencesStep({
  selectedStyles,
  onStyleToggle,
  onNext,
  onBack,
}: StylePreferencesStepProps) {
  const canProceed = selectedStyles.length > 0;

  return (
    <div className="py-12 sm:py-16">
      <FadeIn>
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            What speaks to you?
          </h2>
          <p
            className="text-base sm:text-lg max-w-lg mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Select the aesthetics that resonate with your personal style.
            Choose as many as you like.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
        {STYLE_OPTIONS.map((style, index) => (
          <FadeIn key={style.id} delay={100 + index * 100}>
            <SelectionCard
              title={style.title}
              description={style.description}
              icon={style.icon}
              selected={selectedStyles.includes(style.id)}
              onClick={() => onStyleToggle(style.id)}
            />
          </FadeIn>
        ))}
      </div>

      {/* Gentle guidance when nothing selected */}
      <FadeIn delay={500}>
        <div className="text-center mb-8">
          {!canProceed && (
            <p
              className="text-sm"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-muted)",
              }}
            >
              Select at least one style to continue
            </p>
          )}
        </div>
      </FadeIn>

      <FadeIn delay={600}>
        <div className="flex items-center justify-center gap-4">
          <OnboardingButton variant="ghost" onClick={onBack}>
            Back
          </OnboardingButton>
          <OnboardingButton onClick={onNext} disabled={!canProceed}>
            Continue
          </OnboardingButton>
        </div>
      </FadeIn>

      {/* BACKEND TODO: Persist style preferences to user profile */}
    </div>
  );
}
