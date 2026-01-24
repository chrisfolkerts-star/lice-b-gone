import type { MetaTagConfig, AnySchema } from '../types';
import { JsonLd } from './JsonLd';
import { generateRobotsContent } from '../utils/helpers';

interface SEOHeadProps {
  meta: MetaTagConfig;
  schemas?: AnySchema[];
}

/**
 * SEOHead Component
 *
 * Renders all SEO meta tags and structured data using React 19's
 * native support for hoisting metadata tags to the document head.
 */
export function SEOHead({ meta, schemas = [] }: SEOHeadProps) {
  const {
    title,
    description,
    keywords,
    author,
    canonical,
    robots,
    openGraph,
    twitter,
    themeColor,
  } = meta;

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      {author && <meta name="author" content={author} />}
      {robots && <meta name="robots" content={generateRobotsContent(robots)} />}
      {themeColor && <meta name="theme-color" content={themeColor} />}

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph Tags */}
      {openGraph && (
        <>
          <meta property="og:type" content={openGraph.type || 'website'} />
          <meta property="og:title" content={openGraph.title || title} />
          <meta
            property="og:description"
            content={openGraph.description || description}
          />
          {openGraph.url && <meta property="og:url" content={openGraph.url} />}
          {openGraph.siteName && (
            <meta property="og:site_name" content={openGraph.siteName} />
          )}
          {openGraph.locale && (
            <meta property="og:locale" content={openGraph.locale} />
          )}
          {openGraph.images?.map((image, index) => (
            <meta key={`og-image-${index}`} property="og:image" content={image.url} />
          ))}
          {openGraph.images?.[0]?.width && (
            <meta
              property="og:image:width"
              content={String(openGraph.images[0].width)}
            />
          )}
          {openGraph.images?.[0]?.height && (
            <meta
              property="og:image:height"
              content={String(openGraph.images[0].height)}
            />
          )}
          {openGraph.images?.[0]?.alt && (
            <meta property="og:image:alt" content={openGraph.images[0].alt} />
          )}
        </>
      )}

      {/* Twitter Card Tags */}
      {twitter && (
        <>
          <meta
            name="twitter:card"
            content={twitter.card || 'summary_large_image'}
          />
          {twitter.site && <meta name="twitter:site" content={twitter.site} />}
          {twitter.creator && (
            <meta name="twitter:creator" content={twitter.creator} />
          )}
          <meta name="twitter:title" content={twitter.title || title} />
          <meta
            name="twitter:description"
            content={twitter.description || description}
          />
          {twitter.image && (
            <meta name="twitter:image" content={twitter.image} />
          )}
          {twitter.imageAlt && (
            <meta name="twitter:image:alt" content={twitter.imageAlt} />
          )}
        </>
      )}

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, index) => (
        <JsonLd key={`schema-${schema['@type']}-${index}`} schema={schema} />
      ))}
    </>
  );
}
