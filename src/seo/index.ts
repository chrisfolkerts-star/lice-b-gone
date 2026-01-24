// ============================================
// Lice B Gone SEO Component System
// ============================================
// Honoring the legacy of Jim Rompel, founder of
// Safe Effective Alternatives, Inc.
// ============================================

// Types
export * from './types';

// Components
export { JsonLd, SEOHead } from './components';

// Configuration
export {
  siteConfig,
  defaultMetaConfig,
  organizationSchema,
  products,
  faqItems,
  reviews,
  aggregateReview,
} from './config';

// Schema Generators
export {
  generateAllSchemas,
  generateProductSchema,
  generateAllProductSchemas,
  generateFAQSchema,
  generateAggregateRatingSchema,
  generateReviewSchema,
  generateAllReviewSchemas,
  generateWebPageSchema,
  generateBreadcrumbSchema,
  generateDefaultBreadcrumbs,
  getReviewSchemas,
} from './schemas';

// Utilities
export {
  generateRobotsContent,
  formatPrice,
  getCurrentDateISO,
  truncateDescription,
} from './utils';
