'use client';

import { Surface } from '@/components/ui';

/**
 * How Intelligence Works Section
 *
 * Human language explanation of intelligence.
 * No diagrams. No jargon. No technical complexity.
 */

// BACKEND TODO: Intelligence explanation logic
// - Dynamic explanation based on user's actual usage
// - Personalized examples where appropriate

export function HowIntelligenceWorks() {
  return (
    <section>
      <h2
        className="text-2xl font-medium mb-6"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        How intelligence works
      </h2>

      <Surface variant="sunken" padding="lg" radius="lg">
        <div className="space-y-6">
          {/* Observation */}
          <div>
            <h3
              className="text-base font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              ModaGlimmora observes patterns
            </h3>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              As you explore, select, and wear items, patterns naturally emerge.
              ModaGlimmora notices these patterns — the colors you gravitate toward,
              the silhouettes you prefer, the occasions you dress for. This isn't
              tracking; it's understanding.
            </p>
          </div>

          {/* No Assumptions */}
          <div>
            <h3
              className="text-base font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              It never assumes intent
            </h3>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              Looking at something doesn't mean you want it. Browsing isn't buying.
              ModaGlimmora understands the difference between curiosity and commitment.
              Your interest is noted gently, never presumed.
            </p>
          </div>

          {/* Confirmation Required */}
          <div>
            <h3
              className="text-base font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              It never acts without confirmation
            </h3>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              Every action requires your explicit approval. Nothing is purchased,
              reserved, or committed on your behalf. ModaGlimmora suggests;
              you decide. Always.
            </p>
          </div>
        </div>
      </Surface>
    </section>
  );
}
