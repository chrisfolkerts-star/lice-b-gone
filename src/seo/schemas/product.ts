import type {
  ProductSchema,
  AggregateRatingSchema,
  ProductConfig,
} from '../types';

/**
 * Generate a Product schema for a single product
 */
export function generateProductSchema(
  product: ProductConfig,
  brandName: string,
  aggregateRating?: AggregateRatingSchema
): ProductSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: brandName,
    },
    image: product.productImage,
    offers: {
      '@type': 'Offer',
      url: product.url,
      priceCurrency: product.currency,
      price: product.price.toFixed(2),
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Safe Effective Alternatives, Inc.',
      },
    },
    category: 'Health & Beauty > Personal Care > Lice Treatment',
    ...(aggregateRating && { aggregateRating }),
  };
}

/**
 * Generate Product schemas for all products
 */
export function generateAllProductSchemas(
  products: ProductConfig[],
  brandName: string,
  aggregateRating?: AggregateRatingSchema
): ProductSchema[] {
  return products.map((product) =>
    generateProductSchema(product, brandName, aggregateRating)
  );
}
