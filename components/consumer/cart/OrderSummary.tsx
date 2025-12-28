'use client';

import Link from 'next/link';
import { Surface } from '@/components/ui';
import type { OrderSummaryData } from './mockData';
import { formatPrice } from './mockData';

interface OrderSummaryProps {
  summary: OrderSummaryData;
  itemCount: number;
  showCheckoutButton?: boolean;
}

/**
 * Order Summary Section
 *
 * Clean price breakdown without urgency.
 * No discounts, no promo codes, no countdowns.
 */

export function OrderSummary({ summary, itemCount, showCheckoutButton = true }: OrderSummaryProps) {
  return (
    <Surface variant="default" padding="lg" radius="lg">
      <h3
        className="text-lg font-medium mb-4"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Order summary
      </h3>

      {/* Price Breakdown */}
      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex justify-between">
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Items ({itemCount})
          </span>
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {formatPrice(summary.subtotal, summary.currency)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between">
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Shipping
          </span>
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: summary.shipping === 0 ? 'var(--color-success)' : 'var(--text-primary)',
            }}
          >
            {summary.shipping === 0 ? 'Complimentary' : formatPrice(summary.shipping, summary.currency)}
          </span>
        </div>

        {/* Tax */}
        <div className="flex justify-between">
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Estimated tax
          </span>
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {formatPrice(summary.tax, summary.currency)}
          </span>
        </div>

        {/* Divider */}
        <div
          className="my-4"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        />

        {/* Total */}
        <div className="flex justify-between items-baseline">
          <span
            className="text-base font-medium"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            Total
          </span>
          <span
            className="text-xl font-medium"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {formatPrice(summary.total, summary.currency)}
          </span>
        </div>
      </div>

      {/* Checkout CTA - Calm, no urgency */}
      {showCheckoutButton && (
        <Link
          href="/checkout"
          className="mt-6 w-full h-12 rounded-lg flex items-center justify-center transition-all duration-200 block"
          style={{
            backgroundColor: 'var(--color-noir)',
            color: 'var(--text-inverse)',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
          }}
        >
          Proceed to checkout
        </Link>
      )}

      {/* Reassurance */}
      <p
        className="mt-4 text-center text-xs"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-muted)',
        }}
      >
        You can review everything before confirming
      </p>
    </Surface>
  );
}
