"use client";

import { FadeIn } from "@/components/motion";
import { OnboardingButton } from "../OnboardingButton";

interface WelcomeStepProps {
  onNext: () => void;
}

/**
 * WelcomeStep
 *
 * Editorial hero screen introducing ModaGlimmora.
 * Poetic, calm, and inviting.
 */
export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <FadeIn duration={800}>
        <div
          className="w-16 h-16 mb-8 mx-auto rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "var(--color-gold)",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            style={{ color: "var(--color-noir)" }}
          >
            <path
              d="M16 4L20 12L28 14L22 20L24 28L16 24L8 28L10 20L4 14L12 12L16 4Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </FadeIn>

      <FadeIn delay={200} duration={800}>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-6 max-w-3xl"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
            lineHeight: 1.1,
          }}
        >
          ModaGlimmora understands fashion before you ask
        </h1>
      </FadeIn>

      <FadeIn delay={400} duration={800}>
        <p
          className="text-lg sm:text-xl max-w-xl mb-4"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          An intelligence that remembers your wardrobe, anticipates your needs,
          and curates with precision.
        </p>
      </FadeIn>

      <FadeIn delay={500} duration={800}>
        <p
          className="text-base max-w-lg mb-12"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-tertiary)",
            lineHeight: 1.6,
          }}
        >
          No endless scrolling. No overwhelming choices. Just what you need,
          when you need it.
        </p>
      </FadeIn>

      <FadeIn delay={700} duration={800}>
        <OnboardingButton onClick={onNext}>Begin</OnboardingButton>
      </FadeIn>
    </div>
  );
}
