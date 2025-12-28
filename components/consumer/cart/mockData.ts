/**
 * Mock Cart Data
 *
 * Static mock data for the Smart Cart experience.
 * All data is placeholder - no real commerce.
 */

import { getDemoImage } from '@/src/constants/demoImages';

// BACKEND TODO: Replace with API types from cart service
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  quantity: number;
  size?: string;
  color?: string;
  image: string;
}

export interface CartReason {
  id: string;
  icon: 'wardrobe' | 'exploration' | 'lifestyle' | 'style';
  title: string;
  description: string;
}

export interface OrderSummaryData {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet';
  label: string;
  last4?: string;
  isDefault: boolean;
}

// BACKEND TODO: Fetch from cart service
export const mockCartItems: CartItem[] = [
  {
    id: 'cart-001',
    productId: 'cashmere-wrap-coat-001',
    name: 'Oversized Cashmere Wrap Coat',
    brand: 'Loro Piana',
    price: 4850,
    currency: 'USD',
    quantity: 1,
    size: 'M',
    color: 'Camel',
    image: getDemoImage(0),
  },
  {
    id: 'cart-002',
    productId: 'cashmere-turtleneck-001',
    name: 'Cashmere Turtleneck',
    brand: 'The Row',
    price: 1290,
    currency: 'USD',
    quantity: 1,
    size: 'S',
    color: 'Ivory',
    image: getDemoImage(1),
  },
  {
    id: 'cart-003',
    productId: 'wide-leg-trousers-001',
    name: 'Wide-Leg Wool Trousers',
    brand: 'Totême',
    price: 490,
    currency: 'USD',
    quantity: 1,
    size: 'S',
    color: 'Charcoal',
    image: getDemoImage(2),
  },
];

// BACKEND TODO: Generate from explainable cart reasoning
export const mockCartReasons: CartReason[] = [
  {
    id: 'reason-001',
    icon: 'wardrobe',
    title: 'Complements your wardrobe',
    description: 'These pieces pair naturally with items you already own.',
  },
  {
    id: 'reason-002',
    icon: 'exploration',
    title: 'Based on recent exploration',
    description: 'You showed interest in similar styles during your recent browsing.',
  },
  {
    id: 'reason-003',
    icon: 'lifestyle',
    title: 'Matches your lifestyle',
    description: 'Selected with your upcoming travel and calendar in mind.',
  },
];

// BACKEND TODO: Fetch saved addresses
export const mockAddresses: DeliveryAddress[] = [
  {
    id: 'addr-001',
    label: 'Home',
    name: 'Alexandra Chen',
    line1: '425 Park Avenue',
    line2: 'Apt 42A',
    city: 'New York',
    state: 'NY',
    postalCode: '10022',
    country: 'United States',
    isDefault: true,
  },
  {
    id: 'addr-002',
    label: 'Office',
    name: 'Alexandra Chen',
    line1: '1 World Trade Center',
    line2: 'Floor 85',
    city: 'New York',
    state: 'NY',
    postalCode: '10007',
    country: 'United States',
    isDefault: false,
  },
];

// BACKEND TODO: Fetch saved payment methods
export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm-001',
    type: 'card',
    label: 'Visa ending in 4242',
    last4: '4242',
    isDefault: true,
  },
  {
    id: 'pm-002',
    type: 'wallet',
    label: 'Apple Pay',
    isDefault: false,
  },
];

// Helper functions
export function calculateOrderSummary(items: CartItem[]): OrderSummaryData {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25; // Free shipping over $500
  const taxRate = 0.08875; // NYC tax rate
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const total = subtotal + shipping + tax;

  return {
    subtotal,
    shipping,
    tax,
    total,
    currency: 'USD',
  };
}

export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
