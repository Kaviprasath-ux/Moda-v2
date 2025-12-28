"use client";

import { FadeIn } from "@/components/motion";
import { Badge } from "@/components/ui";

/**
 * IntelligenceHero
 *
 * Editorial hero section introducing the intelligence feed.
 * Sets the tone for the entire experience.
 */
export function IntelligenceHero() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <FadeIn duration={800}>
        <div className="flex items-center gap-3 mb-6">
          <Badge variant="intelligence">Intelligence Active</Badge>
        </div>
      </FadeIn>

      <FadeIn delay={150} duration={800}>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium tracking-tight mb-6 max-w-4xl"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
            lineHeight: 1.05,
          }}
        >
          Styled for today, remembered for tomorrow
        </h1>
      </FadeIn>

      <FadeIn delay={300} duration={800}>
        <p
          className="text-lg sm:text-xl max-w-2xl"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          Your wardrobe intelligence is working quietly — anticipating needs,
          tracking trends, and curating what matters. No searching required.
        </p>
      </FadeIn>

      <FadeIn delay={450} duration={800}>
        <div
          className="mt-8 flex items-center gap-2 text-sm"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--color-gold)" }}
          />
          <span>Last updated moments ago</span>
        </div>
      </FadeIn>
    </section>
  );
}
