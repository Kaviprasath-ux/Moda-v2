'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppContainer, PageSection } from '@/components/layout';
import { FadeIn } from '@/components/motion';
import { Divider } from '@/components/ui';
import {
  CheckoutIntro,
  DeliveryDetails,
  PaymentPlaceholder,
  CheckoutReview,
  CheckoutSuccess,
} from '@/components/consumer/checkout';
import {
  mockCartItems,
  mockAddresses,
  mockPaymentMethods,
  calculateOrderSummary,
} from '@/components/consumer/cart';
import type { CartItem } from '@/components/consumer/cart';

/**
 * Consumer Checkout Page
 *
 * Trust-first checkout flow.
 *
 * Philosophy:
 * - Nothing is confirmed until final step
 * - Clear "this is a demo" for payments
 * - Fully reversible at every stage
 * - No urgency, no pressure
 * - Calm success state
 *
 * This is NOT a conversion-optimized checkout.
 */

type CheckoutStep = 'details' | 'processing' | 'success';

export default function CheckoutPage() {
  const router = useRouter();

  // Checkout state
  const [step, setStep] = useState<CheckoutStep>('details');
  const [items] = useState<CartItem[]>(mockCartItems);
  const [selectedAddressId, setSelectedAddressId] = useState(
    mockAddresses.find((a) => a.isDefault)?.id || mockAddresses[0]?.id || ''
  );
  const [selectedPaymentId, setSelectedPaymentId] = useState(
    mockPaymentMethods.find((p) => p.isDefault)?.id || mockPaymentMethods[0]?.id || ''
  );
  const [orderId, setOrderId] = useState<string | undefined>();

  // Calculate summary
  const orderSummary = calculateOrderSummary(items);
  const selectedAddress = mockAddresses.find((a) => a.id === selectedAddressId);

  // Redirect to cart if no items
  useEffect(() => {
    if (items.length === 0 && step === 'details') {
      router.push('/cart');
    }
  }, [items.length, step, router]);

  // Handle order confirmation
  const handleConfirmOrder = useCallback(async () => {
    setStep('processing');

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate mock order ID
    const mockOrderId = `MG-${Date.now().toString(36).toUpperCase()}`;
    setOrderId(mockOrderId);

    // BACKEND TODO: Order creation & tracking
    // - Create order in backend
    // - Process payment
    // - Send confirmation email
    // - Initialize fulfillment

    setStep('success');
  }, []);

  // Success state
  if (step === 'success') {
    return (
      <main>
        <AppContainer size="narrow">
          <PageSection spacing="generous">
            <FadeIn duration={800}>
              <CheckoutSuccess orderId={orderId} />
            </FadeIn>
          </PageSection>
        </AppContainer>
      </main>
    );
  }

  return (
    <main>
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1 — CHECKOUT INTRO

          Editorial reassurance: nothing is confirmed yet.
          ───────────────────────────────────────────────────────────────── */}
      <AppContainer size="narrow">
        <PageSection spacing="default">
          <FadeIn duration={800}>
            <CheckoutIntro />
          </FadeIn>
        </PageSection>
      </AppContainer>

      {/* Main Checkout Content */}
      <AppContainer size="narrow">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Column - Details */}
          <div className="lg:col-span-3 space-y-8">
            {/* ───────────────────────────────────────────────────────────
                SECTION 2 — DELIVERY DETAILS

                Address placeholder cards.
                No real form submission.

                // BACKEND TODO: Address management
                ─────────────────────────────────────────────────────────── */}
            <FadeIn delay={100} duration={700}>
              <DeliveryDetails
                addresses={mockAddresses}
                selectedAddressId={selectedAddressId}
                onSelectAddress={setSelectedAddressId}
              />
            </FadeIn>

            <Divider variant="subtle" />

            {/* ───────────────────────────────────────────────────────────
                SECTION 3 — PAYMENT PLACEHOLDER

                Clear demo notice.
                No real payment processing.

                // BACKEND TODO: Payment gateway integration
                ─────────────────────────────────────────────────────────── */}
            <FadeIn delay={150} duration={700}>
              <PaymentPlaceholder
                methods={mockPaymentMethods}
                selectedMethodId={selectedPaymentId}
                onSelectMethod={setSelectedPaymentId}
              />
            </FadeIn>
          </div>

          {/* Right Column - Review */}
          <div className="lg:col-span-2">
            {/* ───────────────────────────────────────────────────────────
                SECTION 4 — REVIEW & CONFIRM

                Summary of items, delivery, total.
                Primary CTA: "Confirm order"

                // BACKEND TODO: Order creation & tracking
                ─────────────────────────────────────────────────────────── */}
            <FadeIn delay={200} duration={700}>
              <div className="lg:sticky lg:top-24">
                <CheckoutReview
                  items={items}
                  summary={orderSummary}
                  address={selectedAddress}
                  isProcessing={step === 'processing'}
                  onConfirm={handleConfirmOrder}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </AppContainer>

      {/* Bottom spacing */}
      <div className="h-12 sm:h-16 lg:h-24" />
    </main>
  );
}
