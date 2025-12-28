'use client';

import { Surface } from '@/components/ui';
import type { Product } from './mockData';

interface DigitalPassportProps {
  passport: Product['passport'];
  productName: string;
}

/**
 * Digital Fashion Passport
 *
 * A premium, almost ceremonial section displaying:
 * - Authenticity verification
 * - Origin information
 * - Care & lifecycle guidance
 *
 * This is a key trust differentiator for ModaGlimmora.
 */

// BACKEND TODO: Digital fashion passport
// - Verify authenticity via blockchain or brand API
// - Fetch complete provenance chain
// - Link to detailed care and repair services

export function DigitalPassport({ passport, productName }: DigitalPassportProps) {
  const authenticityConfig = {
    verified: {
      label: 'Authenticity Verified',
      color: 'var(--color-success)',
      bgColor: 'rgba(74, 103, 65, 0.1)',
    },
    pending: {
      label: 'Verification Pending',
      color: 'var(--text-tertiary)',
      bgColor: 'var(--surface-tertiary)',
    },
    unknown: {
      label: 'Authenticity Unknown',
      color: 'var(--text-muted)',
      bgColor: 'var(--surface-tertiary)',
    },
  };

  const auth = authenticityConfig[passport.authenticity];

  return (
    <Surface variant="elevated" padding="none" radius="lg">
      {/* Premium Header with Gold Accent Border */}
      <div
        className="p-6 sm:p-8"
        style={{
          borderBottom: '1px solid var(--color-champagne)',
          background: 'linear-gradient(to bottom, var(--color-champagne), transparent)',
          backgroundSize: '100% 2px',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {/* Passport Icon - Ceremonial */}
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{
                background: 'linear-gradient(135deg, var(--color-champagne) 0%, var(--color-gold-light) 100%)',
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--color-gold-dark)' }}>
                <rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M8 18H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            <h2
              className="text-xl sm:text-2xl font-medium mb-1"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--text-primary)',
              }}
            >
              Digital Fashion Passport
            </h2>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
              }}
            >
              Verified provenance and care guidance
            </p>
          </div>

          {/* Authenticity Badge */}
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-full"
            style={{
              backgroundColor: auth.bgColor,
            }}
          >
            {passport.authenticity === 'verified' && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: auth.color }}>
                <path
                  d="M8 1L9.545 2.694L11.782 2.218L12.258 4.455L14 6L12.782 7.782L13.258 10.019L11.019 10.495L9.325 12.24L7.545 10.782L5.019 11.258L4.543 9.019L2 7.545L3.694 5.545L3.218 3.308L5.455 2.832L6.929 1.088L8 1Z"
                  fill="currentColor"
                />
                <path
                  d="M6 8L7.5 9.5L10 6.5"
                  stroke="var(--surface-elevated)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span
              className="text-xs font-medium"
              style={{
                fontFamily: 'var(--font-body)',
                color: auth.color,
              }}
            >
              {auth.label}
            </span>
          </div>
        </div>
      </div>

      {/* Passport Details */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Origin */}
        <div className="flex items-start gap-4">
          <div
            className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-tertiary)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 2V18" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 10C2 10 5.5 7 10 7C14.5 7 18 10 18 10" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 10C2 10 5.5 13 10 13C14.5 13 18 10 18 10" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div>
            <h4
              className="text-sm font-medium mb-0.5"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              Origin
            </h4>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              {passport.origin}
            </p>
            <p
              className="text-xs mt-1"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
              }}
            >
              Manufactured {passport.manufactureDate}
            </p>
          </div>
        </div>

        {/* Care Instructions */}
        <div className="flex items-start gap-4">
          <div
            className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-tertiary)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 16V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M4.93 4.93L6.34 6.34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M13.66 13.66L15.07 15.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M2 10H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M16 10H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M4.93 15.07L6.34 13.66" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M13.66 6.34L15.07 4.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="flex-1">
            <h4
              className="text-sm font-medium mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              Care Instructions
            </h4>
            <ul className="space-y-1.5">
              {passport.careInstructions.map((instruction, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0 mt-2"
                    style={{ backgroundColor: 'var(--color-gold)' }}
                  />
                  {instruction}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lifecycle */}
        <div
          className="pt-5"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: 'var(--color-champagne)',
                color: 'var(--color-gold-dark)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14 3L17 3L17 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M10 6V10L13 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h4
                className="text-sm font-medium mb-1"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                }}
              >
                Designed for longevity
              </h4>
              <p
                className="text-sm"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                {passport.lifecycle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}
