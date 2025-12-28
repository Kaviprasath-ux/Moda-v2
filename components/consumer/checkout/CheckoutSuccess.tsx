'use client';

import Link from 'next/link';
import { Surface } from '@/components/ui';

interface CheckoutSuccessProps {
  orderId?: string;
}

/**
 * Checkout Success State
 *
 * Calm confirmation without over-celebration.
 * Gentle follow-up guidance.
 */

export function CheckoutSuccess({ orderId }: CheckoutSuccessProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Surface variant="default" padding="lg" radius="lg" className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div
          className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: 'var(--color-champagne)',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ color: 'var(--color-gold-dark)' }}>
            <path
              d="M8 16L14 22L24 10"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Success Message */}
        <h1
          className="text-2xl sm:text-3xl font-medium mb-3"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Your order has been placed
        </h1>

        <p
          className="text-base mb-6"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          You'll receive updates as things progress. Thank you for your trust.
        </p>

        {/* Order ID */}
        {orderId && (
          <div
            className="mb-6 py-3 px-4 rounded-lg"
            style={{ backgroundColor: 'var(--surface-tertiary)' }}
          >
            <p
              className="text-xs mb-1"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
              }}
            >
              Order reference
            </p>
            <p
              className="text-sm font-medium font-mono"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              {orderId}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/orders"
            className="w-full h-12 rounded-lg flex items-center justify-center transition-all duration-200 block"
            style={{
              backgroundColor: 'var(--color-noir)',
              color: 'var(--text-inverse)',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
            }}
          >
            View your orders
          </Link>

          <Link
            href="/"
            className="w-full h-10 rounded-lg flex items-center justify-center transition-all duration-200 block"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Continue exploring
          </Link>
        </div>

        {/* Subtle Footer */}
        <p
          className="mt-6 text-xs"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
          }}
        >
          A confirmation email is on its way
        </p>
      </Surface>
    </div>
  );
}
