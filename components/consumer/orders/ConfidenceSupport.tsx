'use client';

import { Surface } from '@/components/ui';

/**
 * Confidence & Support Section
 *
 * Reassurance copy with gentle support access.
 * No urgency, no escalation language.
 */

// BACKEND TODO: Concierge escalation
// - Integrate with support system
// - Track support requests
// - Provide order context to concierge

export function ConfidenceSupport() {
  return (
    <Surface variant="sunken" padding="lg" radius="lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Reassurance Copy */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {/* Support Icon */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--color-champagne)',
                color: 'var(--color-gold-dark)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                <path d="M8 5V8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="8" cy="11" r="0.75" fill="currentColor" />
              </svg>
            </div>
            <h3
              className="text-base font-medium"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              Need assistance?
            </h3>
          </div>
          <p
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
            }}
          >
            If something feels off or you have questions about your order, support is always available.
            We're here to help, not to complicate.
          </p>
        </div>

        {/* Contact CTA - Calm, not urgent */}
        <button
          className="flex-shrink-0 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
          style={{
            backgroundColor: 'var(--surface-tertiary)',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          Contact Concierge
        </button>
      </div>
    </Surface>
  );
}
