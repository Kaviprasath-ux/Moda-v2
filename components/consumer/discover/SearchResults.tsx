"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion";
import { Surface, Divider } from "@/components/ui";
import { MOCK_SEARCH_RESULTS, SearchResult } from "./mockData";
import { safeImageSrc } from "@/src/constants/demoImages";

interface SearchResultsProps {
  query: string;
  isSearching: boolean;
}

/**
 * ResultCard
 *
 * Individual search result with reasoning.
 * Shows *why* this item surfaced.
 */
function ResultCard({ result }: { result: SearchResult }) {
  return (
    <Link href={`/product/${result.id}`} className="block">
      <Surface
        variant="elevated"
        padding="none"
        radius="md"
        className="overflow-hidden group cursor-pointer"
      >
        {/* Product Image */}
        <div
          className="relative h-56 w-full overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--surface-tertiary)",
          }}
        >
          <Image
            src={safeImageSrc(result.imageUrl)}
            alt={result.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          <p
            className="text-xs uppercase tracking-wider mb-1"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
            }}
          >
            {result.brand}
          </p>

          <h3
            className="text-lg font-medium mb-1"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            {result.name}
          </h3>

          <p
            className="text-sm mb-3"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-tertiary)",
            }}
          >
            {result.category}
          </p>

          <Divider variant="subtle" className="my-3" />

          {/* Why this surfaced */}
          <p
            className="text-sm mb-3"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            &ldquo;{result.reason}&rdquo;
          </p>

          <p
            className="text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-tertiary)",
            }}
          >
            {result.priceRange}
          </p>
        </div>
      </Surface>
    </Link>
  );
}

/**
 * GuidedEmptyState
 *
 * Calm guidance when no search input.
 * Encourages exploration without pressure.
 */
function GuidedEmptyState() {
  return (
    <FadeIn>
      <div className="py-16 text-center">
        <div
          className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--surface-tertiary)" }}
        >
          <span
            className="text-2xl"
            style={{ color: "var(--text-muted)" }}
          >
            ◎
          </span>
        </div>
        <h3
          className="text-xl font-medium mb-3"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
          }}
        >
          Begin Your Discovery
        </h3>
        <p
          className="text-base max-w-md mx-auto"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          Try searching by mood, event, or inspiration.
          <br />
          Or explore a trending topic above.
        </p>
      </div>
    </FadeIn>
  );
}

/**
 * NoResultsState
 *
 * Gentle suggestion when no results found.
 */
function NoResultsState({ query }: { query: string }) {
  return (
    <FadeIn>
      <div className="py-16 text-center">
        <h3
          className="text-xl font-medium mb-3"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
          }}
        >
          No matches found
        </h3>
        <p
          className="text-base max-w-md mx-auto"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          We couldn&apos;t find results for &ldquo;{query}&rdquo;.
          <br />
          Try a different search or explore our trends.
        </p>
      </div>
    </FadeIn>
  );
}

/**
 * SearchResults
 *
 * Editorial grid of search results.
 * Each result explains why it surfaced.
 */
export function SearchResults({ query, isSearching }: SearchResultsProps) {
  // BACKEND TODO: Fetch ranked search results from intelligence engine

  // Mock: filter results based on query presence
  const results = query.trim() ? MOCK_SEARCH_RESULTS : [];
  const hasResults = results.length > 0;

  if (!query.trim()) {
    return <GuidedEmptyState />;
  }

  if (isSearching) {
    return (
      <div className="py-16 text-center">
        <div
          className="w-8 h-8 mx-auto mb-4 rounded-full animate-pulse"
          style={{ backgroundColor: "var(--color-gold)" }}
        />
        <p
          className="text-base"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
          }}
        >
          Discovering...
        </p>
      </div>
    );
  }

  if (!hasResults) {
    return <NoResultsState query={query} />;
  }

  return (
    <section className="py-10">
      <FadeIn>
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-xl font-medium"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
            }}
          >
            Results for &ldquo;{query}&rdquo;
          </h2>
          <p
            className="text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
            }}
          >
            {results.length} pieces found
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <FadeIn key={result.id} delay={100 + index * 75}>
            <ResultCard result={result} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
