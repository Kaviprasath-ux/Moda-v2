'use client';

/**
 * Cart Introduction Section
 *
 * Editorial headline with trust-building subtext.
 * Emphasizes control and reversibility.
 */

export function CartIntro() {
  return (
    <section className="mb-8">
      <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-4"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
        }}
      >
        Prepared for you — always in your control
      </h1>
      <p
        className="text-lg max-w-2xl"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
        }}
      >
        Items appear here based on your interest and exploration. Nothing is reserved
        or purchased automatically — every decision is yours to make.
      </p>
    </section>
  );
}
