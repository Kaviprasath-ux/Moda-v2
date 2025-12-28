'use client';

import { Surface } from '@/components/ui';

/**
 * Human Escalation Section (NO UI YET)
 *
 * Text-only explanation introducing the Concierge concept.
 * No button, no link — just concept introduction.
 * This prepares for Concierge implementation later.
 */

// BACKEND TODO: Concierge escalation
// - Implement concierge routing
// - Track escalation requests
// - Provide context to human agents

export function HumanEscalation() {
  return (
    <section>
      <Surface variant="sunken" padding="lg" radius="lg">
        <div className="flex gap-4">
          {/* Concierge Icon */}
          <div
            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-tertiary)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3
              className="text-lg font-medium mb-2"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--text-primary)',
              }}
            >
              Human guidance is always available
            </h3>
            <p
              className="text-sm mb-3"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              If you ever want personal guidance that goes beyond what intelligence
              can provide, our Concierge team is available. Real people who understand
              fashion, style, and the nuances that matter to you.
            </p>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
                lineHeight: 1.7,
              }}
            >
              Concierge isn't a replacement for your judgment — it's an extension
              of the same trust-first philosophy. When you're ready, they're there.
            </p>
          </div>
        </div>
      </Surface>
    </section>
  );
}
