import type {
  AggregateRatingSchema,
  ReviewSchema,
  ReviewConfig,
  AggregateReviewConfig,
} from '../types';

/**
 * Generate AggregateRating schema
 */
export function generateAggregateRatingSchema(
  config: AggregateReviewConfig
): AggregateRatingSchema {
  return {
    '@type': 'AggregateRating',
    ratingValue: config.ratingValue,
    reviewCount: config.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

/**
 * Generate a single Review schema
 */
export function generateReviewSchema(review: ReviewConfig): ReviewSchema {
  return {
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.name,
    },
    datePublished: review.date,
    reviewBody: review.text,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

/**
 * Generate Review schemas for all reviews
 */
export function generateAllReviewSchemas(
  reviews: ReviewConfig[]
): ReviewSchema[] {
  return reviews.map(generateReviewSchema);
}
