'use client';

import { useState, useCallback } from 'react';
import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  WardrobeOverview,
  WardrobeItems,
  OutfitMemorySection,
  StyleEvolution,
  WardrobeGapInsight,
  MemoryControl,
  mockWardrobeItems,
  mockOutfitMemories,
  mockStyleEvolution,
  mockWardrobeStats,
  mockGapInsights,
} from '@/components/consumer/wardrobe';
import type { WardrobeItem } from '@/components/consumer/wardrobe';

/**
 * Consumer Wardrobe Page
 *
 * Digital Wardrobe Twin & Personal Fashion Memory
 *
 * Design Philosophy:
 * - Personal, calm, and respectful
 * - Never intrusive or autonomous
 * - Memory is reversible
 * - No UHNI features
 * - No surveillance feeling
 *
 * This page represents what the user owns and how their style evolves.
 */

export default function WardrobePage() {
  // Local state for wardrobe items (session-based removal)
  const [items, setItems] = useState<WardrobeItem[]>(mockWardrobeItems);
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set());

  // Visible items (excluding removed)
  const visibleItems = items.filter((item) => !removedIds.has(item.id));

  // Handle item removal (session only)
  const handleRemoveItem = useCallback((id: string) => {
    setRemovedIds((prev) => new Set([...prev, id]));
  }, []);

  // Handle memory reset (session only)
  const handleResetMemory = useCallback(() => {
    // In production, this would call backend API
    // For now, just reset the removed items
    setRemovedIds(new Set());
  }, []);

  // Calculate dynamic stats based on visible items
  const dynamicStats = {
    ...mockWardrobeStats,
    totalItems: visibleItems.length,
  };

  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — WARDROBE OVERVIEW

          Editorial introduction: "Your wardrobe, understood over time"
          Summary cards showing items, style confidence, usage.
          No judgmental scores.

          // BACKEND TODO: Digital wardrobe analytics
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <WardrobeOverview stats={dynamicStats} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer>
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2 — YOUR WARDROBE ITEMS

          Grid of owned items with calm hover states.
          Each shows: image, name, brand, usage indicator.
          No urgency, no selling.

          // BACKEND TODO: Wardrobe item memory
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn delay={100} duration={700}>
            <WardrobeItems
              items={visibleItems}
              onRemoveItem={handleRemoveItem}
            />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer>
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 3 — OUTFIT MEMORY

          Editorial timeline of past outfits.
          Shows context labels (event, travel, climate).
          This is memory, not surveillance.

          // BACKEND TODO: Outfit-level reasoning memory
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={150} duration={700}>
            <OutfitMemorySection
              memories={mockOutfitMemories}
              items={items}
            />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 4 — STYLE EVOLUTION (IMPORTANT)

          Calm visualization of style drift over time.
          Uses language, not graphs.
          Labels like "Leaning more classic".

          // BACKEND TODO: Style evolution intelligence
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={200} duration={700}>
            <StyleEvolution evolution={mockStyleEvolution} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 5 — WARDROBE GAP INSIGHT

          Gentle suggestions like "A versatile layer could complete..."
          No product pushing. No 'buy now' CTAs.

          // BACKEND TODO: Wardrobe gap detection
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={250} duration={700}>
            <WardrobeGapInsight insights={mockGapInsights} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 6 — MEMORY & CONTROL

          Reassurance section reinforcing trust & reversibility.
          "You can edit or remove wardrobe items"
          "ModaGlimmora learns only what you allow"

          UI controls: Remove item, Reset memory (mock)
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={300} duration={700}>
            <MemoryControl onResetMemory={handleResetMemory} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* Bottom spacing */}
      <div className="h-8 sm:h-12 lg:h-16" />
    </main>
  );
}
