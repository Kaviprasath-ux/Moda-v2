"use client";

import { FadeIn } from "@/components/motion";
import { Surface } from "@/components/ui";
import { OnboardingButton } from "../OnboardingButton";

interface ZeroUIStepProps {
  onNext: () => void;
  onBack: () => void;
}

const INTELLIGENCE_FEATURES = [
  {
    title: "Proactive Recommendations",
    description:
      "We surface what you need before you search. Weather changes, upcoming events, seasonal shifts — we anticipate.",
  },
  {
    title: "Wardrobe Memory",
    description:
      "Every piece you own, every preference you express, remembered. Your style evolves, and we evolve with you.",
  },
  {
    title: "Intelligent Replenishment",
    description:
      "When essentials run low or pieces show wear, we'll suggest thoughtful replacements at the right moment.",
  },
];

/**
 * ZeroUIStep
 *
 * Calm explanation of proactive intelligence.
 * Builds trust through transparency.
 * No input required — pure information.
 */
export function ZeroUIStep({ onNext, onBack }: ZeroUIStepProps) {
  return (
    <div className="py-12 sm:py-16">
      <FadeIn>
        <div className="text-center mb-16">
          <p
            className="text-sm uppercase tracking-widest mb-4"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-gold)",
            }}
          >
            How it works
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            ModaGlimmora works even when you do nothing
          </h2>
          <p
            className="text-base sm:text-lg max-w-xl mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Our intelligence operates quietly in the background, learning your
            rhythms and anticipating your needs.
          </p>
        </div>
      </FadeIn>

      <div className="max-w-2xl mx-auto space-y-6 mb-16">
        {INTELLIGENCE_FEATURES.map((feature, index) => (
          <FadeIn key={index} delay={200 + index * 150}>
            <Surface variant="sunken" padding="lg">
              <h3
                className="text-xl sm:text-2xl font-medium mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--text-primary)",
                }}
              >
                {feature.title}
              </h3>
              <p
                className="text-base"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {feature.description}
              </p>
            </Surface>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={700}>
        <div className="text-center mb-12">
          <p
            className="text-sm max-w-md mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
              fontStyle: "italic",
            }}
          >
            No notifications unless meaningful. No pressure to engage. Just
            quiet, thoughtful intelligence.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={800}>
        <div className="flex items-center justify-center gap-4">
          <OnboardingButton variant="ghost" onClick={onBack}>
            Back
          </OnboardingButton>
          <OnboardingButton onClick={onNext}>I Understand</OnboardingButton>
        </div>
      </FadeIn>
    </div>
  );
}
