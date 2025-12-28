'use client';

import { Surface } from '@/components/ui';
import type { DeliveryAddress } from '../cart/mockData';

interface DeliveryDetailsProps {
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
}

/**
 * Delivery Details Section
 *
 * Address selection with calm UI.
 * No real form submission - visual only.
 */

// BACKEND TODO: Address management
// - Fetch saved addresses from user profile
// - Allow adding new addresses
// - Validate delivery availability

export function DeliveryDetails({
  addresses,
  selectedAddressId,
  onSelectAddress,
}: DeliveryDetailsProps) {
  return (
    <section>
      <h2
        className="text-xl font-medium mb-4"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Delivery address
      </h2>

      <div className="space-y-3">
        {addresses.map((address) => {
          const isSelected = address.id === selectedAddressId;
          return (
            <button
              key={address.id}
              onClick={() => onSelectAddress(address.id)}
              className="w-full text-left transition-all duration-200"
            >
              <Surface
                variant={isSelected ? 'elevated' : 'default'}
                padding="md"
                radius="lg"
                className="relative"
              >
                {/* Selection Indicator */}
                <div
                  className="absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor: isSelected ? 'var(--color-noir)' : 'var(--surface-tertiary)',
                    border: isSelected ? 'none' : '1px solid var(--border-primary)',
                  }}
                >
                  {isSelected && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6L5 8.5L9.5 3.5"
                        stroke="var(--text-inverse)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>

                {/* Address Label */}
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-sm font-medium"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {address.label}
                  </span>
                  {address.isDefault && (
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

                {/* Address Details */}
                <div
                  className="text-sm space-y-0.5"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  <p>{address.name}</p>
                  <p>{address.line1}</p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>
                    {address.city}, {address.state} {address.postalCode}
                  </p>
                  <p>{address.country}</p>
                </div>
              </Surface>
            </button>
          );
        })}

        {/* Add New Address (visual only) */}
        <button
          className="w-full py-3 rounded-lg text-sm transition-all duration-200"
          style={{
            backgroundColor: 'var(--surface-tertiary)',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          + Add new address
        </button>
      </div>
    </section>
  );
}
