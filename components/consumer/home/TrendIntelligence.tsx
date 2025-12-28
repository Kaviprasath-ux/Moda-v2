"use client";

import { FadeIn } from "@/components/motion";
import { Surface, Badge } from "@/components/ui";
import { MOCK_TRENDS, TrendItem } from "./mockData";

/**
 * ConfidenceIndicator
 *
 * Visual indicator for trend confidence level.
 * Uses sapphire accent for intelligence signals.
 */
function ConfidenceIndicator({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-1.5 w-16 rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--surface-tertiary)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            backgroundColor: "var(--color-sapphire)",
          }}
        />
      </div>
      <span
        className="text-xs"
        style={{
          fontFamily: "var(--font-body)",
          color: "var(--color-sapphire)",
        }}
      >
        {value}%
      </span>
    </div>
  );
}

/**
 * TrendCard
 *
 * Editorial card for emerging trends.
 * Shows cultural context and confidence level.
 */
function TrendCard({ trend }: { trend: TrendItem }) {
  return (
    <Surface variant="default" padding="lg" radius="lg" className="h-full">
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between gap-4 mb-4">
          <Badge
            variant="default"
            size="sm"
          >
            Emerging
          </Badge>
          <ConfidenceIndicator value={trend.confidence} />
        </div>

        <h3
          className="text-xl sm:text-2xl font-medium mb-3"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
          }}
        >
          {trend.name}
        </h3>

        <p
          className="text-base mb-4 flex-1"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          {trend.culturalContext}
        </p>

        <p
          className="text-xs"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
          }}
        >
          Emerging from {trend.emergingFrom}
        </p>
      </div>
    </Surface>
  );
}

/**
 * TrendIntelligence
 *
 * Section showing emerging global trends.
 * Editorial cards with cultural context and confidence.
 */
export function TrendIntelligence() {
  const trends = MOCK_TRENDS;

  // BACKEND TODO: Fetch global trend intelligence from analysis engine

  return (
    <section className="py-12 sm:py-16">
      <FadeIn>
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h2
              className="text-2xl sm:text-3xl font-medium tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              Trend Intelligence
            </h2>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--color-sapphire)" }}
            />
          </div>
          <p
            className="text-base"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Cultural movements shaping fashion globally
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trends.length > 0 ? (
          trends.map((trend, index) => (
            <FadeIn key={trend.id} delay={150 + index * 100}>
              <TrendCard trend={trend} />
            </FadeIn>
          ))
        ) : (
          <FadeIn>
            <div
              className="col-span-full py-12 text-center"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-muted)",
              }}
            >
              <p>Trend analysis is calibrating to your preferences.</p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
