'use client';

import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  ConciergeIntro,
  ConciergeCapabilities,
  ConversationArea,
  PrivacyReassurance,
  BoundaryClarity,
} from '@/components/consumer/concierge';

/**
 * Consumer Concierge Page
 *
 * Calm, optional human escalation for consumers.
 * Positioned as supplementary — ModaGlimmora works independently,
 * but humans available when wanted.
 *
 * Design principles:
 * - No urgency, no promotion
 * - Concierge provides guidance, never acts autonomously
 * - Clear distinction from UHNI service
 * - Privacy and control always emphasized
 */

// BACKEND TODO: Concierge availability
// - Check concierge team availability
// - Implement queue management
// - Route to appropriate specialists

export default function ConciergePage() {
  return (
    <AppContainer>
      <PageSection size="lg">
        {/* Section 1: Introduction */}
        <FadeIn delay={0}>
          <ConciergeIntro />
        </FadeIn>

        <Divider spacing="lg" />

        {/* Section 2: What Concierge Can Help With */}
        <FadeIn delay={100}>
          <ConciergeCapabilities />
        </FadeIn>

        <Divider spacing="lg" />

        {/* Section 3: Conversation Area (UI Only) */}
        <FadeIn delay={200}>
          <ConversationArea />
        </FadeIn>

        <Divider spacing="lg" />

        {/* Section 4: Privacy & Control Reassurance */}
        <FadeIn delay={300}>
          <PrivacyReassurance />
        </FadeIn>

        <Divider spacing="lg" />

        {/* Section 5: Boundary Clarity */}
        <FadeIn delay={400}>
          <BoundaryClarity />
        </FadeIn>
      </PageSection>
    </AppContainer>
  );
}
