'use client';

import { useState } from 'react';
import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  OrdersIntro,
  OrderCard,
  ConfidenceSupport,
  EmptyOrders,
  mockOrders,
} from '@/components/consumer/orders';
import type { Order } from '@/components/consumer/orders';

/**
 * Consumer Orders Page
 *
 * Post-purchase reassurance & transparency experience.
 *
 * Philosophy:
 * - This is NOT an order management system
 * - It is a trust-first, calm overview
 * - Status uses calm language (no red/green alerts)
 * - Details are expandable, not dense tables
 * - Support is accessible without escalation anxiety
 *
 * Order Confidence Philosophy:
 * - Users should feel informed, not anxious
 * - Status explanations in plain language
 * - No courier tracking maps or logistics noise
 * - Privacy-first: addresses and payments are masked
 * - Support is presented as help, not complaint handling
 */

export default function OrdersPage() {
  // Local state for orders (in production, this would be fetched)
  const [orders] = useState<Order[]>(mockOrders);

  const hasOrders = orders.length > 0;

  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — ORDERS INTRO

          Editorial headline: "Your orders, clearly understood"
          Establishes calm, transparent tone.
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer>
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <OrdersIntro />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2 & 3 — ORDER LIST (with expandable details)

          Each order card shows:
          - Order ID (shortened)
          - Date (friendly format)
          - Status (calm language, no alerts)
          - Total amount

          When expanded:
          - Items purchased
          - Delivery address (masked)
          - Payment method (masked)
          - Status explanation

          // BACKEND TODO: Order retrieval & status
          // BACKEND TODO: Order detail & tracking
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        {hasOrders ? (
          <div className="space-y-4">
            {orders.map((order, index) => (
              <FadeIn key={order.id} delay={100 + index * 50} duration={700}>
                <OrderCard order={order} />
              </FadeIn>
            ))}
          </div>
        ) : (
          /* ─────────────────────────────────────────────────────────────
             SECTION 5 — EMPTY STATE

             Gentle message when no orders exist.
             ───────────────────────────────────────────────────────────── */
          <FadeIn delay={100} duration={700}>
            <EmptyOrders />
          </FadeIn>
        )}
      </AppContainer>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 4 — CONFIDENCE & SUPPORT

          Reassurance copy with gentle support access.
          No urgency, no escalation language.

          // BACKEND TODO: Concierge escalation
          ───────────────────────────────────────────────────────────────── */}
      {hasOrders && (
        <>
          <AppContainer size="narrow">
            <PageSection spacing="compact">
              <Divider variant="subtle" />
            </PageSection>
          </AppContainer>

          <AppContainer size="narrow">
            <PageSection spacing="default">
              <FadeIn delay={200 + orders.length * 50} duration={700}>
                <ConfidenceSupport />
              </FadeIn>
            </PageSection>
          </AppContainer>
        </>
      )}

      {/* Bottom spacing */}
      <div className="h-12 sm:h-16 lg:h-24" />
    </main>
  );
}
