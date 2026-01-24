import type { AnySchema } from '../types';
import {
  siteConfig,
  defaultMetaConfig,
  organizationSchema,
  products,
  faqItems,
  reviews,
  aggregateReview,
} from '../config';
import { generateAllProductSchemas } from './product';
import { generateFAQSchema } from './faq';
import {
  generateAggregateRatingSchema,
  generateAllReviewSchemas,
} from './review';
import { generateWebPageSchema } from './webpage';
import { generateDefaultBreadcrumbs } from './breadcrumb';

export { generateProductSchema, generateAllProductSchemas } from './product';
export { generateFAQSchema } from './faq';
export {
  generateAggregateRatingSchema,
  generateReviewSchema,
  generateAllReviewSchemas,
} from './review';
export { generateWebPageSchema } from './webpage';
export { generateBreadcrumbSchema, generateDefaultBreadcrumbs } from './breadcrumb';

/**
 * Generate all schemas for the main page
 *
 * This combines Organization, WebPage, Products, FAQ, and Breadcrumb
 * schemas into a single array for rendering.
 */
export function generateAllSchemas(): AnySchema[] {
  const schemas: AnySchema[] = [];

  // Organization Schema (includes Jim Rompel as founder)
  schemas.push(organizationSchema);

  // MedicalWebPage Schema
  schemas.push(
    generateWebPageSchema({
      site: siteConfig,
      title: defaultMetaConfig.title,
      description: defaultMetaConfig.description,
      isMedical: true,
      specialty: 'Dermatology',
    })
  );

  // Breadcrumb Schema
  schemas.push(generateDefaultBreadcrumbs(siteConfig.url));

  // Product Schemas with aggregate rating
  const aggregateRating = generateAggregateRatingSchema(aggregateReview);
  const productSchemas = generateAllProductSchemas(
    products,
    siteConfig.name,
    aggregateRating
  );
  schemas.push(...productSchemas);

  // FAQ Schema
  schemas.push(generateFAQSchema(faqItems));

  return schemas;
}

/**
 * Get review schemas separately (for embedding in product pages)
 */
export function getReviewSchemas() {
  return generateAllReviewSchemas(reviews);
}
