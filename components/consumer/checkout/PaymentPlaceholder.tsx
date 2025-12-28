'use client';

import { Surface } from '@/components/ui';
import type { PaymentMethod } from '../cart/mockData';

interface PaymentPlaceholderProps {
  methods: PaymentMethod[];
  selectedMethodId: string;
  onSelectMethod: (id: string) => void;
}

/**
 * Payment Placeholder Section
 *
 * Visual payment selection with clear demo notice.
 * No real payment processing.
 */

// BACKEND TODO: Payment gateway integration
// - Integrate with payment processor (Stripe, etc.)
// - Handle tokenization securely
// - Process payments server-side

const paymentIcons: Record<PaymentMethod['type'], React.ReactNode> = {
  card: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 10H22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 15H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  wallet: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 12H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 8H22" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
};

export function PaymentPlaceholder({
  methods,
  selectedMethodId,
  onSelectMethod,
}: PaymentPlaceholderProps) {
  return (
    <section>
      <h2
        className="text-xl font-medium mb-4"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Payment method
      </h2>

      {/* Demo Notice */}
      <Surface variant="sunken" padding="sm" radius="md" className="mb-4">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: 'var(--text-muted)' }}>
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 5V8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.75" fill="currentColor" />
          </svg>
          <p
            className="text-xs"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Payments are simulated in this demo
          </p>
        </div>
      </Surface>

      {/* Payment Methods */}
      <div className="space-y-3">
        {methods.map((method) => {
          const isSelected = method.id === selectedMethodId;
          return (
            <button
              key={method.id}
              onClick={() => onSelectMethod(method.id)}
              className="w-full text-left transition-all duration-200"
            >
              <Surface
                variant={isSelected ? 'elevated' : 'default'}
                padding="md"
                radius="lg"
              >
                <div className="flex items-center gap-4">
                  {/* Selection Radio */}
                  <div
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      backgroundColor: isSelected ? 'var(--color-noir)' : 'var(--surface-tertiary)',
                      border: isSelected ? 'none' : '1px solid var(--border-primary)',
                    }}
                  >
                    {isSelected && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: 'var(--text-inverse)' }}
                      />
                    )}
                  </div>

                  {/* Icon */}
                  <div
                    className="flex-shrink-0"
                    style={{ color: 'var(--text-tertiary)' }}
                  >
                    {paymentIcons[method.type]}
                  </div>

                  {/* Label */}
                  <div className="flex-1 flex items-center gap-2">
                    <span
                      className="text-sm font-medium"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {method.label}
                    </span>
                    {method.isDefault && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--color-champagne)',
                          color: 'var(--color-gold-dark)',
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        Default
                      </span>
                    )}
                  </div>
                </div>
              </Surface>
            </button>
          );
        })}

        {/* Add New Payment (visual only) */}
        <button
          className="w-full py-3 rounded-lg text-sm transition-all duration-200"
          style={{
            backgroundColor: 'var(--surface-tertiary)',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          + Add payment method
        </button>
      </div>
    </section>
  );
}
