import type { WebPageSchema, SiteConfig } from '../types';
import { getCurrentDateISO } from '../utils/helpers';

interface WebPageInput {
  site: SiteConfig;
  title: string;
  description: string;
  isMedical?: boolean;
  specialty?: string;
}

/**
 * Generate WebPage or MedicalWebPage schema
 */
export function generateWebPageSchema(input: WebPageInput): WebPageSchema {
  const { site, title, description, isMedical = false, specialty } = input;

  const schema: WebPageSchema = {
    '@context': 'https://schema.org',
    '@type': isMedical ? 'MedicalWebPage' : 'WebPage',
    name: title,
    description,
    url: site.url,
    isPartOf: {
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
    },
    lastReviewed: getCurrentDateISO(),
  };

  if (isMedical && specialty) {
    schema.specialty = specialty;
  }

  return schema;
}
