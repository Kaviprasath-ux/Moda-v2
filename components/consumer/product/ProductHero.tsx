'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from './mockData';
import { safeImageSrc } from '@/src/constants/demoImages';

interface ProductHeroProps {
  product: Product;
}

/**
 * Editorial Product Hero
 *
 * Large image gallery with calm transitions and minimal thumbnails.
 * Displays product name, brand, price with subtle availability indicator.
 */
export function ProductHero({ product }: ProductHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const availabilityLabel = {
    in_stock: 'Available',
    low_stock: 'Limited availability',
    out_of_stock: 'Currently unavailable',
  };

  const availabilityColor = {
    in_stock: 'var(--color-success)',
    low_stock: 'var(--text-tertiary)',
    out_of_stock: 'var(--text-muted)',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
      {/* Image Gallery */}
      <div className="space-y-4">
        {/* Main Image */}
        <div
          className="relative aspect-[3/4] w-full overflow-hidden rounded-lg"
          style={{ backgroundColor: 'var(--surface-secondary)' }}
        >
          {/* Product Image */}
          <Image
            src={safeImageSrc(product.images[activeIndex])}
            alt={`${product.name} - Image ${activeIndex + 1}`}
            fill
            className="object-cover transition-opacity duration-700 ease-out"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={activeIndex === 0}
          />

          {/* Navigation arrows (subtle) */}
          {product.images.length > 1 && (
            <>
              <button
                onClick={() => setActiveIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  boxShadow: 'var(--shadow-md)',
                }}
                aria-label="Previous image"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: 'var(--text-secondary)' }}>
                  <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => setActiveIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  boxShadow: 'var(--shadow-md)',
                }}
                aria-label="Next image"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: 'var(--text-secondary)' }}>
                  <path d="M8 5L13 10L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Minimal Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex justify-center gap-2">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: index === activeIndex
                    ? 'var(--color-gold)'
                    : 'var(--border-primary)',
                  transform: index === activeIndex ? 'scale(1.25)' : 'scale(1)',
                }}
                aria-label={`View image ${index + 1}`}
                aria-current={index === activeIndex}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-col justify-center lg:py-8">
        {/* Brand */}
        <p
          className="text-sm uppercase tracking-widest mb-2"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.15em',
          }}
        >
          {product.brand}
        </p>

        {/* Product Name - Editorial Typography */}
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-6"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          {product.name}
        </h1>

        {/* Price */}
        <p
          className="text-2xl mb-4"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
            fontWeight: 400,
          }}
        >
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: product.currency,
            minimumFractionDigits: 0,
          }).format(product.price)}
        </p>

        {/* Availability Indicator - Subtle */}
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: availabilityColor[product.availability] }}
          />
          <span
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: availabilityColor[product.availability],
            }}
          >
            {availabilityLabel[product.availability]}
          </span>
        </div>

        {/* Brief Description */}
        <p
          className="mt-8 text-base leading-relaxed max-w-md"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
          }}
        >
          {product.description}
        </p>
      </div>
    </div>
  );
}
