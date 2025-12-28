'use client';

import { Surface } from '@/components/ui';

/**
 * What Is Remembered Section
 *
 * Memory categories with gentle explanations.
 * No raw data. No timelines. No surveillance tone.
 */

// BACKEND TODO: Memory categories
// - Fetch actual memory categories from backend
// - Show personalized examples where appropriate

interface MemoryCategory {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const memoryCategories: MemoryCategory[] = [
  {
    title: 'Style preferences',
    description: 'The aesthetics, colors, and silhouettes you tend to choose. This helps surface items that feel natural to your taste.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Wardrobe items',
    description: 'The pieces you own and have added to your digital wardrobe. This builds understanding of what you already have.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2V22" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 7H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 7H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Outfit context',
    description: 'The occasions you dress for — events, travel, seasons. This helps recommendations feel relevant to your life.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="15" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Fit confidence',
    description: 'Signals about how items fit you based on past selections. This improves size recommendations over time.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 4H8V8H4V4Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 4H20V8H16V4Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 16H8V20H4V16Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 16H20V20H16V16Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 6H16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 8V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 8V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 18H16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function WhatIsRemembered() {
  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        What is remembered
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        ModaGlimmora remembers only what helps serve you better
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {memoryCategories.map((category, index) => (
          <Surface key={index} variant="default" padding="md" radius="lg">
            <div className="flex gap-4">
              {/* Icon */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-champagne)',
                  color: 'var(--color-gold-dark)',
                }}
              >
                {category.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3
                  className="text-sm font-medium mb-1"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {category.title}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-tertiary)',
                    lineHeight: 1.6,
                  }}
                >
                  {category.description}
                </p>
              </div>
            </div>
          </Surface>
        ))}
      </div>
    </section>
  );
}
