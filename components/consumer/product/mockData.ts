/**
 * Mock Product Data for PDP
 *
 * This file contains static mock data for the Product Detail Page.
 * All data is placeholder and will be replaced with backend integration.
 */

import { getDemoImage } from '@/src/constants/demoImages';

// BACKEND TODO: Replace with API types from product service
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  images: string[];
  description: string;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';

  // Fit & sizing
  fitConfidence: number; // 0-100
  fitLabel: string;
  availableSizes: string[];
  selectedSize?: string;

  // Sustainability
  sustainability: {
    score: number; // 0-100
    label: string;
    materials: string[];
    certifications: string[];
    ethicsNote: string;
  };

  // Digital Fashion Passport
  passport: {
    authenticity: 'verified' | 'pending' | 'unknown';
    origin: string;
    manufactureDate: string;
    careInstructions: string[];
    lifecycle: string;
  };

  // Intelligence context
  recommendationReasons: {
    icon: string;
    title: string;
    description: string;
  }[];

  // Related items
  pairsWellWith: RelatedProduct[];
}

export interface RelatedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  stylingNote: string;
}

// BACKEND TODO: Fetch from product API
export const mockProduct: Product = {
  id: 'cashmere-wrap-coat-001',
  name: 'Oversized Cashmere Wrap Coat',
  brand: 'Loro Piana',
  price: 4850,
  currency: 'USD',
  images: [
    getDemoImage(0),
    getDemoImage(1),
    getDemoImage(2),
    getDemoImage(0),
  ],
  description: 'An investment piece crafted from the finest Mongolian cashmere. The relaxed silhouette drapes beautifully while the wrap design allows for versatile styling.',
  availability: 'in_stock',

  fitConfidence: 94,
  fitLabel: 'Excellent fit predicted',
  availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
  selectedSize: undefined,

  sustainability: {
    score: 87,
    label: 'Highly Sustainable',
    materials: ['100% Mongolian Cashmere', 'Silk lining', 'Horn buttons'],
    certifications: ['OEKO-TEX Standard 100', 'RWS Certified Wool'],
    ethicsNote: 'Sourced from family-owned herding cooperatives in Mongolia with full traceability.',
  },

  passport: {
    authenticity: 'verified',
    origin: 'Made in Italy',
    manufactureDate: 'September 2024',
    careInstructions: [
      'Dry clean only',
      'Store folded in breathable garment bag',
      'Steam to remove wrinkles',
      'Rest between wears for fiber recovery',
    ],
    lifecycle: 'With proper care, this piece is designed to last 15+ years.',
  },

  recommendationReasons: [
    {
      icon: 'style',
      title: 'Matches your aesthetic',
      description: 'Aligns with your preference for minimalist, investment pieces with clean lines.',
    },
    {
      icon: 'context',
      title: 'Perfect for your upcoming trip',
      description: 'Ideal for the Milan visit on your calendar. Elegant yet comfortable for travel.',
    },
    {
      icon: 'wardrobe',
      title: 'Complements your wardrobe',
      description: 'Pairs beautifully with 12 items already in your collection.',
    },
  ],

  pairsWellWith: [
    {
      id: 'cashmere-turtleneck-001',
      name: 'Cashmere Turtleneck',
      brand: 'The Row',
      price: 1290,
      image: getDemoImage(0),
      stylingNote: 'Layer underneath for effortless elegance',
    },
    {
      id: 'wide-leg-trousers-001',
      name: 'Wide-Leg Wool Trousers',
      brand: 'Totême',
      price: 490,
      image: getDemoImage(1),
      stylingNote: 'The silhouettes complement each other beautifully',
    },
    {
      id: 'leather-tote-001',
      name: 'Soft Leather Tote',
      brand: 'Bottega Veneta',
      price: 3200,
      image: getDemoImage(2),
      stylingNote: 'Often styled together by similar profiles',
    },
  ],
};

// BACKEND TODO: Fetch product by ID
export function getProductById(id: string): Product | null {
  // In production, this would be an API call
  if (id === mockProduct.id || id === 'cashmere-wrap-coat-001') {
    return mockProduct;
  }
  // Return mock product for any ID during development
  return { ...mockProduct, id };
}

// Cart state type for local state management
export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

// BACKEND TODO: Inventory validation API
export function checkAvailability(productId: string, size: string): boolean {
  // Mock: always available
  return true;
}
