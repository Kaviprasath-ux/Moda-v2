'use client';

import Image from 'next/image';
import { Surface } from '@/components/ui';
import type { CartItem } from './mockData';
import { formatPrice } from './mockData';
import { safeImageSrc } from '@/src/constants/demoImages';

interface CartItemsProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

/**
 * Cart Items List
 *
 * Displays cart items with calm interactions.
 * No stock pressure, no urgency language.
 */

// BACKEND TODO: Cart persistence & validation
// - Validate item availability
// - Sync cart state with backend
// - Handle inventory changes gracefully

export function CartItems({ items, onUpdateQuantity, onRemoveItem }: CartItemsProps) {
  if (items.length === 0) {
    return (
      <Surface variant="sunken" padding="lg" radius="lg">
        <div className="text-center py-12">
          <div
            className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--surface-tertiary)' }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ color: 'var(--text-muted)' }}>
              <path d="M6 8H26L24 24H8L6 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 8V6C12 4.89543 12.8954 4 14 4H18C19.1046 4 20 4.89543 20 6V8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <p
            className="text-lg mb-2"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-secondary)',
            }}
          >
            Your cart is currently empty
          </p>
          <p
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Items you explore will appear here when you're ready
          </p>
        </div>
      </Surface>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItemCard
          key={item.id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemoveItem={onRemoveItem}
        />
      ))}
    </div>
  );
}

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

function CartItemCard({ item, onUpdateQuantity, onRemoveItem }: CartItemCardProps) {
  const handleQuantityChange = (delta: number) => {
    const newQuantity = item.quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  return (
    <Surface variant="default" padding="md" radius="lg">
      <div className="flex gap-4 sm:gap-6">
        {/* Product Image */}
        <div
          className="relative flex-shrink-0 w-24 h-28 sm:w-32 sm:h-36 rounded-lg overflow-hidden"
          style={{ backgroundColor: 'var(--surface-tertiary)' }}
        >
          <Image
            src={safeImageSrc(item.image)}
            alt={item.name}
            fill
            className="object-cover"
            sizes="128px"
          />
        </div>

        {/* Item Details */}
        <div className="flex-1 min-w-0">
          {/* Brand */}
          <p
            className="text-xs uppercase tracking-wider mb-1"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
              letterSpacing: '0.1em',
            }}
          >
            {item.brand}
          </p>

          {/* Name */}
          <h3
            className="text-base sm:text-lg font-medium mb-2"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {item.name}
          </h3>

          {/* Attributes */}
          <div className="flex flex-wrap gap-2 mb-3">
            {item.size && (
              <span
                className="text-xs px-2 py-1 rounded"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Size {item.size}
              </span>
            )}
            {item.color && (
              <span
                className="text-xs px-2 py-1 rounded"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {item.color}
              </span>
            )}
          </div>

          {/* Price & Quantity Row */}
          <div className="flex items-center justify-between">
            {/* Price */}
            <p
              className="text-lg font-medium"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              {formatPrice(item.price, item.currency)}
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <div
                className="flex items-center rounded-lg overflow-hidden"
                style={{
                  border: '1px solid var(--border-primary)',
                }}
              >
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={item.quantity <= 1}
                  className="w-8 h-8 flex items-center justify-center transition-colors duration-200"
                  style={{
                    backgroundColor: 'var(--surface-secondary)',
                    color: item.quantity <= 1 ? 'var(--text-muted)' : 'var(--text-secondary)',
                  }}
                  aria-label="Decrease quantity"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <span
                  className="w-10 h-8 flex items-center justify-center text-sm tabular-nums"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--surface-elevated)',
                  }}
                >
                  {item.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={item.quantity >= 10}
                  className="w-8 h-8 flex items-center justify-center transition-colors duration-200"
                  style={{
                    backgroundColor: 'var(--surface-secondary)',
                    color: item.quantity >= 10 ? 'var(--text-muted)' : 'var(--text-secondary)',
                  }}
                  aria-label="Increase quantity"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 3V11M3 7H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-sm transition-colors duration-200"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-tertiary)',
                }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}
