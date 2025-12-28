'use client';

import { useState } from 'react';
import { Surface } from '@/components/ui';

interface MemoryControlProps {
  onResetMemory?: () => void;
}

/**
 * Memory & Control Section
 *
 * Reinforces trust & reversibility.
 * Shows user they have complete control.
 * No hidden actions, no autonomous behavior.
 */

export function MemoryControl({ onResetMemory }: MemoryControlProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleResetClick = () => {
    setShowResetConfirm(true);
  };

  const handleConfirmReset = () => {
    onResetMemory?.();
    setShowResetConfirm(false);
  };

  const handleCancelReset = () => {
    setShowResetConfirm(false);
  };

  return (
    <section>
      {/* Section Header */}
      <div className="mb-6">
        <h2
          className="text-2xl font-medium mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Your Memory, Your Control
        </h2>
        <p
          className="text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
          }}
        >
          Everything here is reversible
        </p>
      </div>

      <Surface variant="sunken" padding="lg" radius="lg">
        {/* Trust Reassurances */}
        <div className="space-y-4 mb-6">
          <TrustPoint
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16 6L8 14L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title="You can edit or remove wardrobe items"
            description="Any item can be removed at any time. Your wardrobe updates instantly."
          />

          <TrustPoint
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 6V10L13 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            title="ModaGlimmora learns only what you allow"
            description="No assumptions are made. Every insight comes from what you've shared."
          />

          <TrustPoint
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="5" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 5V4C7 2.89543 7.89543 2 9 2H11C12.1046 2 13 2.89543 13 4V5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 9V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            title="Your data stays private"
            description="Fashion memory is personal. It's never shared or sold."
          />
        </div>

        {/* Control Actions */}
        <div
          className="pt-5"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          <p
            className="text-sm font-medium mb-4"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            Memory controls
          </p>

          <div className="flex flex-wrap gap-3">
            {/* Reset Memory Button */}
            {!showResetConfirm ? (
              <button
                onClick={handleResetClick}
                className="px-4 py-2 rounded-lg text-sm transition-all duration-200"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Reset style memory
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Are you sure?
                </span>
                <button
                  onClick={handleConfirmReset}
                  className="px-3 py-1.5 rounded-lg text-sm transition-all duration-200"
                  style={{
                    backgroundColor: 'var(--surface-tertiary)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Yes, reset
                </button>
                <button
                  onClick={handleCancelReset}
                  className="px-3 py-1.5 rounded-lg text-sm transition-all duration-200"
                  style={{
                    backgroundColor: 'transparent',
                    color: 'var(--text-tertiary)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Export Data (visual only) */}
            <button
              className="px-4 py-2 rounded-lg text-sm transition-all duration-200"
              style={{
                backgroundColor: 'var(--surface-tertiary)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Export wardrobe data
            </button>
          </div>

          {/* Reset Info */}
          <p
            className="mt-4 text-xs"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Resetting memory removes style evolution insights. Your wardrobe items remain.
          </p>
        </div>
      </Surface>
    </section>
  );
}

interface TrustPointProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function TrustPoint({ icon, title, description }: TrustPointProps) {
  return (
    <div className="flex gap-3">
      <div
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
        style={{
          backgroundColor: 'var(--surface-tertiary)',
          color: 'var(--text-tertiary)',
        }}
      >
        {icon}
      </div>
      <div>
        <h4
          className="text-sm font-medium mb-0.5"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
          }}
        >
          {title}
        </h4>
        <p
          className="text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
            lineHeight: 1.5,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
