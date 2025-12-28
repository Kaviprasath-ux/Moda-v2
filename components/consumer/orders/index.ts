/**
 * Orders Components
 *
 * Post-purchase reassurance & transparency experience.
 * Trust-first, calm, no operational dashboards.
 */

export { OrdersIntro } from './OrdersIntro';
export { OrderCard } from './OrderCard';
export { ConfidenceSupport } from './ConfidenceSupport';
export { EmptyOrders } from './EmptyOrders';

// Mock data and helpers
export {
  mockOrders,
  statusConfig,
  formatPrice,
  getOrderById,
} from './mockData';

export type {
  Order,
  OrderItem,
  OrderStatus,
} from './mockData';
