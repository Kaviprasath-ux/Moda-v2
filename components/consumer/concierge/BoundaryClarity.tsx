'use client';

import { Surface } from '@/components/ui';

/**
 * Boundary Clarity Section (IMPORTANT)
 *
 * Explicit statement distinguishing Consumer Concierge from UHNI.
 * Concierge provides guidance — never acts autonomously.
 */

// BACKEND TODO: Role boundary enforcement
// - Implement permission checks
// - Audit concierge actions
// - Prevent autonomous execution

export function BoundaryClarity() {
  return (
    <section>
      <Surface variant="default" padding="lg" radius="lg">
        <div className="flex gap-4">
          {/* Icon */}
          <div
            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--color-champagne)',
              color: 'var(--color-gold-dark)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 8V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="16" r="1" fill="currentColor" />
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
              Guidance, not autonomy
            </h3>
            <p
              className="text-sm mb-3"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              Concierge provides guidance — it never acts autonomously. Unlike automated
              systems that might make decisions for you, Concierge exists purely to inform,
              suggest, and support. Your choices remain entirely your own.
            </p>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
                lineHeight: 1.6,
              }}
            >
              This is a fundamental principle: human assistance should expand your options,
              not narrow them. We're here when you want us, invisible when you don't.
            </p>
          </div>
        </div>
      </Surface>
    </section>
  );
}
