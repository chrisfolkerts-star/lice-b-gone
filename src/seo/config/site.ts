import type { SiteConfig, MetaTagConfig } from '../types';

export const siteConfig: SiteConfig = {
  name: 'Lice B Gone',
  tagline: 'Finally, Freedom from Lice!',
  url: 'https://www.licebgone.com',
  locale: 'en_US',
  themeColor: '#0284c7',
  logo: 'https://www.licebgone.com/logo.png',
  socialImage: 'https://www.licebgone.com/og-image.jpg',
  socialProfiles: [
    'https://www.facebook.com/LiceBGone',
  ],
};

export const defaultMetaConfig: MetaTagConfig = {
  title: 'Lice B Gone | #1 Pesticide-Free Natural Lice Treatment - Free Shipping',
  description:
    'Lice B Gone is the world\'s leading 100% pesticide-free, non-toxic lice treatment. Physician recommended. Safe for children & nursing women. One treatment needed. Free shipping on all orders!',
  keywords: [
    'lice treatment',
    'head lice treatment',
    'pesticide-free lice treatment',
    'natural lice treatment',
    'non-toxic lice removal',
    'lice b gone',
    'enzyme lice treatment',
    'lice shampoo without pesticides',
    'super lice treatment',
    'nit removal',
    'lice and nits',
    'scabies treatment',
    'safe lice treatment for children',
    'lice treatment safe for kids',
    'lice treatment for nursing mothers',
    'non-toxic lice shampoo',
    'school lice treatment',
    'institutional lice treatment',
  ],
  author: 'Safe Effective Alternatives, Inc.',
  canonical: 'https://www.licebgone.com',
  robots: {
    index: true,
    follow: true,
    maxSnippet: -1,
    maxImagePreview: 'large',
  },
  openGraph: {
    type: 'website',
    title: 'Lice B Gone | 100% Pesticide-Free Lice Treatment - Free Shipping',
    description:
      'Finally, freedom from lice! Physician recommended, 100% pesticide-free enzyme treatment. Safe for children & nursing women. One treatment needed. Free shipping!',
    url: 'https://www.licebgone.com',
    siteName: 'Lice B Gone',
    locale: 'en_US',
    images: [
      {
        url: 'https://www.licebgone.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Lice B Gone - 100% Pesticide-Free Lice Treatment Products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@LiceBGone',
    title: 'Lice B Gone | 100% Pesticide-Free Lice Treatment',
    description:
      'Finally, freedom from lice! Physician recommended enzyme treatment. Safe for kids. One application. Free shipping!',
    image: 'https://www.licebgone.com/og-image.jpg',
    imageAlt: 'Lice B Gone Product Family',
  },
  themeColor: '#0284c7',
};

// Institutional-specific meta config for the gallon product page
export const institutionalMetaConfig: MetaTagConfig = {
  title: 'Institutional Lice Treatment | Bulk Solution for Schools, Hospitals & Facilities',
  description:
    'Economical institutional-grade lice treatment for schools, hospitals, nursing homes, jails, detention centers, camps & missionary work. 1 gallon treats up to 64 people. 100% pesticide-free, non-toxic. Trusted by institutions for 25+ years.',
  keywords: [
    'institutional lice treatment',
    'bulk lice treatment',
    'school lice treatment program',
    'hospital lice treatment',
    'nursing home lice treatment',
    'jail lice treatment',
    'prison lice treatment',
    'detention center lice treatment',
    'camp lice treatment',
    'missionary lice treatment',
    'wholesale lice treatment',
    'gallon lice treatment',
    'bulk lice shampoo',
    'non-toxic institutional lice treatment',
    'pesticide-free school lice treatment',
    'safe lice treatment for facilities',
  ],
  author: 'Safe Effective Alternatives, Inc.',
  canonical: 'https://www.licebgone.com/products/institutional',
  robots: {
    index: true,
    follow: true,
    maxSnippet: -1,
    maxImagePreview: 'large',
  },
  openGraph: {
    type: 'product',
    title: 'Institutional Lice Treatment | Schools, Hospitals, Facilities',
    description:
      'Economical 1-gallon lice treatment for institutions. Up to 64 applications. 100% pesticide-free. Trusted by schools, hospitals & facilities for 25+ years.',
    url: 'https://www.licebgone.com/products/institutional',
    siteName: 'Lice B Gone',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Lice Treatment for Schools & Facilities',
    description:
      '1 gallon treats up to 64 people. 100% pesticide-free. Trusted by institutions for 25+ years.',
  },
  themeColor: '#0284c7',
};
