import type { FAQPageSchema, FAQItem } from '../types';

/**
 * Generate FAQPage schema from FAQ items
 */
export function generateFAQSchema(faqItems: FAQItem[]): FAQPageSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
