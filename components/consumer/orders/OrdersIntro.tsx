'use client';

/**
 * Orders Introduction Section
 *
 * Editorial headline establishing calm transparency.
 * Post-purchase reassurance, not order tracking anxiety.
 */

export function OrdersIntro() {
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
        Your orders, clearly understood
      </h1>
      <p
        className="text-lg max-w-2xl"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
        }}
      >
        ModaGlimmora keeps you informed without noise. Each order is tracked
        transparently, with updates that matter.
      </p>
    </section>
  );
}
