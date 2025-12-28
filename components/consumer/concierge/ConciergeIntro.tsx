'use client';

/**
 * Concierge Introduction Section
 *
 * Sets tone: calm, private, respectful.
 * Human guidance is available but not promoted.
 */

export function ConciergeIntro() {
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
        Human guidance, when you want it
      </h1>
      <p
        className="text-lg max-w-2xl"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
        }}
      >
        ModaGlimmora works independently, understanding your style and preferences
        over time. But if you ever want a human perspective, our Concierge team is here —
        calm, knowledgeable, and always respectful of your choices.
      </p>
    </section>
  );
}
