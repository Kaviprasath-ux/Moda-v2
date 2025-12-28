'use client';

import { useState } from 'react';
import { Surface } from '@/components/ui';
import type { Order } from './mockData';
import { statusConfig, formatPrice } from './mockData';

interface OrderCardProps {
  order: Order;
}

/**
 * Order Card Component
 *
 * Expandable card showing order summary and details.
 * Calm language, no alerts, no urgency.
 */

// BACKEND TODO: Order retrieval & status
// - Fetch order status from backend
// - Handle real-time status updates
// - Provide tracking information

// BACKEND TODO: Order detail & tracking
// - Fetch complete order details
// - Link to carrier tracking (if needed)
// - Handle delivery confirmations

export function OrderCard({ order }: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = statusConfig[order.status];

  return (
    <Surface variant="default" padding="none" radius="lg" className="overflow-hidden">
      {/* Order Summary Header - Always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 sm:p-6 text-left transition-colors duration-200 hover:bg-[var(--surface-secondary)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Left Side - Order Info */}
          <div className="flex-1 min-w-0">
            {/* Order ID & Date */}
            <div className="flex items-center gap-3 mb-2">
              <span
                className="text-sm font-medium font-mono"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                }}
              >
                {order.shortId}
              </span>
              <span
                className="text-xs"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-muted)',
                }}
              >
                {order.friendlyDate}
              </span>
            </div>

            {/* Items Preview */}
            <p
              className="text-sm line-clamp-1"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              {order.items.length} {order.items.length === 1 ? 'item' : 'items'} · {order.items.map((i) => i.brand).filter((v, i, a) => a.indexOf(v) === i).join(', ')}
            </p>
          </div>

          {/* Right Side - Status & Total */}
          <div className="flex items-center gap-4">
            {/* Status Badge - No red/green, calm colors */}
            <span
              className="text-xs font-medium px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: status.bgColor,
                color: status.color,
                fontFamily: 'var(--font-body)',
              }}
            >
              {status.label}
            </span>

            {/* Total */}
            <span
              className="text-base font-medium"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              {formatPrice(order.total, order.currency)}
            </span>

            {/* Expand Icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="transition-transform duration-200 flex-shrink-0"
              style={{
                color: 'var(--text-tertiary)',
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              <path d="M5 8L10 13L15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </button>

      {/* Expanded Details */}
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isExpanded ? '1000px' : '0',
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <div
          className="p-4 sm:p-6 pt-0"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          {/* Status Explanation */}
          <div className="mb-6 mt-4">
            <h4
              className="text-sm font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              What's happening now
            </h4>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}
            >
              {order.statusExplanation}
            </p>
            {order.delivery.estimatedDate && order.status !== 'delivered' && order.status !== 'completed' && (
              <p
                className="text-sm mt-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-tertiary)',
                }}
              >
                Expected by {order.delivery.estimatedDate}
              </p>
            )}
          </div>

          {/* Items List */}
          <div className="mb-6">
            <h4
              className="text-sm font-medium mb-3"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              Items ({order.items.length})
            </h4>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm"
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
                      {item.brand}
                      {item.size && ` · Size ${item.size}`}
                      {item.color && ` · ${item.color}`}
                      {item.quantity > 1 && ` · Qty: ${item.quantity}`}
                    </p>
                  </div>
                  <span
                    className="text-sm ml-4"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {formatPrice(item.price * item.quantity, order.currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery & Payment - Masked for privacy */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Delivery */}
            <div>
              <h4
                className="text-xs uppercase tracking-wider mb-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                }}
              >
                Delivering to
              </h4>
              <p
                className="text-sm"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                }}
              >
                {order.delivery.addressPreview}
              </p>
            </div>

            {/* Payment */}
            <div>
              <h4
                className="text-xs uppercase tracking-wider mb-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                }}
              >
                Payment
              </h4>
              <p
                className="text-sm"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                }}
              >
                {order.payment.methodPreview}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}
