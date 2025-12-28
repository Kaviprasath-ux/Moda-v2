'use client';

import { Surface } from '@/components/ui';

interface FitConfidenceProps {
  fitConfidence: number;
  fitLabel: string;
  availableSizes: string[];
  selectedSize?: string;
  onSizeSelect: (size: string) => void;
}

/**
 * Fit & Confidence Section
 *
 * Displays fit prediction with reassuring, non-technical tone.
 * Size selector is UI-only, integrated with local state.
 */

// BACKEND TODO: Fit intelligence & body data
// - Fetch personalized fit prediction based on user body measurements
// - Return confidence score and human-friendly explanation
// - Consider garment-specific fit characteristics

export function FitConfidence({
  fitConfidence,
  fitLabel,
  availableSizes,
  selectedSize,
  onSizeSelect,
}: FitConfidenceProps) {
  // Determine confidence color (all calm, trust-building colors)
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'var(--color-success)';
    if (confidence >= 70) return 'var(--color-sapphire)';
    return 'var(--text-tertiary)';
  };

  const confidenceColor = getConfidenceColor(fitConfidence);

  // Reassuring microcopy based on confidence level
  const getMicrocopy = (confidence: number) => {
    if (confidence >= 90) {
      return 'Based on your measurements and preferences, this piece should fit beautifully.';
    }
    if (confidence >= 75) {
      return 'This should be a comfortable fit based on your profile and the garment\'s construction.';
    }
    return 'We\'d recommend checking the size guide for the best fit with this particular piece.';
  };

  return (
    <Surface variant="default" padding="lg" radius="lg">
      {/* Section Header */}
      <h2
        className="text-xl sm:text-2xl font-medium mb-6"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Fit & Sizing
      </h2>

      {/* Fit Confidence Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-sm font-medium"
            style={{
              fontFamily: 'var(--font-body)',
              color: confidenceColor,
            }}
          >
            {fitLabel}
          </span>
          <span
            className="text-sm tabular-nums"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            {fitConfidence}% confidence
          </span>
        </div>

        {/* Confidence Bar */}
        <div
          className="h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--surface-tertiary)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${fitConfidence}%`,
              backgroundColor: confidenceColor,
            }}
          />
        </div>

        {/* Reassuring Microcopy */}
        <p
          className="mt-3 text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          {getMicrocopy(fitConfidence)}
        </p>
      </div>

      {/* Size Selector */}
      <div>
        <label
          className="text-sm font-medium mb-3 block"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
          }}
        >
          Select your size
        </label>

        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                onClick={() => onSizeSelect(size)}
                className="min-w-[48px] h-12 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
                style={{
                  backgroundColor: isSelected ? 'var(--color-noir)' : 'var(--surface-secondary)',
                  color: isSelected ? 'var(--text-inverse)' : 'var(--text-primary)',
                  border: isSelected ? 'none' : '1px solid var(--border-primary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                }}
                aria-pressed={isSelected}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Size guidance - calm, helpful */}
        {selectedSize && (
          <p
            className="mt-4 text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            Size {selectedSize} selected
          </p>
        )}

        {!selectedSize && (
          <p
            className="mt-4 text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Tap to select your size
          </p>
        )}
      </div>
    </Surface>
  );
}
