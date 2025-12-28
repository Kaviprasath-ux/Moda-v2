'use client';

import { useState, useEffect } from 'react';
import { Surface } from '@/components/ui';

interface AddToCartProps {
  productId: string;
  productName: string;
  selectedSize?: string;
  price: number;
  currency: string;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';
  onAddToCart: () => void;
}

/**
 * Add to Cart Section
 *
 * Low-pressure CTA with calm styling.
 * No urgency language. No countdown timers. No "only X left!"
 * Just a confident, elegant action.
 */

// BACKEND TODO: Cart & inventory validation
// - Validate inventory before adding
// - Sync cart state with backend
// - Handle out-of-stock gracefully

export function AddToCart({
  productId,
  productName,
  selectedSize,
  price,
  currency,
  availability,
  onAddToCart,
}: AddToCartProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const canAdd = availability !== 'out_of_stock' && selectedSize;

  const handleAddToCart = async () => {
    if (!canAdd || isAdding) return;

    setIsAdding(true);

    // Simulate slight delay for feedback
    await new Promise((resolve) => setTimeout(resolve, 600));

    onAddToCart();
    setIsAdding(false);
    setShowConfirmation(true);
  };

  // Auto-hide confirmation toast
  useEffect(() => {
    if (showConfirmation) {
      const timer = setTimeout(() => {
        setShowConfirmation(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfirmation]);

  return (
    <div className="relative">
      <Surface variant="default" padding="lg" radius="lg">
        {/* Price reminder */}
        <div className="flex items-baseline justify-between mb-6">
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            Total
          </span>
          <span
            className="text-2xl font-medium"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: currency,
              minimumFractionDigits: 0,
            }).format(price)}
          </span>
        </div>

        {/* Selected size indicator */}
        {selectedSize && (
          <p
            className="text-sm mb-4"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Size {selectedSize} selected
          </p>
        )}

        {/* Add to Cart Button - Calm, confident */}
        <button
          onClick={handleAddToCart}
          disabled={!canAdd || isAdding}
          className="w-full h-14 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
          style={{
            backgroundColor: canAdd ? 'var(--color-noir)' : 'var(--surface-tertiary)',
            color: canAdd ? 'var(--text-inverse)' : 'var(--text-muted)',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '1rem',
            cursor: canAdd ? 'pointer' : 'not-allowed',
            opacity: isAdding ? 0.8 : 1,
          }}
        >
          {isAdding ? (
            <>
              <span
                className="w-4 h-4 border-2 rounded-full animate-spin"
                style={{
                  borderColor: 'var(--text-inverse)',
                  borderTopColor: 'transparent',
                }}
              />
              <span>Adding...</span>
            </>
          ) : (
            <span>Add to Wardrobe</span>
          )}
        </button>

        {/* Helpful microcopy - not urgency */}
        {!selectedSize && availability !== 'out_of_stock' && (
          <p
            className="mt-4 text-center text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Please select a size above
          </p>
        )}

        {availability === 'out_of_stock' && (
          <p
            className="mt-4 text-center text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            This item is currently unavailable. We can notify you when it returns.
          </p>
        )}

        {/* Reassurance note */}
        <div
          className="mt-6 pt-4 flex items-center justify-center gap-4 text-xs"
          style={{
            borderTop: '1px solid var(--border-secondary)',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-body)',
          }}
        >
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="5" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <path d="M3.5 5V3.5C3.5 2.67 4.17 2 5 2H9C9.83 2 10.5 2.67 10.5 3.5V5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            Secure checkout
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 13C10.3137 13 13 10.3137 13 7C13 3.68629 10.3137 1 7 1C3.68629 1 1 3.68629 1 7C1 10.3137 3.68629 13 7 13Z" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4.5 7L6 8.5L9.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Free returns
          </span>
        </div>
      </Surface>

      {/* Gentle Confirmation Toast */}
      <div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-lg flex items-center gap-3 transition-all duration-500"
        style={{
          backgroundColor: 'var(--color-noir)',
          color: 'var(--text-inverse)',
          boxShadow: 'var(--shadow-xl)',
          opacity: showConfirmation ? 1 : 0,
          transform: showConfirmation ? 'translate(-50%, 0)' : 'translate(-50%, 20px)',
          pointerEvents: showConfirmation ? 'auto' : 'none',
        }}
      >
        {/* Success checkmark */}
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'var(--color-success)' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M3 7L6 10L11 4"
              stroke="var(--text-inverse)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9375rem',
          }}
        >
          Added to your wardrobe
        </span>
      </div>
    </div>
  );
}
