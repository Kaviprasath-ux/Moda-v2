'use client';

import { useState } from 'react';
import { Surface } from '@/components/ui';
import type { CartReason } from './mockData';

interface CartReasoningProps {
  reasons: CartReason[];
}

/**
 * Cart Reasoning Section
 *
 * Expandable explanation panel showing why items were suggested.
 * Builds trust through transparency.
 */

// BACKEND TODO: Explainable cart reasoning
// - Generate personalized explanations
// - Link to wardrobe, exploration, and lifestyle signals
// - Allow users to dismiss or adjust reasoning

const iconMap: Record<CartReason['icon'], React.ReactNode> = {
  wardrobe: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="2" width="14" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 2V18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 6H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 6H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  exploration: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 3V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 15V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 10H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 10H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  lifestyle: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="4" width="14" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 8H17" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  style: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function CartReasoning({ reasons }: CartReasoningProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (reasons.length === 0) {
    return null;
  }

  return (
    <Surface variant="sunken" padding="none" radius="lg" className="overflow-hidden">
      {/* Expandable Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 sm:px-6 py-4 flex items-center justify-between transition-colors duration-200"
        style={{
          backgroundColor: isExpanded ? 'var(--surface-secondary)' : 'transparent',
        }}
      >
        <div className="flex items-center gap-3">
          {/* Gold Intelligence Marker */}
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--color-gold)' }}
          />
          <span
            className="text-sm font-medium"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            Why these items were added
          </span>
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="transition-transform duration-200"
          style={{
            color: 'var(--text-tertiary)',
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <path d="M5 8L10 13L15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Expandable Content */}
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isExpanded ? '500px' : '0',
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <div className="px-4 sm:px-6 pb-4 space-y-4">
          {reasons.map((reason) => (
            <div key={reason.id} className="flex gap-3">
              {/* Icon */}
              <div
                className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-champagne)',
                  color: 'var(--color-gold-dark)',
                }}
              >
                {iconMap[reason.icon]}
              </div>

              {/* Content */}
              <div>
                <h4
                  className="text-sm font-medium mb-0.5"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {reason.title}
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-tertiary)',
                    lineHeight: 1.5,
                  }}
                >
                  {reason.description}
                </p>
              </div>
            </div>
          ))}

          {/* Reassurance Footer */}
          <p
            className="text-xs pt-2"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
              borderTop: '1px solid var(--border-secondary)',
            }}
          >
            These items were suggested based on your activity. You can remove any item at any time.
          </p>
        </div>
      </div>
    </Surface>
  );
}
