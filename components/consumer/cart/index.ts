/**
 * Cart Components
 *
 * Trust-first, reversible commerce experience.
 * No urgency, no pressure.
 */

export { CartIntro } from './CartIntro';
export { CartItems } from './CartItems';
export { CartReasoning } from './CartReasoning';
export { OrderSummary } from './OrderSummary';

// Mock data and helpers
export {
  mockCartItems,
  mockCartReasons,
  mockAddresses,
  mockPaymentMethods,
  calculateOrderSummary,
  formatPrice,
} from './mockData';

export type {
  CartItem,
  CartReason,
  OrderSummaryData,
  DeliveryAddress,
  PaymentMethod,
} from './mockData';
