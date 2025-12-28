"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion";
import { Surface, Divider } from "@/components/ui";
import { MOCK_RECOMMENDATIONS, RecommendationItem } from "./mockData";
import { safeImageSrc } from "@/src/constants/demoImages";

/**
 * RecommendationCard
 *
 * Product recommendation with reasoning.
 * Shows *why* something is recommended.
 */
function RecommendationCard({ item }: { item: RecommendationItem }) {
  return (
    <Link href={`/product/${item.id}`} className="block">
      <Surface
        variant="elevated"
        padding="none"
        radius="md"
        className="overflow-hidden group cursor-pointer"
      >
        {/* Product Image */}
        <div
          className="relative h-64 sm:h-72 w-full overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--surface-tertiary)",
          }}
        >
          <Image
            src={safeImageSrc(item.imageUrl)}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <p
            className="text-xs uppercase tracking-wider mb-2"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
            }}
          >
            {item.brand}
          </p>

          <h3
            className="text-lg sm:text-xl font-medium mb-3"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            {item.name}
          </h3>

          <Divider variant="subtle" className="my-4" />

          {/* Reason for recommendation */}
          <p
            className="text-sm mb-4"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              fontStyle: "italic",
            }}
          >
            &ldquo;{item.reason}&rdquo;
          </p>

          <p
            className="text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-tertiary)",
            }}
          >
            {item.priceRange}
          </p>
        </div>
      </Surface>
    </Link>
  );
}

/**
 * ProactiveRecommendations
 *
 * Personalized product recommendations with reasoning.
 * Each recommendation explains *why* it's suggested.
 */
export function ProactiveRecommendations() {
  const recommendations = MOCK_RECOMMENDATIONS;

  // BACKEND TODO: Fetch personalized recommendations from engine

  return (
    <section className="py-12 sm:py-16">
      <FadeIn>
        <div className="mb-8">
          <h2
            className="text-2xl sm:text-3xl font-medium tracking-tight mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            Recommended for You
          </h2>
          <p
            className="text-base"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Thoughtfully selected based on your wardrobe and preferences
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.length > 0 ? (
          recommendations.map((item, index) => (
            <FadeIn key={item.id} delay={150 + index * 100}>
              <RecommendationCard item={item} />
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
              <p>
                Recommendations will appear as we learn your style preferences.
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
