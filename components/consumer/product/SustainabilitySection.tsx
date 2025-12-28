'use client';

import { Surface, Badge } from '@/components/ui';
import type { Product } from './mockData';

interface SustainabilitySectionProps {
  sustainability: Product['sustainability'];
}

/**
 * Sustainability & Ethics Section
 *
 * Builds trust through transparency about materials, sourcing, and ethics.
 * This section informs, not guilts. Calm and factual.
 */

// BACKEND TODO: Sustainability intelligence
// - Fetch verified sustainability data from brand/product database
// - Calculate composite sustainability score
// - Verify certifications with third-party APIs

export function SustainabilitySection({ sustainability }: SustainabilitySectionProps) {
  // Score color - all positive/neutral tones
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--color-success)';
    if (score >= 60) return 'var(--color-sapphire)';
    return 'var(--text-tertiary)';
  };

  const scoreColor = getScoreColor(sustainability.score);

  return (
    <Surface variant="default" padding="lg" radius="lg">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-xl sm:text-2xl font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Sustainability & Ethics
        </h2>

        {/* Sustainability Score Badge */}
        <div className="flex items-center gap-2">
          <span
            className="text-2xl font-medium tabular-nums"
            style={{
              fontFamily: 'var(--font-body)',
              color: scoreColor,
            }}
          >
            {sustainability.score}
          </span>
          <div className="flex flex-col">
            <span
              className="text-xs leading-tight"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
              }}
            >
              out of
            </span>
            <span
              className="text-xs leading-tight"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
              }}
            >
              100
            </span>
          </div>
        </div>
      </div>

      {/* Sustainability Label */}
      <Badge variant="success" size="sm">
        {sustainability.label}
      </Badge>

      {/* Materials */}
      <div className="mt-6">
        <h3
          className="text-sm font-medium mb-3"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
          }}
        >
          Materials
        </h3>
        <ul className="space-y-2">
          {sustainability.materials.map((material, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              <span
                className="w-1 h-1 rounded-full flex-shrink-0"
                style={{ backgroundColor: 'var(--border-primary)' }}
              />
              {material}
            </li>
          ))}
        </ul>
      </div>

      {/* Certifications */}
      {sustainability.certifications.length > 0 && (
        <div className="mt-6">
          <h3
            className="text-sm font-medium mb-3"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            Certifications
          </h3>
          <div className="flex flex-wrap gap-2">
            {sustainability.certifications.map((cert, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {/* Verified checkmark */}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: 'var(--color-success)' }}>
                  <path
                    d="M10 3L4.5 8.5L2 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {cert}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Ethics Note - Trust building */}
      <div
        className="mt-6 pt-5"
        style={{ borderTop: '1px solid var(--border-secondary)' }}
      >
        <div className="flex gap-3">
          {/* Ethics Icon */}
          <div
            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-tertiary)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 1L10.472 5.89L16 6.727L12 10.632L12.944 16L8 13.39L3.056 16L4 10.632L0 6.727L5.528 5.89L8 1Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            <h4
              className="text-sm font-medium mb-1"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              Ethical Sourcing
            </h4>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}
            >
              {sustainability.ethicsNote}
            </p>
          </div>
        </div>
      </div>
    </Surface>
  );
}
