'use client';

import { Surface } from '@/components/ui';

/**
 * Privacy & Control Reassurance Section
 *
 * Reinforces that conversations are private
 * and nothing is acted on without confirmation.
 */

// BACKEND TODO: Privacy & audit trail
// - Implement conversation encryption
// - Provide audit trail for user review
// - Enable conversation deletion

interface ReassurancePoint {
  title: string;
  description: string;
}

const reassurancePoints: ReassurancePoint[] = [
  {
    title: 'Conversations are private',
    description: 'What you share with Concierge stays between you and our team. We don\'t use conversation content to train models or share with third parties.',
  },
  {
    title: 'Nothing happens without your say',
    description: 'Concierge can suggest, explain, and guide — but never takes action on your behalf. Every decision remains yours.',
  },
  {
    title: 'Your control is never overridden',
    description: 'Concierge works within the same trust boundaries as the rest of ModaGlimmora. Human guidance enhances your experience; it doesn\'t replace your agency.',
  },
];

export function PrivacyReassurance() {
  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Privacy & control
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        The same trust principles apply here
      </p>

      <Surface variant="sunken" padding="lg" radius="lg">
        <div className="space-y-5">
          {reassurancePoints.map((point, index) => (
            <div
              key={index}
              className={index > 0 ? 'pt-5' : ''}
              style={index > 0 ? { borderTop: '1px solid var(--border-secondary)' } : {}}
            >
              <div className="flex gap-3">
                {/* Checkmark */}
                <div
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                  style={{
                    backgroundColor: 'rgba(74, 103, 65, 0.1)',
                    color: 'var(--color-success)',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6L5 9L10 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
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
                    {point.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Surface>
    </section>
  );
}
