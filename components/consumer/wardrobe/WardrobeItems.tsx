'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Surface, Badge } from '@/components/ui';
import type { WardrobeItem } from './mockData';
import { getUsageLevelLabel } from './mockData';
import { safeImageSrc } from '@/src/constants/demoImages';

interface WardrobeItemsProps {
  items: WardrobeItem[];
  onRemoveItem?: (id: string) => void;
}

/**
 * Wardrobe Items Grid
 *
 * Editorial grid of owned items with calm hover states.
 * No urgency, no selling - just your pieces.
 */

// BACKEND TODO: Wardrobe item memory
// - Fetch items from wardrobe service
// - Track usage patterns respectfully
// - Enable item editing and removal

const categoryLabels: Record<WardrobeItem['category'], string> = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  outerwear: 'Outerwear',
  dresses: 'Dresses',
  shoes: 'Shoes',
  accessories: 'Accessories',
};

const usageLevelColors: Record<WardrobeItem['usageLevel'], string> = {
  often: 'var(--color-success)',
  occasional: 'var(--color-sapphire)',
  rarely: 'var(--text-muted)',
  new: 'var(--color-gold)',
};

export function WardrobeItems({ items, onRemoveItem }: WardrobeItemsProps) {
  const [filter, setFilter] = useState<WardrobeItem['category'] | 'all'>('all');

  const filteredItems = filter === 'all'
    ? items
    : items.filter((item) => item.category === filter);

  const categories: Array<WardrobeItem['category'] | 'all'> = [
    'all',
    'tops',
    'bottoms',
    'outerwear',
    'dresses',
    'shoes',
    'accessories',
  ];

  // Empty state
  if (items.length === 0) {
    return (
      <section>
        <h2
          className="text-2xl font-medium mb-6"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Your Wardrobe
        </h2>
        <Surface variant="sunken" padding="lg" radius="lg">
          <div className="text-center py-12">
            <p
              className="text-lg mb-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              Your wardrobe will appear here as you build it
            </p>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
              }}
            >
              Items you add will be remembered and understood over time
            </p>
          </div>
        </Surface>
      </section>
    );
  }

  return (
    <section>
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2
          className="text-2xl font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Your Wardrobe
        </h2>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = filter === cat;
            const label = cat === 'all' ? 'All' : categoryLabels[cat];
            const count = cat === 'all'
              ? items.length
              : items.filter((i) => i.category === cat).length;

            if (cat !== 'all' && count === 0) return null;

            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
                style={{
                  backgroundColor: isActive ? 'var(--color-noir)' : 'var(--surface-tertiary)',
                  color: isActive ? 'var(--text-inverse)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredItems.map((item) => (
          <WardrobeItemCard
            key={item.id}
            item={item}
            onRemove={onRemoveItem}
          />
        ))}
      </div>
    </section>
  );
}

interface WardrobeItemCardProps {
  item: WardrobeItem;
  onRemove?: (id: string) => void;
}

function WardrobeItemCard({ item, onRemove }: WardrobeItemCardProps) {
  const [showActions, setShowActions] = useState(false);

  return (
    <Surface
      variant="default"
      padding="none"
      radius="lg"
      className="overflow-hidden group relative"
    >
      {/* Product Image */}
      <div
        className="relative aspect-square w-full overflow-hidden"
        style={{ backgroundColor: 'var(--surface-tertiary)' }}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <Image
          src={safeImageSrc(item.imageUrl)}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />

        {/* Usage Indicator Dot */}
        <div
          className="absolute top-3 right-3 w-2 h-2 rounded-full z-10"
          style={{ backgroundColor: usageLevelColors[item.usageLevel] }}
          title={getUsageLevelLabel(item.usageLevel)}
        />

        {/* Hover Actions (calm) */}
        {onRemove && (
          <div
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-200 z-10"
            style={{
              backgroundColor: 'rgba(26, 26, 26, 0.4)',
              opacity: showActions ? 1 : 0,
              pointerEvents: showActions ? 'auto' : 'none',
            }}
          >
            <button
              onClick={() => onRemove(item.id)}
              className="px-4 py-2 rounded-lg text-sm transition-all duration-200"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Item Info */}
      <div className="p-3">
        {/* Brand */}
        <p
          className="text-xs uppercase tracking-wider mb-0.5"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          {item.brand}
        </p>

        {/* Name */}
        <h3
          className="text-sm font-medium line-clamp-2 mb-2"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-primary)',
            lineHeight: 1.4,
          }}
        >
          {item.name}
        </h3>

        {/* Usage Level Badge */}
        <Badge
          variant={item.usageLevel === 'new' ? 'intelligence' : 'default'}
          size="sm"
        >
          {getUsageLevelLabel(item.usageLevel)}
        </Badge>
      </div>
    </Surface>
  );
}
