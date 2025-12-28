'use client';

import { Surface } from '@/components/ui';
import type { GapInsight } from './mockData';

interface WardrobeGapInsightProps {
  insights: GapInsight[];
}

/**
 * Wardrobe Gap Insight Section
 *
 * Gentle suggestions based on wardrobe analysis.
 * No product pushing. No 'buy now' CTAs.
 * This is guidance, not selling.
 */

// BACKEND TODO: Wardrobe gap detection
// - Analyze wardrobe completeness without judgment
// - Generate gentle, non-prescriptive suggestions
// - Never link directly to products

export function WardrobeGapInsight({ insights }: WardrobeGapInsightProps) {
  if (insights.length === 0) {
    return null;
  }

  return (
    <section>
      {/* Section Header with Gold Intelligence Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: 'var(--color-gold)' }}
        />
        <div>
          <h2
            className="text-2xl font-medium"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
            }}
          >
            Wardrobe Reflections
          </h2>
          <p
            className="text-sm mt-1"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            Gentle observations, not prescriptions
          </p>
        </div>
      </div>

      {/* Insights - Calm, non-pushy */}
      <div className="space-y-4">
        {insights.map((insight) => (
          <Surface
            key={insight.id}
            variant="default"
            padding="md"
            radius="lg"
          >
            <div className="flex gap-4">
              {/* Insight Icon */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-champagne)',
                  color: 'var(--color-gold-dark)',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 2L10 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 2H18V6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Main Suggestion */}
                <p
                  className="text-base font-medium mb-2"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {insight.suggestion}
                </p>

                {/* Reasoning - Soft, explanatory */}
                <p
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-tertiary)',
                    lineHeight: 1.6,
                  }}
                >
                  {insight.reasoning}
                </p>
              </div>
            </div>
          </Surface>
        ))}
      </div>

      {/* Reassurance */}
      <p
        className="mt-4 text-xs text-center"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-muted)',
        }}
      >
        These are thoughts, not recommendations. Your wardrobe is complete as it is.
      </p>
    </section>
  );
}
