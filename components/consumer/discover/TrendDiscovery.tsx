"use client";

import { FadeIn } from "@/components/motion";
import { Surface } from "@/components/ui";
import { MOCK_DISCOVERY_TRENDS, DiscoveryTrend } from "./mockData";

interface TrendDiscoveryProps {
  onTrendSelect: (query: string) => void;
}

/**
 * TrendCard
 *
 * Clickable trend card with confidence indicator.
 * Sapphire accent for intelligence signals.
 */
function TrendCard({
  trend,
  onClick,
}: {
  trend: DiscoveryTrend;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left group"
    >
      <Surface
        variant="default"
        padding="md"
        radius="md"
        className="h-full transition-all duration-300 group-hover:shadow-md"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3
            className="text-lg font-medium group-hover:text-[var(--color-sapphire)] transition-colors"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            {trend.title}
          </h3>
          {/* Confidence indicator */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <div
              className="h-1.5 w-10 rounded-full overflow-hidden"
              style={{ backgroundColor: "var(--surface-tertiary)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${trend.confidence}%`,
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
              {trend.confidence}%
            </span>
          </div>
        </div>
        <p
          className="text-sm"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.5,
          }}
        >
          {trend.culturalContext}
        </p>
      </Surface>
    </button>
  );
}

/**
 * TrendDiscovery
 *
 * Editorial cards showing trending search topics.
 * Clicking a trend populates the search.
 */
export function TrendDiscovery({ onTrendSelect }: TrendDiscoveryProps) {
  const trends = MOCK_DISCOVERY_TRENDS;

  // BACKEND TODO: Fetch trend intelligence feed

  return (
    <section className="py-10">
      <FadeIn>
        <div className="flex items-center gap-2 mb-6">
          <h2
            className="text-xl font-medium"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            Trending Now
          </h2>
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "var(--color-sapphire)" }}
          />
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trends.map((trend, index) => (
          <FadeIn key={trend.id} delay={100 + index * 75}>
            <TrendCard
              trend={trend}
              onClick={() => onTrendSelect(trend.searchQuery)}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
