'use client';

import { Surface } from '@/components/ui';

/**
 * Decision Guarantees Section
 *
 * Editorial list of guarantees mapping to SOW principles.
 * Clear commitments, no corporate speak.
 */

// BACKEND TODO: Policy & governance integration
// - Link to full policy documents
// - Show compliance certifications where applicable

interface Guarantee {
  title: string;
  description: string;
}

const guarantees: Guarantee[] = [
  {
    title: 'No dark patterns',
    description: 'We don\'t use tricks to manipulate your choices. No hidden defaults, no confusing options, no guilt-inducing copy.',
  },
  {
    title: 'No artificial urgency',
    description: 'You\'ll never see countdown timers, fake scarcity, or "only 2 left!" messages. Take your time — the right piece will wait.',
  },
  {
    title: 'No autonomous purchases',
    description: 'Nothing is ever bought on your behalf without explicit confirmation. Every transaction requires your conscious approval.',
  },
  {
    title: 'No data resale',
    description: 'Your fashion memory is yours. We don\'t sell your data, share it with advertisers, or use it for purposes beyond serving you.',
  },
];

export function DecisionGuarantees() {
  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Our guarantees to you
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        Principles we build everything around
      </p>

      <div className="space-y-4">
        {guarantees.map((guarantee, index) => (
          <Surface key={index} variant="sunken" padding="md" radius="lg">
            <div className="flex gap-4">
              {/* Checkmark Icon */}
              <div
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: 'rgba(74, 103, 65, 0.1)',
                  color: 'var(--color-success)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8L6.5 11.5L13 4.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3
                  className="text-sm font-medium mb-1"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {guarantee.title}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {guarantee.description}
                </p>
              </div>
            </div>
          </Surface>
        ))}
      </div>
    </section>
  );
}
