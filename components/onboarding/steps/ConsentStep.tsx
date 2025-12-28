"use client";

import { FadeIn } from "@/components/motion";
import { OnboardingButton } from "../OnboardingButton";

interface ConsentStepProps {
  consentGiven: boolean;
  onConsentChange: (consent: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}

/**
 * ConsentStep
 *
 * Simple consent with privacy-focused microcopy.
 * Final step before entering the platform.
 */
export function ConsentStep({
  consentGiven,
  onConsentChange,
  onComplete,
  onBack,
}: ConsentStepProps) {
  return (
    <div className="py-12 sm:py-16 min-h-[70vh] flex flex-col justify-center">
      <FadeIn>
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            Almost there
          </h2>
          <p
            className="text-base sm:text-lg max-w-lg mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            One moment to confirm you&apos;re ready for a new way of
            experiencing fashion.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <div className="max-w-xl mx-auto mb-12">
          <label
            className="flex items-start gap-4 p-6 rounded-lg cursor-pointer transition-all duration-300"
            style={{
              backgroundColor: consentGiven
                ? "var(--surface-elevated)"
                : "var(--surface-secondary)",
              border: consentGiven
                ? "1px solid var(--color-gold)"
                : "1px solid var(--border-secondary)",
            }}
          >
            <div className="flex-shrink-0 mt-0.5">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => onConsentChange(e.target.checked)}
                className="sr-only"
              />
              <div
                className="w-6 h-6 rounded flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: consentGiven
                    ? "var(--color-gold)"
                    : "transparent",
                  border: consentGiven
                    ? "none"
                    : "2px solid var(--border-primary)",
                }}
              >
                {consentGiven && (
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
            <div className="flex-1">
              <p
                className="text-base mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--text-primary)",
                }}
              >
                I agree to the Terms of Service and Privacy Policy
              </p>
              <p
                className="text-sm"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--text-tertiary)",
                  lineHeight: 1.6,
                }}
              >
                Your data stays yours. We use your preferences solely to enhance
                your experience. No selling, no sharing with third parties. You
                can modify or delete your data anytime.
              </p>
            </div>
          </label>
        </div>
      </FadeIn>

      <FadeIn delay={400}>
        <div className="flex items-center justify-center gap-4">
          <OnboardingButton variant="ghost" onClick={onBack}>
            Back
          </OnboardingButton>
          <OnboardingButton onClick={onComplete} disabled={!consentGiven}>
            Enter Your Fashion Intelligence
          </OnboardingButton>
        </div>
      </FadeIn>

      <FadeIn delay={600}>
        <p
          className="text-center text-xs mt-12 max-w-md mx-auto"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
          }}
        >
          By continuing, you acknowledge that ModaGlimmora will learn from your
          interactions to provide personalized recommendations.
        </p>
      </FadeIn>

      {/* BACKEND TODO: Save consent timestamp and version for compliance */}
    </div>
  );
}
