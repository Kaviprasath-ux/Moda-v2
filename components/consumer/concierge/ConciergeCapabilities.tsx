'use client';

import { Surface } from '@/components/ui';

/**
 * Concierge Capabilities Section
 *
 * Calm examples of what Concierge can help with.
 * No promises of execution. No automation language. No urgency.
 */

// BACKEND TODO: Concierge capability mapping
// - Define available concierge services
// - Route requests to appropriate specialists
// - Track capability usage for improvement

interface Capability {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const capabilities: Capability[] = [
  {
    title: 'Styling advice',
    description: 'Get a second opinion on how pieces work together or what might complement your wardrobe.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Occasion guidance',
    description: 'Unsure what to wear for an event? Share the context and get thoughtful suggestions.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="15" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Fit reassurance',
    description: 'Questions about sizing or how something might fit? We can help you feel confident.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 4H8V8H4V4Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 4H20V8H16V4Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 16H8V20H4V16Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 16H20V20H16V16Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 6H16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 8V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 8V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 18H16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Wardrobe questions',
    description: 'Want to understand how your wardrobe works together? We can walk through it with you.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2V22" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 7H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 7H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Order clarification',
    description: 'If something about an order isn\'t clear, we\'re here to help explain and resolve.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 14H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 17H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function ConciergeCapabilities() {
  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        How Concierge can help
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        Guidance and conversation — never action without your say
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {capabilities.map((capability, index) => (
          <Surface key={index} variant="default" padding="md" radius="lg">
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
              style={{
                backgroundColor: 'var(--surface-tertiary)',
                color: 'var(--text-tertiary)',
              }}
            >
              {capability.icon}
            </div>

            {/* Content */}
            <h3
              className="text-sm font-medium mb-1"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-primary)',
              }}
            >
              {capability.title}
            </h3>
            <p
              className="text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-tertiary)',
                lineHeight: 1.6,
              }}
            >
              {capability.description}
            </p>
          </Surface>
        ))}
      </div>
    </section>
  );
}
