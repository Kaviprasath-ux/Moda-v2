'use client';

/**
 * Checkout Introduction
 *
 * Editorial reassurance that nothing is confirmed yet.
 * Maintains trust through the checkout flow.
 */

export function CheckoutIntro() {
  return (
    <section className="mb-8">
      <h1
        className="text-3xl sm:text-4xl font-medium mb-3"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
        }}
      >
        A few final details
      </h1>
      <p
        className="text-base"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
        }}
      >
        Nothing is confirmed yet — take your time to review everything.
      </p>
    </section>
  );
}
