/**
 * Mock Data for Discovery Page
 *
 * Static data for development and demonstration.
 * BACKEND TODO: Replace with real search/intelligence API
 */

import { getDemoImage } from '@/src/constants/demoImages';

export interface DiscoveryTrend {
  id: string;
  title: string;
  culturalContext: string;
  confidence: number;
  searchQuery: string;
}

export interface SearchResult {
  id: string;
  name: string;
  brand: string;
  category: string;
  reason: string;
  priceRange: string;
  imageUrl: string;
}

export type DiscoveryMode = "text" | "image" | "voice";

// BACKEND TODO: Fetch trending discovery topics
export const MOCK_DISCOVERY_TRENDS: DiscoveryTrend[] = [
  {
    id: "trend-1",
    title: "Quiet Luxury",
    culturalContext: "Understated elegance gaining cultural momentum",
    confidence: 94,
    searchQuery: "quiet luxury",
  },
  {
    id: "trend-2",
    title: "Elevated Basics",
    culturalContext: "Premium essentials reimagined for everyday wear",
    confidence: 89,
    searchQuery: "elevated basics",
  },
  {
    id: "trend-3",
    title: "Architectural Silhouettes",
    culturalContext: "Structured forms inspired by modern architecture",
    confidence: 85,
    searchQuery: "architectural fashion",
  },
  {
    id: "trend-4",
    title: "Artisanal Textures",
    culturalContext: "Handcrafted materials celebrating slow fashion",
    confidence: 82,
    searchQuery: "artisanal texture",
  },
];

// BACKEND TODO: Fetch ranked search results from intelligence engine
export const MOCK_SEARCH_RESULTS: SearchResult[] = [
  {
    id: "result-1",
    name: "Cashmere Cardigan",
    brand: "The Row",
    category: "Knitwear",
    reason: "Matches your preference for understated, high-quality pieces",
    priceRange: "$1,200 - $1,800",
    imageUrl: getDemoImage(0),
  },
  {
    id: "result-2",
    name: "Silk Midi Skirt",
    brand: "Totême",
    category: "Bottoms",
    reason: "Aligns with the quiet luxury trend you've explored",
    priceRange: "$450 - $650",
    imageUrl: getDemoImage(1),
  },
  {
    id: "result-3",
    name: "Leather Tote",
    brand: "Mansur Gavriel",
    category: "Accessories",
    reason: "Complements your existing wardrobe palette",
    priceRange: "$695 - $895",
    imageUrl: getDemoImage(2),
  },
  {
    id: "result-4",
    name: "Wool Overcoat",
    brand: "Max Mara",
    category: "Outerwear",
    reason: "Fills a gap in your winter wardrobe",
    priceRange: "$2,400 - $3,200",
    imageUrl: getDemoImage(0),
  },
  {
    id: "result-5",
    name: "Linen Blazer",
    brand: "Brunello Cucinelli",
    category: "Tailoring",
    reason: "Matches your professional style preferences",
    priceRange: "$2,800 - $3,500",
    imageUrl: getDemoImage(1),
  },
  {
    id: "result-6",
    name: "Suede Loafers",
    brand: "Church's",
    category: "Footwear",
    reason: "Versatile addition for your travel lifestyle",
    priceRange: "$650 - $850",
    imageUrl: getDemoImage(2),
  },
];

export const DISCOVERY_MODE_INFO = {
  text: {
    title: "Text Search",
    description: "Describe what you're looking for in natural language",
    placeholder: "Search designers, styles, moods, occasions…",
    icon: "◎",
  },
  image: {
    title: "Image Discovery",
    description: "Upload a photo and we'll find similar pieces",
    placeholder: "Drop an image or click to upload",
    icon: "◐",
  },
  voice: {
    title: "Voice Discovery",
    description: "Speak your style and let intelligence listen",
    placeholder: "Tap to start speaking",
    icon: "◉",
  },
};
