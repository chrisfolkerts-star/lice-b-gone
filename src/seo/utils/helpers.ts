import type { RobotsConfig } from '../types';

/**
 * Generate robots meta tag content from config
 */
export function generateRobotsContent(config: RobotsConfig): string {
  const directives: string[] = [];

  if (config.index !== undefined) {
    directives.push(config.index ? 'index' : 'noindex');
  }

  if (config.follow !== undefined) {
    directives.push(config.follow ? 'follow' : 'nofollow');
  }

  if (config.noarchive) {
    directives.push('noarchive');
  }

  if (config.nosnippet) {
    directives.push('nosnippet');
  }

  if (config.maxSnippet !== undefined) {
    directives.push(`max-snippet:${config.maxSnippet}`);
  }

  if (config.maxImagePreview) {
    directives.push(`max-image-preview:${config.maxImagePreview}`);
  }

  return directives.join(', ');
}

/**
 * Format price for display
 */
export function formatPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price);
}

/**
 * Get current date in ISO format (YYYY-MM-DD)
 */
export function getCurrentDateISO(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Truncate description to a maximum length
 */
export function truncateDescription(
  description: string,
  maxLength = 160
): string {
  if (description.length <= maxLength) {
    return description;
  }
  return description.slice(0, maxLength - 3).trim() + '...';
}
