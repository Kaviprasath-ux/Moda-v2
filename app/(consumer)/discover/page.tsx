"use client";

import { useState, useCallback } from "react";
import { AppContainer, PageSection } from "@/components/layout";
import { FadeIn } from "@/components/motion";
import { Divider } from "@/components/ui";
import {
  SearchEntry,
  DiscoveryModes,
  TrendDiscovery,
  SearchResults,
  DiscoveryMode,
} from "@/components/consumer/discover";

/**
 * Discovery Page
 *
 * Intentional exploration without overwhelming the user.
 * Calm, intelligent, editorial — not a marketplace.
 *
 * BACKEND TODO: Connect to unified intelligence search
 * BACKEND TODO: Implement image & voice discovery
 */

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMode, setActiveMode] = useState<DiscoveryMode>("text");
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(() => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setHasSearched(true);

    // Mock search delay
    setTimeout(() => {
      setIsSearching(false);
    }, 800);

    // BACKEND TODO: Execute intelligence search
  }, [searchQuery]);

  const handleTrendSelect = useCallback((query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    setHasSearched(true);

    // Mock search delay
    setTimeout(() => {
      setIsSearching(false);
    }, 600);

    // BACKEND TODO: Execute trend-based search
  }, []);

  const handleQueryChange = useCallback((value: string) => {
    setSearchQuery(value);
    if (!value.trim()) {
      setHasSearched(false);
    }
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--surface-primary)" }}
    >
      <AppContainer>
        {/* Hero Section */}
        <PageSection spacing="default">
          <FadeIn>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-4"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              Discover
            </h1>
            <p
              className="text-lg max-w-xl mb-10"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
              }}
            >
              Explore with intention. Search by mood, occasion, or inspiration —
              intelligence guides the way.
            </p>
          </FadeIn>

          {/* Search Entry */}
          <SearchEntry
            value={searchQuery}
            onChange={handleQueryChange}
            onSubmit={handleSearch}
          />

          {/* Discovery Modes */}
          <DiscoveryModes
            activeMode={activeMode}
            onModeChange={setActiveMode}
          />
        </PageSection>

        <Divider variant="subtle" />

        {/* Show trends when not searching, results when searching */}
        {!hasSearched ? (
          <TrendDiscovery onTrendSelect={handleTrendSelect} />
        ) : (
          <SearchResults query={searchQuery} isSearching={isSearching} />
        )}

        {/* Show trends below results if there are results */}
        {hasSearched && searchQuery.trim() && !isSearching && (
          <>
            <Divider variant="subtle" />
            <TrendDiscovery onTrendSelect={handleTrendSelect} />
          </>
        )}
      </AppContainer>
    </div>
  );
}
