// ============================================
// SEO Type Definitions for Lice B Gone
// ============================================

// ----- Schema.org Base Types -----

export interface SchemaBase {
  '@context': 'https://schema.org';
  '@type': string;
}

// ----- Organization Schema -----

export interface OrganizationSchema extends SchemaBase {
  '@type': 'Organization';
  name: string;
  alternateName?: string;
  url: string;
  logo: string;
  description?: string;
  foundingDate?: string;
  founder?: PersonSchema;
  slogan?: string;
  address?: PostalAddressSchema;
  contactPoint?: ContactPointSchema[];
  sameAs?: string[];
  knowsAbout?: string[];
}

export interface PersonSchema {
  '@type': 'Person';
  name: string;
  description?: string;
  jobTitle?: string;
}

export interface PostalAddressSchema {
  '@type': 'PostalAddress';
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
}

export interface ContactPointSchema {
  '@type': 'ContactPoint';
  telephone: string;
  contactType: string;
  availableLanguage?: string | string[];
}

// ----- Product Schema -----

export interface ProductSchema extends SchemaBase {
  '@type': 'Product';
  name: string;
  description: string;
  sku: string;
  brand: BrandSchema;
  image: string | string[];
  offers: OfferSchema;
  aggregateRating?: AggregateRatingSchema;
  review?: ReviewSchema[];
  category?: string;
  manufacturer?: OrganizationReference;
}

export interface BrandSchema {
  '@type': 'Brand';
  name: string;
}

export interface OfferSchema {
  '@type': 'Offer';
  url: string;
  priceCurrency: string;
  price: string;
  priceValidUntil?: string;
  availability: 'https://schema.org/InStock' | 'https://schema.org/OutOfStock' | 'https://schema.org/PreOrder';
  itemCondition: 'https://schema.org/NewCondition';
  seller?: OrganizationReference;
}

export interface OrganizationReference {
  '@type': 'Organization';
  name: string;
}

// ----- Rating & Review Schemas -----

export interface AggregateRatingSchema {
  '@type': 'AggregateRating';
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}

export interface ReviewSchema {
  '@type': 'Review';
  author: PersonSchema;
  datePublished: string;
  reviewBody: string;
  reviewRating: RatingSchema;
}

export interface RatingSchema {
  '@type': 'Rating';
  ratingValue: number;
  bestRating?: number;
  worstRating?: number;
}

// ----- FAQ Schema -----

export interface FAQPageSchema extends SchemaBase {
  '@type': 'FAQPage';
  mainEntity: QuestionSchema[];
}

export interface QuestionSchema {
  '@type': 'Question';
  name: string;
  acceptedAnswer: AnswerSchema;
}

export interface AnswerSchema {
  '@type': 'Answer';
  text: string;
}

// ----- Breadcrumb Schema -----

export interface BreadcrumbListSchema extends SchemaBase {
  '@type': 'BreadcrumbList';
  itemListElement: BreadcrumbItemSchema[];
}

export interface BreadcrumbItemSchema {
  '@type': 'ListItem';
  position: number;
  name: string;
  item?: string;
}

// ----- WebPage Schema -----

export interface WebPageSchema extends SchemaBase {
  '@type': 'WebPage' | 'MedicalWebPage';
  name: string;
  description: string;
  url: string;
  isPartOf?: WebSiteReference;
  about?: ThingReference;
  specialty?: string;
  lastReviewed?: string;
}

export interface WebSiteReference {
  '@type': 'WebSite';
  name: string;
  url: string;
}

export interface ThingReference {
  '@type': 'Thing';
  name: string;
}

// ----- Meta Tag Types -----

export interface MetaTagConfig {
  title: string;
  description: string;
  keywords?: string[];
  author?: string;
  canonical?: string;
  robots?: RobotsConfig;
  openGraph?: OpenGraphConfig;
  twitter?: TwitterConfig;
  themeColor?: string;
}

export interface RobotsConfig {
  index?: boolean;
  follow?: boolean;
  noarchive?: boolean;
  nosnippet?: boolean;
  maxSnippet?: number;
  maxImagePreview?: 'none' | 'standard' | 'large';
}

export interface OpenGraphConfig {
  type?: 'website' | 'product' | 'article';
  title?: string;
  description?: string;
  url?: string;
  siteName?: string;
  locale?: string;
  images?: OpenGraphImage[];
}

export interface OpenGraphImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

export interface TwitterConfig {
  card?: 'summary' | 'summary_large_image';
  site?: string;
  creator?: string;
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

// ----- Configuration Types -----

export interface SiteConfig {
  name: string;
  tagline: string;
  url: string;
  locale: string;
  themeColor: string;
  logo: string;
  socialImage: string;
  socialProfiles?: string[];
}

export type ProductAudience = 'personal' | 'institutional';

export interface ProductConfig {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  sku: string;
  price: number;
  currency: string;
  size: string;
  treatments: string;
  cardImage: string;
  productImage: string;
  url: string;
  inStock: boolean;
  features: string[];
  audience: ProductAudience;
  targetMarkets?: string[];
  seoKeywords?: string[];
  includes?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReviewConfig {
  name: string;
  title: string;
  rating: number;
  text: string;
  date: string;
}

export interface AggregateReviewConfig {
  ratingValue: number;
  reviewCount: number;
}

// ----- Combined Schema Type -----

export type AnySchema =
  | OrganizationSchema
  | ProductSchema
  | FAQPageSchema
  | BreadcrumbListSchema
  | WebPageSchema;
