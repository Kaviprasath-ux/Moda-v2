'use client';

import { Surface } from '@/components/ui';

/**
 * Explainability Section
 *
 * Explains why recommendations appear.
 * Tone: "Here's why" — never "The system decided"
 */

// BACKEND TODO: Explainable intelligence layer
// - Generate human-readable explanations for recommendations
// - Track which explanations resonate with users
// - Allow users to dismiss or adjust explanations

interface ExplainabilityPoint {
  question: string;
  answer: string;
}

const explainabilityPoints: ExplainabilityPoint[] = [
  {
    question: 'Why do recommendations appear?',
    answer: 'Recommendations surface based on patterns in your style preferences, what\'s already in your wardrobe, and context from your life — like upcoming events or changing seasons. Each suggestion has a reason you can see.',
  },
  {
    question: 'Why are certain items suggested?',
    answer: 'Items are suggested because they complement what you own, align with aesthetics you\'ve shown interest in, or fill gaps in your wardrobe. We show you why, so you can decide if it makes sense.',
  },
  {
    question: 'Why do things change over time?',
    answer: 'As your preferences evolve, so does ModaGlimmora\'s understanding. If you explore new styles or your life circumstances change, recommendations naturally shift to stay relevant.',
  },
];

export function Explainability() {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        {/* Gold Intelligence Marker */}
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: 'var(--color-gold)' }}
        />
        <div>
          <h2
            className="text-2xl font-medium"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
            }}
          >
            Here's why
          </h2>
          <p
            className="text-sm mt-1"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-tertiary)',
            }}
          >
            Every suggestion has a reason you can understand
          </p>
        </div>
      </div>

      <Surface variant="default" padding="lg" radius="lg">
        <div className="space-y-6">
          {explainabilityPoints.map((point, index) => (
            <div
              key={index}
              className={index > 0 ? 'pt-5' : ''}
              style={index > 0 ? { borderTop: '1px solid var(--border-secondary)' } : {}}
            >
              <h3
                className="text-base font-medium mb-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                }}
              >
                {point.question}
              </h3>
              <p
                className="text-sm"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                }}
              >
                {point.answer}
              </p>
            </div>
          ))}
        </div>
      </Surface>
    </section>
  );
}
