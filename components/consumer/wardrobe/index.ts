/**
 * Wardrobe Components
 *
 * Digital Wardrobe Twin experience.
 * Personal, calm, and respectful — never intrusive.
 */

export { WardrobeOverview } from './WardrobeOverview';
export { WardrobeItems } from './WardrobeItems';
export { OutfitMemorySection } from './OutfitMemory';
export { StyleEvolution } from './StyleEvolution';
export { WardrobeGapInsight } from './WardrobeGapInsight';
export { MemoryControl } from './MemoryControl';

// Mock data and types
export {
  mockWardrobeItems,
  mockOutfitMemories,
  mockStyleEvolution,
  mockWardrobeStats,
  mockGapInsights,
  getItemById,
  getItemsByCategory,
  getUsageLevelLabel,
  getContextTypeLabel,
} from './mockData';

export type {
  WardrobeItem,
  OutfitMemory,
  StyleEvolutionPoint,
  WardrobeStats,
  GapInsight,
} from './mockData';
