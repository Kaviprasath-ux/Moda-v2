'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Surface } from '@/components/ui';
import type { RelatedProduct } from './mockData';
import { safeImageSrc } from '@/src/constants/demoImages';

interface RelatedIntelligenceProps {
  products: RelatedProduct[];
}

/**
 * Related Intelligence Section
 *
 * Editorial horizontal list showing:
 * - "Pairs well with"
 * - "Often styled together"
 *
 * This is optional but adds styling intelligence context.
 */

// BACKEND TODO: Styling intelligence
// - Fetch personalized pairing recommendations
// - Consider user's existing wardrobe
// - Factor in styling patterns from similar profiles

export function RelatedIntelligence({ products }: RelatedIntelligenceProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section>
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        {/* Gold Intelligence Marker */}
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: 'var(--color-gold)' }}
        />
        <h2
          className="text-xl sm:text-2xl font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Pairs well with
        </h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="flex-shrink-0 w-64 group"
          >
            <Surface
              variant="default"
              padding="none"
              radius="lg"
              className="overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              {/* Product Image */}
              <div
                className="relative aspect-square w-full overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--surface-tertiary)' }}
              >
                <Image
                  src={safeImageSrc(product.image)}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="256px"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Brand */}
                <p
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-tertiary)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {product.brand}
                </p>

                {/* Name */}
                <h3
                  className="text-sm font-medium mb-2 line-clamp-1"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {product.name}
                </h3>

                {/* Price */}
                <p
                  className="text-sm mb-3"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 0,
                  }).format(product.price)}
                </p>

                {/* Styling Note - Intelligence Context */}
                <p
                  className="text-xs italic"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-muted)',
                    lineHeight: 1.5,
                  }}
                >
                  "{product.stylingNote}"
                </p>
              </div>
            </Surface>
          </Link>
        ))}
      </div>

      {/* Subtle scroll hint for mobile */}
      <div
        className="flex justify-center mt-2 sm:hidden"
        style={{ color: 'var(--text-muted)' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
