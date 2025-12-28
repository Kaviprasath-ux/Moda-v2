'use client';

import Link from 'next/link';
import { Surface } from '@/components/ui';

/**
 * Empty Orders State
 *
 * Gentle message when no orders exist.
 * Encourages exploration without pressure.
 */

export function EmptyOrders() {
  return (
    <Surface variant="sunken" padding="lg" radius="lg">
      <div className="text-center py-12">
        {/* Empty Icon */}
        <div
          className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'var(--surface-tertiary)' }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ color: 'var(--text-muted)' }}>
            <rect x="4" y="6" width="24" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4 12H28" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 18H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 22H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Message */}
        <h3
          className="text-lg font-medium mb-2"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
          }}
        >
          Your orders will appear here
        </h3>
        <p
          className="text-sm mb-6 max-w-sm mx-auto"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          Once you place an order, you'll find all the details here —
          transparently tracked and always accessible.
        </p>

        {/* Explore CTA */}
        <Link
          href="/discover"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
          style={{
            backgroundColor: 'var(--surface-tertiary)',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          Start exploring
        </Link>
      </div>
    </Surface>
  );
}
