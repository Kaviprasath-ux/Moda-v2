/**
 * Demo Image Constants
 *
 * Standardized placeholder images for consumer demos.
 * Neutral, luxury-style gradient backgrounds.
 */

export const DEMO_IMAGES = [
  '/images/demo/placeholder-1.svg',
  '/images/demo/placeholder-2.svg',
  '/images/demo/placeholder-3.svg',
] as const;

export const DEFAULT_DEMO_IMAGE = DEMO_IMAGES[0];

/**
 * Get a demo image by index (round-robin)
 */
export function getDemoImage(index: number): string {
  return DEMO_IMAGES[index % DEMO_IMAGES.length];
}

/**
 * Safe image source - returns fallback if source is empty
 */
export function safeImageSrc(src: string | undefined | null): string {
  return src && src.trim() !== '' ? src : DEFAULT_DEMO_IMAGE;
}
