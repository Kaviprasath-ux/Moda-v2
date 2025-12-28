'use client';

import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  TrustIntro,
  HowIntelligenceWorks,
  WhatIsRemembered,
  MemoryControl,
  DecisionGuarantees,
  Explainability,
  HumanEscalation,
} from '@/components/consumer/trust';

/**
 * Consumer Trust & Control Page
 *
 * A foundational pillar of the ModaGlimmora platform.
 *
 * Philosophy:
 * - Trust is explicit, not assumed
 * - Control is visible, not hidden
 * - Intelligence feels respectful, not invasive
 * - Every action is reversible
 * - No automation without consent
 *
 * This page directly maps to SOW principles:
 * - No dark patterns
 * - No artificial urgency
 * - No autonomous purchases
 * - No data resale
 *
 * Section Purposes:
 * 1. Trust Intro — Sets calm, confident tone
 * 2. How Intelligence Works — Demystifies AI in human language
 * 3. What Is Remembered — Transparent about memory categories
 * 4. Memory Control — Visible, actionable controls
 * 5. Decision Guarantees — Explicit commitments
 * 6. Explainability — "Here's why" for everything
 * 7. Human Escalation — Introduces Concierge concept (prepares Step 11.5)
 */

export default function TrustPage() {
  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — TRUST INTRO

          Editorial headline setting the tone.
          "Intelligence you can understand and control"
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <TrustIntro />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2 — HOW INTELLIGENCE WORKS

          Human language explanation.
          - Observes patterns
          - Never assumes intent
          - Never acts without confirmation

          // BACKEND TODO: Intelligence explanation logic
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={100} duration={700}>
            <HowIntelligenceWorks />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 3 — WHAT IS REMEMBERED

          Memory categories with gentle explanations.
          No raw data, no timelines, no surveillance tone.

          // BACKEND TODO: Memory categories
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={150} duration={700}>
            <WhatIsRemembered />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 4 — MEMORY CONTROL (CRITICAL)

          Visible UI controls with reassuring microcopy.
          - Pause learning toggle
          - Reset style preferences
          - Reset wardrobe memory

          // BACKEND TODO: Memory management APIs
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={200} duration={700}>
            <MemoryControl />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 5 — DECISION GUARANTEES

          Editorial list mapping to SOW principles.
          - No dark patterns
          - No artificial urgency
          - No autonomous purchases
          - No data resale

          // BACKEND TODO: Policy & governance integration
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={250} duration={700}>
            <DecisionGuarantees />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 6 — EXPLAINABILITY

          Why recommendations appear.
          Tone: "Here's why" — never "The system decided"

          // BACKEND TODO: Explainable intelligence layer
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={300} duration={700}>
            <Explainability />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 7 — HUMAN ESCALATION (NO UI YET)

          Text-only introduction to Concierge concept.
          No button, no link — just concept preparation.
          This prepares Step 11.5.

          // BACKEND TODO: Concierge escalation
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={350} duration={700}>
            <HumanEscalation />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* Bottom spacing */}
      <div className="h-12 sm:h-16 lg:h-24" />
    </main>
  );
}
