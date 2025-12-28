/**
 * Mock Data for Consumer Home
 *
 * Static data for development and demonstration.
 * BACKEND TODO: Replace with real API data
 */

import { getDemoImage } from '@/src/constants/demoImages';

export interface StyledItem {
  id: string;
  name: string;
  category: string;
  contextTag: string;
  contextType: "weather" | "calendar" | "lifestyle";
  imageUrl: string;
}

export interface TrendItem {
  id: string;
  name: string;
  culturalContext: string;
  confidence: number; // 0-100
  emergingFrom: string;
}

export interface RecommendationItem {
  id: string;
  name: string;
  brand: string;
  reason: string;
  priceRange: string;
  imageUrl: string;
}

// BACKEND TODO: Fetch daily styled items from intelligence engine
export const MOCK_STYLED_ITEMS: StyledItem[] = [
  {
    id: "styled-1",
    name: "Cashmere Overcoat",
    category: "Outerwear",
    contextTag: "Cool & Overcast",
    contextType: "weather",
    imageUrl: getDemoImage(0),
  },
  {
    id: "styled-2",
    name: "Silk Blouse",
    category: "Tops",
    contextTag: "Client Meeting",
    contextType: "calendar",
    imageUrl: getDemoImage(1),
  },
  {
    id: "styled-3",
    name: "Tailored Trousers",
    category: "Bottoms",
    contextTag: "Business",
    contextType: "lifestyle",
    imageUrl: getDemoImage(2),
  },
  {
    id: "styled-4",
    name: "Leather Loafers",
    category: "Footwear",
    contextTag: "All-Day Comfort",
    contextType: "lifestyle",
    imageUrl: getDemoImage(0),
  },
  {
    id: "styled-5",
    name: "Structured Tote",
    category: "Accessories",
    contextTag: "Travel Ready",
    contextType: "calendar",
    imageUrl: getDemoImage(1),
  },
];

// BACKEND TODO: Fetch trend intelligence from global analysis
export const MOCK_TRENDS: TrendItem[] = [
  {
    id: "trend-1",
    name: "Quiet Luxury",
    culturalContext:
      "A shift toward understated elegance, favoring quality over logos",
    confidence: 94,
    emergingFrom: "Milan, Copenhagen",
  },
  {
    id: "trend-2",
    name: "Archival Revival",
    culturalContext:
      "Heritage pieces reimagined with contemporary sensibility",
    confidence: 87,
    emergingFrom: "Paris, Tokyo",
  },
  {
    id: "trend-3",
    name: "Tactile Minimalism",
    culturalContext: "Focus on texture and material over pattern and color",
    confidence: 82,
    emergingFrom: "Stockholm, Seoul",
  },
];

// BACKEND TODO: Fetch personalized recommendations
export const MOCK_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "rec-1",
    name: "Merino Wool Sweater",
    brand: "The Row",
    reason: "Complements your minimal aesthetic and fills a wardrobe gap",
    priceRange: "$890 - $1,200",
    imageUrl: getDemoImage(0),
  },
  {
    id: "rec-2",
    name: "Silk Scarf",
    brand: "Loro Piana",
    reason: "Versatile accent for your upcoming travel itinerary",
    priceRange: "$450 - $650",
    imageUrl: getDemoImage(1),
  },
  {
    id: "rec-3",
    name: "Leather Belt",
    brand: "Bottega Veneta",
    reason: "Your current belt shows wear; a timeless replacement",
    priceRange: "$550 - $750",
    imageUrl: getDemoImage(2),
  },
];

// Context type icons (using simple Unicode for now)
export const CONTEXT_ICONS: Record<string, string> = {
  weather: "◐",
  calendar: "◈",
  lifestyle: "◇",
};
