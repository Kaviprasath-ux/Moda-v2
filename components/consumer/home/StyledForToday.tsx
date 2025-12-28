"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion";
import { Surface } from "@/components/ui";
import { MOCK_STYLED_ITEMS, CONTEXT_ICONS, StyledItem } from "./mockData";
import { safeImageSrc } from "@/src/constants/demoImages";

/**
 * StyledItemCard
 *
 * Individual card for styled items.
 * Shows context tag with appropriate icon.
 */
function StyledItemCard({ item }: { item: StyledItem }) {
  return (
    <Link href={`/product/${item.id}`} className="block flex-shrink-0">
      <Surface
        variant="elevated"
        padding="none"
        radius="md"
        className="w-64 sm:w-72 overflow-hidden group cursor-pointer"
      >
        {/* Product Image */}
        <div
          className="relative h-48 sm:h-56 w-full overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--surface-tertiary)",
          }}
        >
          <Image
            src={safeImageSrc(item.imageUrl)}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 256px, 288px"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: "var(--surface-tertiary)",
                color: "var(--text-tertiary)",
                fontFamily: "var(--font-body)",
              }}
            >
              {CONTEXT_ICONS[item.contextType]} {item.contextTag}
            </span>
          </div>

          <h3
            className="text-lg font-medium mb-1"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            {item.name}
          </h3>

          <p
            className="text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-tertiary)",
            }}
          >
            {item.category}
          </p>
        </div>
      </Surface>
    </Link>
  );
}

/**
 * StyledForToday
 *
 * Horizontally scrollable section showing today's styled items.
 * Each item includes context (weather, calendar, lifestyle).
 */
export function StyledForToday() {
  const items = MOCK_STYLED_ITEMS;

  // BACKEND TODO: Fetch daily styled items from intelligence engine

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
            Styled for Today
          </h2>
          <p
            className="text-base"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
            }}
          >
            Curated for your schedule, the weather, and your style
          </p>
        </div>
      </FadeIn>

      {/* Horizontal scroll container */}
      <FadeIn delay={200}>
        <div
          className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {items.length > 0 ? (
            items.map((item, index) => (
              <FadeIn key={item.id} delay={100 + index * 75}>
                <StyledItemCard item={item} />
              </FadeIn>
            ))
          ) : (
            <div
              className="w-full py-12 text-center"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-muted)",
              }}
            >
              <p>Your styled selections will appear here as we learn your preferences.</p>
            </div>
          )}
        </div>
      </FadeIn>

      {/* Scroll hint */}
      <FadeIn delay={500}>
        <p
          className="text-xs mt-4 text-center sm:text-left"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
          }}
        >
          Scroll to explore →
        </p>
      </FadeIn>
    </section>
  );
}
