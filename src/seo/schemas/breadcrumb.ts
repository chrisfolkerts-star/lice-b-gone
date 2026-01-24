import type { BreadcrumbListSchema, BreadcrumbItemSchema } from '../types';

interface BreadcrumbInput {
  name: string;
  url?: string;
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(
  items: BreadcrumbInput[],
  baseUrl: string
): BreadcrumbListSchema {
  const itemListElement: BreadcrumbItemSchema[] = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    ...(item.url && {
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`,
    }),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

/**
 * Generate default breadcrumbs for the main page
 */
export function generateDefaultBreadcrumbs(
  baseUrl: string
): BreadcrumbListSchema {
  return generateBreadcrumbSchema(
    [
      { name: 'Home', url: baseUrl },
      { name: 'Products', url: `${baseUrl}#products` },
    ],
    baseUrl
  );
}
