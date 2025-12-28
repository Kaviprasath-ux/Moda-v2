"use client";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

/**
 * StepIndicator
 *
 * Minimal, elegant progress indicator.
 * Shows current position in onboarding flow.
 */
export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className="transition-all duration-500 ease-out rounded-full"
          style={{
            width: i + 1 === currentStep ? "24px" : "8px",
            height: "8px",
            backgroundColor:
              i + 1 <= currentStep
                ? "var(--color-gold)"
                : "var(--border-primary)",
          }}
        />
      ))}
    </div>
  );
}
