'use client';

import { Surface } from '@/components/ui';
import type { WardrobeStats } from './mockData';

interface WardrobeOverviewProps {
  stats: WardrobeStats;
}

/**
 * Wardrobe Overview Section
 *
 * Editorial introduction with calm summary cards.
 * No judgmental scores - just gentle understanding.
 */

// BACKEND TODO: Digital wardrobe analytics
// - Fetch personalized stats from wardrobe service
// - Calculate usage patterns without surveillance feel
// - Generate confidence labels based on wardrobe coherence

export function WardrobeOverview({ stats }: WardrobeOverviewProps) {
  const summaryCards = [
    {
      label: 'Items in wardrobe',
      value: stats.totalItems.toString(),
      subtext: 'pieces you own',
    },
    {
      label: 'Style profile',
      value: stats.styleConfidence,
      subtext: 'your aesthetic',
    },
    {
      label: 'Most active',
      value: stats.mostWornCategory,
      subtext: 'your go-to pieces',
    },
    {
      label: 'Rotation',
      value: stats.averageUsage,
      subtext: 'how you wear',
    },
  ];

  return (
    <section>
      {/* Editorial Introduction */}
      <div className="mb-10">
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-4"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          Your wardrobe, understood over time
        </h1>
        <p
          className="text-lg max-w-2xl"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
          }}
        >
          A quiet reflection of what you own, how you wear it, and how your style
          evolves. This is your fashion memory — personal and always under your control.
        </p>
      </div>

      {/* Summary Cards - Non-judgmental */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => (
          <Surface
            key={index}
            variant="sunken"
            padding="md"
            radius="lg"
          >
            <p
              className="text-xs uppercase tracking-wider mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
              }}
            >
              {card.label}
            </p>
            <p
              className="text-xl sm:text-2xl font-medium mb-1"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--text-primary)',
              }}
            >
              {card.value}
            </p>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
              }}
            >
              {card.subtext}
            </p>
          </Surface>
        ))}
      </div>
    </section>
  );
}
