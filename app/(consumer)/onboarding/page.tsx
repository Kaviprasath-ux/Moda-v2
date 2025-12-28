"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AppContainer } from "@/components/layout";
import {
  StepIndicator,
  WelcomeStep,
  StylePreferencesStep,
  LifestyleSignalsStep,
  ZeroUIStep,
  ConsentStep,
} from "@/components/onboarding";

/**
 * Onboarding Page
 *
 * Multi-step onboarding flow for new users.
 * Data stored in local state only.
 *
 * BACKEND TODO: Persist onboarding data to user profile
 * BACKEND TODO: Check if user has completed onboarding on mount
 */

interface OnboardingData {
  styles: string[];
  lifestyles: string[];
  consentGiven: boolean;
  completedAt: string | null;
}

const TOTAL_STEPS = 5;

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    styles: [],
    lifestyles: [],
    consentGiven: false,
    completedAt: null,
  });

  // Step navigation
  const goToNextStep = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  }, []);

  const goToPreviousStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }, []);

  // Style preferences handlers
  const handleStyleToggle = useCallback((styleId: string) => {
    setOnboardingData((prev) => ({
      ...prev,
      styles: prev.styles.includes(styleId)
        ? prev.styles.filter((s) => s !== styleId)
        : [...prev.styles, styleId],
    }));
  }, []);

  // Lifestyle handlers
  const handleLifestyleToggle = useCallback((lifestyleId: string) => {
    setOnboardingData((prev) => ({
      ...prev,
      lifestyles: prev.lifestyles.includes(lifestyleId)
        ? prev.lifestyles.filter((l) => l !== lifestyleId)
        : [...prev.lifestyles, lifestyleId],
    }));
  }, []);

  // Consent handler
  const handleConsentChange = useCallback((consent: boolean) => {
    setOnboardingData((prev) => ({
      ...prev,
      consentGiven: consent,
    }));
  }, []);

  // Complete onboarding
  const handleComplete = useCallback(() => {
    const completedData = {
      ...onboardingData,
      completedAt: new Date().toISOString(),
    };

    // Store in localStorage for persistence
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "modaglimmora_onboarding",
        JSON.stringify(completedData)
      );
      localStorage.setItem("modaglimmora_onboarding_complete", "true");
    }

    // BACKEND TODO: Send onboarding data to backend
    // await saveOnboardingData(completedData);

    // Navigate to consumer home
    router.push("/");
  }, [onboardingData, router]);

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <WelcomeStep onNext={goToNextStep} />;
      case 2:
        return (
          <StylePreferencesStep
            selectedStyles={onboardingData.styles}
            onStyleToggle={handleStyleToggle}
            onNext={goToNextStep}
            onBack={goToPreviousStep}
          />
        );
      case 3:
        return (
          <LifestyleSignalsStep
            selectedLifestyles={onboardingData.lifestyles}
            onLifestyleToggle={handleLifestyleToggle}
            onNext={goToNextStep}
            onBack={goToPreviousStep}
          />
        );
      case 4:
        return <ZeroUIStep onNext={goToNextStep} onBack={goToPreviousStep} />;
      case 5:
        return (
          <ConsentStep
            consentGiven={onboardingData.consentGiven}
            onConsentChange={handleConsentChange}
            onComplete={handleComplete}
            onBack={goToPreviousStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--surface-primary)" }}
    >
      {/* Step indicator - hide on welcome screen */}
      {currentStep > 1 && (
        <div className="fixed top-8 left-0 right-0 z-10">
          <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        </div>
      )}

      <AppContainer size="default">{renderStep()}</AppContainer>
    </div>
  );
}
