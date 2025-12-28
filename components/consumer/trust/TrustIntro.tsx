'use client';

/**
 * Trust Introduction Section
 *
 * Sets the tone: calm, confident, non-technical.
 * ModaGlimmora supports decisions, never replaces them.
 */

export function TrustIntro() {
  return (
    <section className="mb-8">
      <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-6"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
        }}
      >
        Intelligence you can understand and control
      </h1>
      <p
        className="text-lg max-w-2xl"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
        }}
      >
        ModaGlimmora is designed to support your decisions, not replace them.
        Everything you see here is transparent, reversible, and always under your control.
      </p>
    </section>
  );
}
