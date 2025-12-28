"use client";

import { FadeIn } from "@/components/motion";
import { SelectionCard } from "../SelectionCard";
import { OnboardingButton } from "../OnboardingButton";

interface LifestyleSignalsStepProps {
  selectedLifestyles: string[];
  onLifestyleToggle: (lifestyle: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const LIFESTYLE_OPTIONS = [
  {
    id: "work",
    title: "Work & Business",
    description: "Professional settings, meetings, corporate environments",
    icon: "▣",
  },
  {
    id: "travel",
    title: "Travel",
    description: "Airport comfort, destination dressing, versatile packing",
    icon: "◈",
  },
  {
    id: "events",
    title: "Events",
    description: "Special occasions, gatherings, memorable moments",
    icon: "✧",
  },
  {
    id: "everyday",
    title: "Everyday Essentials",
    description: "Daily comfort, errands, casual moments",
    icon: "○",
  },
];

/**
 * LifestyleSignalsStep
 *
 * Soft multi-select for lifestyle contexts.
 * Helps intelligence understand usage patterns.
 */
export function LifestyleSignalsStep({
  selectedLifestyles,
  onLifestyleToggle,
  onNext,
  onBack,
}: LifestyleSignalsStepProps) {
  const canProceed = selectedLifestyles.length > 0;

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
            How do you spend your days?
          </h2>
          <p
            className="text-base sm:text-lg max-w-lg mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Understanding your lifestyle helps us recommend pieces that truly
            fit your world.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
        {LIFESTYLE_OPTIONS.map((lifestyle, index) => (
          <FadeIn key={lifestyle.id} delay={100 + index * 100}>
            <SelectionCard
              title={lifestyle.title}
              description={lifestyle.description}
              icon={lifestyle.icon}
              selected={selectedLifestyles.includes(lifestyle.id)}
              onClick={() => onLifestyleToggle(lifestyle.id)}
            />
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={500}>
        <div className="text-center mb-8">
          <p
            className="text-sm max-w-md mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
            }}
          >
            {canProceed
              ? "Your selections help us curate more relevant recommendations"
              : "Select at least one lifestyle context"}
          </p>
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

      {/* BACKEND TODO: Persist lifestyle signals for intelligence processing */}
    </div>
  );
}
