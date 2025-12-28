"use client";

import { FadeIn } from "@/components/motion";
import { Surface } from "@/components/ui";

/**
 * InvisibleReplenishment
 *
 * Calm informational section about proactive replenishment.
 * No action required — just builds trust and understanding.
 */
export function InvisibleReplenishment() {
  // BACKEND TODO: Fetch replenishment status and upcoming suggestions

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <FadeIn>
        <Surface
          variant="sunken"
          padding="lg"
          radius="lg"
          className="max-w-3xl mx-auto text-center"
        >
          <div className="py-4 sm:py-6">
            <div
              className="w-12 h-12 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--surface-tertiary)",
              }}
            >
              <span
                className="text-xl"
                style={{ color: "var(--text-tertiary)" }}
              >
                ∞
              </span>
            </div>

            <h3
              className="text-xl sm:text-2xl font-medium mb-4"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              Invisible Replenishment
            </h3>

            <p
              className="text-base sm:text-lg max-w-xl mx-auto mb-6"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              Your essentials will be suggested before you run out. We track
              wear patterns and timing so you&apos;re never caught without what
              you need.
            </p>

            <div
              className="flex items-center justify-center gap-2 text-sm"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-muted)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--color-success)" }}
              />
              <span>All essentials currently stocked</span>
            </div>
          </div>
        </Surface>
      </FadeIn>
    </section>
  );
}
