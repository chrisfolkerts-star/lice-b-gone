import type { ProductConfig } from '../types';
import { siteConfig } from './site';

export const products: ProductConfig[] = [
  // ============================================
  // PERSONAL SIZE KIT - For Individual Use
  // ============================================
  {
    id: 'personal-kit',
    slug: 'personal',
    name: 'Lice B Gone Personal Size Kit',
    shortName: 'Personal Size Kit',
    description:
      '100% pesticide-free lice treatment kit for individual use. Includes 4 fl oz spray bottle, professional nit comb, and 2 shower caps. One treatment needed.',
    longDescription:
      'The Lice B Gone Personal Size Kit is the perfect solution for individual lice treatment. Our physician-recommended, 100% pesticide-free formula uses natural enzymes to safely and effectively eliminate lice and nits in just one 30-minute treatment. Unlike harsh chemical treatments that lice have become resistant to, our enzyme-based formula works physically to break down the protein "glue" that attaches nits to hair shafts, making removal effortless. Safe for children, nursing mothers, and those with sensitive skin.',
    sku: '10402',
    price: 7.0,
    currency: 'USD',
    size: '4 fl oz',
    treatments: '2 Treatments',
    cardImage: '/personal-kit-card.jpg',
    productImage: '/personal-kit-product.jpg',
    url: `${siteConfig.url}/products/personal`,
    inStock: true,
    audience: 'personal',
    features: [
      '100% Pesticide-Free',
      'Non-Toxic & Safe',
      'Safe Effective Formula',
      'One Treatment Needed',
    ],
    includes: [
      '4 fl oz Easy-Spray Bottle',
      'Professional Nit Comb',
      '2 Shower Caps',
    ],
    seoKeywords: [
      'personal lice treatment',
      'lice treatment kit',
      'individual lice treatment',
      'lice treatment for one person',
      'travel size lice treatment',
    ],
  },

  // ============================================
  // FAMILY SIZE - For Household Use
  // ============================================
  {
    id: 'family-size',
    slug: 'family',
    name: 'Lice B Gone Economical Family Size',
    shortName: 'Family Size',
    description:
      'Economical family-sized lice treatment. 16 fl oz treats up to 8 people. 100% pesticide-free. Safe for children and nursing women. Physician recommended.',
    longDescription:
      'The Lice B Gone Economical Family Size is perfect for households dealing with lice outbreaks. With 16 fl oz of our physician-recommended formula, you can treat up to 8 family members - making it the most economical choice for families. Our 100% pesticide-free, non-toxic enzyme formula is safe for everyone in the family, including infants, children, pregnant women, and nursing mothers. The convenient spray pump ensures precise application with no waste. When one family member gets lice, it often spreads - be prepared with the Family Size.',
    sku: '16001',
    price: 14.0,
    currency: 'USD',
    size: '16 fl oz',
    treatments: 'Treats Up to 8 People',
    cardImage: '/family-bottle-card.jpg',
    productImage: '/family-bottle-product.jpg',
    url: `${siteConfig.url}/products/family`,
    inStock: true,
    audience: 'personal',
    features: [
      '100% Pesticide-Free',
      'Safe for Children & Nursing Women',
      'One Treatment Needed',
      'Simple to Use',
      '8 Treatments - 16 fl oz',
    ],
    includes: [
      '16 fl oz Spray Bottle',
      'Clinical Spray Pump',
    ],
    targetMarkets: [
      'Families',
      'Households with children',
      'Daycare providers',
      'Babysitters',
    ],
    seoKeywords: [
      'family lice treatment',
      'lice treatment for families',
      'economical lice treatment',
      'household lice treatment',
      'lice treatment multiple children',
    ],
  },

  // ============================================
  // INSTITUTIONAL GRADE - For Organizations
  // ============================================
  {
    id: 'institutional',
    slug: 'institutional',
    name: 'Lice B Gone Economical Institutional Size',
    shortName: 'Institutional Size',
    description:
      'Professional institutional-grade lice treatment. 1 gallon provides up to 64 applications. Ideal for schools, hospitals, nursing homes, jails, detention centers, camps, and missionary work.',
    longDescription:
      'The Lice B Gone Economical Institutional Size is specifically designed for organizations that need to treat lice outbreaks efficiently and safely. With one gallon providing up to 64 applications, this is the most cost-effective solution for institutions. Our 100% pesticide-free, non-toxic formula has been trusted by schools, hospitals, nursing homes, correctional facilities, summer camps, and missionary organizations for over 25 years. The included industrial spray pump makes application easy and consistent across large groups. Perfect for maintaining on-hand for outbreaks or for regular screening programs.',
    sku: '16001-I',
    price: 85.0,
    currency: 'USD',
    size: '1 Gallon',
    treatments: 'Up to 64 Applications',
    cardImage: '/institutional-card.jpg',
    productImage: '/institutional-product.jpg',
    url: `${siteConfig.url}/products/institutional`,
    inStock: true,
    audience: 'institutional',
    features: [
      '100% Pesticide-Free',
      'Non-Toxic & Safe',
      'Safe Effective',
      'Economical Institutional Size',
      'Easy to Use Spray',
      'Up to 64 Applications',
    ],
    includes: [
      '1 Gallon Container',
      'External Industrial Spray Pump',
    ],
    targetMarkets: [
      'Schools & School Districts',
      'Hospitals & Healthcare Facilities',
      'Nursing Homes & Assisted Living',
      'Jails & Prisons',
      'Detention Centers',
      'Summer Camps & Day Camps',
      'Missionary Organizations',
      'Homeless Shelters',
      'Group Homes',
      'Rehabilitation Centers',
      'Military Installations',
      'Immigration Processing Centers',
    ],
    seoKeywords: [
      'institutional lice treatment',
      'bulk lice treatment',
      'school lice treatment',
      'hospital lice treatment',
      'nursing home lice treatment',
      'jail lice treatment',
      'prison lice treatment',
      'detention center lice treatment',
      'camp lice treatment',
      'missionary lice treatment',
      'wholesale lice treatment',
      'gallon lice treatment',
    ],
  },
];

// Helper to get product by slug
export function getProductBySlug(slug: string): ProductConfig | undefined {
  return products.find((p) => p.slug === slug);
}

// Helper to get products by audience
export function getProductsByAudience(
  audience: 'personal' | 'institutional'
): ProductConfig[] {
  return products.filter((p) => p.audience === audience);
}

// Personal products (for home page sections)
export const personalProducts = products.filter((p) => p.audience === 'personal');

// Institutional product
export const institutionalProduct = products.find((p) => p.audience === 'institutional')!;
