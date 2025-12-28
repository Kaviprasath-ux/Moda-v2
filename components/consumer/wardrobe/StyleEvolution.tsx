'use client';

import { Surface } from '@/components/ui';
import type { StyleEvolutionPoint } from './mockData';

interface StyleEvolutionProps {
  evolution: StyleEvolutionPoint[];
}

/**
 * Style Evolution Section
 *
 * IMPORTANT: Calm visualization of style drift over time.
 * Uses language, not graphs. No analytical charts.
 * This should feel like gentle self-reflection.
 */

// BACKEND TODO: Style evolution intelligence
// - Track style preferences over time
// - Generate natural language insights
// - Avoid surveillance or judgment language

const directionConfig: Record<StyleEvolutionPoint['direction'], {
  label: string;
  color: string;
  bgColor: string;
}> = {
  emerging: {
    label: 'Emerging',
    color: 'var(--color-gold-dark)',
    bgColor: 'var(--color-champagne)',
  },
  established: {
    label: 'Established',
    color: 'var(--color-success)',
    bgColor: 'rgba(74, 103, 65, 0.1)',
  },
  exploring: {
    label: 'Exploring',
    color: 'var(--color-sapphire)',
    bgColor: 'rgba(46, 74, 98, 0.1)',
  },
};

export function StyleEvolution({ evolution }: StyleEvolutionProps) {
  if (evolution.length === 0) {
    return null;
  }

  return (
    <section>
      {/* Section Header */}
      <div className="mb-6">
        <h2
          className="text-2xl font-medium mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Your Style, Evolving
        </h2>
        <p
          className="text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
          }}
        >
          Observations about how your preferences have shifted
        </p>
      </div>

      {/* Evolution Points - Language-based, not charts */}
      <Surface variant="sunken" padding="lg" radius="lg">
        <div className="space-y-6">
          {evolution.map((point, index) => {
            const config = directionConfig[point.direction];
            return (
              <div
                key={index}
                className="flex gap-4"
              >
                {/* Direction Indicator */}
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: config.bgColor,
                    color: config.color,
                  }}
                >
                  {point.direction === 'emerging' && (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 16V4M10 4L6 8M10 4L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {point.direction === 'established' && (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {point.direction === 'exploring' && (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="10" cy="10" r="2" fill="currentColor" />
                    </svg>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Period & Direction */}
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-sm font-medium"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {point.period}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: config.bgColor,
                        color: config.color,
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {config.label}
                    </span>
                  </div>

                  {/* Insight - Natural language */}
                  <p
                    className="text-base"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {point.insight}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance Footer */}
        <div
          className="mt-6 pt-4"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          <p
            className="text-xs"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            These observations are based on your wardrobe choices. Your style is yours — there are no right answers.
          </p>
        </div>
      </Surface>
    </section>
  );
}
