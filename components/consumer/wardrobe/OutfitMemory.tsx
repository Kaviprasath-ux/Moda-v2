'use client';

import { Surface } from '@/components/ui';
import type { OutfitMemory, WardrobeItem } from './mockData';
import { getContextTypeLabel, getItemById } from './mockData';

interface OutfitMemoryProps {
  memories: OutfitMemory[];
  items: WardrobeItem[];
}

/**
 * Outfit Memory Section
 *
 * Editorial timeline of past outfits with context.
 * This is memory, not surveillance.
 * No dates unless meaningful.
 */

// BACKEND TODO: Outfit-level reasoning memory
// - Fetch outfit history from memory service
// - Store context labels (event, travel, climate)
// - Allow user to add notes and remove memories

const contextTypeIcons: Record<OutfitMemory['contextType'], React.ReactNode> = {
  event: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 5V8L10 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  travel: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 11L8 3L14 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 11H12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  everyday: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 2V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M8 12V14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 8H4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 8H14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  work: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 4V3C5 2.44772 5.44772 2 6 2H10C10.5523 2 11 2.44772 11 3V4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
  special: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 2L9.5 6H14L10.5 9L12 14L8 11L4 14L5.5 9L2 6H6.5L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function OutfitMemorySection({ memories, items }: OutfitMemoryProps) {
  if (memories.length === 0) {
    return (
      <section>
        <h2
          className="text-2xl font-medium mb-6"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Outfit Memory
        </h2>
        <Surface variant="sunken" padding="lg" radius="lg">
          <div className="text-center py-8">
            <p
              className="text-base"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
              }}
            >
              Your outfit memories will appear here over time
            </p>
          </div>
        </Surface>
      </section>
    );
  }

  return (
    <section>
      {/* Section Header */}
      <div className="mb-6">
        <h2
          className="text-2xl font-medium mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          Outfit Memory
        </h2>
        <p
          className="text-sm"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
          }}
        >
          Moments remembered, not tracked
        </p>
      </div>

      {/* Memory Timeline */}
      <div className="space-y-4">
        {memories.map((memory) => (
          <OutfitMemoryCard
            key={memory.id}
            memory={memory}
            items={items}
          />
        ))}
      </div>
    </section>
  );
}

interface OutfitMemoryCardProps {
  memory: OutfitMemory;
  items: WardrobeItem[];
}

function OutfitMemoryCard({ memory, items }: OutfitMemoryCardProps) {
  const outfitItems = memory.items
    .map((id) => getItemById(id))
    .filter((item): item is WardrobeItem => item !== undefined);

  return (
    <Surface variant="default" padding="md" radius="lg">
      <div className="flex gap-4">
        {/* Context Icon */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            backgroundColor: 'var(--surface-tertiary)',
            color: 'var(--text-tertiary)',
          }}
        >
          {contextTypeIcons[memory.contextType]}
        </div>

        {/* Memory Content */}
        <div className="flex-1 min-w-0">
          {/* Context Label */}
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-xs uppercase tracking-wider"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
              }}
            >
              {getContextTypeLabel(memory.contextType)}
            </span>
            {memory.season && (
              <>
                <span style={{ color: 'var(--border-primary)' }}>·</span>
                <span
                  className="text-xs"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {memory.season}
                </span>
              </>
            )}
          </div>

          {/* Context Description */}
          <p
            className="text-base font-medium mb-3"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-primary)',
            }}
          >
            {memory.context}
          </p>

          {/* Items Used */}
          <div className="flex flex-wrap gap-2 mb-2">
            {outfitItems.map((item) => (
              <span
                key={item.id}
                className="text-xs px-2 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {item.name}
              </span>
            ))}
          </div>

          {/* Note (if any) */}
          {memory.note && (
            <p
              className="text-sm italic mt-2"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
              }}
            >
              "{memory.note}"
            </p>
          )}
        </div>
      </div>
    </Surface>
  );
}
