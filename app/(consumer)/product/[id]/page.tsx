'use client';

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  ProductHero,
  IntelligenceContext,
  FitConfidence,
  SustainabilitySection,
  DigitalPassport,
  AddToCart,
  RelatedIntelligence,
  getProductById,
} from '@/components/consumer/product';
import type { CartItem } from '@/components/consumer/product';

/**
 * Product Detail Page (PDP)
 *
 * Trust & Confidence–first design philosophy.
 * This is NOT a sales-heavy page.
 * It is a reassurance-driven, intelligence-led experience.
 *
 * Design Principles:
 * - Calm, not aggressive
 * - Inform, not push
 * - Build trust through transparency
 * - Gold accents for intelligence markers
 * - No urgency language
 * - No discount badges
 * - No reviews (yet)
 */

export default function ProductPage() {
  // Get product ID from URL params
  const params = useParams();
  const productId = params.id as string;

  // Local state
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [cart, setCart] = useState<CartItem[]>([]);

  // BACKEND TODO: Fetch product data from API
  const product = getProductById(productId);

  // Handle add to cart
  const handleAddToCart = useCallback(() => {
    if (!product || !selectedSize) return;

    // BACKEND TODO: Cart & inventory validation
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.size === selectedSize
      );

      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { productId: product.id, size: selectedSize, quantity: 1 }];
    });
  }, [product, selectedSize]);

  // Loading state (calm, no spinners)
  if (!product) {
    return (
      <main>
        <AppContainer>
          <PageSection spacing="generous">
            <div className="flex items-center justify-center min-h-[60vh]">
              <p
                className="text-lg"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-tertiary)',
                }}
              >
                Product not found
              </p>
            </div>
          </PageSection>
        </AppContainer>
      </main>
    );
  }

  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — EDITORIAL PRODUCT HERO

          Large product image gallery with calm transitions.
          Product name, brand, price with subtle availability.
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <ProductHero product={product} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2 — WHY THIS EXISTS (INTELLIGENCE CONTEXT)

          CRITICAL SECTION.
          Explains why ModaGlimmora recommended this product.
          2-3 calm bullet points about style match, lifestyle, context.
          Gold accent for intelligence markers.

          // BACKEND TODO: Recommendation explanation logic
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn delay={100} duration={700}>
            <IntelligenceContext reasons={product.recommendationReasons} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 3 — FIT & CONFIDENCE

          Fit confidence indicator with size selector.
          Reassuring, non-technical tone.

          // BACKEND TODO: Fit intelligence & body data
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="compact">
          <FadeIn delay={150} duration={700}>
            <FitConfidence
              fitConfidence={product.fitConfidence}
              fitLabel={product.fitLabel}
              availableSizes={product.availableSizes}
              selectedSize={selectedSize}
              onSizeSelect={setSelectedSize}
            />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 4 — SUSTAINABILITY & ETHICS

          Material information, sustainability score, ethical sourcing.
          Builds trust, not guilt.

          // BACKEND TODO: Sustainability intelligence
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="compact">
          <FadeIn delay={200} duration={700}>
            <SustainabilitySection sustainability={product.sustainability} />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 5 — DIGITAL FASHION PASSPORT

          Premium, almost ceremonial section.
          Authenticity verified, origin, care & lifecycle info.

          // BACKEND TODO: Digital fashion passport
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="compact">
          <FadeIn delay={250} duration={700}>
            <DigitalPassport
              passport={product.passport}
              productName={product.name}
            />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 6 — ADD TO CART (LOW PRESSURE)

          Calm styling, no urgency language.
          "Add to Wardrobe" CTA with gentle confirmation toast.

          // BACKEND TODO: Cart & inventory validation
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="compact">
          <FadeIn delay={300} duration={700}>
            <AddToCart
              productId={product.id}
              productName={product.name}
              selectedSize={selectedSize}
              price={product.price}
              currency={product.currency}
              availability={product.availability}
              onAddToCart={handleAddToCart}
            />
          </FadeIn>
        </PageSection>
      </AppContainer>

      <AppContainer size="narrow">
        <Divider variant="subtle" />
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 7 — RELATED INTELLIGENCE (OPTIONAL)

          "Pairs well with" / "Often styled together"
          Editorial horizontal list.

          // BACKEND TODO: Styling intelligence
          ───────────────────────────────────────────────────────────────── */}
      {product.pairsWellWith.length > 0 && (
        <AppContainer>
          <PageSection spacing="default">
            <FadeIn delay={350} duration={700}>
              <RelatedIntelligence products={product.pairsWellWith} />
            </FadeIn>
          </PageSection>
        </AppContainer>
      )}

      {/* Bottom spacing for mobile */}
      <div className="h-8 sm:h-12 lg:h-16" />
    </main>
  );
}
