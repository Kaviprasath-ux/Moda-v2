'use client';

import { useState, useCallback } from 'react';
import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import {
  CartIntro,
  CartItems,
  CartReasoning,
  OrderSummary,
  mockCartItems,
  mockCartReasons,
  calculateOrderSummary,
} from '@/components/consumer/cart';
import type { CartItem } from '@/components/consumer/cart';

/**
 * Consumer Cart Page
 *
 * Trust-first, reversible commerce experience.
 *
 * Philosophy:
 * - Items appear based on interest, not pushed
 * - Nothing is reserved or purchased automatically
 * - Every action is reversible
 * - No urgency, no stock pressure
 * - No discounts or promo codes
 *
 * This is NOT a conversion-optimized checkout.
 * It is a calm, respectful commerce flow.
 */

export default function CartPage() {
  // Local cart state (no persistence across reloads)
  const [items, setItems] = useState<CartItem[]>(mockCartItems);

  // Update item quantity
  const handleUpdateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, []);

  // Remove item from cart
  const handleRemoveItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Calculate order summary
  const orderSummary = calculateOrderSummary(items);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — CART INTRO

          Editorial headline establishing trust and control.
          "Prepared for you — always in your control"

          // BACKEND TODO: Silent cart logic (non-autonomous)
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <CartIntro />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* Main Cart Content */}
      <AppContainer>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Items & Reasoning */}
          <div className="lg:col-span-2 space-y-6">
            {/* ───────────────────────────────────────────────────────────
                SECTION 2 — CART ITEMS

                List of items with calm interactions.
                No stock pressure language.

                // BACKEND TODO: Cart persistence & validation
                ─────────────────────────────────────────────────────────── */}
            <FadeIn delay={100} duration={700}>
              <CartItems
                items={items}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
              />
            </FadeIn>

            {/* ───────────────────────────────────────────────────────────
                SECTION 3 — WHY THESE ITEMS

                Expandable explanation panel.
                Wardrobe compatibility, exploration, lifestyle context.

                // BACKEND TODO: Explainable cart reasoning
                ─────────────────────────────────────────────────────────── */}
            {items.length > 0 && (
              <FadeIn delay={150} duration={700}>
                <CartReasoning reasons={mockCartReasons} />
              </FadeIn>
            )}
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            {/* ───────────────────────────────────────────────────────────
                SECTION 4 & 5 — ORDER SUMMARY & PROCEED CTA

                Price breakdown without urgency.
                No discounts, no promo codes, no countdowns.
                Calm "Proceed to checkout" button.
                ─────────────────────────────────────────────────────────── */}
            {items.length > 0 && (
              <FadeIn delay={200} duration={700}>
                <div className="lg:sticky lg:top-24">
                  <OrderSummary
                    summary={orderSummary}
                    itemCount={totalQuantity}
                  />
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </AppContainer>

      {/* Bottom spacing */}
      <div className="h-12 sm:h-16 lg:h-24" />
    </main>
  );
}
