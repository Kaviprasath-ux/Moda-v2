import { AppContainer } from "@/components/layout";
import { Divider } from "@/components/ui";
import {
  IntelligenceHero,
  StyledForToday,
  TrendIntelligence,
  ProactiveRecommendations,
  InvisibleReplenishment,
} from "@/components/consumer/home";

/**
 * Consumer Home Page — Intelligence Feed
 *
 * The heart of the consumer experience.
 * Calm, predictive, editorial, and premium.
 *
 * BACKEND TODO: Check onboarding completion on mount
 * BACKEND TODO: Fetch personalized intelligence data
 */

export const metadata = {
  title: "Home",
  description: "Your personalized fashion intelligence feed",
};

export default function ConsumerHomePage() {
  return (
    <div style={{ backgroundColor: "var(--surface-primary)" }}>
      <AppContainer size="wide">
        {/* Intelligence Hero */}
        <IntelligenceHero />

        <Divider variant="subtle" />

        {/* Styled for Today — Horizontal Scroll */}
        <StyledForToday />

        <Divider variant="subtle" />

        {/* Trend Intelligence */}
        <TrendIntelligence />

        <Divider variant="subtle" />

        {/* Proactive Recommendations */}
        <ProactiveRecommendations />

        {/* Invisible Replenishment */}
        <InvisibleReplenishment />
      </AppContainer>
    </div>
  );
}
