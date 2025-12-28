/**
 * Mock Wardrobe Data
 *
 * This file contains static mock data for the Digital Wardrobe Twin.
 * All data is placeholder and will be replaced with backend integration.
 */

import { getDemoImage } from '@/src/constants/demoImages';

// BACKEND TODO: Replace with API types from wardrobe service
export interface WardrobeItem {
  id: string;
  name: string;
  brand: string;
  category: 'tops' | 'bottoms' | 'outerwear' | 'dresses' | 'shoes' | 'accessories';
  usageLevel: 'often' | 'occasional' | 'rarely' | 'new';
  addedDate: string;
  lastWorn?: string;
  color?: string;
  imageUrl: string;
}

export interface OutfitMemory {
  id: string;
  items: string[]; // Item IDs
  context: string;
  contextType: 'event' | 'travel' | 'everyday' | 'work' | 'special';
  season?: string;
  note?: string;
}

export interface StyleEvolutionPoint {
  period: string;
  insight: string;
  direction: 'emerging' | 'established' | 'exploring';
}

export interface WardrobeStats {
  totalItems: number;
  styleConfidence: string;
  mostWornCategory: string;
  averageUsage: string;
}

export interface GapInsight {
  id: string;
  suggestion: string;
  reasoning: string;
  priority: 'gentle' | 'consider' | 'optional';
}

// BACKEND TODO: Fetch from wardrobe API
export const mockWardrobeItems: WardrobeItem[] = [
  {
    id: 'item-001',
    name: 'Cashmere Crewneck Sweater',
    brand: 'The Row',
    category: 'tops',
    usageLevel: 'often',
    addedDate: '2024-09',
    lastWorn: '2024-12',
    color: 'Ivory',
    imageUrl: getDemoImage(0),
  },
  {
    id: 'item-002',
    name: 'Wide-Leg Wool Trousers',
    brand: 'Totême',
    category: 'bottoms',
    usageLevel: 'often',
    addedDate: '2024-08',
    lastWorn: '2024-12',
    color: 'Charcoal',
    imageUrl: getDemoImage(1),
  },
  {
    id: 'item-003',
    name: 'Silk Button-Down Blouse',
    brand: 'Equipment',
    category: 'tops',
    usageLevel: 'occasional',
    addedDate: '2024-06',
    lastWorn: '2024-11',
    color: 'Cream',
    imageUrl: getDemoImage(2),
  },
  {
    id: 'item-004',
    name: 'Oversized Blazer',
    brand: 'Frankie Shop',
    category: 'outerwear',
    usageLevel: 'often',
    addedDate: '2024-05',
    lastWorn: '2024-12',
    color: 'Black',
    imageUrl: getDemoImage(0),
  },
  {
    id: 'item-005',
    name: 'Pleated Midi Skirt',
    brand: 'COS',
    category: 'bottoms',
    usageLevel: 'occasional',
    addedDate: '2024-07',
    lastWorn: '2024-10',
    color: 'Navy',
    imageUrl: getDemoImage(1),
  },
  {
    id: 'item-006',
    name: 'Leather Ankle Boots',
    brand: 'Acne Studios',
    category: 'shoes',
    usageLevel: 'often',
    addedDate: '2024-04',
    lastWorn: '2024-12',
    color: 'Black',
    imageUrl: getDemoImage(2),
  },
  {
    id: 'item-007',
    name: 'Cashmere Wrap Coat',
    brand: 'Loro Piana',
    category: 'outerwear',
    usageLevel: 'new',
    addedDate: '2024-12',
    color: 'Camel',
    imageUrl: getDemoImage(0),
  },
  {
    id: 'item-008',
    name: 'Minimalist Gold Watch',
    brand: 'Cartier',
    category: 'accessories',
    usageLevel: 'often',
    addedDate: '2024-01',
    lastWorn: '2024-12',
    imageUrl: getDemoImage(1),
  },
  {
    id: 'item-009',
    name: 'Silk Scarf',
    brand: 'Hermès',
    category: 'accessories',
    usageLevel: 'occasional',
    addedDate: '2024-03',
    lastWorn: '2024-09',
    color: 'Burgundy',
    imageUrl: getDemoImage(2),
  },
  {
    id: 'item-010',
    name: 'Linen Shirt Dress',
    brand: 'Reformation',
    category: 'dresses',
    usageLevel: 'rarely',
    addedDate: '2024-06',
    lastWorn: '2024-08',
    color: 'White',
    imageUrl: getDemoImage(0),
  },
];

// BACKEND TODO: Fetch outfit history from memory service
export const mockOutfitMemories: OutfitMemory[] = [
  {
    id: 'outfit-001',
    items: ['item-001', 'item-002', 'item-006'],
    context: 'Gallery opening in Chelsea',
    contextType: 'event',
    season: 'Fall',
  },
  {
    id: 'outfit-002',
    items: ['item-004', 'item-003', 'item-002'],
    context: 'Client presentation',
    contextType: 'work',
    season: 'Fall',
  },
  {
    id: 'outfit-003',
    items: ['item-007', 'item-001', 'item-005'],
    context: 'Weekend in Paris',
    contextType: 'travel',
    season: 'Winter',
  },
  {
    id: 'outfit-004',
    items: ['item-010', 'item-009'],
    context: 'Summer gathering',
    contextType: 'special',
    season: 'Summer',
    note: 'Felt effortlessly elegant',
  },
  {
    id: 'outfit-005',
    items: ['item-001', 'item-002', 'item-008'],
    context: 'Everyday comfort',
    contextType: 'everyday',
  },
];

// BACKEND TODO: Fetch from style evolution intelligence
export const mockStyleEvolution: StyleEvolutionPoint[] = [
  {
    period: 'Recently',
    insight: 'Leaning more toward relaxed silhouettes',
    direction: 'emerging',
  },
  {
    period: 'This season',
    insight: 'A clear preference for neutral tones has emerged',
    direction: 'established',
  },
  {
    period: 'Exploring',
    insight: 'Occasionally drawn to bolder accessories',
    direction: 'exploring',
  },
];

// BACKEND TODO: Calculate from wardrobe analysis
export const mockWardrobeStats: WardrobeStats = {
  totalItems: 10,
  styleConfidence: 'Well-defined',
  mostWornCategory: 'Tops & Outerwear',
  averageUsage: 'Balanced rotation',
};

// BACKEND TODO: Generate from wardrobe gap detection
export const mockGapInsights: GapInsight[] = [
  {
    id: 'gap-001',
    suggestion: 'A versatile layer could complete multiple outfits',
    reasoning: 'Your current rotation pairs well with lightweight knits',
    priority: 'gentle',
  },
  {
    id: 'gap-002',
    suggestion: 'Consider a neutral bag for everyday transitions',
    reasoning: 'Would complement your existing color palette',
    priority: 'consider',
  },
];

// Helper functions
export function getItemById(id: string): WardrobeItem | undefined {
  return mockWardrobeItems.find((item) => item.id === id);
}

export function getItemsByCategory(category: WardrobeItem['category']): WardrobeItem[] {
  return mockWardrobeItems.filter((item) => item.category === category);
}

export function getUsageLevelLabel(level: WardrobeItem['usageLevel']): string {
  const labels = {
    often: 'Often worn',
    occasional: 'Occasional',
    rarely: 'Rarely worn',
    new: 'Recently added',
  };
  return labels[level];
}

export function getContextTypeLabel(type: OutfitMemory['contextType']): string {
  const labels = {
    event: 'Event',
    travel: 'Travel',
    everyday: 'Everyday',
    work: 'Work',
    special: 'Special occasion',
  };
  return labels[type];
}
