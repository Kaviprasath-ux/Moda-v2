'use client';

import { useState } from 'react';
import { Surface } from '@/components/ui';

/**
 * Memory Control Section (CRITICAL)
 *
 * Visual-only UI controls for memory management.
 * Each action has reassuring microcopy.
 * Toggles do not persist (frontend only).
 */

// BACKEND TODO: Memory management APIs
// - Implement memory deletion endpoints
// - Implement pause/resume learning
// - Provide confirmation and undo capabilities

interface MemoryControlItem {
  id: string;
  title: string;
  description: string;
  type: 'toggle' | 'button';
}

const memoryControls: MemoryControlItem[] = [
  {
    id: 'pause-learning',
    title: 'Pause learning',
    description: 'ModaGlimmora will stop observing new patterns. Existing memory remains.',
    type: 'toggle',
  },
  {
    id: 'reset-style',
    title: 'Reset style preferences',
    description: 'Clear all learned style preferences. Your wardrobe items remain.',
    type: 'button',
  },
  {
    id: 'reset-wardrobe',
    title: 'Reset wardrobe memory',
    description: 'Remove all wardrobe items and outfit history.',
    type: 'button',
  },
];

export function MemoryControl() {
  const [pausedLearning, setPausedLearning] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState<string | null>(null);

  const handleToggle = () => {
    setPausedLearning(!pausedLearning);
  };

  const handleResetClick = (id: string) => {
    setConfirmingReset(id);
  };

  const handleConfirmReset = () => {
    // BACKEND TODO: Actually reset the data
    setConfirmingReset(null);
  };

  const handleCancelReset = () => {
    setConfirmingReset(null);
  };

  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Control your memory
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        You can change any of this anytime
      </p>

      <Surface variant="default" padding="lg" radius="lg">
        <div className="space-y-6">
          {memoryControls.map((control, index) => (
            <div
              key={control.id}
              className={index > 0 ? 'pt-5' : ''}
              style={index > 0 ? { borderTop: '1px solid var(--border-secondary)' } : {}}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Text */}
                <div className="flex-1">
                  <h3
                    className="text-sm font-medium mb-1"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {control.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-tertiary)',
                      lineHeight: 1.5,
                    }}
                  >
                    {control.description}
                  </p>
                </div>

                {/* Control */}
                {control.type === 'toggle' ? (
                  <button
                    onClick={handleToggle}
                    className="flex-shrink-0 w-12 h-7 rounded-full transition-colors duration-200 relative"
                    style={{
                      backgroundColor: pausedLearning ? 'var(--color-gold)' : 'var(--surface-tertiary)',
                    }}
                    aria-pressed={pausedLearning}
                    aria-label={control.title}
                  >
                    <span
                      className="absolute top-1 w-5 h-5 rounded-full transition-transform duration-200"
                      style={{
                        backgroundColor: 'var(--surface-elevated)',
                        boxShadow: 'var(--shadow-sm)',
                        left: pausedLearning ? '26px' : '4px',
                      }}
                    />
                  </button>
                ) : confirmingReset === control.id ? (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={handleConfirmReset}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                      style={{
                        backgroundColor: 'var(--surface-tertiary)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      Confirm
                    </button>
                    <button
                      onClick={handleCancelReset}
                      className="px-3 py-1.5 rounded-lg text-xs transition-all duration-200"
                      style={{
                        backgroundColor: 'transparent',
                        color: 'var(--text-tertiary)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleResetClick(control.id)}
                    className="flex-shrink-0 px-4 py-2 rounded-lg text-sm transition-all duration-200"
                    style={{
                      backgroundColor: 'var(--surface-tertiary)',
                      color: 'var(--text-secondary)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Status indicator for toggle */}
              {control.type === 'toggle' && pausedLearning && (
                <p
                  className="text-xs mt-2"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--color-gold-dark)',
                  }}
                >
                  Learning is currently paused
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Reassurance Footer */}
        <div
          className="mt-6 pt-4"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          <p
            className="text-xs"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            All changes take effect immediately. You can reverse them anytime.
          </p>
        </div>
      </Surface>
    </section>
  );
}
