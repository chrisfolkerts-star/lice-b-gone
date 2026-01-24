import type { OrganizationSchema } from '../types';
import { siteConfig } from './site';

/**
 * Organization Schema - Honoring Jim Rompel's Legacy
 *
 * Jim Rompel founded Safe Effective Alternatives, Inc. in March 1999
 * with a mission to help every child in America become head lice and
 * nit free for $4 or less, without the use of harmful pesticides.
 */
export const organizationSchema: OrganizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Safe Effective Alternatives, Inc.',
  alternateName: 'Lice B Gone',
  url: siteConfig.url,
  logo: siteConfig.logo,
  description:
    'World leader in pesticide-free lice treatment for over 25 years. Founded in 1999 with a mission to help every child in America become head lice and nit free for $4 or less, without harmful pesticides.',
  foundingDate: '1999-03',
  founder: {
    '@type': 'Person',
    name: 'Jim Rompel',
    description:
      'Health-minded entrepreneur who combined 25 years of product development experience with a commitment to safety and the environment to create Lice B Gone. A vegetarian, daily exerciser, and former Vice President of Product Development who brought over 100 health-related products to market before dedicating his expertise to solving the head lice problem without pesticides.',
  },
  slogan:
    'To help every child in America become head lice and nit free for $4 or less... without the use of harmful pesticides.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Belleville',
    addressRegion: 'IL',
    addressCountry: 'US',
  },
  sameAs: siteConfig.socialProfiles,
  knowsAbout: [
    'Head Lice Treatment',
    'Enzyme-Based Pest Control',
    'Pesticide-Free Solutions',
    'Integrated Pest Management',
    'Non-Toxic Lice Removal',
    'Nit Removal',
    'Super Lice Treatment',
  ],
};
