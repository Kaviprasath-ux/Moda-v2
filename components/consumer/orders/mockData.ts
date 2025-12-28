/**
 * Mock Orders Data
 *
 * Static mock data for the Orders experience.
 * Post-purchase reassurance, not order management.
 */

import { getDemoImage } from '@/src/constants/demoImages';

// BACKEND TODO: Replace with API types from order service
export interface OrderItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  shortId: string;
  date: string;
  friendlyDate: string;
  status: OrderStatus;
  statusExplanation: string;
  total: number;
  currency: string;
  items: OrderItem[];
  delivery: {
    addressPreview: string; // Masked for privacy
    estimatedDate?: string;
  };
  payment: {
    methodPreview: string; // Masked for privacy
  };
}

export type OrderStatus =
  | 'processing'
  | 'preparing'
  | 'on_the_way'
  | 'delivered'
  | 'completed';

// Status configuration - calm language, no alerts
export const statusConfig: Record<OrderStatus, {
  label: string;
  color: string;
  bgColor: string;
}> = {
  processing: {
    label: 'Processing',
    color: 'var(--color-sapphire)',
    bgColor: 'rgba(46, 74, 98, 0.1)',
  },
  preparing: {
    label: 'Being prepared',
    color: 'var(--color-gold-dark)',
    bgColor: 'var(--color-champagne)',
  },
  on_the_way: {
    label: 'On the way',
    color: 'var(--color-sapphire)',
    bgColor: 'rgba(46, 74, 98, 0.1)',
  },
  delivered: {
    label: 'Delivered',
    color: 'var(--text-secondary)',
    bgColor: 'var(--surface-tertiary)',
  },
  completed: {
    label: 'Completed',
    color: 'var(--text-tertiary)',
    bgColor: 'var(--surface-tertiary)',
  },
};

// BACKEND TODO: Fetch from orders API
export const mockOrders: Order[] = [
  {
    id: 'order-001',
    shortId: 'MG-7K2X9',
    date: '2024-12-15',
    friendlyDate: 'December 15, 2024',
    status: 'on_the_way',
    statusExplanation: 'Your order has been shipped and is currently in transit. Expected to arrive within the next few days.',
    total: 6630,
    currency: 'USD',
    items: [
      {
        id: 'item-001',
        name: 'Oversized Cashmere Wrap Coat',
        brand: 'Loro Piana',
        price: 4850,
        quantity: 1,
        size: 'M',
        color: 'Camel',
        imageUrl: getDemoImage(0),
      },
      {
        id: 'item-002',
        name: 'Cashmere Turtleneck',
        brand: 'The Row',
        price: 1290,
        quantity: 1,
        size: 'S',
        color: 'Ivory',
        imageUrl: getDemoImage(1),
      },
      {
        id: 'item-003',
        name: 'Wide-Leg Wool Trousers',
        brand: 'Totême',
        price: 490,
        quantity: 1,
        size: 'S',
        color: 'Charcoal',
        imageUrl: getDemoImage(2),
      },
    ],
    delivery: {
      addressPreview: '425 Park Avenue, New York, NY',
      estimatedDate: 'December 20, 2024',
    },
    payment: {
      methodPreview: 'Visa •••• 4242',
    },
  },
  {
    id: 'order-002',
    shortId: 'MG-3P8M1',
    date: '2024-11-28',
    friendlyDate: 'November 28, 2024',
    status: 'delivered',
    statusExplanation: 'Your order was delivered successfully.',
    total: 2480,
    currency: 'USD',
    items: [
      {
        id: 'item-004',
        name: 'Silk Button-Down Blouse',
        brand: 'Equipment',
        price: 320,
        quantity: 1,
        size: 'S',
        color: 'Cream',
        imageUrl: getDemoImage(0),
      },
      {
        id: 'item-005',
        name: 'Pleated Midi Skirt',
        brand: 'COS',
        price: 175,
        quantity: 1,
        size: 'S',
        color: 'Navy',
        imageUrl: getDemoImage(1),
      },
      {
        id: 'item-006',
        name: 'Leather Ankle Boots',
        brand: 'Acne Studios',
        price: 650,
        quantity: 1,
        size: '38',
        color: 'Black',
        imageUrl: getDemoImage(2),
      },
      {
        id: 'item-007',
        name: 'Cashmere Crewneck Sweater',
        brand: 'The Row',
        price: 1290,
        quantity: 1,
        size: 'S',
        color: 'Ivory',
        imageUrl: getDemoImage(0),
      },
    ],
    delivery: {
      addressPreview: '425 Park Avenue, New York, NY',
    },
    payment: {
      methodPreview: 'Visa •••• 4242',
    },
  },
  {
    id: 'order-003',
    shortId: 'MG-9T4L7',
    date: '2024-10-15',
    friendlyDate: 'October 15, 2024',
    status: 'completed',
    statusExplanation: 'This order has been completed.',
    total: 3850,
    currency: 'USD',
    items: [
      {
        id: 'item-008',
        name: 'Oversized Blazer',
        brand: 'Frankie Shop',
        price: 395,
        quantity: 1,
        size: 'M',
        color: 'Black',
        imageUrl: getDemoImage(1),
      },
      {
        id: 'item-009',
        name: 'Minimalist Gold Watch',
        brand: 'Cartier',
        price: 3200,
        quantity: 1,
        imageUrl: getDemoImage(2),
      },
      {
        id: 'item-010',
        name: 'Silk Scarf',
        brand: 'Hermès',
        price: 255,
        quantity: 1,
        color: 'Burgundy',
        imageUrl: getDemoImage(0),
      },
    ],
    delivery: {
      addressPreview: '1 World Trade Center, New York, NY',
    },
    payment: {
      methodPreview: 'Apple Pay',
    },
  },
];

// Helper functions
export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getOrderById(id: string): Order | undefined {
  return mockOrders.find((order) => order.id === id);
}
