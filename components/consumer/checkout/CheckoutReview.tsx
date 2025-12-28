'use client';

import { Surface } from '@/components/ui';
import type { CartItem, OrderSummaryData, DeliveryAddress } from '../cart/mockData';
import { formatPrice } from '../cart/mockData';

interface CheckoutReviewProps {
  items: CartItem[];
  summary: OrderSummaryData;
  address: DeliveryAddress | undefined;
  isProcessing: boolean;
  onConfirm: () => void;
}

/**
 * Checkout Review Section
 *
 * Final summary before confirmation.
 * Clear, calm CTA without urgency.
 */

// BACKEND TODO: Order creation & tracking
// - Create order in backend
// - Generate order ID
// - Send confirmation email
// - Initialize fulfillment flow

export function CheckoutReview({
  items,
  summary,
  address,
  isProcessing,
  onConfirm,
}: CheckoutReviewProps) {
  return (
    <section>
      <h2
        className="text-xl font-medium mb-4"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Review your order
      </h2>

      <Surface variant="default" padding="lg" radius="lg">
        {/* Items Summary */}
        <div className="mb-6">
          <h3
            className="text-sm font-medium mb-3"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Items ({items.length})
          </h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm truncate"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.brand} · Qty: {item.quantity}
                  </p>
                </div>
                <p
                  className="text-sm ml-4"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {formatPrice(item.price * item.quantity, item.currency)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Summary */}
        {address && (
          <div
            className="mb-6 pt-4"
            style={{ borderTop: '1px solid var(--border-secondary)' }}
          >
            <h3
              className="text-sm font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              Delivering to
            </h3>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              {address.name}
            </p>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
              }}
            >
              {address.line1}, {address.city}, {address.state} {address.postalCode}
            </p>
          </div>
        )}

        {/* Total */}
        <div
          className="pt-4 mb-6"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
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

        {/* Confirm Button - Calm, confident */}
        <button
          onClick={onConfirm}
          disabled={isProcessing}
          className="w-full h-12 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
          style={{
            backgroundColor: 'var(--color-noir)',
            color: 'var(--text-inverse)',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            opacity: isProcessing ? 0.8 : 1,
          }}
        >
          {isProcessing ? (
            <>
              <span
                className="w-4 h-4 border-2 rounded-full animate-spin"
                style={{
                  borderColor: 'var(--text-inverse)',
                  borderTopColor: 'transparent',
                }}
              />
              <span>Processing...</span>
            </>
          ) : (
            <span>Confirm order</span>
          )}
        </button>

        {/* Final Reassurance */}
        <p
          className="mt-4 text-center text-xs"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
          }}
        >
          By confirming, you agree to proceed with this order
        </p>
      </Surface>
    </section>
  );
}
