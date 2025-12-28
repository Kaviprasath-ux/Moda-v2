'use client';

import { Surface } from '@/components/ui';
import type { Product } from './mockData';

interface IntelligenceContextProps {
  reasons: Product['recommendationReasons'];
}

/**
 * Intelligence Context Section
 *
 * CRITICAL SECTION: Explains why ModaGlimmora recommended this product.
 * Builds trust through transparency, not sales pressure.
 * Gold accent only for intelligence markers.
 */

// BACKEND TODO: Recommendation explanation logic - fetch personalized reasons
// based on user profile, wardrobe, calendar, and lifestyle signals

const iconMap: Record<string, React.ReactNode> = {
  style: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  context: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="16" r="2" fill="currentColor" />
    </svg>
  ),
  wardrobe: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2V22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 7H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 7H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export function IntelligenceContext({ reasons }: IntelligenceContextProps) {
  if (!reasons || reasons.length === 0) {
    return null;
  }

  return (
    <Surface variant="sunken" padding="lg" radius="lg">
      {/* Section Header with Intelligence Marker */}
      <div className="flex items-center gap-3 mb-6">
        {/* Gold Intelligence Dot */}
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--color-gold)' }}
        />
        <h2
          className="text-xl sm:text-2xl font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Why ModaGlimmora recommended this
        </h2>
      </div>

      {/* Recommendation Reasons - Calm bullet points */}
      <div className="space-y-5">
        {reasons.map((reason, index) => (
          <div key={index} className="flex gap-4">
            {/* Icon with Gold Accent */}
            <div
              className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: 'var(--color-champagne)',
                color: 'var(--color-gold-dark)',
              }}
            >
              {iconMap[reason.icon] || iconMap.style}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3
                className="text-base font-medium mb-1"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                }}
              >
                {reason.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                {reason.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Intelligence Attribution */}
      <p
        className="mt-6 pt-4 text-xs"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-muted)',
          borderTop: '1px solid var(--border-secondary)',
        }}
      >
        Based on your style profile, wardrobe, and lifestyle signals
      </p>
    </Surface>
  );
}
